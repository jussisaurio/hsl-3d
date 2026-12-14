import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({ preview: { port: 4198 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const compact = process.argv.includes("--compact");
  const page = await browser.newPage({
    viewport: compact
      ? { width: 390, height: 844 }
      : { width: 1400, height: 900 },
  });
  const errors = [],
    maps = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (response) => {
    const path = new URL(response.url()).pathname;
    if (path.startsWith("/paving/")) maps.push([path, response.status()]);
  });
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|neutral street material/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 600));
  });
  const session = await page.context().newCDPSession(page);
  if (compact) {
    await session.send("Emulation.setHardwareConcurrencyOverride", {
      hardwareConcurrency: 4,
    });
    await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  }
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForTimeout(1400);
  assert.deepEqual(maps, []);
  await page.click("#search");
  await page.fill("input", "Station forecourt");
  await page.locator(".place").first().click();
  await page.waitForTimeout(3800);
  const suffix = await page.evaluate(() =>
    navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4
      ? "-512"
      : "",
  );
  assert.deepEqual(maps.sort(), [
    ["/paving/asphalt" + suffix + ".webp", 200],
    ["/paving/slab" + suffix + ".webp", 200],
  ]);
  if ((await page.locator("#lighting").textContent()) === "Day")
    await page.click("#lighting");
  for (const light of ["day", "night"]) {
    await page.waitForTimeout(1700);
    const sample = await page.evaluate(async () => {
      const el = document.querySelector("#overlay");
      const bearing = () =>
        document.querySelector("#north svg").style.transform;
      const before = bearing();
      const elapsed = [];
      let last = await new Promise(requestAnimationFrame);
      let prev = 0,
        bearingChanged = false;
      for (let i = 1; i <= 180; i++) {
        const next = await new Promise(requestAnimationFrame);
        elapsed.push(next - last);
        last = next;
        const x = 58 * Math.sin((Math.PI * i) / 90);
        el.dispatchEvent(
          new WheelEvent("wheel", {
            deltaX: x - prev,
            altKey: true,
            cancelable: true,
            bubbles: true,
          }),
        );
        prev = x;
        if (i === 46) bearingChanged = bearing() !== before;
      }
      elapsed.sort((a, b) => a - b);
      return {
        bearingChanged,
        fps: Math.round(180000 / elapsed.reduce((a, b) => a + b)),
        p95: elapsed[170].toFixed(2),
        over33: elapsed.filter((n) => n > 33).length,
      };
    });
    assert(sample.bearingChanged);
    console.log(compact ? "Compact, CPU 4x" : "Desktop", light, sample);
    await page.screenshot({
      path:
        "/tmp/" + (compact ? "compact-" : "") + "pavement-" + light + ".jpg",
      quality: 96,
    });
    if (light === "day") await page.click("#lighting");
  }
  assert.equal(maps.length, 2);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
