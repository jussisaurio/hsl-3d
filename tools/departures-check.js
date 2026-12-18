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
      // WebKit can route fetches through the installed service worker
      // before Playwright sees them. Intercept only this fixture in-page.
      await p.addInitScript(() => {
        window.__HSL_REPLAY__ = true;
        const fetch = window.fetch;
        const board = new Promise((resolve) => {
          window.releaseBoard = resolve;
        });
        window.fetch = (url, options) =>
          new URL(url, location.href).pathname.endsWith("/api/departures")
            ? board.then((data) => Response.json(data))
            : fetch(url, options);
      });
      await p.goto(root + "?stop=H0101");
      const line = await p
        .locator("#stop-watch [data-mode=tram]")
        .first()
        .evaluate((el) => {
          const line = el.querySelector("b").innerText;
          const to = el.querySelector("span").innerText;
          const time = Date.now();
          window.releaseBoard({
            code: "H0101",
            time,
            rows: [
              { line, to: "Other", at: time / 1000 + 120, live: true },
              { line, to: to + " via Test", at: time / 1000 + 240, live: true },
            ],
          });
          return line;
        });
      await p.click(".next-departures [data-watch-line]");
      assert.match(await p.innerText(".sightings"), /No matching destination/);
      await p.click(".watch-direction");
      await p.waitForSelector("#stop-watch .ride-direct");
      await p.click(".watch-direction");
      assert.equal(await p.locator("#stop-watch .ride-direct").count(), 0);
      await p.click(".clear-line");
      await p.locator(".next-departures [data-watch-line]").nth(1).click();
      assert.match(await p.innerText(".next-departures"), /via Test/);
      await p.click(".clear-line");
      assert(
        await p
          .locator(".next-departures [data-watch-line]")
          .nth(1)
          .evaluate((el) => document.activeElement === el),
      );
      await p.keyboard.press("Enter");
      await p.screenshot({ path: "/tmp/direction-" + engine.name() + ".jpg" });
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
