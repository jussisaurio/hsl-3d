import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = await preview({ preview: { port: 4198 } });
const compact = process.argv.includes("--compact");
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: compact
      ? { width: 390, height: 844 }
      : { width: 1400, height: 900 },
  });
  if (compact) {
    const c = await page.context().newCDPSession(page);
    await c.send("Emulation.setHardwareConcurrencyOverride", {
      hardwareConcurrency: 4,
    });
    await c.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  }
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|Tile unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 480));
  });
  await page.goto(server.resolvedUrls.local[0] + "?station=day&view=lanterns");
  await page.waitForTimeout(4600);
  async function snap(tag) {
    await page.screenshot({
      path: "/tmp/" + process.argv[2] + "-" + tag + ".jpg",
      quality: 96,
    });
    console.log(tag, await page.locator("#fps").textContent());
  }
  await snap("day");
  await page.click("#lighting");
  await page.waitForTimeout(880);
  await snap("night");
  await page.click("#lighting");
  console.log(
    await page.evaluate(async () => {
      const el = document.querySelector("#overlay"),
        times = [];
      for (let i = 0; i < 121; i++) {
        times.push(await new Promise(requestAnimationFrame));
        el.dispatchEvent(
          new WheelEvent("wheel", {
            altKey: true,
            deltaX: 2.4,
            bubbles: true,
            cancelable: true,
          }),
        );
      }
      return {
        fps: 120000 / (times[120] - times[0]),
        p95: times
          .slice(1)
          .map((t, i) => t - times[i])
          .sort((a, b) => a - b)[113],
      };
    }),
  );
  await snap("side");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
