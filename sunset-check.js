import { chromium } from "playwright";
import { preview, createServer } from "vite";
import assert from "node:assert/strict";
const dev = process.argv.includes("--dev");
const server = dev
  ? await createServer({ server: { port: 4195, hmr: false } })
  : await preview({ preview: { port: 4195 } });
if (dev) await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
try {
  for (const mode of process.argv.includes("--quick")
    ? ["sunset"]
    : ["day", "sunset", "compact"]) {
    const compact = mode === "compact";
    const page = await browser.newPage({
      viewport: compact
        ? { width: 412, height: 850 }
        : { width: 1280, height: 720 },
    });
    await page.addInitScript((compact) => {
      if (compact)
        Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
    }, compact);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (
        /Shader Error|VALIDATE_STATUS|WebGL: INVALID|Terrain unavailable|Tile unavailable/.test(
          m.text(),
        )
      )
        errors.push(m.text().slice(0, 800));
    });
    await page.goto(
      server.resolvedUrls.local[0] +
        "?station=day&view=lasipalatsi&recording" +
        (mode === "day" ? "" : "&sunset"),
    );
    await page.waitForFunction(
      () => performance.getEntriesByName("hsl-station")[0]?.detail === 8,
    );
    await page.waitForTimeout(5000);
    await page.screenshot({
      path: "/tmp/lasipalatsi-" + mode + ".jpg",
      quality: 94,
    });
    await page.addStyleTag({
      content:
        "#viewport > :not(canvas){visibility:hidden!important} #overlay{visibility:hidden!important}",
    });
    await page.screenshot({
      path: "/tmp/lasipalatsi-" + mode + "-clean.jpg",
      quality: 94,
    });
    for (const [at, step] of [
      ["21:35:56", "approach"],
      ["21:35:58", "arrival"],
      ["21:36:00", "pass"],
    ]) {
      await page.waitForFunction(
        (t) => document.querySelector("time").textContent.includes(t),
        at,
      );
      await page.screenshot({
        path: "/tmp/lasipalatsi-" + mode + "-" + step + ".jpg",
        quality: 95,
      });
    }
    console.log(mode, await page.locator("#fps").textContent(), errors);
    await page.close();
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
  if (dev) await server.close();
  else server.httpServer.close();
}
