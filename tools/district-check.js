import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const original = process.argv.includes("--baseline");
const compact = process.argv.includes("--compact");
const server = await preview({ preview: { port: 4183 } });
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 940 },
  });
  if (compact) {
    const c = await page.context().newCDPSession(page);
    await c.send("Emulation.setHardwareConcurrencyOverride", {
      hardwareConcurrency: 4,
    });
  }
  if (original) {
    const index = JSON.parse(await readFile("public/city/index.json", "utf8"));
    await page.route("**/city/index.json", (r) =>
      r.fulfill({
        json: Object.fromEntries(
          Object.entries(index).filter(([id]) => /^932[67]-474[12]$/.test(id)),
        ),
      }),
    );
  }
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|mapped footprint fallback|Base municipal imagery only|Using base municipal detail|Roof details unavailable|Terrain unavailable|Tile unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 600));
  });
  const loaded = new Set();
  page.on("response", (r) => {
    if (r.ok()) loaded.add(new URL(r.url()).pathname);
  });
  await page.goto(server.resolvedUrls.local[0] + "?flyover=day");
  await page.click("#home");
  for (const [query, name, tile] of [
    ["Olympic Stadium", "stadium", "9326-4740"],
    ["Kaapelitehdas", "cable", "9325-4743"],
    ["Hietalahti Market", "market", "9326-4743"],
  ]) {
    await page.click("#search");
    await page.fill("input", query);
    await page.locator(".place").first().click({ timeout: 3000 });
    const timing = await page.evaluate(async () => {
      const dt = [];
      const start = performance.now();
      let prev = start;
      while (performance.now() - start < 3300) {
        await new Promise(requestAnimationFrame);
        const now = performance.now();
        dt.push(now - prev);
        prev = now;
      }
      dt.sort((a, b) => a - b);
      return {
        fps: +((1000 * dt.length) / (prev - start)).toFixed(1),
        p95ms: +dt[Math.floor(dt.length * 0.95)].toFixed(1),
        worstMs: +dt.at(-1).toFixed(1),
        stalls: dt.filter((x) => x > 50).length,
      };
    });
    console.log("arriving", name, timing);
    if (!original) assert.ok(loaded.has("/city/" + tile + "-0.webp"), tile);
    if (!original)
      assert.ok(
        [...loaded].some(
          (p) =>
            p.startsWith("/city/detail/" + tile + "-") && p.endsWith(".webp"),
        ),
        tile + " detail",
      );
    if (!original && name === "market")
      assert.ok(
        loaded.has("/city/detail/9326-4743-16-37306-18972.webp"),
        "Hietalahti Market Hall detail",
      );
    for (const light of ["day", "night"]) {
      const id =
        (original ? "before-" : compact ? "compact-" : "district-") +
        name +
        "-" +
        light;
      await page.waitForTimeout(1100);
      await page.screenshot({ path: "/tmp/" + id + ".jpg", quality: 95 });
      console.log(id, await page.locator("#fps").innerText());
      await page.click("#lighting");
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
