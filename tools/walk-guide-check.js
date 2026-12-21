import { createServer } from "vite";
import { webkit, chromium } from "playwright";
import assert from "node:assert/strict";

// Stand beside Lasipalatsi H0102 with no vehicles. Use the actual Walk
// timer, stop register, API client and texture path with a fixed reply.
const site = await createServer({
  server: { host: "127.0.0.1", port: 4198, hmr: false },
  plugins: [
    {
      name: "empty-platform",
      enforce: "pre",
      transform(src, id) {
        if (!id.endsWith("/main.js")) return;
        const binding = "read, entry, boarding, session, crossing: replayCrossing";
        assert(src.includes(binding));
        return (
          src.replace(
            binding,
            `read(now, view) {
              const feed = read(now, view);
              if (!session.walking) return feed;
              return {...feed, vehicles: [], draw: [], actors: [], online: true, connected: true};
            }, entry, boarding, session, crossing: replayCrossing`,
          ) +
          "\nwindow.atPole=()=>{steer('walk');x=-62;z=456;cutCamera();};"
        );
      },
    },
  ],
});
await site.listen();
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        viewport: phone
          ? { width: 375, height: 667 }
          : { width: 1280, height: 800 },
        isMobile: phone,
        hasTouch: phone,
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      let requests = 0;
      await page.route("**/api/alerts?*", (route) =>
        route.fulfill({ json: { time: Date.now(), rows: [] } }),
      );
      await page.route("**/api/departures?*", (route) => {
        requests++;
        const time = Date.now();
        return route.fulfill({
          json: {
            code: "H0102",
            time,
            rows: [
              { line: "10", cancelled: true, at: time / 1000 + 5 },
              {
                line: "4",
                to: "Munkkiniemi",
                live: !phone,
                at: time / 1000 + 120,
              },
            ],
          },
        });
      });
      await page.goto(site.resolvedUrls.local[0] + "?recording");
      await page.waitForFunction(
        () =>
          window.atPole && performance.getEntriesByName("hsl-station").length,
      );
      await page.evaluate(() => window.atPole());
      const guide = page.locator("#walk-bearing");
      await guide
        .filter({
          hasText: phone ? /4 · Scheduled \d\d:\d\d/ : /4 · Live 2 min/,
        })
        .waitFor({ timeout: 14000 });
      console.log(engine.name(), await guide.innerText());
      assert.match(await guide.innerText(), /Lasipalatsi/);
      await page.screenshot({
        path: "/tmp/lasipalatsi-walk-" + engine.name() + ".jpg",
      });
      const times = page.locator("#walk-path");
      await times.filter({ hasText: "Times" }).click();
      const panel = page.locator("#walk-times");
      await panel.filter({ hasText: "Cancelled" }).waitFor();
      assert.match(
        await panel.innerText(),
        phone ? /Sched\. \d\d:\d\d/ : /Live 2 min/,
      );
      await panel.locator("button[data-state]:enabled").first().click();
      await guide.filter({ hasText: "4 · Munkkiniemi" }).waitFor();
      const buses = page.locator('nav [data-mode="bus"]');
      await buses.evaluate(button => button.click());
      await page.waitForFunction(() => document.querySelector('nav [data-mode="bus"]').getAttribute("aria-pressed") === "true");
      await page.waitForTimeout(500);
      assert.match(await guide.innerText(), /4 · Munkkiniemi/);
      await buses.evaluate(button => button.click());
      await page.waitForTimeout(500);
      assert.match(await guide.innerText(), /4 · Munkkiniemi/);
      assert.equal(requests, 1);
      await page.click("#mode-pan");
      await guide.waitFor({ state: "hidden" });
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await site.close();
}
