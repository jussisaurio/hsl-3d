import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

const hosted = process.argv.includes("--live");
const server = hosted
  ? null
  : await createServer({
      server: { host: "127.0.0.1", port: 4195, hmr: false },
    });
await server?.listen();
const base =
  server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
const light = process.argv.includes("--night") ? "night" : "day";
const prefix = process.argv.includes("--before") ? "old" : "new";
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        viewport: phone
          ? { width: 390, height: 844 }
          : { width: 1400, height: 860 },
        hasTouch: phone,
        isMobile: phone,
        serviceWorkers: "block",
      });
      const errors = [];
      page.on("console", (msg) => {
        if (msg.type() === "error" && msg.text().includes("Shader"))
          errors.push(msg.text());
      });
      page.on("pageerror", (err) => errors.push(err.message));
      for (const mode of ["tram", "bus"]) {
        await page.goto(
          base + "?ride=" + mode + "&view=passenger&light=" + light,
        );
        await page.waitForSelector("body.seated #line");
        const capture = (name) =>
          page.screenshot({
            path:
              "/tmp/" +
              prefix +
              "-" +
              mode +
              "-" +
              engine.name() +
              "-" +
              light +
              "-" +
              name +
              ".jpg",
            quality: 94,
          });
        await page.waitForTimeout(2100);
        await capture("window");
        await page.waitForTimeout(3400);
        await capture("street");
        // Look past the window seat toward the aisle, including reverse rows.
        await page.locator("#overlay").dispatchEvent("wheel", {
          deltaX: 670, deltaY: 41, bubbles: true, cancelable: true,
        });
        await page.waitForTimeout(600);
        await capture("aisle");
        assert(await page.isVisible("body.seated #line"));
        assert.deepEqual(errors, []);
        console.log(mode, engine.name(), "passenger view");
      }
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
