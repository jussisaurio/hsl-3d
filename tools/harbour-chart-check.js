import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const mqtt = createRequire(import.meta.resolve("mqtt"))("mqtt-packet");
const server = process.argv.includes("--live")
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4194 } });
const base =
  server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      const page = await browser.newPage({
        viewport: { width: engine === chromium ? 390 : 320, height: 780 },
        hasTouch: true,
        isMobile: true,
        serviceWorkers: "block",
      });
      page.setDefaultTimeout(15000);
      let maps = 0,
        streams = 0,
        send,
        start;
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("request", (r) => {
        if (/harbour-map.*webp/.test(r.url())) maps++;
      });
      const mmsi = 230000001;
      await page.route("https://meri.digitraffic.fi/**", (r) => {
        if (r.request().url().includes("locations?")) {
          start ??= Math.floor(Date.now() / 1000) - 90;
          return r.fulfill({
            json: {
              features: [
                {
                  geometry: { coordinates: [24.9634, 60.1636] },
                  properties: {
                    mmsi,
                    heading: 175,
                    cog: 175,
                    sog: 7.8,
                    timestampExternal: start * 1000,
                  },
                },
                {
                  geometry: { coordinates: [24.96, 60.16] },
                  properties: {
                    mmsi: mmsi + 1,
                    sog: 0,
                    timestampExternal: start * 1000,
                  },
                },
              ],
            },
          });
        }
        return r.fulfill({
          json: r
            .request()
            .url()
            .endsWith("/" + mmsi)
            ? {
                mmsi,
                timestamp: Date.now(),
                shipType: 60,
                name: "TEST LAIVA",
                referencePointA: 96,
                referencePointB: 96,
                referencePointC: 16,
                referencePointD: 16,
              }
            : {},
        });
      });
      await page.routeWebSocket("wss://meri.digitraffic.fi/**", (ws) => {
        streams++;
        ws.onMessage((data) => {
          const type = data[0] >> 4;
          if (type === 1) ws.send(Buffer.from([32, 2, 0, 0]));
          if (type === 8) {
            ws.send(Buffer.from([144, 4, data[2], data[3], 0, 0]));
            send = (i) =>
              ws.send(
                mqtt.generate({
                  cmd: "publish",
                  qos: 0,
                  topic: "vessels-v2/" + mmsi + "/location",
                  payload: Buffer.from(
                    JSON.stringify({
                      time: start + i * 15,
                      lat: 60.1636 - i * 0.0005,
                      lon: 24.9634,
                      sog: 7.8,
                      cog: 175,
                      heading: 175,
                    }),
                  ),
                }),
              );
          }
          if (type === 12) ws.send(Buffer.from([208, 0]));
        });
      });
      await page.goto(base + "?ships=1");
      await page.waitForSelector('#ais-name:text-is("TEST LAIVA")');
      for (let i = 0; !send && i < 50; i++) await page.waitForTimeout(100);
      assert(send);
      assert.equal(maps, 0);
      send(1);
      send(2);
      const chart = page.locator(".ais-chart");
      await chart.locator("summary").tap();
      const slider = chart.locator("input");
      await chart.locator('input[max="2"]').waitFor();
      const canvas = chart.locator("canvas"),
        list = chart.locator("select");
      const box = await canvas.boundingBox(),
        select = await list.boundingBox();
      assert(
        select.y + select.height <= box.y &&
          box.x >= 0 &&
          box.x + box.width <= page.viewportSize().width,
      );
      await canvas.tap({ position: { x: box.width / 2, y: box.height / 2 } });
      assert.equal(await list.inputValue(), String(mmsi + 1));
      assert(await chart.locator(".chart-find").isDisabled());
      await list.selectOption(String(mmsi));
      await chart.locator(".chart-zoom").tap();
      await slider.press("Home");
      assert.equal(await slider.inputValue(), "0");
      const stamp = await slider.getAttribute("aria-valuetext");
      send(3);
      await chart.locator('input[max="3"]').waitFor();
      assert.equal(await slider.getAttribute("aria-valuetext"), stamp);
      await page.screenshot({ path: "/tmp/chart-" + engine.name() + ".png" });
      await slider.press("End");
      assert.equal(await slider.inputValue(), "3");
      assert.equal(maps, 1);
      await chart.locator(".chart-find").tap();
      await canvas.waitFor({ state: "hidden" });
      await page.click('#excursion [data-go="close"]');
      send(4);
      await page.click("#trips");
      await page.click('[data-go="ships"]');
      await chart.locator("summary").tap();
      await chart.locator('input[max="4"]').waitFor();
      assert.equal(streams, 1);
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        "five fixes across close and reopen, one stream",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
