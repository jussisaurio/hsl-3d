import { stationTile } from "../domain/grid.js";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const server = await preview({ preview: { port: 4179 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 940 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Night ground detail unavailable|Shader Error|VALIDATE_STATUS|WebGL: INVALID|mapped footprint fallback|Terrain unavailable|Tile unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 600));
    if (["warning", "error"].includes(m.type()))
      console.log(m.text().slice(0, 540));
  });
  const parts = new Set(),
    layers = new Set();
  page.on("response", (response) => {
    if (response.ok()) layers.add(new URL(response.url()).pathname);
    if (
      response.ok() &&
      response.url().endsWith(".webp") &&
      response.url().includes("/city/")
    )
      parts.add(response.url());
  });
  await page.goto(server.resolvedUrls.local[0] + "?flyover=day");
  assert.equal(
    await page.locator("#flyover").getAttribute("aria-pressed"),
    "true",
  );
  // A flight from a link can be paused and resumed.
  await page.click("#flyover");
  assert.equal(await page.locator("#flyover").innerText(), "Resume");
  assert.equal(await page.locator("#flyover").getAttribute("aria-label"), "Resume flyover");
  await page.click("#flyover");
  assert.equal(
    await page.locator("#flyover").getAttribute("aria-pressed"),
    "true",
  );
  await page.click("#home");
  const snap = async (name, t) => {
    await page.waitForTimeout(t);
    await page.screenshot({ path: "/tmp/real-" + name + ".jpg", quality: 96 });
    console.log(name, await page.locator("#fps").innerText());
  };
  await snap("day", 4300);
  assert.ok(
    await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .some((r) => r.name.includes("terrain.bin")),
    ),
  );
  assert.ok(parts.size >= 8, "missing municipal atlases");
  // The button starts the film, and stops it.
  const button = page.locator("#flyover");
  await button.click();
  await page.waitForFunction(() => document.querySelector("#flyover").getAttribute("aria-label").startsWith("Stop"));
  await snap("film", 2100);
  // The buttons fade during the film and come back when the mouse moves.
  await page.mouse.move(700, 400);
  await page.mouse.move(720, 420);
  await page.waitForTimeout(500);
  await button.click();
  assert.equal(await button.getAttribute("aria-pressed"), "false");
  await page.click("#lighting");
  await snap("night", 1600);
  await page.click("#lighting");
  await page.click("#search");
  await page.fill("input", "cathedral");
  await page.locator(".place").first().click({ timeout: 3000 });
  await snap("cathedral", 1600);
  await page.click("#search");
  await page.fill("input", "Central Station");
  await page.locator(".place").first().click({ timeout: 3000 });
  await snap("station", 1200);
  await page.click("#plus");
  await snap("close", 1100);
  await page.click("#home");
  await page.click("#lighting");
  await snap("downtown", 1200);
  for (const [q, label] of [
    ["South Harbour", "sea"],
    ["Station entrance", "stop"],
    ["Station platforms", "platforms"],
  ]) {
    await page.click("#search");
    await page.fill("input", q);
    await page.locator(".place").first().click({ timeout: 3000 });
    await snap(label + "-night", 2000);
    await page.click("#lighting");
    await snap(label, 1100);
    await page.click("#lighting");
  }
  assert.deepEqual(errors, []);
  for (const path of [
    "/ortho/",
    "/city/base/",
    "/traffic.json",
    "/stops.json",
    "/harbor.json",
  ]) {
    assert.ok(
      [...layers].some((p) => p.startsWith(path)),
      "Missing " + path,
    );
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
