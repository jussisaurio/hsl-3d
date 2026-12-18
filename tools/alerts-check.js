import { createServer } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const server = live
  ? null
  : await createServer({ server: { host: "127.0.0.1", port: 5192 } });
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
      await p.addInitScript(() => {
        window.__HSL_REPLAY__ = true;
        const fetch = window.fetch,
          t = Date.now();
        const iso = (s) => new Date(t + s * 1000).toISOString();
        let offset = 0;
        window.alertRequests = 0;
        window.ageNotices = () => {
          offset = 121000;
          Date.now = () => t + offset;
          document.dispatchEvent(new Event("visibilitychange"));
        };
        window.fetch = (url, options) => {
          const path = new URL(url, location.href).pathname;
          if (path.endsWith("/api/alerts")) {
            window.alertRequests++;
            if (!["en", "fi", "sv"].includes(JSON.parse(options.body)))
              throw Error("Unexpected request body");
            if (offset)
              return Promise.resolve(new Response(null, { status: 502 }));
            const item = {
              id: "first",
              lang: "en",
              lines: ["K"],
              codes: ["H0070"],
              title: "Platform closed",
              body: "<img src=x onerror=alert(1)>",
              severity: "WARNING",
              effect: "ACCESSIBILITY_ISSUE",
              periods: [{ from: t - 5000, to: t + 1800000 }],
              scopes: [{ stop: "HSL:1020503", route: "HSL:3001K" }],
            };
            return Promise.resolve(
              Response.json({
                time: t,
                rows: [
                  item,
                  {
                    ...item,
                    id: "next",
                    title: "Future works",
                    periods: [{ from: t + 3600000, to: null }],
                  },
                  {
                    ...item,
                    id: "other",
                    effect: "DETOUR",
                    title: "Unrelated",
                    scopes: [],
                  },
                ],
              }),
            );
          }
          if (path.endsWith("/api/departures"))
            return Promise.resolve(
              Response.json({
                code: "H0070",
                time: t,
                rows: [
                  {
                    line: "K",
                    at: Math.floor(t / 1000) + 120,
                    scheduledAt: Math.floor(t / 1000) + 120,
                    routeId: "HSL:3001K",
                    to: "Kerava",
                    live: true,
                  },
                ],
              }),
            );
          if (path.endsWith("/api/journey"))
            return Promise.resolve(
              Response.json([
                {
                  duration: 480,
                  legs: [
                    {
                      mode: "RAIL",
                      route: { gtfsId: "HSL:3001K", shortName: "K" },
                      start: { scheduledTime: iso(120) },
                      end: { scheduledTime: iso(600) },
                      from: {
                        name: "Helsinki",
                        stop: { gtfsId: "HSL:1020503" },
                      },
                      to: { name: "Käpylä", stop: { gtfsId: "HSL:1250501" } },
                    },
                  ],
                },
              ]),
            );
          return fetch(url, options);
        };
      });
      await p.goto(
        server?.resolvedUrls.local[0] ??
          "https://jussisaurio.github.io/hsl-3d/",
      );
      await p.click("#search");
      await p.waitForSelector(".service-bulletins");
      assert.equal(await p.evaluate(() => window.alertRequests), 0);
      await p.click(".service-bulletins");
      await p.waitForSelector("#hsl-notices article");
      assert.equal(await p.locator("#hsl-notices article").count(), 2);
      assert.equal(await p.locator("#hsl-notices img").count(), 0);
      assert(
        await p
          .locator("#hsl-notices")
          .evaluate((el) => el.scrollWidth <= el.clientWidth),
      );
      assert.match(
        await p.innerText("#hsl-notices"),
        /Current notice.*Accessibility issue/,
      );
      assert.match(await p.innerText("#hsl-notices"), /Notice window/);
      await p.check("#hsl-notices input");
      assert.equal(await p.locator("#hsl-notices article").count(), 1);
      assert.match(
        await p.innerText("#hsl-notices article h5"),
        /Accessibility issue/,
      );
      assert.match(
        await p.innerText("#hsl-notices [role=status]"),
        /not confirmed/,
      );
      await p.screenshot({ path: "/tmp/alerts-" + engine.name() + ".jpg" });
      await p.click("#hsl-notices > div button:last-child");
      assert.equal(
        await p.innerText("#hsl-notices article h4"),
        "Future works",
      );
      await p.click("#hsl-notices .notice-poles button");
      await p.click("#stop-watch .service-notices summary");
      assert.equal(
        await p.innerText("#stop-watch article h4"),
        "Platform closed",
      );
      await p.click("#stop-watch .plan-journey");
      await p.fill("#journey label:nth-of-type(2) input", "H0072");
      await p
        .locator("#journey")
        .getByRole("button", { name: /Käpylä.*H0072.*track 4/ })
        .click();
      assert.match(
        await p.locator("#journey input").last().inputValue(),
        /H0072 · track 4/,
      );
      await p.click("#journey [type=submit]");
      await p.waitForSelector("#journey .journey-stops button");
      assert.match(
        await p.innerText("#journey .journey-stops"),
        /Exit · H0072 · track 3/,
      );
      await p.click("#journey .service-notices summary");
      assert.equal(await p.innerText("#journey article h4"), "Platform closed");
      assert.equal(await p.evaluate(() => window.alertRequests), 1);
      await p.evaluate(() => window.ageNotices());
      await p.waitForSelector("#journey .service-notices", { state: "hidden" });
      assert.equal(await p.locator("#journey article").count(), 0);
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        "Current and upcoming notices, affected stop navigation, leg scope, cache and expiry passed",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
