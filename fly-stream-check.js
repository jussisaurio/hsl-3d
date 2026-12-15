// Dev-only fixture. Place the eye once above the west end of the station
// sweep, then leave all movement and page decisions to the running app.
import { createServer } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const site = await createServer({
  server: { host: "127.0.0.1", port: 4197, hmr: false },
  plugins: [
    {
      name: "fly-stream",
      enforce: "pre",
      transform(src, id) {
        if (id.endsWith("/main.js")) {
          assert(src.includes("if (flyingFree) positionFly();"));
          return src.replace(
            "if (flyingFree) positionFly();",
            `
          if(flyingFree){
            if (!window.started) {
              window.started=true;
              eye.set(15,86,405);
              yaw=-Math.PI/2;
              el=0;
              altitudeScale=.8;
            }
            positionFly();
            window.distance=eye.x;
          }
        `,
          );
        }
        if (id.endsWith("/city-detail.js")) {
          assert(src.includes("ahead.take(page)"));
          return src
            .replace(
              "const task = ahead.take(page);",
              `
          const task = ahead.take(page);
          if(window.started)window.events.push(["demand",page.key,performance.now(),!!task]);
        `,
            )
            .replace(
              "function readPair(page, state, signal) {",
              `$&
          if(signal && window.started)window.events.push(["early",page.key,performance.now()]);
        `,
            )
            .replace(
              "ahead.update(now,",
              `if(window.started)window.scans[Number(ranked)]++;
          ahead.update(now,`,
            );
        }
      },
    },
  ],
});
await site.listen();
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    window.__HSL_REPLAY__ = true;
    window.events = [];
    window.scans = [0, 0];
    Object.defineProperty(navigator, "connection", {
      value: { effectiveType: "4g", downlink: 10 },
    });
  });
  await page.goto(site.resolvedUrls.local[0] + "?station=day&view=junction");
  await page.waitForFunction(() => performance.now() > 6500);
  await page.click("#mode-fly");
  await page.waitForTimeout(1700);
  await page.keyboard.down("w");
  await page.waitForFunction(() => window.distance > 1000);
  await page.keyboard.up("w");
  const { events, scans } = await page.evaluate(() => ({
    events: window.events,
    scans: window.scans,
  }));
  const early = events.filter((e) => e[0] === "early");
  const adopted = events.filter((e) => e[3]);
  const lead = adopted.map(([, key, t]) =>
    Math.round(t - early.findLast((e) => e[1] === key && e[2] <= t)?.[2]),
  );
  console.log({
    scans,
    requests: early.length,
    adopted: adopted.length,
    lead,
    errors,
  });
  assert.deepEqual(errors, []);
  assert(scans[0] >= 15 && scans[1] >= 15);
  assert(adopted.length > 0 && lead.every((n) => n > 0));
} finally {
  await browser?.close();
  await site.close();
}
