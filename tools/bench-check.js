import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const site = process.argv.includes("--live")
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4185 } });
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        serviceWorkers: "block",
        viewport: phone
          ? { width: 390, height: 844 }
          : { width: 1400, height: 840 },
        isMobile: phone,
        hasTouch: phone,
      });
      page.setDefaultTimeout(18000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (/Shader Error|VALIDATE_STATUS|GL_INVALID/.test(m.text()))
          errors.push(m.text());
      });
      await page.addInitScript(() => {
        window.Worker = class extends window.Worker {
          constructor(url, opts) {
            super(url, opts);
            if (String(url).includes("hfp.worker")) window.feed = this;
          }
        };
        // Observe the actual H2044 bench instance uploaded to WebGL.
        const gl = WebGL2RenderingContext.prototype;
        for (const key of ["bufferData", "bufferSubData"]) {
          const send = gl[key];
          gl[key] = function (target, a, b, offset, count) {
            const data = key === "bufferData" ? a : b;
            if (
              target === this.ARRAY_BUFFER &&
              data instanceof Float32Array &&
              data.length === 64 * 27
            ) {
              for (let i = 0; i < (count || data.length); i += 27) {
                if (
                  Math.abs(data[i] - 212.722) < 0.01 &&
                  Math.abs(data[i + 2] - 359.795) < 0.01
                ) {
                  window.pose = Array.from(data.subarray(i + 24, i + 27));
                }
              }
            }
            return send.apply(this, arguments);
          };
        }
      });
      await page.route("**/hfp.worker*.js*", (r) =>
        r.fulfill({
          contentType: "application/javascript",
          body: `
     let stage=0,last=0;
     onmessage=e=>{if(typeof e.data==="number") stage=e.data};
     setInterval(()=>{
       const t=Math.floor(Date.now()/1000)-3;
       if(t<=last)return;last=t;
       const z=[381,381,357,346][stage];
       const lat=Math.atan(Math.sinh(Math.PI*(1-(4742+z/1216)/8192)))*180/Math.PI;
       const lon=((208.5/1216+9327-8192)*360)/16384;
       postMessage([
         [t,"bus","fixture","23","Ruskeasuo",lat,lon,0,stage===2?0:6,0,stage===1?1020116:1020115,stage===2?1:0,0,"1023"],
         [t,"bus","a","65","Rautatientori",60.189,24.955,0,0,0,1020106,null,null],
         [t,"bus","b","65","Rautatientori",60.192,24.955,0,0,0,1020106,null,null]
       ]);
     },90);
   `,
        }),
      );
      await page.goto(
        (site?.resolvedUrls.local[0] ??
          "https://jussisaurio.github.io/hsl-3d/") +
          "?station=day&view=undercover",
      );
      await page.waitForFunction(
        () =>
          window.pose &&
          document.querySelector("#status").textContent === "Live",
      );
      await page.click("#trips");
      for (const action of ["weather", "rain", "close"])
        await page.click('#excursion [data-go="' + action + '"]');
      await page.waitForTimeout(1400);
      async function shot(key) {
        console.log(engine.name(), key, await page.evaluate(() => window.pose));
        await page.screenshot({
          path: "/tmp/bench-" + engine.name() + "-" + key + ".jpg",
          quality: 94,
        });
      }
      assert.deepEqual(await page.evaluate(() => window.pose), [0, 0, 0]);
      await shot("wrong");
      await page.evaluate(() => window.feed.postMessage(1));
      await page.waitForFunction(
        () => window.pose[0] < -1 && window.pose[1] > 0.95,
      );
      await shot("approach");
      await page.evaluate(() => window.feed.postMessage(2));
      await page.waitForFunction(
        () => window.pose[0] > 0.25 && window.pose[2] > 0.93,
      );
      await shot("doors");
      await page.evaluate(() => window.feed.postMessage(3));
      await page.waitForFunction(
        () => window.pose[1] < 0.02 && window.pose[2] < 0.02,
      );
      await shot("left");
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await site?.close();
}
