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
          return src + `
          const resolveFlight = flyCamera.resolve.bind(flyCamera);
          flyCamera.resolve = (previous, heading, elevation) => {
            yaw = heading;
            el = elevation;
            const {eye}=flyCamera;
            if (window.dive) {
              const [tx,tz,heading,pitch]=window.dive;
              window.dive=null;
              yaw=heading;
              el=pitch;
              flyCamera.altitudeScale=Math.sin(el);
              const reach=290*Math.cos(el);
              eye.x=tx+Math.sin(yaw)*reach;
              eye.z=tz+Math.cos(yaw)*reach;
              eye.y=freeCameraGround(eye.x,eye.z)+290*flyCamera.altitudeScale;
              window.started=true;
            } else if (!window.started) {
              window.started=true;
              Object.assign(eye,{x:15,y:86,z:405});
              yaw=-Math.PI/2;
              el=0;
              flyCamera.altitudeScale=.8;
            }
            const focus = resolveFlight(previous, yaw, el);
            window.distance = eye.x;
            window.range = focus.distance;
            return focus;
          };
        `;
        }
        if (id.endsWith("/city-detail.js")) {
          // Observe the actual scheduler interface without matching call-site text.
          return src + `
          const takePage = ahead.take.bind(ahead);
          ahead.take = page => {
            const task = takePage(page);
            if (window.started) window.events.push(["demand", page.key, performance.now(), !!task]);
            return task;
          };
          const updateAhead = ahead.update.bind(ahead);
          ahead.update = (now, state, page, read, ...rest) => {
            if (window.started) window.scans[Number(ranked)]++;
            return updateAhead(now, state, page, (page, state, signal) => {
              if (signal && window.started)
                window.events.push(["early",page.key,performance.now(),false,!!future?.distance]);
              return read(page,state,signal);
            }, ...rest);
          };
        `;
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
  const dives = process.argv.includes("--dives");
  if (dives) {
    await page.evaluate(() => (window.dive = [150, 430, Math.PI, 0.85]));
  }
  await page.click("#mode-fly");
  if (dives) {
    for (const pose of [
      null,
      [915, 314, 0, 0.85],
      [220, 520, -Math.PI / 2, 0.55],
      [150, 430, 0, 0.55],
      [915, 314, -Math.PI / 2, 0.55],
      [220, 520, Math.PI / 2, 0.85],
    ]) {
      if (pose) await page.evaluate((p) => (window.dive = p), pose);
      await page.waitForTimeout(2000);
      await page.keyboard.down("w");
      await page.waitForFunction(() => window.range < 90);
      await page.keyboard.up("w");
      await page.waitForTimeout(850);
    }
  } else {
    await page.waitForTimeout(1700);
    await page.keyboard.down("w");
    await page.waitForFunction(() => window.distance > 1000);
    await page.keyboard.up("w");
  }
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
    dives: early.filter((e) => e[4]).length,
    adopted: adopted.length,
    lead,
    errors,
  });
  if (dives)
    assert(
      early.some(
        (e) => e[4] && adopted.some((a) => a[1] === e[1] && a[2] > e[2]),
      ),
    );
  assert.deepEqual(errors, []);
  if (dives) assert(scans[0] >= 15 && scans[1] >= 15);
  else
    assert(
      scans[1] >= 40,
      "Expected faster page checks during sustained flight",
    );
  assert(adopted.length > 0 && lead.every((n) => n > 0));
} finally {
  await browser?.close();
  await site.close();
}
