import { bodyLayout, closeLimit } from "../presentation/crowd-instances.js";
import { unproject } from "../domain/grid.js";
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
      await page.addInitScript(
        ({ stride, offsets, capacity }) => {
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
                data.length === capacity * stride
              ) {
                for (let i = 0; i < (count || data.length); i += stride) {
                  if (
                    Math.abs(data[i + offsets.origin] - 212.722) < 0.01 &&
                    Math.abs(data[i + offsets.origin + 2] - 359.795) < 0.01
                  ) {
                    const grip = i + offsets.grip;
                    window.pose = {
                      turn: data[grip + 1],
                      focus: data[grip + 2],
                      open: data[grip + 3],
                    };
                  }
                }
              }
              return send.apply(this, arguments);
            };
          }
        },
        { ...bodyLayout, capacity: closeLimit },
      );
      await page.route("**/hfp.worker*.js*", (r) =>
        r.fulfill({
          contentType: "application/javascript",
          body: `
     let stage=0,last=0;
     onmessage=e=>{if(typeof e.data==="number") stage=e.data};
     setInterval(()=>{
       const t=Math.floor(Date.now()/1000)-3;
       if(t<=last)return;last=t;
       const [lat,lon]=${JSON.stringify([381, 381, 357, 346].map((z) => unproject(208.5, z)))}[stage];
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
      assert.deepEqual(await page.evaluate(() => window.pose), {
        turn: 0,
        focus: 0,
        open: 0,
      });
      await shot("wrong");
      await page.evaluate(() => window.feed.postMessage(1));
      await page.waitForFunction(
        () => window.pose.turn < -1 && window.pose.focus > 0.95,
      );
      await shot("approach");
      await page.evaluate(() => window.feed.postMessage(2));
      await page.waitForFunction(
        () => window.pose.turn > 0.25 && window.pose.open > 0.93,
      );
      await shot("doors");
      await page.evaluate(() => window.feed.postMessage(3));
      await page.waitForFunction(
        () => window.pose.focus < 0.02 && window.pose.open < 0.02,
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
