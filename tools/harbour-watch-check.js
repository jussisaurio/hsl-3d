import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { createCanvas, loadImage } from "@napi-rs/canvas";

// Find ship centres the fixture's white superstructure over dark water.
// Compare the same view with both panels closed, excluding all HUD edges.
async function hullPixels(page, path) {
  const { width, height } = page.viewportSize();
  const w = Math.floor(width * 0.32),
    h = Math.floor(height * 0.16);
  const x = Math.floor((width - w) / 2),
    y = Math.floor(height * 0.36);
  const ctx = createCanvas(w, h).getContext("2d");
  // A mobile compositor can return a blank frame while dismissing the sheet.
  for (let attempt = 0; attempt < 4; attempt++) {
    const image = await loadImage(
      await page.screenshot({ scale: "css", path }),
    );
    ctx.drawImage(image, -x, -y);
    const { data } = ctx.getImageData(0, 0, w, h);
    let light = 0,
      min = 255,
      max = 0;
    for (let i = 0; i < data.length; i += 4) {
      min = Math.min(min, data[i]);
      max = Math.max(max, data[i]);
      if (Math.min(data[i], data[i + 1], data[i + 2]) > 105) light++;
    }
    if (max - min > 12) return light / (w * h);
    await page.waitForTimeout(300);
  }
  assert.fail("Empty harbour screenshot");
}

const pair = process.argv.includes("--pair");
const deck = process.argv.includes("--deck");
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
          const second = r.request().url().endsWith("/230000002");
          return r.fulfill({
            json: r.request().url().includes("locations?")
              ? {
                  features: [
                    {
                      geometry: { coordinates: [24.9634, 60.1636] },
                      properties: {
                        mmsi,
                        heading: deck ? 90 : 175,
                        cog: 175,
                        sog: 4,
                        timestampExternal: now - 1200,
                      },
                    },
                    ...(pair
                      ? [
                          {
                            geometry: { coordinates: [24.9653, 60.1636] },
                            properties: {
                              mmsi: mmsi + 1,
                              heading: 175,
                              cog: 175,
                              sog: 0,
                              timestampExternal: now - 1500,
                            },
                          },
                        ]
                      : []),
                  ],
                }
              : {
                  mmsi: second ? mmsi + 1 : mmsi,
                  timestamp: now - 90000,
                  shipType: 60,
                  name: second ? "TOINEN LAIVA" : "TEST LAIVA",
                  referencePointA: 96,
                  referencePointB: 96,
                  referencePointC: 16,
                  referencePointD: 16,
                },
          });
        });
      }
      if (deck)
        await page.route("**/hfp.worker-*.js", (r) =>
          r.fulfill({
            contentType: "application/javascript",
            body: `
      let last=0;
      setInterval(()=>{const t=Math.floor(Date.now()/1000)-3;
      if(t===last)return;last=t;
      postMessage([[t,"ferry","fixture","19","Kauppatori",60.1612,24.9634,0,0,0,0,null,null],[t,"bus","a","65","Rautatientori",60.189,24.955,0,0,0,1020106,null,null],[t,"bus","b","65","Rautatientori",60.192,24.955,0,0,0,1020106,null,null]])},200);`,
          }),
        );
      await page.goto(base + "?station=day");
      if (deck) {
        assert(!live);
        await page.waitForFunction(
          () => document.querySelector("#status").textContent === "Live",
        );
        await page.click("#search");
        await page.fill("#finder input", "19");
        await page.click("#results [data-mode=ferry]");
        await page.waitForSelector("#info");
        if (
          !(await page.isVisible("#alongside")) &&
          (await page.isVisible("#vehicle-details"))
        )
          await page.click("#vehicle-details");
        await page.click("#alongside");
        await page.waitForSelector("body.chasing");
        await page.waitForTimeout(8500);
        const shot = (label) =>
          page.screenshot({
            path: "/tmp/identify-" + label + "-" + engine.name() + ".jpg",
          });
        await shot("deck");
        const { width, height } = page.viewportSize();
        const tap = () =>
          phone
            ? page.touchscreen.tap(width / 2, height * 0.36)
            : page.mouse.click(width / 2, height * 0.36);
        const card = page.locator(".ship-card");
        const calls = () =>
          requests.filter((url) => url.includes("/api/port-call/")).length;
        assert.equal(calls(), 0);
        let count;
        for (let i = 0; i < 2; i++) {
          await tap();
          await card.waitFor({ timeout: 5000 });
          await card.locator("summary").click();
          await card.getByText(/Tallinn/).waitFor({ timeout: 5000 });
          assert.match(
            await card.innerText(),
            /Arrived[\s\S]*Est. departure.*EK6/,
          );
          if (!i) await shot("port");
          await page.keyboard.press("Escape");
          await card.waitFor({ state: "detached" });
          assert(await page.isVisible("body.chasing"));
          if (!i) count = calls();
          assert(count > 0);
          assert.equal(calls(), count);
        }
        console.log(engine.name(), "deck retained", count, "port requests");
        assert.deepEqual(errors, []);
        continue;
      }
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
        assert.match(await page.innerText("#ais-facts"), /192 × 32 m.*4.0 kn/);
      }
      if (pair)
        await page.waitForFunction(
          () =>
            document
              .querySelector("#ais-status")
              .textContent.includes("2 modelled"),
          null,
          { timeout: 18000 },
        );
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
      if (pair) {
        const { width, height } = page.viewportSize();
        const tap = (frac) =>
          phone
            ? page.touchscreen.tap(width / 2, height * frac)
            : page.mouse.click(width * 0.44, height * frac);
        await tap(phone ? 0.425 : 0.33);
        await page.waitForSelector('#ais-name:text-is("TOINEN LAIVA")', {
          timeout: 3500,
        });
        assert.equal(await page.locator(".ship-card").count(), 0);
        assert.equal(await page.innerText("#rivals .race-pin"), "TOINEN LAIVA");
        await page.click(".vessel-call summary");
        await page.waitForSelector(
          '.vessel-call div:text-matches("No recent")',
        );
        await page.screenshot({
          path: "/tmp/ship-pair-" + engine.name() + ".jpg",
        });
        if (phone) await page.click(".trip-restore");
        if (!phone) {
          await tap(0.5);
          await page.waitForSelector('#ais-name:text-is("TEST LAIVA")', {
            timeout: 3500,
          });
          await page.waitForSelector(
            '.vessel-call div:text-matches("Tallinn")',
          );
        }
        assert.deepEqual(errors, []);
        console.log(
          engine.name(),
          "picked second hull with Harbour watch open",
        );
        continue;
      }
      // Close directly from Find ship, including the compact phone header.
      await page.click('#excursion [data-go="close"]');
      await page.waitForTimeout(1000);
      assert(await page.isHidden("#excursion"));
      assert.equal(await page.locator("#rivals .race-pin").count(), 0);
      await page.screenshot({
        path: "/tmp/ship-closed-" + engine.name() + ".jpg",
      });
      if (!live) {
        const { width, height } = page.viewportSize();
        const tap = () =>
          phone
            ? page.touchscreen.tap(width / 2, height / 2)
            : page.mouse.click(width / 2, height / 2);
        const card = page.locator(".ship-card");
        await tap();
        await card.waitFor({ timeout: 6000 });
        assert.match(await card.innerText(), /TEST LAIVA/);
        assert.match(await card.innerText(), /192 × 32 m/);
        assert.match(await card.innerText(), /4.0 kn/);
        assert.equal(await page.locator(".ship-camera").count(), 0);
        await page.screenshot({
          path: "/tmp/ship-card-" + engine.name() + ".jpg",
        });
        await card.locator("button[aria-label]").click();
        await card.waitFor({ state: "detached" });
        await tap();
        await card.locator(".ship-actions button").click();
        await page.locator(".ship-camera").waitFor();
        assert.equal(
          await page.locator(".ship-camera strong").innerText(),
          name,
        );
        await page.locator(".ship-camera").click();
        await tap();
        await card.waitFor();
        await page.keyboard.press("Escape");
        await card.waitFor({ state: "detached" });
      }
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
        await find.click();
        await page.waitForTimeout(3300);
        await page.click('#excursion [data-go="close"]');
        await page.waitForTimeout(1000);
        assert(await page.isHidden("#excursion"));
        const closed = await hullPixels(
          page,
          "/tmp/closed-" + engine.name() + ".png",
        );
        await page.click("#trips");
        await page.click('[data-go="ships"]');
        await page.waitForSelector("#rivals .race-pin:visible");
        await page.click('#excursion [data-go="stopShips"]');
        assert(await page.isHidden("#excursion"));
        await page.waitForTimeout(500);
        const off = await hullPixels(
          page,
          "/tmp/off-" + engine.name() + ".png",
        );
        console.log(engine.name(), "bright hull coverage", { closed, off });
        assert(
          closed > off + 0.05,
          "Closing the panel must leave the ship in view",
        );
      } else await page.click('#excursion [data-go="close"]');
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
