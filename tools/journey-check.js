import { createServer } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const server = live
  ? null
  : await createServer({
      server: { port: 5198, host: "127.0.0.1" },
    });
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
      const root =
        server?.resolvedUrls.local[0] ??
        "https://jussisaurio.github.io/hsl-3d/";
      p.setDefaultTimeout(20000);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      let requests = 0;
      p.on("request", (r) => {
        if (r.method() === "POST" && r.url().includes("/api/journey"))
          requests++;
        assert(!r.url().includes("api.digitransit.fi"));
      });
      if (!process.argv.includes("--fixture")) await checkLiveJourney();
      async function checkLiveJourney() {
        await p.goto(root + "?stop=H0070");
        await p.click("#stop-watch .plan-journey");
        const destination = p.locator("#journey input").last();
        const suggestions = p.locator("#journey .matches button");
        await destination.fill("Pasila");
        assert((await suggestions.count()) > 1);
        await destination.press("ArrowDown");
        await p.keyboard.press("ArrowDown");
        assert(
          await suggestions
            .nth(1)
            .evaluate((el) => el === document.activeElement),
        );
        await p.keyboard.press("Escape");
        assert.equal(await suggestions.count(), 0);
        assert(
          await destination.evaluate((el) => el === document.activeElement),
        );
        await destination.fill("Pasila");
        await destination.press("ArrowUp");
        assert(
          await suggestions
            .last()
            .evaluate((el) => el === document.activeElement),
        );
        await p.keyboard.press("ArrowUp");
        const choice = await p.evaluate(() => {
          const [name, code, , track] =
            document.activeElement.innerText.split(" · ");
          return [name, code, track].filter(Boolean).join(" · ");
        });
        await p.keyboard.press("Enter");
        assert.equal(await destination.inputValue(), choice);
        await destination.fill("H0072");
        await p.locator("#journey input").first().focus();
        assert.equal(await suggestions.count(), 0);
        await destination.fill("H0072");
        await p.click("#journey .matches button");
        const swap = p.locator("#journey [aria-label='Swap stops']");
        await swap.click();
        assert.match(
          await p.locator("#journey input").first().inputValue(),
          /H0072/,
        );
        await swap.click();
        assert.equal(requests, 0);
        await p.click("#journey [type=submit]");
        await p.waitForFunction(
          () => !document.querySelector("#journey [type=submit]").disabled,
        );
        console.log(engine.name(), await p.innerText("#journey"));
        assert.equal(requests, 1);
        assert((await p.locator("#journey details").count()) > 0);
        assert(
          await p
            .locator("#journey")
            .evaluate((el) => el.scrollWidth <= el.clientWidth),
        );
        assert(
          await p.locator("#journey").evaluate((el) => {
            const box = (q) => el.querySelector(q).getBoundingClientRect();
            return (
              box(".journey-title").bottom <= box("form").top &&
              box("summary").top >= box("small").bottom &&
              box("summary").bottom <= el.getBoundingClientRect().bottom
            );
          }),
        );
        const checkLive = p
          .locator("#journey details[open] .journey-stops button")
          .filter({ hasText: "Check departure" })
          .first();
        await checkLive.click();
        const liveReading = p
          .locator("#journey details[open] .journey-check")
          .first();
        await p.waitForFunction(() =>
          document
            .querySelector("#journey details[open] .journey-check")
            .textContent.includes("Stop board ·"),
        );
        console.log("Exact departure check", await liveReading.innerText());
        await p.screenshot({ path: "/tmp/plan-" + engine.name() + ".jpg" });
        const itineraryText = () =>
          p.locator("#journey").evaluate((el) => {
            const copy = el.cloneNode(true);
            copy
              .querySelectorAll(".journey-elapsed")
              .forEach((flag) => flag.remove());
            return copy.textContent;
          });
        const original = await itineraryText();
        for (const role of ["Board", "Exit"]) {
          const target = p
            .locator("#journey details[open] button")
            .filter({ hasText: role })
            .first();
          const code = (await target.innerText()).split(" · ")[1];
          await target.click();
          await p.waitForSelector("#journey", { state: "detached" });
          await p.waitForSelector("#stop-watch");
          assert((await p.innerText("#stop-watch .pole-tools")).includes(code));
          if (role === "Board") {
            await p.waitForSelector("#stop-watch .clear-line");
            assert.match(
              await p.innerText(".next-departures"),
              /Planned \d\d:\d\d/,
            );
            console.log("Board", await p.innerText("#stop-watch"));
            await p.screenshot({
              path: "/tmp/boarding-" + engine.name() + ".jpg",
            });
          } else {
            assert(await p.isHidden("#stop-watch .clear-line"));
          }
          await p.click("#stop-watch .resume-journey");
          assert.equal(await itineraryText(), original);
          assert.equal(requests, 1);
        }
      }
      // The requested departure is not the first one on its line. Simulate
      // updated predictions, cancellation and finally removal from the board.
      await p.addInitScript(() => {
        const fetch = window.fetch;
        const now = Date.now,
          base = Math.floor(now() / 1000);
        let offset = 0;
        Date.now = () => now() + offset;
        window.advanceBoard = () => {
          offset += 41000;
          document.dispatchEvent(new Event("visibilitychange"));
        };
        const iso = (seconds) =>
          new Date((base + seconds) * 1000).toISOString();
        window.fetch = (url, opts) => {
          const path = new URL(url, location.href).pathname;
          if (path.endsWith("/api/journey")) {
            window.plans = (window.plans || 0) + 1;
            return Promise.resolve(
              Response.json([
                {
                  duration: 840,
                  legs: [
                    {
                      mode: "RAIL",
                      trip: { gtfsId: "HSL:train" },
                      route: { shortName: "K" },
                      headsign: "Kerava",
                      start: { scheduledTime: iso(600) },
                      end: { scheduledTime: iso(1020) },
                      from: {
                        name: "Helsinki",
                        stop: { gtfsId: "HSL:1020503" },
                      },
                      to: { name: "Käpylä", stop: { gtfsId: "HSL:1250501" } },
                    },
                    {
                      mode: "WALK",
                      distance: 90,
                      start: { scheduledTime: iso(1020) },
                      end: { scheduledTime: iso(1080) },
                      from: { name: "Käpylä" },
                      to: { name: "Käpylä" },
                    },
                    {
                      mode: "BUS",
                      trip: { gtfsId: "HSL:bus" },
                      route: { shortName: "55" },
                      start: { scheduledTime: iso(1200) },
                      end: { scheduledTime: iso(1440) },
                      from: { name: "Käpylä", stop: { gtfsId: "HSL:1250501" } },
                      to: { name: "Terminus" },
                    },
                  ],
                },
                {
                  duration: 300,
                  legs: [
                    {
                      mode: "RAIL",
                      start: { scheduledTime: iso(800) },
                      end: { scheduledTime: iso(1100) },
                      from: { name: "Helsinki" },
                      to: { name: "Käpylä" },
                    },
                  ],
                },
              ]),
            );
          }
          if (path.endsWith("/api/departures")) {
            if (Number(opts.body) === 1250501) {
              window.checkedBus = (window.checkedBus || 0) + 1;
              if (window.checkedBus === 4)
                return Promise.resolve(new Response(null, { status: 503 }));
              return Promise.resolve(
                Response.json({
                  time: Date.now() - (window.checkedBus === 3 ? 60000 : 0),
                  rows: [
                    {
                      tripId: "HSL:other",
                      scheduledAt: base + 1200,
                      cancelled: true,
                    },
                    {
                      tripId: "HSL:bus",
                      scheduledAt: base + 1200,
                      at: base + 1050,
                      live: true,
                      cancelled: window.checkedBus === 2,
                    },
                  ],
                }),
              );
            }
            const rows = [300, 600, 900].map((seconds) => ({
              line: "K",
              tripId: "HSL:train",
              to: "Kerava",
              live: true,
              scheduledAt: base + seconds,
              at: base + seconds + (seconds === 600 ? (offset ? 180 : 60) : 0),
              cancelled: seconds === 600 && offset === 82000,
            }));
            if (offset >= 123000) rows.splice(1, 1);
            return Promise.resolve(
              Response.json({ code: "H0070", time: Date.now(), rows }),
            );
          }
          return fetch(url, opts);
        };
      });
      await p.goto(root + "?stop=H0070");
      await p.click("#stop-watch .plan-journey");
      await p.fill("#journey label:nth-of-type(2) input", "H0072");
      await p.click("#journey .matches button");
      await p.click("#journey [type=submit]");
      assert.equal(
        await p.innerText(".journey-margin"),
        "2 min to spare after walking",
      );
      assert.match(
        await p
          .locator("#journey .options > details > summary")
          .last()
          .innerText(),
        /RAIL/,
      );
      const check = p
        .locator("details[open] .journey-ride")
        .last()
        .getByRole("button", { name: "Check departure" });
      const reading = p.locator(".journey-check").last();
      assert.equal(await p.evaluate(() => window.checkedBus), undefined);
      await check.click();
      await reading
        .filter({ hasText: "Transfer no longer fits after walking" })
        .waitFor();
      assert.match(await reading.innerText(), /2 min 30 s earlier/);
      assert.match(await p.innerText(".journey-elapsed"), /Transfer to 55/);
      assert(await p.isHidden(".journey-margin"));
      await check.click();
      await reading.filter({ hasText: "Departure cancelled" }).waitFor();
      assert.equal(await p.innerText(".journey-elapsed"), "55 cancelled");
      const alternative = p.getByRole("button", { name: "Find alternatives" });
      assert(await alternative.isVisible());
      assert(
        await p
          .locator("#journey")
          .evaluate((el) => el.scrollWidth <= el.clientWidth),
      );
      assert(await p.isHidden(".journey-margin"));
      assert(
        await reading.evaluate(
          (el) =>
            el.getBoundingClientRect().bottom <=
            el.closest("dialog").getBoundingClientRect().bottom + 1,
        ),
      );
      await p.screenshot({
        path: "/tmp/check-departure-" + engine.name() + ".png",
      });
      for (const [reason, feedback] of [
        ["older estimate", "Older report ignored"],
        ["failed request", "Board unavailable"],
      ]) {
        await check.click();
        await reading.filter({ hasText: feedback }).waitFor();
        assert.equal(
          await p.innerText(".journey-elapsed"),
          "55 cancelled",
          reason,
        );
        assert.match(await reading.innerText(), /Departure cancelled/);
        assert(await alternative.isVisible());
        assert(await p.isHidden(".journey-margin"));
      }
      await p.click(".journey-stops button");
      const board = p.locator(".next-departures");
      await board.locator("[aria-pressed=true]").waitFor();
      assert.match(await board.innerText(), /11 min/);
      await p.click("#stop-watch .pole");
      await board.locator("[aria-pressed=true]").waitFor();
      assert.match(await board.innerText(), /11 min/);
      for (const match of [
        /13 min/,
        /Cancelled/,
        /Planned departure not on this board/,
      ]) {
        await p.evaluate(() => window.advanceBoard());
        await p.waitForFunction(
          (text) =>
            document.querySelector(".next-departures").innerText.includes(text),
          match.source,
        );
        assert.equal(
          await board.locator("button").count(),
          match.source.startsWith("Planned") ? 0 : 1,
        );
      }
      await p.click(".clear-line");
      assert.equal(await board.locator("[data-watch-line]").count(), 2);
      const beforeReturn = requests;
      await p.evaluate(() => {
        for (let i = 0; i < 11; i++) window.advanceBoard();
      });
      await p.click("#stop-watch .resume-journey");
      assert.match(await reading.innerText(), /expired/);
      assert(await p.isHidden(".journey-elapsed"));
      await p.evaluate(() => window.advanceBoard());
      assert.equal(
        await p.innerText(".journey-elapsed"),
        "Boarding time passed",
      );
      assert.equal(requests, beforeReturn);
      await p.screenshot({ path: "/tmp/transfer-" + engine.name() + ".jpg" });
      console.log(
        engine.name(),
        "Kept the planned service across delay, cancellation and removal.",
      );
      assert(!(await alternative.isVisible()));
      await check.click();
      await alternative.click();
      await p.locator(".journey-margin").waitFor();
      assert.equal(await p.evaluate(() => window.plans), 2);
      assert.equal(
        await p.locator("#journey").evaluate((el) => el.scrollTop),
        0,
      );
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
