import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const compact = process.argv.includes("--compact"),
  dev = process.argv.includes("--dev");
const server = dev ? null : await preview({ preview: { port: 4196 } });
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
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|GL_INVALID|Tile unavailable|VALIDATE_STATUS/.test(m.text())
    )
      errors.push(m.text().slice(0, 200));
  });
  await page.goto(root + "?ride=train&light=day");
  await page.waitForTimeout(3800);
  const side = page.locator("#alongside");
  assert.deepEqual(errors, []);
  assert.equal(await side.getAttribute("aria-pressed"), "true");
  for (const light of ["day", "night", "curve"]) {
    if (light !== "day") await page.click("#lighting");
    await page.waitForTimeout(light === "curve" ? 8900 : 700);
    await page.screenshot({
      path:
        "/tmp/" + (compact ? "compact-" : "") + "collector-" + light + ".jpg",
      quality: 96,
    });
    console.log(
      light,
      await page.locator("#fps").textContent(),
      await page.locator("#line").textContent(),
    );
  }
  await side.click();
  assert.equal(await side.textContent(), "Roof");
  await page.click("#chase");
  assert.equal(
    await page.locator("#chase").getAttribute("aria-pressed"),
    "true",
  );
  await side.click();
  assert.equal(await side.getAttribute("aria-pressed"), "true");
  await page.click("#home");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server?.httpServer.close();
}
