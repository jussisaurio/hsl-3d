import { installCrowd } from "../crowd.js";
import { person } from "../pedestrian-model.js";
import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({ preview: { port: 4196 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const compact = process.argv.includes("--compact");
  const page = await browser.newPage({
    viewport: compact
      ? { width: 390, height: 844 }
      : { width: 1400, height: 900 },
  });
  if (compact) {
    const session = await page.context().newCDPSession(page);
    await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await session.send("Emulation.setHardwareConcurrencyOverride", {
      hardwareConcurrency: 4,
    });
  }
  let indices;
  installCrowd({
    add(far, near) {
      indices = near.geometry.index.count;
      assert(near.geometry.attributes.position.count < indices * 0.42);
    },
  })(person(true), person());
  await page.addInitScript((count) => {
    window.closePedestrians = 0;
    window.crowdFrames = [];
    // Count frames that actually issue the close draw. Ignore rAF callbacks
    // belonging to the loading screen or UI, and count extra passes only once.
    let ready = true;
    const gl = WebGL2RenderingContext.prototype,
      draw = gl.drawElementsInstanced;
    gl.drawElementsInstanced = function (...args) {
      if (args[1] === count) {
        window.closePedestrians = Math.max(window.closePedestrians, args[4]);
        if (ready && window.crowdFrames.length < 181) {
          ready = false;
          window.crowdFrames.push(performance.now());
          requestAnimationFrame(() => {
            ready = true;
          });
        }
      }
      return draw.apply(this, args);
    };
  }, indices);
  // Test at peak population even if the host runs this after midnight.
  await page.addInitScript(() => {
    // Change Helsinki wall time without replacing the browser's real
    // animation clock or its resource timing entries.
    const delta = Date.parse("2026-02-02T06:00:00Z") - Date.now();
    const now = Date.now;
    Date.now = () => now() + delta;
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|Tile unavailable|Using procedural pedestrian/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 800));
  });
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await page.goto(server.resolvedUrls.local[0] + "?station=day&view=forecourt");
  const snap = async (label) => {
    await page.screenshot({
      path: "/tmp/" + (compact ? "compact-" : "") + "crowd-" + label + ".jpg",
      quality: 96,
    });
    console.log(label, await page.locator("#fps").textContent());
  };
  await page.waitForTimeout(3800);
  const warmup = await page.evaluate(() => {
    const frames = window.crowdFrames;
    const gaps = frames.slice(1).map((t, i) => Math.round(t - frames[i]));
    return {
      firstDrawMs: Math.round(frames[0]),
      samples: gaps.length,
      fps: (1000 * gaps.length) / (frames.at(-1) - frames[0]),
      stalls: gaps.flatMap((dt, i) => (dt >= 30 ? [[i, dt]] : [])),
    };
  });
  assert(warmup.samples > 0);
  console.log("First close draws", warmup);
  await snap("day");
  for (const label of ["stride", "pass", "turn"]) {
    await page.waitForTimeout(580);
    await snap(label);
  }
  await page.click("#lighting");
  await page.waitForTimeout(1950);
  await snap("night");
  const stats = await page.evaluate(async () => {
    const time = [];
    for (let i = 0; i < 181; i++)
      time.push(await new Promise(requestAnimationFrame));
    const intervals = time
      .slice(1)
      .map((t, i) => t - time[i])
      .sort((a, b) => a - b);
    const images = performance
      .getEntriesByType("resource")
      .filter((r) => /commuters.webp|outerwear.webp/.test(r.name))
      .map((r) => r.decodedBodySize);
    return {
      fps: 180000 / (time.at(-1) - time[0]),
      p95: intervals[170],
      max: intervals.at(-1),
      images,
    };
  });
  assert.equal(stats.images.length, 2);
  assert(stats.images.every((size) => size > 0));
  console.log(stats);
  assert.deepEqual(errors, []);
  const close = await page.evaluate(() => window.closePedestrians);
  console.log("Peak close pedestrian instances", close);
  assert(close >= 15 && close <= 64);
} finally {
  await browser.close();
  server.httpServer.close();
}
