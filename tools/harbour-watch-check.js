import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";

const live = process.argv.includes("--ais");
const server = process.argv.includes("--live")
  ? null
  : await preview({ preview: { port: 4291, host: "127.0.0.1" } });
const base =
  server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const engine of live ? [chromium] : [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        viewport: phone
          ? { width: 390, height: 844 }
          : { width: 1400, height: 850 },
        isMobile: phone,
        hasTouch: phone,
        serviceWorkers: "block",
      });
      const errors = [],
        requests = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (
          /Shader Error|VALIDATE_STATUS|GL_INVALID|Harbour unavailable|CORS policy/.test(
            m.text(),
          )
        )
          errors.push(m.text().slice(0, 480));
      });
      page.on("response", (r) => {
        if (r.url().includes("meri.digitraffic.fi"))
          console.log(r.status(), r.url());
      });
      page.on("request", (r) => {
        if (r.url().includes("meri.digitraffic.fi")) requests.push(r.url());
      });
      if (!live) {
        await page.routeWebSocket("wss://meri.digitraffic.fi/**", (socket) =>
          socket.close(),
        );
        await page.route("https://meri.digitraffic.fi/**", (r) => {
          const mmsi = 230000001,
            now = Date.now();
          if (r.request().url().includes("/api/port-call/")) {
            const iso = (delta) => new Date(now + delta).toISOString();
            const timing = {
              eta: iso(-600000),
              ata: iso(-610000),
              etd: iso(900000),
              portAreaCode: "ES",
              berthCode: "EK6",
            };
            const visit = { vesselName: "TEST LAIVA", mmsi };
            if (r.request().url().includes("/v2/"))
              return r.fulfill({
                json: [
                  {
                    ...visit,
                    ...timing,
                    portOfCall: "FIHEL",
                    portAreaCode: "FIHEL-ES",
                    berthCode: "FIHEL-ES-EK6",
                    status: "Arrived",
                    nextPortName: "Tallinn",
                  },
                ],
              });
            return r.fulfill({
              json: {
                dataUpdatedTime: iso(0),
                portCalls: [
                  {
                    ...visit,
                    portToVisit: "FIHEL",
                    nextPort: "EETLL",
                    portAreaDetails: [timing],
                  },
                ],
              },
            });
          }
          return r.fulfill({
            json: r.request().url().includes("locations?")
              ? {
                  features: [
                    {
                      geometry: { coordinates: [24.9634, 60.1636] },
                      properties: {
                        mmsi,
                        heading: 175,
                        cog: 175,
                        sog: 4,
                        timestampExternal: now - 1200,
                      },
                    },
                  ],
                }
              : {
                  mmsi,
                  timestamp: now - 90000,
                  shipType: 60,
                  name: "TEST LAIVA",
                  referencePointA: 96,
                  referencePointB: 96,
                  referencePointC: 16,
                  referencePointD: 16,
                },
          });
        });
      }
      await page.goto(base + "?station=day");
      await page.waitForSelector("#trips");
      assert.equal(requests.length, 0);
      await page.click("#trips");
      await page.click('[data-go="ships"]');
      const find = page.locator('[data-go="centre"]');
      try {
        await page.waitForSelector(
          '#excursion.harbour-watch [data-go="centre"]:enabled',
          { timeout: live ? 45000 : 14000 },
        );
      } catch (e) {
        console.error(errors, await page.locator("#excursion").innerText());
        throw e;
      }
      const name = await page.innerText("#ais-name");
      console.log(engine.name(), name, await page.innerText("#ais-facts"));
      if (!live) {
        assert.equal(name, "TEST LAIVA");
        assert.match(await page.innerText("#ais-facts"), /192 m.*4.0 kn/);
      }
      await find.click();
      await page.waitForTimeout(3300);
      await page.screenshot({
        path: "/tmp/ship-" + (live ? "live-" : "") + engine.name() + ".jpg",
        quality: 95,
      });
      assert(await page.isVisible("#rivals .race-pin"));
      assert(
        await page.evaluate(
          () =>
            document.querySelector("#excursion").scrollWidth <=
            document.querySelector("#excursion").clientWidth + 1,
        ),
      );
      // Close directly from Find ship, including the compact phone header.
      await page.click('#excursion [data-go="close"]');
      await page.waitForTimeout(1000);
      assert(await page.isHidden("#excursion"));
      assert.equal(await page.locator("#rivals .race-pin").count(), 0);
      await page.screenshot({
        path: "/tmp/ship-closed-" + engine.name() + ".jpg",
      });
      await page.click("#trips");
      await page.click('[data-go="ships"]');
      await page.waitForSelector("#rivals .race-pin:visible");
      assert.equal(await page.innerText("#ais-name"), name);
      await find.click();
      if (phone) {
        assert(await page.isHidden(".port-board"));
        assert(await page.isVisible("#excursion [data-go=back]"));
        assert(await page.isVisible("#excursion [data-go=close]"));
        await page.click(".trip-restore");
        assert.equal(await page.innerText("#ais-name"), name);
      }
      const tracking = page.locator(".ship-camera");
      const follow = async () => {
        await page.click('[data-go="trackShip"]');
        await tracking.waitFor();
        assert(await page.isHidden("#excursion"));
        assert.equal(await tracking.locator("strong").innerText(), name);
        assert.match(await tracking.locator("small").innerText(), /AIS/);
      };
      const reopen = async () => {
        await page.click("#trips");
        await page.click('[data-go="ships"]');
        await page.waitForSelector("#rivals .race-pin:visible");
        assert.equal(await page.innerText("#ais-name"), name);
      };
      await follow();
      await page.click("#plus");
      await page.waitForTimeout(700);
      assert(await tracking.isVisible());
      await page.screenshot({
        path: "/tmp/ship-follow-" + engine.name() + ".jpg",
      });
      await tracking.click();
      assert.equal(await tracking.count(), 0);
      await reopen();
      if (!live) {
        await follow();
        const { width, height } = page.viewportSize();
        await page.mouse.move(width / 2, height / 2);
        await page.mouse.down();
        await page.mouse.move(width / 2 + 40, height / 2, { steps: 5 });
        await page.mouse.up();
        assert.equal(await tracking.count(), 0);
        await reopen();
      }
      const portRequests = () =>
        requests.filter((url) => url.includes("/api/port-call/")).length;
      assert.equal(portRequests(), 0);
      await page.click(".port-board summary");
      await page.waitForSelector(".port-list li");
      if (!live) {
        assert.match(await page.innerText(".port-list"), /Arrived/);
        assert.match(await page.innerText(".port-list"), /Est. departure/);
        assert.match(await page.innerText(".port-list"), /Tallinn/);
        const count = portRequests();
        await page
          .getByRole("button", { name: "View berth EK6 for TEST LAIVA" })
          .first()
          .click();
        if (phone) {
          await page.waitForSelector(".trip-restore");
          assert(await page.isVisible("#excursion [data-go=back]"));
          assert(await page.isVisible("#excursion [data-go=close]"));
          await page.click(".trip-restore");
        }
        await page.waitForSelector('#ais-name:text-is("Berth EK6")');
        assert.match(await page.innerText("#ais-facts"), /Occupancy unknown/);
        assert(await page.isEnabled("#excursion [data-go=next]"));
        await page.click(".port-board summary");
        await page
          .getByRole("button", { name: "Find TEST LAIVA on the map now" })
          .first()
          .click();
        assert.equal(portRequests(), count);
        await page.waitForSelector(".port-list li", { state: "hidden" });
        if (phone) await page.click(".trip-restore");
        await page.waitForSelector('#ais-name:text-is("TEST LAIVA")');
      } else {
        console.log(
          "Helsinki calls",
          await page.innerText(".port-board [role=status]"),
        );
        await page.click(".port-board summary");
      }
      const count = portRequests();
      assert.ok(count >= 1 && count <= 2);
      await page.click('#excursion [data-go="quay"]');
      await page.waitForTimeout(1200);
      await page.screenshot({ path: "/tmp/quay-" + engine.name() + ".jpg" });
      await page.click('#excursion [data-go="back"]');
      assert.equal(await page.locator("#rivals .race-pin").count(), 0);
      if (!live) {
        await page.click('[data-go="ships"]');
        await page.waitForSelector(
          '#excursion.harbour-watch [data-go="centre"]:enabled',
          { timeout: 3000 },
        );
        assert.equal(portRequests(), count);
        assert.equal(requests.length, 2 + count);
      }
      if (!live) {
        await page.click('#excursion [data-go="stopShips"]');
        assert(await page.isHidden("#excursion"));
      } else await page.click('#excursion [data-go="close"]');
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
