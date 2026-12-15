import { build, preview } from "vite";
import { chromium } from "playwright";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

// Temporary build only. Measure the upper bound for eliminating a pass
// under real camera motion. Never use these reduced scenes for release gates.
const stage = process.argv[2] ?? "glass";
const cuts = {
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
    "pipeline(renderer, scene, camera, still ? settling : idle, effects, width, height, false, still ? 100 : undefined);",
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
    if (id.endsWith("/" + file)) {
      assert(src.includes(match));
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
  const result = await page.evaluate(async () => {
    const results = [];
    const target = document.querySelector("#overlay");
    // Warm up, then ABBA and BAAB to balance linear drift.
    const full = true,
      cut = false;
    const order = [full, full, cut, cut, full, cut, full, full, cut];
    for (const ctrl of order) {
      window.control = ctrl;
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
  });
  if (stage === "walkers")
    assert(await page.evaluate(() => window.middleReady), "Missing middle LOD");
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
      ctrl ? "full" : stage === "groves" ? "filtered trees" : stage === "walkers" ? "middle LOD" : "without " + stage,
      {
        gpu: mean("gpu"),
        cpu: mean("cpu"),
        render: mean("render"),
        street: mean("street"),
      },
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await site?.httpServer.close();
  await rm(outDir, { recursive: true, force: true });
}
