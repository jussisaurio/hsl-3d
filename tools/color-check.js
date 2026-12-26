// The colours of the city come from small tables. This draws one moment twice, the
// second time with every colour written out at its corner, and compares the bytes.
//   node tools/color-check.js [--station] [--landmarks] [--signals] [--harbor]
//   --dir=folder     a built page, dist-pages
//   --shots=folder   keeps a picture of each view
//   --break          makes the colours a tenth brighter: every view has to fail then
// Without a group it takes shelters, a bus, a train and a crossing.
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { preview } from "vite";
import { chromium } from "./browser.js";
import { alone, requestsOf } from "./stage.js";

const value = (name) => process.argv.find((word) => word.startsWith(`--${name}=`))?.split("=")[1];
const groups = {
  station: ["station=day&view=entrance", "station=night&view=entrance", "station=day&view=westtracks", "station=night&view=westtracks"],
  landmarks: ["station=day&view=clock", "station=night&view=clock"],
  signals: ["station=day&view=lights", "station=night&view=junction"],
  harbor: ["harbor=day&view=quay", "harbor=night&view=market"],
  "": ["station=night&view=shelter", "station=day&view=shelter", "ride=bus&view=driver", "ride=train&view=window", "crossing=day", ""],
};
const wanted = Object.keys(groups).filter((name) => name && process.argv.includes("--" + name));
const jobs = (wanted.length ? wanted : [""]).flatMap((group) => groups[group].map((q) => [group, q]));
const shots = value("shots"), wrong = process.argv.includes("--break");
if (shots) mkdirSync(shots, { recursive: true });
const server = await preview({
  configFile: false, base: "/hsl-3d/", build: { outDir: resolve(value("dir") ?? "dist-pages") }, preview: { host: "127.0.0.1", port: 0 },
});
const browser = await chromium.launch({ args: [alone] });

async function check(group, q) {
  const harbor = group === "harbor", landmarks = group === "landmarks", signals = group === "signals", station = !!group && !harbor;
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: "block" });
  page.setDefaultTimeout(60000);
  const errors = [];
  const requests = requestsOf(page);
  page.on("pageerror", (e) => errors.push(e.message));
  // Live feeds are not there for tests.
  page.on("console", (m) => { if (m.type() === "error" && !/ERR_NAME_NOT_RESOLVED|WebSocket/.test(m.text())) errors.push(m.text().slice(0, 200)); });
  await page.addInitScript(() => {
    window.__HSL_REPLAY__ = true;
    // The second picture is made from the arrays, which leave the page otherwise.
    window.__HSL_KEEP_ARRAYS__ = true;
    // A phone with little memory draws the city straight onto the screen, where
    // its bytes can be read before the glow and the edges change them.
    Object.defineProperty(Navigator.prototype, "deviceMemory", { get: () => 2 });
  });
  try {
    await page.goto(server.resolvedUrls.local[0] + "?" + q, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => performance.getEntriesByName("hsl-skyline").length > 0);
    if (landmarks) await page.waitForFunction(() => performance.getEntriesByName("hsl-landmarks").length > 0);
    if (harbor) await page.waitForFunction(() => performance.getEntriesByName("hsl-harbor")[0]?.detail === "worker");
    if (station) await page.waitForFunction(() => performance.getEntriesByName("hsl-station")[0]?.detail === 8);
    // Until nothing new comes: a view that is half there compares nothing.
    for (let last, since = Date.now(), began = since; Date.now() - since < 2000; await page.waitForTimeout(200)) {
      if (Date.now() - began > 90000) throw Error("The city did not come to rest");
      const now = await page.evaluate(() => { const gl = globalThis.HSL_GL; return gl?.waiting || gl?.missing || !gl?.counts.draws ? Math.random() : gl.counts.pipelines; });
      if (now !== last || requests.open()) since = Date.now();
      last = now;
    }
    const result = await page.evaluate(async ({ station, landmarks, signals, harbor, wrong }) => {
      const engine = document.querySelector('script[src*="/three-"]');
      const api = await import(engine.src);
      const r = Object.values(api).find((v) => v?.isWebGLRenderer);
      if (!r) throw Error("missing renderer");
      const gl = r.getContext();
      const colorspace = r.outputColorSpace;
      const render = r.render;
      // The pixels of WebGPU come later. Without its frames the page moves nothing
      // until then.
      let still = false;
      const next = requestAnimationFrame;
      globalThis.requestAnimationFrame = (run) => still ? 0 : next(run);
      return new Promise((resolve, reject) => {
        // An error inside the frame would otherwise leave this waiting.
        addEventListener("error", (e) => reject(e.error ?? Error(e.message)));
        const timeout = setTimeout(() => reject(Error("No main scene")), 3500);
        r.render = function (s, c) {
          // With WebGPU the frames after this one must wait until all is read.
          if (still) return;
          if (
            !s.isScene ||
            r.getRenderTarget() ||
            !c.isPerspectiveCamera ||
            s.children.length < 6
          )
            return render.call(r, s, c);
          clearTimeout(timeout);
          still = true;
          compare(s, c).then(resolve, reject);
        };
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
        async function compare(s, c) {
          const snapshot = (space) => whole(() => { r.outputColorSpace = space; render.call(r, s, c); });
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
            // What a colour looks like that is only a little off.
            if (wrong) for (let i = 0; i < pigment.length; i++) if (i % 4 < 3) pigment[i] *= 1.1;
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
          await snapshot(space);
          const a = await snapshot(space);
          // Two pictures of the same moment, or the comparison below says nothing.
          const again = await snapshot(space);
          let moved = 0;
          for (let i = 0; i < a.length; i++) if (a[i] !== again[i]) moved++;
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
              if (!mesh.visible || !matches(mesh)) return;
              // The waterfront sets its own visible anew in each picture.
              parts.push([mesh, mesh.layers.mask]);
              mesh.layers.mask = 0;
            });
            const without = await snapshot(space);
            for (const [mesh, mask] of parts) mesh.layers.mask = mask;
            for (let i = 0; i < a.length; i++) if (without[i] !== a[i]) visible++;
            // Expand the exact original attributes and bypass palette lookup
            // for the reference draw. The page is discarded after readback.
            s.traverse(mesh => {
              const g = mesh.geometry;
              if (!matches(mesh)) return;
              if (harbor) {
                const uv = g.attributes.uv;
                g.setAttribute("uv", new uv.constructor(Float32Array.from(uv.array, (at) => at + (wrong ? 0.1 : 0)), 2));
              } else if (signals) {
                if (g.index?.count !== 38436) throw Error("Missing indexed signal mesh");
                mesh.geometry = g.toNonIndexed();
                if (wrong) mesh.geometry.attributes[id].array.reverse();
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
          const b = await snapshot(colorspace);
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
            moved,
            changed,
            peak,
            total: a.length,
            calls: r.info.render.calls,
          };
        }
      });
    }, { station, landmarks, signals, harbor, wrong });
    if (shots) await page.screenshot({ path: resolve(shots, (q || "opening").replace(/\W+/g, "-") + ".png") });
    console.log(q, JSON.stringify(result));
    if (group) assert(result.draws > 0 && result.visible > 0, "Missing visible test geometry");
    assert.equal(result.colorspace, "srgb-linear");
    assert(result.calls > 0 && result.total > 0);
    assert.equal(result.moved, 0, "The city moved between two pictures of one moment");
    // Without an index the card rounds a few edges of the signals the other way.
    if (signals) assert(result.peak <= 8 && result.changed < result.visible / 20, "The colours are not the same");
    else assert.equal(result.changed, 0, "The colours are not the same");
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
}

try {
  const failed = [], queue = [...jobs];
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let job; job = queue.shift(); ) await check(...job).catch((error) => failed.push(`${job.join(": ")}: ${error.message.split("\n")[0]}`));
  }));
  if (wrong) assert.equal(failed.filter((text) => /colours/.test(text)).length, jobs.length, "A wrong colour was not seen in every view: " + failed.join("; "));
  else assert.deepEqual(failed, []);
  console.log(wrong ? "Wrong colours are seen in every view" : `${jobs.length} views have the same colours from the tables and without them`);
} finally {
  await browser.close();
  await server.close();
}
