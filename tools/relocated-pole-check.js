import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const remote = process.argv.includes("--live");
const server = remote
  ? null
  : await createServer({
      server: { host: "127.0.0.1", port: 4198, hmr: false },
    });
await server?.listen();
const base =
  server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        viewport: phone
          ? { width: 390, height: 844 }
          : { width: 1380, height: 820 },
        hasTouch: phone,
        isMobile: phone,
        serviceWorkers: "block",
      });
      page.setDefaultTimeout(18000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const click = (sel) => (phone ? page.tap(sel) : page.click(sel));
      const code = phone ? "H2420" : "H2417";
      const shot = (label) =>
        page.screenshot({
          path: "/tmp/new-pole-" + code + "-" + label + ".jpg",
        });
      try {
        // Simulate a first Walk on a slow connection. Search must recover
        // without a second keystroke or reopening the finder.
        let release;
        const ready = new Promise((resolve) => (release = resolve));
        await page.route(/\/walk-hud[^/]*\.js(\?.*)?$/, async (route) => {
          await ready;
          await route.continue();
        });
        await page.goto(base + "?stop=" + code);
        const card = page.locator("#stop-watch");
        await card.waitFor();
        assert.match(await card.locator(".pole").innerText(), /\b623\b/);
        await card.locator("[data-watch-line]").first().waitFor();
        await page.waitForTimeout(1500);
        assert(
          await card
            .locator(".pole span")
            .evaluate(
              (el) =>
                el.scrollWidth <= el.clientWidth &&
                el.scrollHeight <= el.clientHeight,
            ),
          "All service numbers fit the stop card",
        );
        await shot("board");
        console.log(code, (await card.innerText()).slice(0, 440));
        const details = card.locator(".service-notices summary").first();
        if (await details.isVisible()) {
          await details.click();
          console.log(
            (await card.locator("article").first().innerText()).slice(0, 200),
          );
          await shot("notice");
        }
        await click("#stop-watch .dismiss");
        await click("#mode-walk");
        await click("#search");
        await page.fill("#finder input", "623");
        release();
        await page.waitForSelector("[data-walk=" + code + "]");
        await shot("search");
        await click("[data-walk=" + code + "]");
        await page.waitForTimeout(2300);
        await shot("walk");
        console.log(engine.name(), await page.innerText("#walk-bearing"));
        assert.match(await page.innerText("#walk-bearing"), new RegExp(code));
        assert.deepEqual(errors, []);
      } catch (e) {
        await shot("failure");
        console.log(errors, (await page.innerText("body")).slice(0, 500));
        throw e;
      }
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
