import { createServer } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const site = await createServer({
  server: { host: "127.0.0.1", port: 4198, hmr: false },
  plugins: [
    {
      name: "street-check",
      enforce: "pre",
      transform(src, id) {
        if (!id.endsWith("/main.js")) return;
        return src + `
    const drawCars = traffic.draw.bind(traffic);
    const hiddenView = { intersectsSphere() { window.streetCheck.rejected++; return false; } };
    traffic.draw = (cars, street, eye, view, mirror) => {
      if (!session.walking || !cars) return drawCars(cars, street, eye, view, mirror);
      const probe = window.streetCheck ??= {x,z,nearest:Infinity,frames:0,overlap:0,stopped:0,hiddenStops:0,rejected:0};
      const hide = probe.hiddenStops < 3;
      let yielding = false;
      probe.frames++;probe.end=[x,z];
      for(const car of cars){
        const dx=x-car.x,dz=z-car.z;
        const clearance=Math.max(Math.abs(dx*car.dx+dz*car.dz)-car.half,Math.abs(dz*car.dx-dx*car.dz)-1);
        if(clearance<probe.nearest){
          probe.nearest=clearance;
          probe.pose=[car.x,car.z,car.speed,car.dx,car.dz,car.alpha];
        }
        if(clearance<.2)probe.overlap++;
        if(clearance<1.5 && car.speed<.2 && car.alpha>.95) yielding = true;
      }
      if (yielding) {
        if (hide) probe.hiddenStops++;
        else probe.stopped++;
      }
      drawCars(cars, street, eye, hide ? hiddenView : view, hide ? null : mirror);
    };`;
      },
    },
  ],
});
await site.listen();
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    const timeout = setTimeout(() => {
      console.error(engine.name(), "Walk traffic check exceeded one minute");
      void browser.close();
    }, 60_000);
    try {
      const page = await browser.newPage(
        phone
          ? {
              viewport: { width: 390, height: 844 },
              hasTouch: true,
              isMobile: true,
            }
          : { viewport: { width: 1400, height: 840 } },
      );
      page.setDefaultTimeout(15000);
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (/Shader Error|VALIDATE_STATUS|GL_INVALID/.test(message.text())) errors.push(message.text());
      });
      await page.goto(
        site.resolvedUrls.local[0] + "?recording&station=day&view=junction",
      );
      await page.waitForFunction(
        () => performance.getEntriesByName("hsl-traffic").length,
      );
      await page.waitForTimeout(3000);
      await page.click("#mode-walk");
      await page.waitForTimeout(600);
      await page.keyboard.down("w");
      await page.waitForTimeout(1550);
      await page.keyboard.up("w");
      await page.waitForTimeout(500);
      const result = await page.evaluate(() => window.streetCheck);
      console.log(engine.name(), result);
      await page.screenshot({
        path: "/tmp/traffic-walk-" + engine.name() + ".jpg",
      });
      assert.deepEqual(errors, []);
      assert(result.frames > 5);
      assert.equal(result.overlap, 0);
      assert(result.rejected > 0, "Expected the renderer to reject cars");
      assert.equal(result.hiddenStops, 3, "Cars must yield even when culled");
      assert(result.stopped > 0, "Expected a visible car to yield");
      assert(
        Math.hypot(result.end[0] - result.x, result.end[1] - result.z) > 1,
      );
    } finally {
      clearTimeout(timeout);
      await browser.close();
    }
  }
} finally {
  await site.close();
}
