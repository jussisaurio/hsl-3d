import assert from "node:assert/strict";
import { chromium } from "playwright";
import { preview } from "vite";
const server = await preview({ preview: { port: 4188 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const mode of process.argv.slice(2)) {
    const small = mode.includes("phone"),
      slow = small || mode.includes("slow");
    const page = await browser.newPage({
      viewport: small
        ? { width: 390, height: 844 }
        : { width: 1512, height: 945 },
      deviceScaleFactor: 2,
      hasTouch: small,
    });
    const c = await page.context().newCDPSession(page);
    if (slow) {
      await c.send("Emulation.setHardwareConcurrencyOverride", {
        hardwareConcurrency: 4,
      });
      await c.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    }
    await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (
        /Shader Error|VALIDATE_STATUS|WebGL: INVALID|Tile unavailable|Environmental sound unavailable/.test(
          m.text(),
        )
      )
        errors.push(m.text().slice(0, 200));
    });
    if (mode.includes("peak"))
      await page.addInitScript(() => {
        // Change Helsinki wall time without replacing the browser's real
        // animation clock or its resource timing entries.
        const delta = Date.parse("2026-02-02T06:00:00Z") - Date.now();
        const now = Date.now;
        Date.now = () => now() + delta;
      });
    await page.addInitScript(() => {
      // Only count callbacks that issued commands to the city canvas.
      // Ignore UI rAF, workers delivering pages, and repeated shadow passes.
      const rows = (window.rows = []),
        raf = window.requestAnimationFrame;
      const gl = WebGL2RenderingContext.prototype,
        clear = gl.clear;
      let submitted = false;
      gl.clear = function (...args) {
        submitted = true;
        return clear.apply(this, args);
      };
      window.requestAnimationFrame = function (f) {
        return raf(function (t) {
          submitted = false;
          const start = performance.now();
          f(t);
          if (submitted && rows.at(-1)?.[0] !== t) {
            rows.push([
              t,
              performance.now() - start,
              document.querySelector("#city").width,
            ]);
          }
        });
      };
    });
    await page.goto(
      server.resolvedUrls.local[0] +
        "?flyover=" +
        (mode.includes("night") ? "night" : "day"),
    );
    if (mode.includes("sound")) await page.click("#ambience");
    await page.waitForTimeout(3000);
    if (mode.includes("pan")) {
      await page.click("#home");
      await page.mouse.move(600, 400);
      await page.mouse.down();
      for (let i = 0; i < 500; i++)
        await page.mouse.move(
          600 + 300 * Math.sin(i / 50),
          400 + 120 * Math.sin(i / 30),
        );
      await page.mouse.up();
    } else
      await page.waitForTimeout(
        Number(process.env.SECONDS_TO_TEST || 18) * 1000,
      );
    const rows = await page.evaluate(() => window.rows);
    assert.deepEqual(errors, []);
    if (mode.includes("sound"))
      assert.equal(
        await page.getAttribute("#ambience", "aria-pressed"),
        "true",
      );
    assert.ok(rows.length > 60, "Missing WebGL frame submissions");
    for (const start of [0, 3000]) {
      const list = rows
        .slice(1)
        .map(([time, cpu, width], i) => [
          Math.round(time - rows[i][0]),
          Math.round(time),
          Math.round(rows[i][1]),
          width,
        ])
        .filter((a) => a[1] >= start && (start || a[1] < 3000))
        .sort((a, b) => b[0] - a[0]);
      console.log(
        mode,
        start,
        "n",
        list.length,
        "missed",
        list.filter((a) => a[0] > 25).length,
        "p99",
        list[Math.floor(list.length * 0.01)],
        "p95",
        list[Math.floor(list.length * 0.05)],
        "worst",
        JSON.stringify(list.slice(0, 6)),
        "cpu95",
        list.sort((a, b) => b[2] - a[2])[Math.floor(list.length * 0.05)],
      );
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
