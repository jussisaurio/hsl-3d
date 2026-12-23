import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { createServer } from "vite";

// Keep the projected size fixed while the eye moves, isolating the
// foliage transition from ordinary subpixel motion and parallax.
const server = await createServer({
  server: { host: "127.0.0.1", port: 4196, hmr: false },
});
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const compact of [false, true]) {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 320));
    });
    await page.route("**/grove-lab", (route) =>
      route.fulfill({ contentType: "text/html", body: "<canvas></canvas>" }),
    );
    await page.goto(server.resolvedUrls.local[0] + "grove-lab");
    const { rows, png } = await page.evaluate(async (compact) => {
      Object.defineProperty(navigator, "hardwareConcurrency", {
        value: compact ? 4 : 8,
      });
      const { vegetation } = await import("/vegetation.js");
      const { setFixedLight } = await import("/lighting.js");
      const T = await import("/node_modules/.vite/deps/three.js");
      setFixedLight(true);
      const renderer = new T.WebGLRenderer({ antialias: false });
      renderer.sceneSamples = compact ? 0 : 4;
      renderer.setClearColor(0xa6c8ed);
      const w = 192,
        h = 224,
        frames = [0, 24, 44, 58, 69, 77, 92, 120];
      const target = new T.WebGLRenderTarget(w, h, {
        samples: renderer.sceneSamples,
      });
      const camera = new T.OrthographicCamera(-6, 6, 7, -7, 0.1, 500);
      const strip = document.querySelector("canvas");
      strip.width = w * frames.length;
      strip.height = 3 * h;
      const ctx = strip.getContext("2d");
      const rows = [];
      for (const [row, genus] of [1, 3, 4].entries()) {
        const scene = new T.Scene();
        const update = vegetation(
          scene,
          "9327-4742",
          [608, 608, 3.8, 5.1, genus],
          [0],
          [255],
          [0],
        );
        const [lod] = scene.children;
        const far = lod.children[1],
          fine = lod.children[0].children[2];
        // Cross the whole fade between the two models, up to where the
        // detailed one is dropped.
        const start = compact ? 35 : 73;
        camera.position.set(608, 5.1 * 1.143, 608 + start);
        camera.updateMatrixWorld();
        update(camera);
        for (
          let i = 0;
          i < 200 &&
          (!far.material.uniforms.bough.value.image ||
            !fine.material.uniforms.bark.value);
          i++
        )
          await new Promise((resolve) => setTimeout(resolve, 10));
        if (!far.material.uniforms.bough.value.image)
          throw Error("Missing foliage texture");
        // Warm the fallback material before measuring. Resolve and unbind
        // the MSAA target before reading it on each subsequent frame.
        renderer.render(scene, camera);
        let prev = new Uint8Array(w * h * 4),
          pixels = prev.slice();
        // Repeat every culled frame with the last detailed instance forced
        // back into the draw. This single stationary tree keeps its matrix.
        const reference = new Uint8Array(pixels.length);
        let compared = 0;
        lod.autoUpdate = false;
        const capture = (buffer) => {
          renderer.setRenderTarget(target);
          renderer.render(scene, camera);
          renderer.setRenderTarget(null);
          renderer.readRenderTargetPixels(target, 0, 0, w, h, buffer);
        };
        const deltas = [],
          areas = [],
          heights = [];
        for (let i = 0; i <= 120; i++) {
          camera.position.z = 608 + start + i * 0.25;
          camera.updateMatrixWorld();
          update(camera);
          lod.update(camera);
          capture(pixels);
          if (!fine.count) {
            if (!i) throw Error("Detailed crown never loaded");
            fine.count = 1;
            fine.visible = true;
            capture(reference);
            fine.visible = false;
            fine.count = 0;
            if (reference.some((value, j) => value !== pixels[j]))
              throw Error("Visible geometry culled at step " + i);
            compared++;
          }
          let delta = 0,
            area = 0,
            height = 0;
          for (let j = 0; j < pixels.length; j += 4) {
            if (Math.abs(pixels[j + 2] - pixels[2]) > 30) {
              area++;
              height += Math.floor(j / (w * 4));
            }
            for (let k = j; k < j + 3; k++)
              delta += Math.abs(pixels[k] - prev[k]);
          }
          if (i) deltas.push(delta / (w * h * 3));
          areas.push(area);
          heights.push(height / area);
          if (frames.includes(i)) {
            const data = ctx.createImageData(w, h);
            for (let y = 0; y < h; y++)
              data.data.set(
                pixels.subarray(y * w * 4, (y + 1) * w * 4),
                (h - y - 1) * w * 4,
              );
            for (let j = 3; j < data.data.length; j += 4) data.data[j] = 255;
            ctx.putImageData(data, frames.indexOf(i) * w, row * h);
          }
          [prev, pixels] = [pixels, prev];
        }
        const peak = Math.max(...deltas);
        rows.push({
          genus,
          compared,
          drift: Math.max(...heights) - Math.min(...heights),
          peak,
          step: deltas.indexOf(peak) + 1,
          total: deltas.reduce((a, b) => a + b),
          min: Math.min(...areas),
          start: areas[0],
          end: areas.at(-1),
        });
      }
      return { rows, png: strip.toDataURL().split(",")[1] };
    }, compact);
    console.log(compact ? "Compact" : "Desktop", JSON.stringify(rows));
    await writeFile(
      "/tmp/grove-" + (compact ? "compact" : "desktop") + ".png",
      Buffer.from(png, "base64"),
    );
    assert.deepEqual(errors, []);
    for (const r of rows) {
      assert(
        r.start > 6000 && r.end > r.start * 0.85 && r.end < r.start * 1.42,
        "Both models must be visible and distinct",
      );
      assert(r.compared >= (compact ? 36 : 7), "No culling comparison");
      assert(r.drift < 10, "Crown height shifted during transition");
      assert(r.min > r.start * 0.91, "Tree disappeared during transition");
      assert(
        r.total > 8 && r.total < 40 && r.peak < 1.25,
        "Abrupt or unstable canopy handoff",
      );
    }
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
