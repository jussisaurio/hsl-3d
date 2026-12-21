import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const server = process.argv.includes("--live")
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
          ? { width: 360, height: 720 }
          : { width: 1280, height: 800 },
        hasTouch: phone,
        isMobile: phone,
        serviceWorkers: "block",
      });
      page.setDefaultTimeout(15000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const click = (sel) => (phone ? page.tap(sel) : page.click(sel));
      await page.addInitScript(() => {
        const real = Date.now.bind(Date);
        let shift = 0;
        Date.now = () => real() + shift;
        window.nextBoard = () => {
          shift += 41000;
          document.dispatchEvent(new Event("visibilitychange"));
        };
      });
      const now = Date.now(),
        start = Math.floor(now / 1000) + 360;
      let reads = 0;
      await page.route("**/api/departures?*", (r) => {
        const n = reads++;
        const service = (tripId, offset, to = "Peijas") => ({
          line: "623",
          to,
          tripId,
          scheduledAt: start + offset,
          at: start + offset,
          live: true,
        });
        return r.fulfill({
          headers: { "access-control-allow-origin": "*" },
          json: {
            code: "H2417",
            time: now + 41000 * n,
            rows: [
              ...(n === 4 ? [{ ...service("next", 360), cancelled: true }] : []),
              ...(n < 3
                ? [
                    {
                      ...service("picked", 0),
                      at: start + 60,
                      cancelled: n > 0,
                    },
                  ]
                : []),
              service("other", 90, "Other destination"),
              { ...service("skip", 120), cancelled: true },
              ...(n > 1 ? [{ ...service("next", 360), live: false }] : []),
            ],
          },
        });
      });
      await page.route("**/api/alerts?*", (r) =>
        r.fulfill({
          headers: { "access-control-allow-origin": "*" },
          json: { rows: [], time: now },
        }),
      );
      if (server) {
        // A stop link may retry its data after a user action, but the
        // original camera navigation is spent. The result remains usable.
        await page.route("**/stops.json", route => route.fulfill({ status: 503 }));
        await page.goto(base + "?stop=H2417");
        const retry = page.getByText("Stops unavailable · Retry", { exact: true });
        await retry.waitFor();
        await page.unroute("**/stops.json");
        await click("nav [data-mode=bus]");
        await retry.click();
        await page.waitForSelector("#results [data-stop=H2417]");
        assert.equal(await page.locator("#stop-watch").count(), 0);
        assert.equal(reads, 0);
      }
      await page.goto(base + "?stop=H2417");
      const board = page.locator(".next-departures");
      await click(".next-departures [data-watch-line]");
      await page.evaluate(() => window.nextBoard());
      await board.getByText("No later match on this board").waitFor();
      assert.equal(await board.locator("button:enabled").count(), 0);
      await page.evaluate(() => window.nextBoard());
      await board.getByText(/Later departure/).waitFor();
      assert.match(await board.innerText(), /Cancelled/);
      assert.doesNotMatch(await board.innerText(), /Other destination/);
      assert.equal(await board.locator("button:enabled").count(), 1);
      await page.screenshot({
        path: "/tmp/new-cancel-" + engine.name() + ".jpg",
      });
      await page.evaluate(() => window.nextBoard());
      await board.getByText(/missing from board/).waitFor();
      assert.equal(await board.locator("[aria-pressed=true]").count(), 0);
      assert.doesNotMatch(await board.innerText(), /Cancelled/);
      await click(".next-departures [aria-pressed=false]");
      assert.equal(
        await board.locator("[aria-pressed=true]").getAttribute("data-at"),
        String(start + 360),
      );
      assert.doesNotMatch(await board.innerText(), /Cancelled/);
      // Two conflicting reports for a single visit must not choose a
      // cancellation or a departure according to server row order.
      await page.evaluate(() => window.nextBoard());
      await board.getByText("Conflicting departure reports").waitFor();
      assert.equal(await board.locator("button").count(), 0);
      await page.evaluate(() => window.nextBoard());
      await board.locator("[aria-pressed=true]").waitFor();
      console.log(
        engine.name(),
        "cancellation, no match, later scheduled service and selection passed",
      );
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
