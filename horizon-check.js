import assert from "node:assert/strict";
import { regionSteps } from "./terrain.js";
import { chromium } from "playwright";
import { preview } from "vite";
const before = process.argv.includes("--before"),
  mobile = process.argv.includes("--compact");
const server = before ? null : await preview({ preview: { port: 4186 } });
const root = server?.resolvedUrls.local[0] ?? "http://localhost:5173/";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: mobile
      ? { width: 390, height: 844 }
      : { width: 1400, height: 900 },
  });
  if (mobile) {
    const session = await page.context().newCDPSession(page);
    await session.send("Emulation.setHardwareConcurrencyOverride", {
      hardwareConcurrency: 4,
    });
    await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  }
  await page.routeWebSocket("wss://mqtt.hsl.fi/**", (socket) => socket.close());
  // Verify that the GPU actually sees changing views of the distant mesh.
  // Frame callbacks alone would still look smooth if input were ignored.
  await page.addInitScript(
    (indexCount) => {
      const gl = WebGL2RenderingContext.prototype;
      const get = gl.getUniformLocation,
        write = gl.uniformMatrix4fv,
        draw = gl.drawElements;
      const transforms = new WeakSet();
      let angle;
      window.reliefFrames = new Set();
      gl.getUniformLocation = function (program, name) {
        const location = get.call(this, program, name);
        if (location && name === "modelViewMatrix") transforms.add(location);
        return location;
      };
      gl.uniformMatrix4fv = function (location, transpose, data, ...args) {
        if (transforms.has(location)) angle = data[0];
        return write.call(this, location, transpose, data, ...args);
      };
      gl.drawElements = function (mode, count, ...args) {
        if (count === indexCount && Number.isFinite(angle))
          window.reliefFrames.add(angle);
        return draw.call(this, mode, count, ...args);
      };
    },
    regionSteps * regionSteps * 6,
  );
  let errors = [],
    region = new Set();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|GL_INVALID|feedback loop|Terrain unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 800));
  });
  page.on("response", (r) => {
    if (r.ok() && r.url().includes("/region/")) region.add(r.url());
  });
  await page.goto(root + "?district=day&view=coast");
  await page.waitForTimeout(6000);
  assert(region.size >= 2);
  const prefix =
    "/tmp/" +
    (mobile ? "mobile-" : "") +
    (before ? "before-" : "") +
    "roof-coast-";
  for (const light of ["day", "night"]) {
    await page.waitForTimeout(1100);
    await page.screenshot({ path: prefix + light + ".jpg", quality: 96 });
    if (light === "day") await page.click("#lighting");
  }
  const stats = await page.evaluate(async () => {
    const canvas = document.querySelector("#overlay"),
      times = [];
    window.reliefFrames.clear();
    for (let i = 0; i < 181; i++) {
      times.push(await new Promise(requestAnimationFrame));
      canvas.dispatchEvent(
        new WheelEvent("wheel", {
          altKey: true,
          deltaX: i < 90 ? 2 : -2,
          bubbles: true,
          cancelable: true,
        }),
      );
    }
    const elapsed = times
      .slice(1)
      .map((t, i) => t - times[i])
      .sort((a, b) => a - b);
    return {
      rotations: window.reliefFrames.size,
      fps: 180000 / (times.at(-1) - times[0]),
      p95: elapsed[170],
      max: elapsed.at(-1),
    };
  });
  console.log(prefix, region.size, stats);
  assert.deepEqual(errors, []);
  if (!before) assert(stats.rotations >= 75, "Distant terrain did not rotate");
} finally {
  await browser.close();
  server?.httpServer.close();
}
