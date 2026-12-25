import { preview } from "vite";
import { chromium } from "./browser.js";
import assert from "node:assert/strict";
const harbor = process.argv.includes("--harbor");
const landmarks = process.argv.includes("--landmarks");
const signals = process.argv.includes("--signals");
const station = signals || landmarks || process.argv.includes("--station");
const server = await preview({
  configFile: false,
  base: "/hsl-3d/",
  build: { outDir: "dist-pages" },
  preview: { host: "127.0.0.1", port: 4197 },
});
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    serviceWorkers: "block",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 200));
  });
  await page.addInitScript(() => {
    window.__HSL_REPLAY__ = true;
    // A phone with little memory draws the city straight onto the screen, where
    // its bytes can be read before the glow and the edges change them.
    Object.defineProperty(Navigator.prototype, "deviceMemory", { get: () => 2 });
  });
  for (const q of harbor ? [
    "harbor=day&view=quay",
    "harbor=night&view=market",
  ] : signals ? [
    "station=day&view=lights",
    "station=night&view=junction",
  ] : landmarks ? [
    "station=day&view=clock",
    "station=night&view=clock",
  ] : station ? [
    "station=day&view=entrance",
    "station=night&view=entrance",
    "station=day&view=westtracks",
    "station=night&view=westtracks",
  ] : [
    "station=night&view=shelter",
    "station=day&view=shelter",
    "ride=bus&view=driver",
    "ride=train&view=window",
    "crossing=day",
    "",
  ]) {
    await page.goto(server.resolvedUrls.local[0] + "?" + q, {
      waitUntil: "domcontentloaded",
    });
    await page.waitForFunction(
      () => performance.getEntriesByName("hsl-skyline").length > 0,
    );
    await page.waitForTimeout(2250);
    if (landmarks) await page.waitForFunction(
      () => performance.getEntriesByName("hsl-landmarks").length > 0,
    );
    if (harbor) await page.waitForFunction(
      () => performance.getEntriesByName("hsl-harbor")[0]?.detail === "worker",
    );
    if (station) await page.waitForFunction(
      () => performance.getEntriesByName("hsl-station")[0]?.detail === 8,
    );
    const result = await page.evaluate(async ({ station, landmarks, signals, harbor }) => {
      const engine = document.querySelector('script[src*="/three-"]');
      const api = await import(engine.src);
      const r = Object.values(api).find((v) => v?.isWebGLRenderer);
      if (!r) throw Error("missing renderer");
      const gl = r.getContext();
      const colorspace = r.outputColorSpace;
      const render = r.render;
      return new Promise((resolve, reject) => {
        // An error inside the frame would otherwise leave this waiting.
        addEventListener("error", (e) => reject(e.error ?? Error(e.message)));
        const timeout = setTimeout(() => reject(Error("No main scene")), 3500);
        r.render = function (s, c) {
          // With WebGPU the frames after this one must wait until all is read.
          if (resolve.taken) return;
          if (
            !s.isScene ||
            r.getRenderTarget() ||
            !c.isPerspectiveCamera ||
            s.children.length < 6
          )
            return render.call(r, s, c);
          clearTimeout(timeout);
          if (gl.read) resolve.taken = true; else r.render = render;
          try { Promise.resolve(run(compare(s, c))).then(resolve, reject); } catch (error) { reject(error); }
        };
        // All in this one frame. Only WebGPU gives its pixels later.
        function run(steps, last) {
          for (;;) {
            const { done, value } = steps.next(last);
            if (done) return value;
            if (value instanceof Promise) return value.then((v) => run(steps, v));
            last = value;
          }
        }
        // WebGPU leaves out what has no pipeline yet.
        async function whole(draw) {
          const { autoClear } = r;
          for (let tries = 0; tries < 100; tries++) {
            r.setRenderTarget(null);
            r.autoClear = true;
            draw();
            const left = gl.missing || gl.waiting, { pixels } = await gl.read();
            r.autoClear = autoClear;
            if (!left) return pixels;
            await gl.whole();
            await new Promise((done) => setTimeout(done, 50));
          }
          throw Error("The picture never became whole");
        }
        function* compare(s, c) {
          function snapshot(space) {
            r.outputColorSpace = space;
            if (gl.read) return whole(() => { r.outputColorSpace = space; render.call(r, s, c); });
            render.call(r, s, c);
            const bytes = new Uint8Array(
              gl.drawingBufferWidth * gl.drawingBufferHeight * 4,
            );
            gl.readPixels(
              0,
              0,
              gl.drawingBufferWidth,
              gl.drawingBufferHeight,
              gl.RGBA,
              gl.UNSIGNED_BYTE,
              bytes,
            );
            return bytes;
          }
          // Freeze water animation and prime time uniforms before comparing the same frame.
          const t = performance.now(),
            clock = Date.now,
            date = clock();
          performance.now = () => t;
          Date.now = () => date;
          function expandPalette(mesh, id, label, table) {
            const g = mesh.geometry, ids = g.attributes[id];
            const mat = mesh.material;
            const value = mat.uniforms[table].value;
            const data = landmarks ? value.image.data : value;
            const pigment = new Float32Array(ids.count * 4);
            for (let i = 0; i < ids.count; i++) {
              const k = ids.array[i * ids.itemSize] * 4;
              pigment.set(data.subarray(k, k + 4), i * 4);
            }
            g.setAttribute(label, new ids.constructor(pigment, 4));
            if (!landmarks) g.setAttribute("uv", new ids.constructor(Float32Array.from(g.attributes.uv.array), 2));
            // Meshes can share one material.
            if (mat.vertexShader.includes(`attribute vec4 ${label};`)) return;
            mat.vertexShader = mat.vertexShader
              .replace(landmarks ? "attribute vec4 finish;" : `attribute float ${id};`,
                landmarks ? `attribute vec4 finish; attribute vec4 ${label};` : `attribute vec4 ${label};`)
              .replace(landmarks
                ? "finishId=finish.x;"
                : "vec4 pigment=finishes[int(surfaceId)];", landmarks ? `finishId=finish.x;expanded=${label};` : "");
            if (landmarks) {
              mat.vertexShader = mat.vertexShader.replace("flat varying float finishId;", "flat varying float finishId; flat varying vec4 expanded;");
              mat.fragmentShader = mat.fragmentShader
                .replace("flat varying float finishId;", "flat varying vec4 expanded;")
                .replace("texelFetch(landmarkFinishes,ivec2(int(finishId+.5),0),0)", "expanded");
            }
            if (!mat.vertexShader.includes(`attribute vec4 ${label};`))
              throw Error("Reference shader did not expand material IDs");
            mat.needsUpdate = true;
          }
          // While the driver is busy the city leaves out what it has not drawn
          // before. Both pictures need everything.
          s.traverse((mesh) => (mesh.userData.vital = true));
          const space = station || harbor ? colorspace : "srgb";
          yield snapshot(space);
          const a = yield snapshot(space);
          let draws = 0, visible = 0;
          if (station || harbor) {
            const [id, label, table] = signals ? ["fixture"] : landmarks
              ? ["finish", "pigment", "landmarkFinishes"]
              : ["surfaceId", "pigment", "finishes"];
            function matches(mesh) {
              const attr = mesh.geometry?.attributes;
              return harbor
                ? mesh.name === "waterfront" && attr.uv.array instanceof Float32Array
                : attr?.[id] && (!landmarks || mesh.material.uniforms?.[table]);
            }
            const parts = [];
            s.traverse(mesh => {
              if (mesh.visible && matches(mesh)) {
                const target = mesh;
                if (!target.visible) return;
                parts.push(target);
                target.visible = false;
              }
            });
            const without = yield snapshot(space);
            for (const mesh of parts) mesh.visible = true;
            for (let i = 0; i < a.length; i++) if (without[i] !== a[i]) visible++;
            // Expand the exact original attributes and bypass palette lookup
            // for the reference draw. The page is discarded after readback.
            s.traverse(mesh => {
              const g = mesh.geometry;
              if (!matches(mesh)) return;
              if (harbor) {
                const uv = g.attributes.uv;
                g.setAttribute("uv", new uv.constructor(Float32Array.from(uv.array), 2));
              } else if (signals) {
                if (g.index?.count !== 38436) throw Error("Missing indexed signal mesh");
                mesh.geometry = g.toNonIndexed();
              } else {
                expandPalette(mesh, id, label, table);
              }
              const before = mesh.onBeforeRender;
              mesh.onBeforeRender = function (...args) {
                draws++;
                return before.apply(this, args);
              };
            });
          }
          const b = yield snapshot(colorspace);
          delete performance.now;
          Date.now = clock;
          let changed = 0,
            peak = 0;
          for (let i = 0; i < a.length; i++)
            if (a[i] !== b[i]) {
              changed++;
              peak = Math.max(peak, Math.abs(a[i] - b[i]));
            }
          return {
            colorspace,
            draws,
            visible,
            changed,
            peak,
            total: a.length,
            calls: r.info.render.calls,
          };
        }
      });
    }, { station, landmarks, signals, harbor });
    console.log(q, result);
    if (station || harbor) assert(result.draws > 0 && result.visible > 0, "Missing visible test geometry");
    assert.equal(result.colorspace, "srgb-linear");
    assert(result.calls > 0 && result.total > 0);
    assert.equal(result.changed, 0);
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
  await server.close();
}
