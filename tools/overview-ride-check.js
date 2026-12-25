import { chromium } from "./browser.js";
import { preview } from "vite";
import assert from "node:assert/strict";

const site = await preview({ preview: { host: "127.0.0.1", port: 4195 } });
const browser = await chromium.launch();
const { promise: resume, resolve: release } = Promise.withResolvers();
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    globalThis.__HSL_REPLAY__ = true;
    window.atlasPaints = 0;
    window.atlasDraws = 0;
    const gl = WebGL2RenderingContext.prototype;
    for (const method of ["clear", "drawElements", "drawArrays"]) {
      const original = gl[method];
      gl[method] = function (...args) {
        if (this.canvas.closest?.("#atlas")) {
          if (method === "clear") atlasPaints++;
          else atlasDraws++;
        }
        return original.apply(this, args);
      };
    }
  });
  // Release actual bundled tiles after leaving the regional view.
  const held = new Set(),
    received = new Set();
  await page.route("**/vector/**/*.pbf", async (route) => {
    held.add(route.request().url());
    await resume;
    await route.continue();
  });
  page.on("response", (r) => {
    if (r.ok() && held.has(r.url())) received.add(r.url());
  });
  // An unavailable route during idle warmup must not disable the atlas.
  let attempts = 0;
  await page.route("**/routes/metroM1.json", (route) =>
    ++attempts === 1 ? route.fulfill({ status: 503 }) : route.continue(),
  );
  await page.goto(site.resolvedUrls.local[0] + "?perf");
  await page.waitForSelector("#frame-monitor");
  await page.waitForFunction(() =>
    performance.getEntriesByName("hsl-station").some((e) => e.detail === 8),
  );
  // The map warms up when the city rests, after 24 s on a busy machine.
  await page.waitForFunction(
    () => atlasPaints > 0 && !document.body.classList.contains("regional"),
    null,
    { timeout: 90000 },
  );
  assert.equal(attempts, 2, "Expected recovery from one failed warmup");
  assert.equal(await page.locator("#atlas canvas").count(), 1);
  const firstTile = page.waitForRequest("**/vector/**/*.pbf");
  await page.click("#region");
  await firstTile;
  await page.waitForSelector("body.regional");
  await page.waitForTimeout(300);
  assert(held.size >= 2, "No vector tile backlog");
  await page.keyboard.press("r");
  await page.waitForSelector("body.chasing:not(.regional)");
  await page.waitForTimeout(100);
  const counters = () => page.evaluate(() => [atlasPaints, atlasDraws]);
  const before = await counters();
  release();
  await page.waitForTimeout(1500);
  assert(received.size >= 2, "Tiles did not arrive during the ride");
  assert.deepEqual(await counters(), before, "Hidden map drew during the ride");
  await page.click("#region");
  await page.waitForFunction(
    ([p, d]) =>
      document.body.classList.contains("regional") &&
      atlasPaints > p &&
      atlasDraws > d,
    before,
  );
  console.log(
    "Tiles received",
    received.size,
    "unchanged counters during ride",
    before,
    "after resume",
    await counters(),
  );
  assert.deepEqual(errors, []);
} finally {
  release();
  await browser.close();
  await site.close();
}
