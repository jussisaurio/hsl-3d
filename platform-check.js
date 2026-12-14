import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const dev = process.argv.includes("--dev"),
  compact = process.argv.includes("--compact");
const server = dev ? null : await preview({ preview: { port: 4199 } });
const root = server?.resolvedUrls.local[0] ?? "http://localhost:5173/";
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
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|feedback loop|GL_INVALID|Tile unavailable/i.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 500));
  });
  const prefix =
    "/tmp/" + (compact ? "mobile-" : "") + (dev ? "dev-" : "") + "rail-";
  for (const name of process.argv.includes("--zoom")
    ? ["westtracks"]
    : ["easttracks", "stop12", "westtracks"]) {
    await page.goto(root + "?station=day&view=" + name);
    await page.waitForTimeout(4700);
    for (const light of ["day", "night"]) {
      await page.waitForTimeout(650);
      await page.screenshot({
        path: prefix + name + "-" + light + ".jpg",
        quality: 96,
      });
      if (light === "day") await page.click("#lighting");
    }
    console.log(name, await page.locator("#fps").innerText());
    assert.deepEqual(errors, []);
  }
  await page.click("#lighting");
  await page.evaluate(() => {
    window.stalls = [];
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        window.stalls.push({
          start: entry.startTime,
          duration: Math.round(entry.duration),
          render: Math.round(entry.renderStart - entry.startTime),
          scripts: entry.scripts.map((s) => [
            s.sourceFunctionName,
            s.sourceCharPosition,
            Math.round(s.duration),
          ]),
        });
    }).observe({ type: "long-animation-frame" });
  });
  for (let i = 0; i < 3; i++) {
    await page.click("#search");
    await page.fill("input", "Central Station");
    await page.locator(".place").first().click();
    await page.waitForTimeout(1200);
    const stats = await page.evaluate(async () => {
      const marks = [],
        start = performance.now();
      document.querySelector("#plus").click();
      for (let i = 0; i <= 120; i++)
        marks.push(await new Promise(requestAnimationFrame));
      const dt = marks
        .slice(1)
        .map((t, i) => t - marks[i])
        .sort((a, b) => a - b);
      return {
        stalls: window.stalls.filter((s) => s.start >= start - 16),
        fps: 120000 / (marks[120] - marks[0]),
        p95: dt[113],
        max: dt[119],
      };
    });
    console.log("Zoom", i, JSON.stringify(stats));
    await page.click("#home");
    await page.waitForTimeout(680);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server?.httpServer.close();
}
