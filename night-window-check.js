import { chromium } from "playwright";
import { preview, createServer } from "vite";
import assert from "node:assert/strict";
import { createCanvas, loadImage } from "@napi-rs/canvas";

const sea = process.argv.includes("--sea");
const compact = process.argv.includes("--compact");
const prefix = compact ? "/tmp/compact-skyline-" : "/tmp/skyline-";
const dev = process.argv.includes("--dev");
const server = dev
  ? await createServer({ server: { port: 4186 } })
  : await preview({ preview: { port: 4186 } });
if (dev) await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1376, height: 840 },
  });
  if (compact) {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setHardwareConcurrencyOverride", {
      hardwareConcurrency: 4,
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  }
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
  await page.routeWebSocket("wss://mqtt.hsl.fi/**", (socket) => socket.close());
  await page.addInitScript(() => {
    const request = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (callback) =>
      request((t) => callback(window.frozen ?? t));
    const gl = WebGL2RenderingContext.prototype,
      source = gl.shaderSource,
      attach = gl.attachShader,
      use = gl.useProgram,
      draw = gl.drawElementsInstanced;
    const windows = new WeakSet();
    let active = false;
    gl.shaderSource = function (s, code) {
      if (code.includes("attribute vec4 aperture,radiance")) windows.add(s);
      return source.call(this, s, code);
    };
    gl.attachShader = function (p, s) {
      if (windows.has(s)) windows.add(p);
      return attach.call(this, p, s);
    };
    gl.useProgram = function (p) {
      active = windows.has(p);
      return use.call(this, p);
    };
    window.lightDraws = 0;
    window.reflectedDraws = 0;
    // The sea uses performance.now(), independently of the RAF stamp.
    const realTime = performance.now.bind(performance);
    performance.now = () => window.waveStamp ?? realTime();
    gl.drawElementsInstanced = function (...args) {
      if (active) {
        window.lightDraws++;
        if (location.search.includes("waterline")) {
          const vp = this.getParameter(this.VIEWPORT);
          if (vp[2] === 640 && vp[3] === 384) {
            window.reflectedDraws++;
            if (window.dark) return;
          }
        } else if (window.dark) return;
      }
      return draw.apply(this, args);
    };
  });
  const results = [];
  const districts = [
    ["rooftops", "district=night&view=rooftops"],
    ["evening", "district=night&view=evening"],
  ];
  for (const [name, url] of sea
    ? [["waterline", "harbor=night&view=waterline"]]
    : compact
      ? [["home", "flyover=night"], ...districts]
      : [
          ["home", "flyover=night"],
          ["flight", "flyover=night"],
          ["harbour", "harbor=night&view=market"],
          ...districts,
        ]) {
    await page.goto(server.resolvedUrls.local[0] + "?" + url);
    if (name === "home") await page.click("#home");
    await page.waitForTimeout(5100);
    const draws = await page.evaluate(() => window.lightDraws);
    assert.deepEqual(errors, []);
    assert(draws > 0, name);
    const fps = await page.evaluate(async () => {
      const frame = () => new Promise(requestAnimationFrame);
      const start = await frame();
      for (let i = 0; i < 119; i++) await frame();
      return 120000 / ((await frame()) - start);
    });
    console.log(name, fps);
    await page.screenshot({
      path: prefix + name + ".jpg",
      quality: 96,
    });
    await page.evaluate(async () => {
      await new Promise((resolve) =>
        requestAnimationFrame((t) => {
          if (!location.search.includes("waterline")) window.frozen = t;
          window.waveStamp = performance.now();
          resolve();
        }),
      );
      for (let i = 0; i < 16; i++) await new Promise(requestAnimationFrame);
    });
    const images = [];
    for (const enabled of [false, true]) {
      await page.evaluate(async (on) => {
        window.dark = !on;
        if (location.search.includes("waterline")) {
          const count = window.reflectedDraws;
          for (let i = 0; i < 100 && window.reflectedDraws === count; i++)
            await new Promise(requestAnimationFrame);
          if (window.reflectedDraws === count)
            throw Error("Mirror did not refresh");
        }
        for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
      }, enabled);
      if (sea) assert((await page.evaluate(() => window.reflectedDraws)) > 0);
      const png = await page.screenshot({
        path: prefix + name + "-" + (enabled ? "on" : "off") + ".png",
      });
      const image = await loadImage(png);
      const c = createCanvas(image.width, image.height).getContext("2d");
      c.drawImage(image, 0, 0);
      images.push(
        c.getImageData(
          0,
          sea ? 465 : 0,
          image.width,
          sea ? 250 : name === "harbour" ? 205 : 720,
        ).data,
      );
    }
    const [off, on] = images;
    let dimmer = 0,
      warmer = 0,
      net = 0;
    for (let i = 0; i < off.length; i += 4) {
      const r = on[i] - off[i],
        b = on[i + 2] - off[i + 2];
      if (r > 4 && r > b + 1) warmer++;
      if (r < -5) dimmer++;
      net += r - b;
    }
    console.log(name, { draws, warmer, dimmer, net });
    if (sea) assert(dimmer < warmer * 0.1, "Water should keep the same phase");
    assert.deepEqual(errors, []);
    results.push({ name, warmer, net });
  }
  for (const { name, warmer, net } of results)
    assert(warmer > 1000 && net > 0, name);
} finally {
  await browser.close();
  if (dev) await server.close();
  else server.httpServer.close();
}
