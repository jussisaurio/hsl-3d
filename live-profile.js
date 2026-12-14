import assert from "node:assert/strict";
import { chromium } from "playwright";
import { preview } from "vite";
const site = await preview({ preview: { host: "127.0.0.1", port: 4199 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const online of [true, false]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1.5,
    });
    if (!online)
      await page.addInitScript(() => {
        globalThis.__HSL_REPLAY__ = true;
      });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 200));
    });
    await page.addInitScript(() => {
      window.reports = 0;
      window.batches = 0;
      window.Worker = class extends Worker {
        constructor(url, options) {
          super(url, options);
          if (String(url).includes("hfp.worker"))
            this.addEventListener("message", (e) => {
              window.reports += e.data.length;
              window.batches++;
            });
        }
      };
    });
    const load = () => page.evaluate(() => [window.reports, window.batches]);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Performance.enable");
    await page.goto(site.resolvedUrls.local[0]);
    await page.waitForTimeout(11000);
    console.log(
      "feed",
      await page.locator("#status").textContent(),
      await page.locator("nav button").first().innerText(),
    );
    assert.deepEqual(errors, []);
    assert.equal(
      await page.locator("#status").textContent(),
      online ? "Live" : "Replay",
    );
    const snapshot = async () =>
      Object.fromEntries(
        (await cdp.send("Performance.getMetrics")).metrics.map((m) => [
          m.name,
          m.value,
        ]),
      );
    for (const mode of ["idle", "noDraw"]) {
      if (mode === "noDraw") {
        await page.evaluate(() =>
          Object.defineProperty(document, "hidden", {
            get: () => true,
            configurable: true,
          }),
        );
      }
      const a = await snapshot(),
        [count, n] = await load();
      await page.waitForTimeout(6000);
      const b = await snapshot();
      const elapsed = b.Timestamp - a.Timestamp;
      const [reports, batches] = await load();
      console.log(
        mode,
        Math.round((reports - count) / elapsed),
        "reports/s",
        Math.round((batches - n) / elapsed),
        "batches/s",
        Object.fromEntries(
          [
            "TaskDuration",
            "ScriptDuration",
            "LayoutDuration",
            "RecalcStyleDuration",
          ].map((k) => [k, +(((b[k] - a[k]) * 1000) / elapsed).toFixed(2)]),
        ),
      );
    }
    if (online) {
      await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
      const [a] = await load();
      await page.waitForTimeout(500);
      assert.equal((await load())[0], a);
      await page.evaluate(() => {
        delete document.hidden;
        window.dispatchEvent(new Event("pageshow"));
      });
      await page.waitForFunction((count) => window.reports > count, a);
      console.log("feed stopped and resumed");
    }
    await page.close();
  }
} finally {
  await browser.close();
  site.httpServer.close();
}
