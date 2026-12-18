import { createCanvas, loadImage } from "@napi-rs/canvas";
import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";

// Hold the pose fixed while changing HFP telemetry so we can compare the
// same lenses before deceleration, during it, and on signal loss.
const mode = process.argv.includes("--tram") ? "tram" : "bus";
const light = process.argv.includes("--night") ? "night" : "day";
const remote = process.argv.includes("--live");
const server = remote
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4189 } });
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage(
        phone
          ? {
              viewport: { width: 390, height: 844 },
              isMobile: true,
              hasTouch: true,
              serviceWorkers: "block",
            }
          : { viewport: { width: 1440, height: 900 }, serviceWorkers: "block" },
      );
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (
          /Cabin detail unavailable|Shader Error|VALIDATE_STATUS|WebGL: INVALID|GL_INVALID/.test(
            m.text(),
          )
        )
          errors.push(m.text().slice(0, 800));
      });
      page.setDefaultTimeout(20000);
      await page.addInitScript(() => {
        window.Worker = class extends window.Worker {
          constructor(url, options) {
            super(url, options);
            if (String(url).includes("hfp.worker-")) window.testFeed = this;
          }
        };
      });
      await page.route("**/hfp.worker-*.js", (r) =>
        r.fulfill({
          contentType: "application/javascript",
          body: `
    const lat=Math.atan(Math.sinh(Math.PI*(1-(4742+298/1216)/8192)))*180/Math.PI;
    const lon=((245/1216+9327-8192)*360)/16384;
    let acc=0,last=0;
    function send(){
     const t=Math.floor(Date.now()/1000)-3;
     if(t<=last)return;
     last=t;
     postMessage([
       [t,"${mode}","fixture","67","Torpparinmäki",lat,lon,0,6,0,1020105,0,acc],
       [t,"bus","other0","65","Rautatientori",60.189,24.955,0,0,0,1020106,null,null],
       [t,"bus","other1","65","Rautatientori",60.192,24.955,0,0,0,1020106,null,null]
     ]);
    }
    onmessage=e=>{if(typeof e.data==="number" || e.data===null)acc=e.data};
    send();setInterval(send,120);
    `,
        }),
      );
      await page.goto(
        (server?.resolvedUrls.local[0] ??
          "https://jussisaurio.github.io/hsl-3d/") +
          "?station=" +
          light,
      );
      await page.waitForFunction(
        () => document.querySelector("#status").textContent === "Live",
      );
      await page.click("#search");
      await page.fill("#finder input", "67");
      await page.click("#results [data-mode=" + mode + "]");
      await page.waitForSelector("#info");
      if (
        !(await page.isVisible("#chase")) &&
        (await page.isVisible("#vehicle-details"))
      )
        await page.click("#vehicle-details");
      await page.click("#chase");
      await page.waitForTimeout(3000);
      assert.deepEqual(errors, []);
      assert.equal(
        await page.evaluate(() => document.body.classList.contains("day")),
        light === "day",
      );
      const samples = [];
      for (const [state, label] of [
        [0, "run"],
        [-1.2, "brake"],
        [null, "lost"],
      ]) {
        await page.evaluate((a) => window.testFeed.postMessage(a), state);
        await page.waitForTimeout(1650);
        const path =
          "/tmp/" + [mode, light, engine.name(), label].join("-") + ".png";
        const image = await loadImage(await page.screenshot({ path }));
        const { width: w, height: h } = image;
        const ctx = createCanvas(w, h).getContext("2d");
        ctx.drawImage(image, 0, 0);
        samples.push(
          ctx.getImageData(
            (w * 0.26) | 0,
            (h * 0.31) | 0,
            (w * 0.48) | 0,
            (h * 0.42) | 0,
          ).data,
        );
      }
      const [run, brake, lost] = samples;
      let lit = 0;
      for (let i = 0; i < brake.length; i += 4) {
        if (
          brake[i] > brake[i + 1] + 55 &&
          brake[i] > Math.max(run[i], lost[i]) + 30
        )
          lit++;
      }
      console.log(
        mode,
        light,
        engine.name(),
        "red pixels brightened then released",
        lit,
      );
      assert(lit >= 10);
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
