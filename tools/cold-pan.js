// Run each camera twice in a fresh Chrome context, sharing HTTP and SW caches.
import { chromium } from "playwright";
const root = process.argv[2] || "https://jussisaurio.github.io/hsl-3d/";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const query of ["", "?district=day&view=wood"]) {
    const ctx = await browser.newContext({
      viewport: { width: 1512, height: 945 },
      deviceScaleFactor: 2,
    });
    for (const visit of ["cold", "repeat"]) {
      const page = await ctx.newPage();
      const dev = await ctx.newCDPSession(page);
      await page.addInitScript(() => {
        performance.setResourceTimingBufferSize(4000);
        const frames = [],
          events = [];
        window.report = { frames, events };
        new PerformanceObserver((list) => {
          for (const t of list.getEntries())
            events.push([t.startTime, "task", Math.round(t.duration)]);
        }).observe({ type: "longtask" });
        const gl = WebGL2RenderingContext.prototype;
        for (const k of [
          "texSubImage2D",
          "texImage2D",
          "generateMipmap",
          "linkProgram",
          "bufferData",
          "getProgramParameter",
          "drawElements",
        ]) {
          const fn = gl[k];
          gl[k] = function (...args) {
            const t = performance.now(),
              v = fn.apply(this, args),
              ms = performance.now() - t;
            if (ms > 1) events.push([t, k, +ms.toFixed(1), args.at(-1)?.width]);
            return v;
          };
        }
        requestAnimationFrame(function tick(t) {
          frames.push([t, performance.now()]);
          requestAnimationFrame(tick);
        });
      });
      await page.goto(root + query, { waitUntil: "domcontentloaded" });
      await page.waitForSelector("#city", { timeout: 20000 });
      await page.waitForTimeout(1000);
      const start = await page.evaluate(() => performance.now());
      for (const [x, y] of [
        [15, 4],
        [0, -4],
        [-15, -4],
        [0, 4],
      ]) {
        for (let i = 0; i < 55; i++) {
          await dev.send("Input.dispatchMouseEvent", {
            type: "mouseWheel",
            x: 750,
            y: 470,
            deltaX: x,
            deltaY: y,
            modifiers: x ? 0 : 2,
          });
          await page.waitForTimeout(13);
        }
      }
      await page.waitForTimeout(1800);
      const results = await page.evaluate((start) => {
        const { events, frames } = window.report;
        const res = performance
          .getEntriesByType("resource")
          .filter((r) => r.name.includes("/hsl-3d/"));
        const gaps = frames
          .slice(1)
          .map(([t, now], i) => [
            Math.round(t - frames[i][0]),
            Math.round(frames[i][0]),
            events
              .filter((e) => e[0] >= frames[i][0] && e[0] < now)
              .map((e) => e.slice(1).join("/"))
              .slice(0, 5),
          ])
          .sort((a, b) => b[0] - a[0]);
        const active = gaps.filter((g) => g[1] >= start);
        return {
          start: Math.round(start),
          bytes: res.reduce((n, r) => n + r.transferSize, 0),
          resources: res.length,
          frames: active.length,
          late: active.filter((g) => g[0] > 25).length,
          worst: active.slice(0, 4),
          startup: gaps.filter((g) => g[1] < start).slice(0, 3),
          long: events.filter((e) => e[1] === "task").length,
        };
      }, start);
      console.log(query, visit, JSON.stringify(results));
      await page.close();
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}
