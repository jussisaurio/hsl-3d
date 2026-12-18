import { createServer } from "vite";
import { webkit, chromium } from "playwright";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const server = live
  ? null
  : await createServer({ server: { host: "127.0.0.1", port: 5199 } });
await server?.listen();
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const p = await browser.newPage(
        phone
          ? {
              viewport: { width: 390, height: 844 },
              isMobile: true,
              hasTouch: true,
            }
          : {},
      );
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.setDefaultTimeout(18000);
      const root =
        server?.resolvedUrls.local[0] ??
        "https://jussisaurio.github.io/hsl-3d/";
      await p.goto(root + "?stop=H2047");
      await p.waitForSelector(".next-departures [data-watch-line]");
      console.log(engine.name(), await p.innerText(".next-departures"));
      assert.match(await p.innerText(".next-departures"), /600/);
      await p.click(".next-departures [data-watch-line]");
      assert.match(await p.innerText(".clear-line"), /Watching 600/);
      assert(
        (await p.locator(".next-departures [aria-pressed=true]").count()) > 0,
      );
      await p.screenshot({ path: "/tmp/board-" + engine.name() + ".jpg" });
      assert(
        await p
          .locator("#stop-watch")
          .evaluate((el) => el.clientWidth >= el.scrollWidth),
      );
      await p.click(".clear-line");
      assert(await p.isHidden(".clear-line"));
      await p.goto(root + "?stop=H2409");
      await p.waitForSelector(".next-departures [data-watch-line]");
      console.log(await p.innerText(".next-departures"));
      await p.click("#stop-watch .dismiss");
      await p.waitForSelector("#stop-watch", { state: "detached" });
      // Feed the next departure the same line as a recorded nearby tram.
      await p.addInitScript(() => (window.__HSL_REPLAY__ = true));
      let release;
      const selected = new Promise((resolve) => {
        release = resolve;
      });
      await p.route("**/api/departures?*", async (route) => {
        const line = await selected;
        const time = Date.now();
        await route.fulfill({
          json: {
            code: "H0101",
            time,
            rows: [{ line, to: "Test", at: time / 1000 + 120, live: true }],
          },
        });
      });
      await p.goto(root + "?stop=H0101");
      const line = await p
        .locator("#stop-watch [data-mode=tram] b")
        .first()
        .innerText();
      release(line);
      await p.click(".next-departures [data-watch-line]");
      const ride = p.locator("#stop-watch .ride-direct").first();
      await ride.waitFor();
      assert(
        await ride.evaluate(
          (el) =>
            el.getBoundingClientRect().bottom <=
            el.closest("#stop-watch").getBoundingClientRect().bottom,
        ),
      );
      const id = await p
        .locator("#stop-watch [data-mode=tram]")
        .first()
        .getAttribute("data-vehicle");
      await ride.click();
      await p.waitForSelector("body.seated");
      await p.waitForFunction(() => document.querySelector("#line").dataset.id);
      assert.equal(await p.getAttribute("#line", "data-id"), id);
      console.log(engine.name(), "Boarded recorded tram", line, id);
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
