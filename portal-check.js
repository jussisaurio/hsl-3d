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
    await session.send("Emulation.setHardwareConcurrencyOverride", {
      hardwareConcurrency: 4,
    });
  }
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|Tile unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 800));
  });
  await page.goto(
    server.resolvedUrls.local[0] +
      (compact ? "?station=day&view=clock" : "?station=day"),
  );
  async function visit(name) {
    await page.click("#search");
    await page.fill("input", name);
    await page.locator(".place").first().click({ timeout: 3000 });
  }
  if (compact) {
    await page.waitForTimeout(3300);
    await page.screenshot({ path: "/tmp/compact-clock-link.jpg" });
    await visit("Station entrance");
  }
  const snap = async (label) => {
    await page.screenshot({
      path: "/tmp/" + (compact ? "compact-" : "") + "portal-" + label + ".jpg",
      quality: 96,
    });
    console.log(label, await page.locator("#fps").textContent());
  };
  await page.waitForTimeout(3800);
  await snap("day");
  await page.click("#lighting");
  await page.waitForTimeout(1400);
  await snap("night");
  await page.click("#lighting");
  await visit("Station forecourt");
  await page.waitForTimeout(1500);
  await snap("side");
  await visit("Central Station");
  await page.waitForTimeout(1800);
  await snap("roof");
  await visit("Railway clock");
  await page.waitForTimeout(1700);
  await snap("tower");
  await page.click("#lighting");
  await page.waitForTimeout(1700);
  await snap("tower-night");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
