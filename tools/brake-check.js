import { unproject } from "../domain/grid.js";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";

// Hold the pose fixed while changing HFP telemetry so we can compare the
// same lenses before deceleration, during it, and on signal loss.
const mode = process.argv.includes("--tram") ? "tram" : "bus";
const light = process.argv.includes("--night") ? "night" : "day";
const spray = process.argv.includes("--spray");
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
    const [lat,lon]=${JSON.stringify(unproject(245, 298))};
    let acc=0,last=0;
    function send(){
     const t=Math.floor(Date.now()/1000)-3;
     if(t<=last)return;
     last=t;
     postMessage([
       [t,"${mode}","fixture","67","Torpparinmäki",lat,lon,0,${spray ? 13 : 6},0,1020105,0,acc],
       [t,"bus","other0","65","Rautatientori",60.189,24.955,0,0,0,1020106,null,null],
       [t,"bus","other1","65","Rautatientori",60.192,24.955,0,0,0,1020106,null,null]
     ]);
    }
    onmessage=e=>{if(typeof e.data==="number" || e.data===null)acc=e.data};
    send();setInterval(send,120);
    `,
        }),
      );
      if (spray)
        await page.addInitScript(() => {
          const gl = WebGL2RenderingContext.prototype,
            use = gl.useProgram,
            draw = gl.drawElementsInstanced;
          const shaders = new WeakMap();
          window.sprays = 0;
          gl.useProgram = function (program) {
            use.call(this, program);
            if (program && !shaders.has(program))
              shaders.set(
                program,
                this.getAttribLocation(program, "patchSpeed") >= 0,
              );
            this.testingSpray = program && shaders.get(program);
          };
          gl.drawElementsInstanced = function (...args) {
            if (this.testingSpray) {
              // Check the fixture bus itself. Passing cars also kick up spray.
              if (window.readContacts && !window.busContact) {
                const program = this.getParameter(this.CURRENT_PROGRAM);
                const index = this.getAttribLocation(program, "sprayPattern");
                const binding = (field) => this.getVertexAttrib(index, field);
                const previous = this.getParameter(this.ARRAY_BUFFER_BINDING);
                const buffer = binding(this.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING);
                const width = binding(this.VERTEX_ATTRIB_ARRAY_SIZE);
                const patterns = new Float32Array(args[4] * width);
                this.bindBuffer(this.ARRAY_BUFFER, buffer);
                this.getBufferSubData(this.ARRAY_BUFFER, 0, patterns);
                this.bindBuffer(this.ARRAY_BUFFER, previous);
                // The second component is the coach wake, independent of speed.
                window.busContact = patterns.some(
                  (value, i) => i % width === 1 && value > 0,
                );
              }
              window.sprays++;
              window.tyres = args[4];
              if (window.suppressSpray) return;
            }
            return draw.apply(this, args);
          };
        });
      await page.goto(
        (server?.resolvedUrls.local[0] ??
          "https://jussisaurio.github.io/hsl-3d/") +
          "?station=" +
          light,
      );
      await page.waitForFunction(
        () => document.querySelector("#status").textContent === "Live",
      );
      if (spray) {
        await page.click("#trips");
        await page.click('[data-go="weather"]');
        await page.click('[data-go="rain"]');
        await page.click('#excursion [data-go="close"]');
      }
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
      if (spray) {
        const { sprays, tyres } = await page.evaluate(() => ({
          sprays: window.sprays,
          tyres: window.tyres,
        }));
        console.log(engine.name(), { sprays, tyres });
        await page.evaluate(() => {
          window.readContacts = true;
        });
        await page.waitForFunction(() => window.busContact, null, {
          timeout: 3000,
        });
        await page.click('nav [data-mode="tram"]');
        await page.waitForSelector(
          'body.chasing nav [data-mode="tram"][aria-pressed=true]',
        );
        await page.evaluate(() => {
          window.busContact = false;
        });
        await page.waitForFunction(() => window.busContact, null, {
          timeout: 3000,
        });
        for (const state of ["wet", "control"]) {
          await page.screenshot({
            path: "/tmp/spray-" + engine.name() + "-" + state + ".png",
          });
          await page.evaluate(() => (window.suppressSpray = true));
          await page.waitForTimeout(150);
        }
        assert(sprays > 0 && tyres >= 2 && tyres % 2 === 0);
        continue;
      }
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
