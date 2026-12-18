import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const remote = process.argv.includes("--live");
const real = process.argv.includes("--rail");
const server = remote
  ? null
  : await preview({
      ...(process.argv.includes("--pages") && {
        configFile: false,
        base: "/hsl-3d/",
        build: { outDir: "dist-pages" },
      }),
      preview: { host: "127.0.0.1", port: 4198 },
    });
const engine = process.argv.includes("--webkit") ? webkit : chromium;
const browser = await engine.launch(
  engine === webkit ? {} : { channel: "chrome" },
);
try {
  for (const width of real ? [1360] : [1360, 390, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 320 ? 568 : 844 },
      hasTouch: width < 500,
      isMobile: width < 500,
      serviceWorkers: "block",
    });
    page.setDefaultTimeout(15000);
    await page.addInitScript(() => (window.__HSL_REPLAY__ = true));
    if (!real)
      await page.addInitScript(() => {
        const now = Date.now;
        window.railOffset = 0;
        Date.now = () => now() + window.railOffset;
      });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const scheduledTime = new Date(Date.now() + 300000).toISOString();
    const departureDate = scheduledTime.slice(0, 10);
    const hki = {
      scheduledTime,
      type: "DEPARTURE",
      commercialStop: true,
      stationShortCode: "HKI",
      commercialTrack: "8",
    };
    const tku = {
      type: "ARRIVAL",
      stationShortCode: "TKU",
      commercialStop: true,
    };
    const arrival = (mins) =>
      new Date(Date.parse(scheduledTime) + mins * 60000).toISOString();
    const pasila = {
      ...tku,
      stationShortCode: "PSL",
      commercialTrack: "6",
      scheduledTime: new Date(
        Math.floor(Date.parse(scheduledTime) / 60000) * 60000 + 600000,
      ).toISOString(),
    };
    const train = {
      departureDate,
      trainNumber: 949,
      trainType: "S",
      trainCategory: "Long-distance",
      timeTableRows: [hki, pasila, tku],
    };
    const late = {
      ...train,
      trainNumber: 950,
      trainCategory: "Commuter",
      commuterLineID: "P",
      timeTableRows: [
        {
          ...hki,
          liveEstimateTime: new Date(
            Date.parse(scheduledTime) + 180000,
          ).toISOString(),
        },
        {
          ...pasila,
          scheduledTime: arrival(7),
          liveEstimateTime: new Date(
            Math.floor(Date.parse(scheduledTime) / 60000) * 60000 + 510000,
          ).toISOString(),
        },
        ...["MYR", "LEN", "HKI"].map((stationShortCode) => ({
          ...tku,
          stationShortCode,
          scheduledTime: arrival(35),
        })),
      ],
    };
    const formation = {
      departureDate,
      trainNumber: 949,
      journeySections: [
        {
          beginTimeTableRow: hki,
          totalLength: 160,
          locomotives: [{ locomotiveType: "Sm3" }],
          wagons: [{ wagonType: "Sm3", salesNumber: 3, catering: true }],
        },
      ],
    };
    let station = 0,
      stock = 0;
    if (!real)
      await page.route("https://rata.digitraffic.fi/**", async (route) => {
        const request = route.request();
        const headers = {
          "access-control-allow-origin": "*",
          "access-control-allow-headers": "Digitraffic-User",
          "access-control-allow-methods": "GET",
        };
        if (request.method() === "OPTIONS")
          return route.fulfill({ status: 204, headers });
        if (request.url().includes("/live-trains/station/HKI?")) {
          station++;
          return route.fulfill({
            json: [
              station === 1
                ? train
                : {
                    ...train,
                    timeTableRows: [
                      { ...hki, commercialTrack: "10" },
                      {
                        ...pasila,
                        commercialTrack: "4",
                        liveEstimateTime: arrival(12),
                      },
                      { ...tku, cancelled: true },
                    ],
                  },
              late,
              { ...train, trainNumber: 951, cancelled: true },
            ],
            headers,
          });
        }
        if (request.url().endsWith("/compositions/" + departureDate + "/949")) {
          stock++;
          return route.fulfill({ json: formation, headers });
        }
        errors.push("Unexpected rail query");
        await route.abort();
      });
    await page.goto(
      (server?.resolvedUrls.local[0] ??
        "https://jussisaurio.github.io/hsl-3d/") + "?station=day",
    );
    await page.click("#search");
    await page.fill("#finder input", "departures");
    await page.waitForSelector("#results .rail-shortcut");
    assert.equal(station, 0);
    await page.click("#results .rail-shortcut");
    await page.waitForSelector(".rb-row");
    if (real) {
      const code = (await page
        .locator('.rb-compare option[value="LEN"]')
        .count())
        ? "LEN"
        : "PSL";
      await page.selectOption(".rb-compare select:first-child", code);
      await page.waitForSelector(".rb-first");
      console.log(
        "Arrival comparison",
        code,
        (await page.innerText(".rb-list")).slice(0, 320),
      );
      await page.locator(".rb-row:not(.rb-cancel)").first().click();
      await page.waitForFunction(() =>
        /Reported formation|unavailable|No formation/i.test(
          document.querySelector(".rb-stock")?.textContent,
        ),
      );
      console.log(
        await page.innerText(".rb-stock"),
        (await page.innerText(".rb-list")).slice(0, 200),
      );
      assert.deepEqual(errors, []);
      await page.screenshot({ path: "/tmp/hki-live.jpg", quality: 95 });
      continue;
    }
    assert.equal(station, 1);
    assert.equal(stock, 0);
    const dest = page.locator(".rb-compare select:first-child");
    const buffer = page.locator(".rb-compare select:last-child");
    await dest.selectOption("PSL");
    assert.equal(
      await page.locator(".rb-row .rb-line").first().innerText(),
      "P",
    );
    assert.match(
      await page.locator(".rb-row").first().innerText(),
      /EST.*Earliest listed/s,
    );
    assert.match(
      await page.locator(".rb-row").nth(1).innerText(),
      /2 min later/,
    );
    assert.equal(await page.locator(".rb-first").count(), 1);
    assert.equal(await page.locator(".rb-row").count(), 3);
    await page.screenshot({
      path: "/tmp/direct-" + engine.name() + width + ".jpg",
    });
    await buffer.selectOption("5");
    assert.equal(await page.locator(".rb-row").count(), 1);
    await buffer.selectOption("10");
    assert.match(await page.innerText(".rb-empty"), /No matches/);
    await buffer.selectOption("0");
    assert.equal(await page.locator(".rb-row").count(), 3);
    assert.equal(station, 1);
    assert.equal(stock, 0);
    await dest.selectOption("");
    assert(await buffer.isHidden());
    const text = await page.innerText(".rb-list");
    for (const copy of ["Turku", "CANCELLED", "Myyrmäki", "EST +3 min"])
      assert.ok(text.includes(copy), copy);
    await page.getByRole("button", { name: "Local", exact: true }).click();
    assert.equal(await page.locator(".rb-row").count(), 1);
    await page
      .locator("#rail-board")
      .getByRole("button", { name: "All", exact: true })
      .click();
    await page.locator(".rb-row").first().click();
    await page.waitForSelector(".rb-strip");
    assert.equal(stock, 1);
    assert.match(await page.innerText(".rb-stock"), /Sm3.*160 m/);
    await dest.selectOption("PSL");
    await page.locator(".rb-row").nth(1).click();
    assert.match(
      await page.innerText(".rb-arrival-track"),
      /Pasila · Arrival track 6/,
    );
    assert.equal(
      await page.locator(".rb-row").nth(1).locator(".rb-track").innerText(),
      "8",
    );
    await page.waitForSelector(".rb-strip");
    await page.screenshot({
      path: "/tmp/hki-" + engine.name() + width + ".jpg",
      quality: 95,
    });
    assert.ok(
      await page
        .locator(".rb-list")
        .evaluate((node) => node.scrollWidth <= node.clientWidth + 1),
    );
    assert.equal(
      await page.locator(".rb-selected .rb-stop").innerText(),
      "Pasila ›",
    );
    assert.match(await page.innerText(".rb-calls"), /Turku/);
    const refresh = async () => {
      await page.evaluate(() => {
        window.railOffset += 36000;
        document.dispatchEvent(new Event("visibilitychange"));
      });
      await page.waitForFunction(() =>
        document
          .querySelector(".rb-row[aria-expanded=true]")
          ?.innerText.includes("Departure track 8 → 10"),
      );
      await page.waitForSelector(".rb-strip");
    };
    await refresh();
    assert.match(await page.innerText(".rb-selected"), /EST.*Pasila.*6 → 4/s);
    assert.match(await page.innerText(".rb-calls"), /Cancelled.*Turku/s);
    assert.match(await page.innerText(".rb-train"), /View track 10/);
    assert.equal(station, 2);
    assert.ok(
      await page
        .locator(".rb-list")
        .evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
    );
    await page.screenshot({
      path: "/tmp/rail-change-" + engine.name() + width + ".jpg",
      quality: 95,
    });
    await page.locator("button.rb-call").filter({ hasText: "Turku" }).click();
    assert.equal(await dest.inputValue(), "TKU");
    assert.equal(await page.locator(".rb-first").count(), 0);
    assert.match(await page.innerText(".rb-list"), /Stop cancelled/);
    assert.equal(station, 2);
    await page.keyboard.press("Escape");
    await page.waitForSelector("#rail-board", { state: "detached" });
    await page.click("#results .rail-shortcut");
    await page.locator(".rb-row").first().click();
    await page.click(".rb-train button");
    await page.waitForSelector("#station-board");
    await page.click("#station-board");
    await page.waitForSelector(".rb-row");
    await page.click(".rb-head button");
    assert.equal(station, 2);
    assert.equal(stock, 1);
    assert.deepEqual(errors, []);
    console.log(
      engine.name(),
      width,
      "arrivals, departure margin, composition, tracks and cache OK",
    );
    await page.close();
  }
} finally {
  await browser.close();
  await server?.close();
}
