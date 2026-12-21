import { observeBadges } from "./rendered-badges.js";
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";
import { preview } from "vite";

// Locate a rendered line badge by its actual canvas artwork. The test
// never reads the application's private selection or the feed registry.
const server = await preview({ preview: { host: "127.0.0.1", port: 4196 } });
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        viewport: { width: phone ? 390 : 1280, height: 844 },
        isMobile: phone,
        hasTouch: phone,
        serviceWorkers: "block",
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await observeBadges(page);
      await page.route("**/hfp.worker-*.js", (route) =>
        route.fulfill({
          contentType: "application/javascript",
          body: `
          function send() {
            const t = Math.floor(Date.now()/1000)-3;
            postMessage([
              [t, "bus", "fixture-67", "67", "Centre", 60.17023, 24.93785, 150, 0, 0, 0],
              [t, "bus", "fixture-550", "550", "East", 60.1672, 24.9462, 330, 0, 0, 0],
              [t, "tram", "fixture-4", "4", "West", 60.171, 24.934, 140, 0, 0, 0]
            ]);
          }
          send();
          setInterval(send,1000);`,
        }),
      );
      await page.goto(server.resolvedUrls.local[0]);
      const badge = await page.waitForFunction(
        () =>
          performance.getEntriesByName("hsl-station").length &&
          document.querySelector("#status").textContent === "Live" &&
          window.badge,
      );
      const { x, y, line } = await badge.jsonValue();

      if (phone) await page.touchscreen.tap(x, y);
      else {
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.waitForTimeout(350);
        await page.mouse.up();
      }
      const selected = page.locator("#info #line");
      await selected.waitFor({ timeout: 5000 });
      assert.equal(
        (await selected.innerText()).trim().split(/\s+/).at(-1),
        line,
      );
      assert.equal(await selected.getAttribute("data-id"), "fixture-" + line);
      assert.deepEqual(errors, []);
      console.log(engine.name(), "selected painted line", line);
    } finally {
      await browser.close();
    }
  }
} finally {
  server.httpServer.close();
}
