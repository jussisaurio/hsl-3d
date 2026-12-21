import { chromium, webkit } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const server = live
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4197 } });
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const p = await browser.newPage(
        phone
          ? {
              serviceWorkers: "block",
              viewport: { width: 390, height: 844 },
              isMobile: true,
              hasTouch: true,
            }
          : { serviceWorkers: "block", viewport: { width: 1366, height: 850 } },
      );
      p.setDefaultTimeout(16000);
      const errors = [],
        loaded = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("request", (r) => loaded.push(r.url()));
      await p.addInitScript(() => (window.__HSL_REPLAY__ = true));
      const root =
        server?.resolvedUrls.local[0] ??
        "https://jussisaurio.github.io/hsl-3d/";
      await p.goto(root);
      await p.waitForFunction(
        () => document.querySelector("#status").textContent === "Replay",
      );
      const go = (id) => p.click('[data-go="' + id + '"]');
      await p.click("#trips");

      await p.waitForSelector("[data-go=pulse]");
      assert(
        !loaded.some(
          (s) => s.includes("pulse-map") || s.includes("city-pulse"),
        ),
      );
      await go("pulse");
      await p.waitForSelector(".city-pulse [data-go=ride]:enabled");
      assert.match(await p.innerText(".pulse-meta b"), /REPLAY/);
      assert(await p.isDisabled("[data-go=headway]"));
      for (const lens of ["region", "core", "city"]) {
        await go(lens);
        assert.equal(
          await p.getAttribute('[data-go="' + lens + '"]', "aria-pressed"),
          "true",
        );
      }
      await go("tram");
      await p.waitForSelector(".city-pulse [data-go=ride]:enabled");
      assert.match(await p.innerText(".pulse-pick b"), /^Tram /);
      await p.waitForSelector(".city-pulse [data-go=express]:enabled");
      await go("express");
      assert.match(await p.innerText(".pulse-pick b"), /^Tram /);
      await go("next");
      await go("previous");
      await go("all");
      await go("colour");
      await p.waitForSelector(".pulse-key:visible");
      await p.locator(".pulse-frame canvas").last().click();
      assert(
        await p
          .locator("#excursion")
          .evaluate(
            (el) =>
              el.scrollWidth <= el.clientWidth &&
              el.getBoundingClientRect().right <= innerWidth,
          ),
      );
      await p.screenshot({ path: "/tmp/city-pulse-" + engine.name() + ".jpg" });
      assert(
        !loaded.some(
          (s) =>
            s.includes("street-notices") ||
            s.includes("/api/traffic-message/") ||
            s.includes("Tilapainen_liikennejarjestely"),
        ),
      );
      const now = Date.now();
      await p.route("**/api/traffic-message/v2/**", (route) =>
        route.fulfill({
          json: {
            type: "FeatureCollection",
            dataUpdatedTime: new Date(now).toISOString(),
            features: route.request().url().includes("roadworks")
              ? []
              : [
                  {
                    geometry: { type: "Point", coordinates: [24.94, 60.17] },
                    properties: {
                      situationId: "test",
                      announcements: [
                        {
                          language: "fi",
                          title: "Testitunneli",
                          features: [{ name: "Tie on suljettu liikenteeltä" }],
                          timeAndDuration: {
                            startTime: new Date(now - 60000).toISOString(),
                            endTime: new Date(now + 60000).toISOString(),
                          },
                        },
                      ],
                    },
                  },
                ],
          },
        }),
      );
      await p.route("**/ws/geoserver/avoindata/**", (route) =>
        route.fulfill({ status: 503 }),
      );
      await go("streets");
      await p
        .waitForFunction(
          () =>
            document.querySelector(".notice-name")?.textContent ===
            "Testitunneli",
        )
        .catch(async (e) => {
          console.error(await p.innerText("#excursion"), errors);
          throw e;
        });
      assert.match(await p.innerText(".notice-info"), /Closure notice/);
      if (!live) {
        await p
          .locator(".notice-health")
          .filter({ hasText: "Unavailable or incomplete · permits" })
          .waitFor();
        const counts = () => p.locator(".notice-counts b").allTextContents();
        assert.deepEqual(await counts(), [
          "1 alert",
          "0 work sites",
          "— permits",
        ]);
        const streetRequests = () =>
          loaded.filter(
            (url) =>
              url.includes("/api/traffic-message/") ||
              url.includes("Tilapainen_liikennejarjestely"),
          ).length;
        const initial = streetRequests();
        await go("streets");
        await p.waitForSelector(".pulse-pick:visible");
        await go("streets");
        await p
          .locator(".notice-name")
          .filter({ hasText: "Testitunneli" })
          .waitFor();
        assert.deepEqual(await counts(), [
          "1 alert",
          "0 work sites",
          "— permits",
        ]);
        assert.equal(streetRequests(), initial);
      }
      assert(await p.isHidden(".pulse-pick"));
      await go("core");
      await go("visit");
      if (phone) {
        assert(await p.isHidden(".notice-body"));
        assert(await p.isVisible("#excursion [data-go=back]"));
        assert(await p.isVisible("#excursion [data-go=close]"));
        await p.click(".trip-restore");
        assert.equal(await p.innerText(".notice-name"), "Testitunneli");
      }
      assert(
        await p
          .locator("#excursion")
          .evaluate((el) => el.scrollWidth <= el.clientWidth),
      );
      await go("streets");
      await p.waitForSelector(".pulse-pick:visible");
      assert.match(await p.innerText(".pulse-meta b"), /REPLAY/);
      for (const [action, title] of [
        ["air", "Weather room"],
        ["sea", "Harbour watch"],
      ]) {
        await go(action);
        await p.waitForFunction(
          (t) => document.querySelector(".trip-top > b")?.textContent === t,
          title,
        );
        await go("back");
        await go("pulse");
        await p.waitForSelector(".pulse-frame");
      }
      await go("back");
      assert.equal(await p.locator(".pulse-frame").count(), 0);
      await go("pulse");
      await p.waitForSelector(".city-pulse [data-go=ride]:enabled");
      await go("ride");
      await p.waitForSelector("#excursion", { state: "hidden" });
      assert.deepEqual(errors, []);
      console.log(engine.name(), "pulse controls passed");
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
