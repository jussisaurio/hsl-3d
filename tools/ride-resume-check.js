import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";

const site = await preview({ preview: { host: "127.0.0.1", port: 4199 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => {
    console.error(e);
    errors.push(e.message);
  });
  page.setDefaultTimeout(12000);
  await page.addInitScript(() => {
    const Worker = window.Worker;
    const clock = Date.now;
    window.elapsed = 0;
    Date.now = () => clock() + window.elapsed;
    window.Worker = class extends EventTarget {
      constructor(url, options) {
        if (!String(url).includes("hfp.worker"))
          return new Worker(url, options);
        super();
        if (!window.failedStart) {
          window.failedStart = true;
          throw Error("Injected live worker startup failure");
        }
        window.hfp = this;
      }
      // The operator view subscribes to the same worker as the fleet.
      postMessage(request) {
        this.radio = request;
        if (request)
          queueMicrotask(() =>
            this.onmessage?.({
              data: { token: request.token, status: "listening" },
            }),
          );
      }
      terminate() {
        window.hfp = null;
      }
    };
    window.report = (bus = true, line = "67") => {
      const t = Date.now() / 1000 - 4.1;
      const data = [1, 2, 3].map((i) => [
        t,
        "bus",
        "parked-" + i,
        "42",
        "Kamppi",
        60.17,
        24.931 + i * 0.001,
        10,
        0,
        0,
      ]);
      if (bus)
        data.push([
          t,
          "bus",
          "resume-bus",
          line,
          "Torpparinmäki",
          60.171,
          24.94,
          15,
          7,
          0,
        ]);
      window.hfp.onmessage({ data });
    };
  });
  await page.goto(site.resolvedUrls.local[0] + "?station=day");
  // The replay must be usable while the first live worker is unavailable.
  await page.waitForFunction(() =>
    window.failedStart && !window.hfp &&
    document.querySelector("#status").textContent === "Replay" &&
    document.querySelector("time").textContent.includes(":")
  );
  console.log("Replay available before live worker retry");
  await page.waitForFunction(() => window.hfp?.onmessage, null, {timeout: 20000});
  await page.evaluate(() => window.report());
  await page.waitForFunction(
    () => document.querySelector("#status").textContent === "Live",
  );
  await page.keyboard.press("r");
  await page.waitForFunction(() => document.body.classList.contains("chasing"));
  // Unlocking leaves the inspection open. The rest of the city stays
  // live while this bus alone stops reporting inside the draw window.
  await page.click("#follow");
  await page.evaluate(() => {
    window.elapsed += 15000;
    window.report(false);
  });
  await page.waitForSelector("#info #seat:disabled");
  assert.equal(await page.textContent("#status"), "Live");
  assert.equal(await page.textContent(".timing strong"), "Last known position");
  assert(await page.isDisabled("#follow"));
  assert(await page.isDisabled("#telemetry .speed-history"));
  await page.evaluate(() => window.report());
  await page.waitForSelector("#info #seat:enabled");
  assert(await page.isEnabled("#follow"));
  await page.click("#seat");
  await page.click("#operator");
  console.log("Stale inspection blocked entry and recovered on the next fix");
  const state = () =>
    page.evaluate(() => [
      document.body.classList.contains("chasing"),
      document.querySelector("#line").dataset.id,
      document.querySelector("#status").textContent,
    ]);
  await page.waitForFunction(() => window.hfp?.radio?.id === "resume-bus");
  await page.keyboard.press("h");
  const folded = page.locator("#info.ride-mini");
  await folded.waitFor();
  console.log("before", await state());
  // Playwright forces page focus even in background tabs. Exercise the
  // visibility handlers explicitly. Time, worker expiry and rendering are real.
  const visibility = (hidden) =>
    page.evaluate((hidden) => {
      Object.defineProperty(document, "hidden", {
        value: hidden,
        configurable: true,
      });
      document.dispatchEvent(new Event("visibilitychange"));
    }, hidden);
  await visibility(true);
  await page.waitForTimeout(22500);
  assert(
    await page.evaluate(() => window.hfp === null),
    "background subscription did not stop",
  );
  await visibility(false);
  await page.waitForTimeout(500);
  console.log("resumed", await state());
  assert.deepEqual(await state(), [true, "resume-bus", "Reconnecting"]);
  // Simulate enough time for the worker to prune the old stream.
  await page.evaluate(() => (window.elapsed += 180000));
  await page.evaluate(() => window.report(false));
  await page.waitForTimeout(400);
  assert.equal(await folded.count(), 1);
  console.log("other services", await state());
  assert.deepEqual(await state(), [true, "resume-bus", "Reconnecting"]);
  assert.equal(
    await page.locator(".timing strong").textContent(),
    "Last known position",
  );
  await page.evaluate(() => window.report());
  await page.waitForTimeout(950);
  await page.waitForFunction(() => window.hfp?.radio?.id === "resume-bus");
  assert.equal(await folded.count(), 1);
  console.log("reconnected", await state());
  assert.deepEqual(await state(), [true, "resume-bus", "Live"]);
  assert.equal(
    await page.locator("#operator").getAttribute("aria-pressed"),
    "true",
  );
  await page.evaluate(() => {
    window.elapsed += 180000;
    window.report(false);
  });
  await page.waitForFunction(
    () => document.querySelector("#status").textContent === "Reconnecting",
  );
  await page.keyboard.press("Escape");
  await page.evaluate(() => window.report());
  await page.waitForTimeout(700);
  assert(!(await state())[0], "Explicit exit undone");
  assert(await page.locator("#info").isHidden());
  console.log("Explicit exit retained");
  await page.keyboard.press("r");
  await page.waitForFunction(() => document.body.classList.contains("chasing"));
  await page.evaluate(() => {
    window.elapsed += 180000;
    window.report(false);
  });
  await page.waitForFunction(
    () => document.querySelector("#status").textContent === "Reconnecting",
  );
  await page.waitForTimeout(61000);
  assert(!(await state())[0], "Ride held after timeout");
  console.log("Expired ride released");
  await page.goto(site.resolvedUrls.local[0] + "?ride=bus&view=passenger");
  await page.waitForFunction(
    () =>
      document.body.classList.contains("chasing") &&
      document.querySelector("time").textContent,
  );
  await page.waitForTimeout(1600);
  const clock = () =>
    page.evaluate(() =>
      document
        .querySelector("time")
        .textContent.split(":")
        .reduce((n, d) => 60 * n + Number(d), 0),
    );
  const recorded = await state();
  const start = await clock();
  await visibility(true);
  await page.waitForTimeout(5500);
  await visibility(false);
  await page.waitForTimeout(900);
  const delta = (await clock()) - start;
  console.log("Recorded seconds advanced across suspension", delta);
  assert(delta >= 0 && delta <= 2);
  assert.deepEqual(await state(), recorded);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  site.httpServer.close();
}
