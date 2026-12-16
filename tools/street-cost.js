import { build, preview } from "vite";
import { chromium } from "playwright";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

// Temporary build only. Measure the upper bound for eliminating a pass
// under real camera motion. Never use these reduced scenes for release gates.
const stage = process.argv[2] ?? "glass";
// Every 240-frame sweep repeats the same 16-frame cycle exactly 15
// times. Rotate the assignment between sweeps to cover each location.
const groups = [
  "full",
  "people",
  "vehicles",
  "trees",
  "terrain",
  "survey",
  "glazing",
  "optics",
];
const cuts = {
  adjacent: [
    "main.js",
    "    renderGlazing(renderer, scene, models.mirror);",
    `    const log = window.streetCuts ??= [];
    const size = ${groups.length};
    const slot = log.length % (2 * size);
    const cut = ((slot < size ? slot : 2 * size - slot - 1) + (window.streetPhase ?? 0)) % size;
    log.push([now, cut]);
    const hidden = window.streetHidden ??= [];
    scene.traverse(obj => {
      if (!obj.isMesh) return;
      const u = obj.material.uniforms, a = obj.geometry.attributes;
      const kind = a.gait ? 1 : a.coat || a.lineCode ? 2 :
        u?.bough || u?.leaves || u?.foliage ? 3 :
        obj.renderOrder === .5 || a.lane ? 4 : u?.facades || a.surfaceId || a.finishId ? 5 : -1;
      if (kind === cut) {
        hidden.push(obj, obj.layers.mask);
        obj.layers.disableAll();
      }
    });
    if (cut !== 6) renderGlazing(renderer, scene, models.mirror);`,
  ],
  reflectionTrees: [
    "vegetation.js",
    "|| camera.isGlazingCamera === true",
    "|| (!window.control && camera.isGlazingCamera === true)",
  ],
  groves: [
    "vegetation.js",
    "camera === primary",
    "camera === primary && !window.control",
  ],
  nearGroves: [
    "vegetation.js",
    "camera.userData.riding",
    "!window.control",
  ],
  walkers: [
    "crowd.js",
    "const mid = close && middleWalker && !p.fine;",
    `const mid = !window.control && close && middleWalker && !p.fine;
    if (mid) window.middleReady = true;`,
  ],
  // Retain every geometry submission and the full optical pipeline.
  // Limit rasterization only while drawing the main color/depth target.
  raster: [
    "optics.js",
    "else renderer.render(scene, view);",
    `else if(window.control) renderer.render(scene, view);
    else {
      renderer.setScissorTest(true);
      renderer.setScissor(0,0,1,1);
      renderer.render(scene,view);
      renderer.setScissorTest(false);
      renderer.setScissor(0,0,w,h);
    }`,
  ],
  msaa: [
    "optics.js",
    "pipeline(renderer, scene, camera, still ? settling : idle, effects, width, height, false, still ? settleAge : undefined);",
    `const draw = window.control ? pipeline : (window.singleSample ??= createPipeline(0));
    draw(renderer,scene,camera,0,effects,width,height);`,
  ],
  glass: [
    "glazing.js",
    "if (range > 155",
    "if (!window.control || range > 155",
  ],
  effects: [
    "optics.js",
    "const effects = usesPipeline",
    "const effects = window.control && usesPipeline",
  ],
  city: [
    "main.js",
    "    renderCity(renderer,",
    "    if(window.control) renderCity(renderer,",
  ],
};
assert(Object.hasOwn(cuts, stage), `Expected one of ${Object.keys(cuts)}`);
const [file, match, replacement] = cuts[stage];
const outDir = await mkdtemp(join(tmpdir(), "hsl-street-"));
let injected = false;
const plugin = {
  name: "street-cost",
  enforce: "pre",
  transform(src, id) {
    // Every treatment must draw its own scenery at the stationary probe.
    if (id.endsWith("/main.js")) {
      assert(src.includes("settling ? now : 0"));
      src = src.replace("settling ? now : 0", "0");
      if (file !== "main.js") return src;
    }
    if (id.endsWith("/" + file)) {
      assert(src.includes(match));
      if (stage === "adjacent") {
        const hook = "renderCity(renderer, scene, camera, quality,";
        assert(
          src.includes(hook) &&
            src.includes("  pinchStart = undefined;\n  monitor?.mark(8);"),
        );
        src = src
          .replace(
            hook,
            "renderCity(renderer, scene, camera, cut===7 ? 0 : quality,",
          )
          .replace(
            "  pinchStart = undefined;\n  monitor?.mark(8);",
            `
  if (!regional) {
    const hidden = window.streetHidden;
    for (let i=0; i<hidden.length; i+=2) hidden[i].layers.mask=hidden[i+1];
    hidden.length=0;
  }
  pinchStart = undefined;
  monitor?.mark(8);`,
          );
      }
      injected = true;
      return src.replace(match, replacement);
    }
    if (id.endsWith("/frame-monitor.js"))
      return src.replace(
        "  function event(e) {",
        "  window.lab = () => ({n,ring,stride,fields}); function event(e) {",
      );
  },
};
let browser, site;
try {
  await build({ plugins: [plugin], logLevel: "error", build: { outDir } });
  assert(injected);
  site = await preview({
    build: { outDir },
    preview: { host: "127.0.0.1", port: 4199 },
  });
  browser = await chromium.launch({
    channel: "chrome",
    args: ["--ignore-gpu-blocklist"],
  });

  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (/Shader Error|INVALID_|GL_INVALID/.test(m.text()))
      errors.push(m.text().slice(0, 200));
  });
  await page.addInitScript(() => {
    window.control = true;
    window.__HSL_REPLAY__ = true;
    const start = Date.parse("2026-02-02T06:00:00Z");
    Date.now = () => start + Math.floor(performance.now());
  });
  await page.goto(
    site.resolvedUrls.local[0] + "?perf&station=day&view=forecourt",
  );
  await page.waitForFunction(
    () => performance.getEntriesByName("hsl-station")[0]?.detail === 8,
  );
  await page.waitForTimeout(6000);
  const result = await page.evaluate(
    async (adjacent) => {
      const results = [];
      const target = document.querySelector("#overlay");
      // Warm up, then ABBA and BAAB to balance linear drift.
      const full = true,
        cut = false;
      const order = [full, full, cut, cut, full, cut, full, full, cut];
      for (const ctrl of order) {
        window.control = ctrl;
        if (adjacent) window.streetPhase = results.length % adjacent;
        const start = window.lab().n;
        for (let i = 0; i < 240; i++) {
          target.dispatchEvent(
            new WheelEvent("wheel", {
              deltaX: i < 120 ? 8 : -8,
              clientX: 720,
              clientY: 450,
              cancelable: true,
              bubbles: true,
            }),
          );
          await new Promise(requestAnimationFrame);
        }
        results.push([ctrl, start, window.lab().n]);
      }
      const { ring, stride, fields } = window.lab();
      if (adjacent) {
        const byTime = new Map(
          window.streetCuts.map(([t, k]) => [t.toFixed(3), k]),
        );
        const samples = [];
        for (const [, start, end] of results.slice(1)) {
          for (let i = start; i < end - 10; i++) {
            const base = (i % (ring.length / stride)) * stride;
            const time = ring[base],
              gpu = ring[base + fields.indexOf("gpu")];
            const k = byTime.get(time.toFixed(3));
            if (Number.isFinite(gpu) && k !== undefined)
              samples.push([
                k,
                gpu,
                ring[base + fields.indexOf("width")],
                ring[base + fields.indexOf("focusZ")],
              ]);
          }
        }
        return samples;
      }
      return results.slice(1).map(([ctrl, start, end]) => {
        const val = (k) =>
          Array.from(
            { length: end - start - 10 },
            (_, i) =>
              ring[
                ((start + i) % (ring.length / stride)) * stride +
                  fields.indexOf(k)
              ],
          )
            .filter(Number.isFinite)
            .sort((a, b) => a - b);
        const stats = (k) => {
          const a = val(k);
          if (a.length < 215) throw Error("Missing " + k + " samples");
          return [
            a[Math.floor(0.5 * a.length)],
            a[Math.floor(0.95 * a.length)],
            a.reduce((x, y) => x + y) / a.length,
          ].map((x) => +x.toFixed(3));
        };
        const positions = val("focusZ"),
          widths = val("width");
        return {
          travel: positions.at(-1) - positions[0],
          ctrl,
          start,
          end,
          gpu: stats("gpu"),
          cpu: stats("cpu"),
          render: stats("render"),
          street: stats("street"),
          width: [widths[0], widths.at(-1)],
        };
      });
    },
    stage === "adjacent" ? groups.length : 0,
  );
  if (stage === "adjacent") {
    assert.deepEqual(errors, []);
    assert(new Set(result.map((r) => r[2])).size === 1 && result[0][2] > 0);
    console.table(
      groups.map((group, i) => {
        const rows = result.filter((r) => r[0] === i);
        const z = rows.map((r) => r[3]);
        const span = Math.max(...z) - Math.min(...z);
        assert(
          rows.length > 210 && span > 25 && span < 27,
          "Incomplete route for " + group,
        );
        const gpu = rows.map((r) => r[1]).sort((a, b) => a - b);
        return {
          group,
          frames: gpu.length,
          metres: +span.toFixed(2),
          mean: +(gpu.reduce((a, b) => a + b) / gpu.length).toFixed(3),
          median: gpu[Math.floor(0.5 * gpu.length)],
          p95: gpu[Math.floor(0.95 * gpu.length)],
        };
      }),
    );
  } else {
    if (stage === "walkers")
      assert(
        await page.evaluate(() => window.middleReady),
        "Missing middle LOD",
      );
    assert(
      result.every(
        (r) =>
          r.end - r.start >= 235 &&
          r.travel > 25 &&
          r.travel < 27 &&
          r.width[0] > 0 &&
          r.width.every((w) => w === result[0].width[0]),
      ),
      "Motion cadence or resolution changed",
    );
    console.log(stage, "per sweep [median, p95, mean] in ms", result);
    for (const ctrl of [true, false]) {
      const group = result.filter((r) => r.ctrl === ctrl);
      const mean = (key) =>
        [0, 1, 2].map(
          (i) =>
            +(
              group.reduce((sum, r) => sum + r[key][i], 0) / group.length
            ).toFixed(3),
        );
      console.log(
        ctrl
          ? "full"
          : stage === "groves" || stage === "nearGroves"
            ? "filtered trees"
            : stage === "walkers"
              ? "middle LOD"
              : "without " + stage,
        {
          gpu: mean("gpu"),
          cpu: mean("cpu"),
          render: mean("render"),
          street: mean("street"),
        },
      );
    }
    assert.deepEqual(errors, []);
  }
} finally {
  await browser?.close();
  await site?.httpServer.close();
  await rm(outDir, { recursive: true, force: true });
}
