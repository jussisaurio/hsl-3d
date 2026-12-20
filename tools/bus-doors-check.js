import { fleetCapacity } from "../fleet-instances.js";
import { unproject } from "../domain/grid.js";
import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";

// Exercise the bundled live feed, camera, shaders, and both cabin batches.
// Only the position worker is replaced. Its two distant signals keep HFP
// online without putting another bus in either close-detail instance buffer.
const tram = process.argv.includes("--tram");
const remote = process.argv.includes("--live");
const server = remote
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4187 } });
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
      await page.addInitScript((capacity) => {
        window.Worker = class extends window.Worker {
          constructor(url, options) {
            super(url, options);
            if (String(url).includes("hfp.worker-")) window.testFeed = this;
          }
        };
        // Track the actual instanced attribute sent to WebGL without a
        // synchronous GPU readback. Ignore unrelated float streams.
        const gl = WebGL2RenderingContext.prototype;
        const bindings = new WeakMap(),
          contents = new WeakMap();
        const bind = gl.bindBuffer,
          get = gl.getAttribLocation,
          pointer = gl.vertexAttribPointer;
        const locations = new Set(),
          doorBuffers = new WeakSet();
        window.slides = [];
        const values = window.slides;
        gl.bindBuffer = function (target, object) {
          if (target === this.ARRAY_BUFFER) bindings.set(this, object);
          return bind.apply(this, arguments);
        };
        gl.getAttribLocation = function (program, name) {
          const result = get.apply(this, arguments);
          if (name === "doorSlide" && result >= 0) locations.add(result);
          return result;
        };
        gl.vertexAttribPointer = function (index, size, type) {
          const object = bindings.get(this);
          if (
            size === 1 &&
            type === this.FLOAT &&
            locations.has(index) &&
            object &&
            contents.has(object)
          ) {
            doorBuffers.add(object);
            values.push(contents.get(object));
          }
          return pointer.apply(this, arguments);
        };
        for (const key of ["bufferData", "bufferSubData"]) {
          const update = gl[key];
          gl[key] = function (target, a, b) {
            const array = key === "bufferData" ? a : b;
            const object = bindings.get(this);
            if (
              target === this.ARRAY_BUFFER &&
              object &&
              array instanceof Float32Array &&
              array.length === capacity
            ) {
              contents.set(object, array[0]);
              if (doorBuffers.has(object)) values.push(array[0]);
            }
            return update.apply(this, arguments);
          };
        }
      }, fleetCapacity);
      await page.route("**/hfp.worker-*.js", (r) =>
        r.fulfill({
          contentType: "application/javascript",
          body: `
    const [lat,lon]=${JSON.stringify(unproject(245, 298))};
    let doors=0,last=0;
    function send(){
     const t=Math.floor(Date.now()/1000)-3;
     if(t<=last)return;
     last=t;
     postMessage([
       [t,${tram ? '"tram","fixture","7","Länsiterminaali"' : '"bus","fixture","67","Torpparinmäki"'},lat,lon,0,0,0,1020105,doors,0],
       [t,"bus","other0","65","Rautatientori",60.189,24.955,0,0,0,1020106,null,null],
       [t,"bus","other1","65","Rautatientori",60.192,24.955,0,0,0,1020106,null,null]
     ]);
    }
    onmessage=e=>{doors=e.data};
    send();setInterval(send,120);
    `,
        }),
      );
      await page.goto(
        (server?.resolvedUrls.local[0] ??
          "https://jussisaurio.github.io/hsl-3d/") + "?station=day",
      );
      await page.waitForFunction(
        () => document.querySelector("#status").textContent === "Live",
      );
      await page.click("#search");
      await page.fill("#finder input", tram ? "7" : "67");
      await page.click(tram ? "#results [data-mode=tram]" : "#results [data-mode=bus]");
      await page.waitForSelector("#info");
      if (
        !(await page.isVisible("#alongside")) &&
        (await page.isVisible("#vehicle-details"))
      )
        await page.click("#vehicle-details");
      await page.click("#alongside");
      await page.waitForFunction(
        () => window.slides.length > 5 && window.slides.at(-1) === 0,
      );
      await page.waitForTimeout(1400);
      const shot = (label) =>
        page.screenshot({
          path: (tram ? "/tmp/tram-doors-" : "/tmp/doors-") + engine.name() + "-" + label + ".png",
        });
      await shot("closed");
      for (const [state, label] of [
        [1, "open"],
        [0, "reclosed"],
      ]) {
        await page.evaluate((value) => {
          window.slides.length = 0;
          window.testFeed.postMessage(value);
        }, state);
        await page.waitForFunction(
          (value) =>
            window.slides.some((n) => n > 0.2 && n < 0.85) &&
            window.slides.at(-1) === value,
          state,
        );
        await page.waitForTimeout(250);
        const samples = await page.evaluate(() => window.slides.slice());
        assert(
          samples.every(
            (v, i) =>
              v >= 0 &&
              v <= 1 &&
              (!i || (state ? v >= samples[i - 1] : v <= samples[i - 1])),
          ),
        );
        assert(new Set(samples).size >= 5);
        assert.equal(
          await page.textContent(".timing small"),
          state ? "Door open" : "Doors closed",
        );
        await shot(label);
        console.log(
          engine.name(),
          label,
          new Set(samples).size,
          "distinct leaf positions",
        );
      }
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
