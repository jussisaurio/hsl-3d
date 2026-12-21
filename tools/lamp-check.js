import { chromium } from "playwright";
import { lightingPreview } from "../lighting-preview.js";
import assert from "node:assert/strict";
import { createCanvas, loadImage } from "@napi-rs/canvas";

const dev = process.argv.includes("--dev");
const server = await lightingPreview(dev);
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1376, height: 840 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|INVALID_OPERATION|VALIDATE_STATUS|Trying to use .* texture units|feedback loop/i.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 500));
  });
  // Save the actual GPU texture handle the renderer uses, then zero it
  // for one frame. Reapply the same bytes with the camera still in place.
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await page.addInitScript(() => {
    const request = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (callback) =>
      request((t) => callback(window.frozen ?? t));
    const p = WebGL2RenderingContext.prototype,
      submit = p.texSubImage2D;
    p.texSubImage2D = function (...args) {
      const bytes = args.find(
        (a) => a instanceof Uint8Array && a.length === 192 * 192 * 4,
      );
      if (bytes && args[4] === 192 && args[5] === 192) {
        const tex = this.getParameter(this.TEXTURE_BINDING_2D);
        window.energy = bytes.reduce((a, b, i) => (i % 4 === 3 ? a + b : a), 0);
        window.lamp = (on) => {
          const current = this.getParameter(this.TEXTURE_BINDING_2D);
          this.bindTexture(this.TEXTURE_2D, tex);
          this.texSubImageForTest(on ? bytes : new Uint8Array(bytes.length));
          this.bindTexture(this.TEXTURE_2D, current);
        };
        this.texSubImageForTest = (data) =>
          submit.call(
            this,
            this.TEXTURE_2D,
            0,
            0,
            0,
            192,
            192,
            this.RGBA,
            this.UNSIGNED_BYTE,
            data,
          );
      }
      return submit.apply(this, args);
    };
  });
  const results = [];
  const crop = { top: 100, bottom: 725 };
  for (const [name, url] of [
    ["bus", "ride=bus&light=night&view=front"],
    ["tram", "ride=tram&line=12&light=night&view=front"],
    ["shop", "esplanadi=night&view=kirjatalo"],
    ["junction", "station=night&view=junction"],
  ]) {
    await page.goto(server.resolvedUrls.local[0] + "?" + url);
    await page.waitForTimeout(name === "tram" ? 8200 : 4400);
    assert.deepEqual(errors, []);
    if (name === "junction") {
      await page.evaluate(rect => { window.lampCrop = rect; }, crop);
      await page.waitForFunction(() => window.lampSubjects >= 3);
      console.log("Junction cars in crop", await page.evaluate(() => window.lampSubjects));
    }
    await page.waitForFunction(() => window.energy > 0, null, {timeout: 10000});
    const energy = await page.evaluate(() => window.energy);
    assert(energy > 0, "No active city lamps in " + name);
    await page.evaluate(async () => {
      await new Promise((resolve) =>
        requestAnimationFrame((t) => {
          window.frozen = t;
          resolve();
        }),
      );
      for (let i = 0; i < 16; i++) await new Promise(requestAnimationFrame);
    });
    const images = [];
    for (const enabled of [false, true]) {
      await page.evaluate(async (on) => {
        window.lamp(on);
        for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
      }, enabled);
      const png = await page.screenshot({
        path: "/tmp/lamps-" + name + "-" + (enabled ? "on" : "off") + ".png",
      });
      const image = await loadImage(png);
      const c = createCanvas(image.width, image.height).getContext("2d");
      c.drawImage(image, 0, 0);
      images.push(c.getImageData(0, crop.top, image.width, crop.bottom - crop.top).data);
    }
    const [off, on] = images;
    let warmer = 0,
      net = 0;
    for (let i = 0; i < off.length; i += 4) {
      const r = on[i] - off[i],
        b = on[i + 2] - off[i + 2];
      if (r > 4 && r > b + 1) warmer++;
      net += r - b;
    }
    console.log(name, { energy, warmer, net });
    assert.deepEqual(errors, []);
    results.push({ name, warmer, net });
  }
  for (const { name, warmer, net } of results)
    assert(warmer > 1000 && net > 0, name);
} finally {
  await browser.close();
  await server.close();
}
