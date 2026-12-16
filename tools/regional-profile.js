import { chromium } from "playwright";
import { preview } from "vite";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const server = await preview({ preview: { host: "127.0.0.1", port: 4197 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
  });
  const errors = [];
  const tiles = new Set();
  page.on("response", (response) => {
    const path = new URL(response.url()).pathname;
    if (path.startsWith("/vector/") && response.ok()) tiles.add(path);
  });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    globalThis.__HSL_REPLAY__ = true;
    window.mapDraws = 0;
    const gl = WebGL2RenderingContext.prototype;
    const clear = gl.clear;
    gl.clear = function (mask) {
      if (this.canvas.closest?.("#atlas")) window.mapDraws++;
      return clear.call(this, mask);
    };
  });
  await page.goto(server.resolvedUrls.local[0] + "?perf");
  await page.waitForSelector("#frame-monitor");
  await page.click("#region");
  await page.waitForSelector("body.regional");
  await page.waitForTimeout(3500);
  const [start, end, redraws, errorsPx, firstInput] = await page.evaluate(
    async () => {
      const atlas = document.querySelector("#atlas");
      let last = 0,
        errorsPx = 0,
        firstInput;
      const before = window.mapDraws;
      const start = performance.now();
      const overlay = document.querySelector("#overlay");
      for (let i = 0; i < 180; i++) {
        const draws = window.mapDraws;
        overlay.dispatchEvent(
          new WheelEvent("wheel", {
            deltaX: i < 90 ? 2 : -2,
            clientX: 720,
            clientY: 450,
            bubbles: true,
            cancelable: true,
          }),
        );
        await new Promise(requestAnimationFrame);
        if (!i) firstInput = performance.now() - start;
        // The map must move with each marker update. On crossing the
        // border a synchronous redraw replaces the translation in this frame.
        const offset = new DOMMatrix(atlas.style.transform || undefined).m41;
        const direction = i < 90 ? 1 : -1;
        const expected = last - direction * 2;
        // The 48px margin leaves 47px for movement. Check every frame,
        // including the redraw itself and any tile arrival during a pan.
        const recenter = Math.abs(expected) > 47;
        if (recenter && window.mapDraws === draws)
          throw Error("Map did not redraw at the edge");
        errorsPx = Math.max(
          errorsPx,
          Math.abs(offset - (recenter ? direction * 32 : expected)),
        );
        last = offset;
      }
      return [
        start,
        performance.now(),
        window.mapDraws - before,
        errorsPx,
        firstInput,
      ];
    },
  );
  console.log("180 pan steps", { redraws, errorsPx, firstInput });
  assert(
    redraws > 0 && redraws <= 18,
    "Excessive regional redraws or stale map",
  );
  assert(errorsPx < 0.01, "Map trailed the pan gesture");
  const download = page.waitForEvent("download");
  await page.click("#frame-monitor");
  const csv = await readFile(await (await download).path(), "utf8");
  const data = csv
    .trim()
    .split("\n")
    .slice(1)
    .map((s) => s.split(",").map(Number))
    .filter((r) => r[0] >= start && r[0] < end);
  assert(data.length >= 170 && data.every((r) => r[16] === 1));
  assert.deepEqual(errors, []);
  assert(tiles.size > 0, "No bundled regional vector tiles loaded");
  let raw = 0,
    packed = 0;
  for (const path of tiles) {
    raw += (await readFile("public" + path)).length;
    packed += (await readFile("dist" + path)).length;
  }
  console.log("Regional vector tile bytes", { tiles: tiles.size, raw, packed });
  assert(packed < raw, "Regional map shipped unused layers");
  for (const [name, index] of Object.entries({
    gap: 1,
    feed: 3,
    camera: 4,
    fleet: 7,
    overlay: 9,
    cpu: 10,
  })) {
    const values = data.map((r) => r[index]).sort((a, b) => a - b);
    const ceilings = {
      gap: 18,
      feed: 0.65,
      camera: 0.8,
      fleet: 0.3,
      overlay: 1.6,
      cpu: 2.5,
    };
    assert(
      values[Math.floor(values.length * 0.95)] <= ceilings[name],
      name +
        " regional p95 " +
        values[Math.floor(values.length * 0.95)] +
        " exceeded " +
        ceilings[name] +
        " ms",
    );
    console.log(
      name,
      "mean",
      +(values.reduce((a, b) => a + b) / values.length).toFixed(3),
      "p95",
      values[Math.floor(values.length * 0.95)],
    );
  }
  assert(
    data.filter((r) => r[1] > 25).length <= 3,
    "Regional pan dropped frames",
  );
  console.log(
    "frames",
    data.length,
    "in-motion gaps",
    data.filter((r, i) => i > 0 && r[1] > 25).length,
    "initial interval including pre-input idle",
    data[0][1],
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
