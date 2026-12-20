import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createServer } from "vite";

// Hold the actual module evaluation until the user has changed their mind.
const server = await createServer({
  server: { host: "127.0.0.1", port: 4193, hmr: false },
  plugins: [{
    name: "delayed-navigation",
    transform(source, id) {
      if (id.endsWith("/places.js")) {
        return source + "\nif (location.search.includes('holdPreset')) await new Promise(resolve => { window.finishImport = resolve; });";
      }
      if (!/\/(excursions|rail-board)\.js$/.test(id)) return;
      return source + "\nawait new Promise(resolve => { window.finishImport = resolve; });";
    },
  }],
});
await server.listen();
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(server.resolvedUrls.local[0] + "?recording&station=day&view=junction");
  async function release() {
    await page.evaluate(async () => {
      window.finishImport();
      delete window.finishImport;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
  }
  await page.click("#trips");
  await page.waitForFunction(() => !!window.finishImport);
  await page.click("#search");
  await release();
  assert(await page.isHidden("#excursion"), "stale Side Trips replaced search");
  assert(await page.isVisible("#finder"));
  assert.equal(await page.getAttribute("#trips", "aria-busy"), null);
  await page.keyboard.press("Escape");
  await page.click("#trips");
  await page.waitForSelector("#excursion");
  await page.keyboard.press("Escape");
  await page.click("#station-board");
  await page.waitForFunction(() => !!window.finishImport);
  await page.keyboard.press("Escape");
  await release();
  assert(await page.isHidden("#rail-board"), "station dialog opened after Escape");
  assert.equal(await page.getAttribute("#station-board", "aria-busy"), null);
  await page.click("#station-board");
  await page.waitForSelector("#rail-board");
  await page.goto(server.resolvedUrls.local[0] + "?recording&station=day&view=junction&holdPreset");
  await page.waitForFunction(() => !!window.finishImport);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.querySelector("#status").textContent === "Replay");
  await release();
  assert.deepEqual(errors, []);
  console.log("Delayed Side Trips and station board cancelled and reopened, cancelled preset unblocked startup");
} finally {
  await browser?.close();
  await server.close();
}
