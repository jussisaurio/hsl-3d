import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const server = await createServer({ server: { port: 4183, hmr: false } });
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1512, height: 945 },
    deviceScaleFactor: 2,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /GL_INVALID|Tile unavailable|WebGL: INVALID|Shader Error|Street photo unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text());
  });
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await page.goto(
    server.resolvedUrls.local[0] + "?station=day&view=forecourt&perf",
  );
  await page.waitForTimeout(3800);
  await page.mouse.move(650, 430);
  for (let i = 0; i < 20; i++) await page.mouse.wheel(4.5, 2);
  const download = page.waitForEvent("download");
  await page.click("#frame-monitor");
  const file = await download;
  await file.saveAs("/tmp/map-profile.csv");
  await page.screenshot({ path: "/tmp/perf-day.jpg", quality: 92 });
  console.log(errors.slice(0, 3));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
