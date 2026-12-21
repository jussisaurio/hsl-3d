import { key } from "../trip-book.js";
import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

// Change the feed immediately before activating the displayed snapshot.
// Keep this synchronous so the next replay sample cannot undo the fixture.
const site = await createServer({
  server: { port: 4194, hmr: false },
  plugins: [
    {
      name: "trip-handoff",
      enforce: "pre",
      transform(source, id) {
        if (!id.endsWith("/main.js")) return;
        return (
          source +
          `
        window.printSnapshot = () => {
          const v = transit.current.vehicles.find(v => v.mode === "bus");
          const original = {...v, to: "Original destination"};
          session.select(original, transit.current.online);
          trips.open({ kind: "ticket" });
          original.to = "Another destination";
          session.select(null);
        };
        window.readySnapshot = () => transit.current.vehicles.some(v => v.mode === "bus");
        window.useSnapshot = change => {
          const feed = transit.current;
          const {vehicles, online} = feed;
          if (change === "service")
            feed.vehicles = vehicles.map(v => ({...v, to: "Another destination"}));
          if (change === "source") feed.online = !online;
          try {
            document.querySelector('#excursion [data-go="0"]').click();
            return {pending: boarding.pending, active: trips.active};
          } finally {
            Object.assign(feed, {vehicles, online});
          }
        };
      `
        );
      },
    },
  ],
});
await site.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(
    site.resolvedUrls.local[0] + "?recording&station=day&view=junction",
  );
  await page.waitForFunction(() => window.readySnapshot?.());
  await page.evaluate(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      if (kind === "2d" && this.width === 1260 && this.height === 600) {
        HTMLCanvasElement.prototype.getContext = original;
        window.refusedPrint = true;
        return null;
      }
      return original.call(this, kind, ...args);
    };
    window.printSnapshot();
  });
  await page.waitForFunction(() => window.refusedPrint);
  const count = () =>
    page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k))?.tickets?.length ?? 0,
      key,
    );
  assert.equal(await count(), 0, "failed printing filed a ticket");
  await page.click('#excursion [data-go="retry"]');

  const canvas = page.locator("#ticket-print canvas");
  await canvas.waitFor();
  assert.equal(await count(), 1);
  assert.match(await canvas.getAttribute("aria-label"), /Original destination/);
  await page.click('#excursion [data-go="close"]');
  await page.click("#trips");
  await page.click('[data-go="radio"]');
  for (const change of ["service", "source"]) {
    await page.waitForSelector('#excursion [data-go="0"]');
    assert.deepEqual(
      await page.evaluate((change) => window.useSnapshot(change), change),
      { pending: false, active: true },
      change,
    );
    await page.getByText("Service departed", { exact: true }).waitFor();
    await page.click('[data-go="back"]');
    await page.click('[data-go="radio"]');
  }
  await page.click('#excursion [data-go="0"]');
  await page.waitForSelector("#info");
  assert.deepEqual(errors, []);
  console.log(
    "Dispatch rejects reassigned services and switched feeds, then accepts a fresh selection",
  );
} finally {
  await browser.close();
  await site.close();
}
