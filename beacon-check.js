import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({ preview: { port: 4188 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1400, height: 900 },
  });
  await page.routeWebSocket("wss://mqtt.hsl.fi/**", (socket) => socket.close());
  await page.addInitScript(() => {
    const gl = WebGL2RenderingContext.prototype,
      get = gl.getUniformLocation,
      write = gl.uniform1f;
    const locs = new WeakSet();
    window.changes = [];
    gl.getUniformLocation = function (p, name) {
      const loc = get.call(this, p, name);
      if (loc && name === "lamp") locs.add(loc);
      return loc;
    };
    gl.uniform1f = function (loc, v) {
      if (locs.has(loc) && window.changes.at(-1)?.[0] !== v)
        window.changes.push([v, performance.now()]);
      return write.call(this, loc, v);
    };
  });
  await page.goto(server.resolvedUrls.local[0] + "?district=night&view=beacon");
  await page.waitForTimeout(5400);
  await page.waitForFunction(() => window.changes.at(-1)?.[0] === 0);
  await page.screenshot({ path: "/tmp/lantern-dark.png" });
  await page.waitForFunction(() => window.changes.at(-1)?.[0] === 1);
  await page.screenshot({ path: "/tmp/lantern-flash.png" });
  await page.waitForFunction(
    () => window.changes.filter(([v]) => v).length >= 6,
    null,
    { timeout: 27000 },
  );
  const changes = await page.evaluate(() => window.changes);
  const start = changes.findIndex(([v]) => !v);
  const rises = changes
    .slice(start)
    .filter(([v]) => v)
    .map(([, t]) => t);
  const cycles = rises.slice(-5);
  assert.equal(cycles.length, 5);
  const periods = cycles.slice(1).map((t, i) => Math.round(t - cycles[i]));
  console.log("Lamp intervals (ms)", periods);
  assert(Math.abs(cycles[4] - cycles[0] - 15000) < 125);
  assert.equal(periods.filter((t) => Math.abs(t - 2500) < 125).length, 3);
  assert.equal(periods.filter((t) => Math.abs(t - 7500) < 125).length, 1);
} finally {
  await browser.close();
  server.httpServer.close();
}
