import { bladePatch } from "../meadow.js";
import { crownMesh } from "../branchwork.js";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = await preview({ preview: { port: 4193 } });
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
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|Tree register unavailable|Tile unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 800));
  });
  await page.addInitScript(
    ([indices, blades]) => {
      window.grassPeak = 0;
      window.groveDraws = 0;
      const gl = WebGL2RenderingContext.prototype,
        draw = gl.drawElementsInstanced;
      gl.drawElementsInstanced = function (...args) {
        if (args[1] === indices && args[4] > 0) window.groveDraws++;
        if (args[1] === blades)
          window.grassPeak = Math.max(window.grassPeak, args[4]);
        return draw.apply(this, args);
      };
    },
    [crownMesh().index.count, bladePatch().index.count],
  );
  const shot = async (label) => {
    await page.waitForTimeout(1250);
    await page.screenshot({
      path: "/tmp/" + (compact ? "compact-" : "") + "grove-" + label + ".jpg",
      quality: 96,
    });
    console.log(label, await page.locator("#fps").textContent());
  };
  await page.goto(server.resolvedUrls.local[0] + "?flyover=day");
  await page.click("#home");
  await page.click("#search");
  await page.fill("input", "Esplanadi");
  await page.locator(".place").first().click();
  await page.waitForTimeout(2800);
  await shot("park");
  assert.equal(
    await page.evaluate(() => window.groveDraws),
    0,
    "High detail active in aerial view",
  );
  for (let i = 0; i < 7; i++) {
    await page.click("#plus");
    if (i === 2) await shot("canopy");
  }
  await shot("close");
  const bearing = () =>
    page.locator("#north svg").evaluate((el) => el.style.transform);
  const initial = await bearing();
  const fps = await page.evaluate(async () => {
    const canvas = document.querySelector("#overlay");
    const begin = performance.now();
    let frames = 0;
    while (performance.now() - begin < 3600) {
      await new Promise(requestAnimationFrame);
      canvas.dispatchEvent(
        new WheelEvent("wheel", {
          altKey: true,
          deltaX: 5,
          bubbles: true,
          cancelable: true,
        }),
      );
      frames++;
    }
    return (frames * 1000) / (performance.now() - begin);
  });
  console.log("Orbit", fps);
  assert.notEqual(await bearing(), initial);
  await shot("orbit");
  await page.click("#lighting");
  await shot("night");
  for (let i = 0; i < 3; i++) await page.click("#plus");
  await shot("roots-night");
  await page.click("#lighting");
  await shot("roots");
  const peak = await page.evaluate(() => window.grassPeak);
  console.log("Lawn patches", peak);
  assert(peak > 0 && peak <= (compact ? 113 : 253));
  for (let i = 0; i < 2; i++) await page.click("#plus");
  await shot("grass");
  const frameStats = await page.evaluate(async () => {
    const times = [];
    for (let i = 0; i < 121; i++)
      times.push(await new Promise(requestAnimationFrame));
    const intervals = times
      .slice(1)
      .map((t, i) => t - times[i])
      .sort((a, b) => a - b);
    return {
      fps: 120000 / (times[120] - times[0]),
      p95: intervals[113],
      max: intervals.at(-1),
    };
  });
  console.log("Ground level", frameStats);
  for (let i = 0; i < 4; i++) await page.click("#minus");
  await shot("shade");
  const materials = await page.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .filter((e) => /foliage.webp|bark.webp/.test(e.name))
      .map((e) => e.decodedBodySize),
  );
  console.log("Tree materials", materials);
  assert.equal(materials.length, 2);
  assert(materials.every((n) => n > 0));
  assert.deepEqual(errors, []);
  assert.ok(
    await page.evaluate(() => window.groveDraws > 0),
    "No detailed tree instances rendered",
  );
} finally {
  await browser.close();
  server.httpServer.close();
}
