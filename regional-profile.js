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
  page.on("response", response => {
    const path = new URL(response.url()).pathname;
    if (path.startsWith("/vector/") && response.ok()) tiles.add(path);
  });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await page.goto(server.resolvedUrls.local[0] + "?perf");
  await page.waitForSelector("#frame-monitor");
  await page.click("#region");
  await page.waitForSelector("body.regional");
  await page.waitForTimeout(3500);
  const [start, end] = await page.evaluate(async () => {
    const start = performance.now();
    const overlay = document.querySelector("#overlay");
    for (let i = 0; i < 180; i++) {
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
    }
    return [start, performance.now()];
  });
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
  let raw = 0, packed = 0;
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
      name + " regional p95 exceeded " + ceilings[name] + " ms",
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
    "gaps",
    data.filter((r) => r[1] > 25).length,
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
