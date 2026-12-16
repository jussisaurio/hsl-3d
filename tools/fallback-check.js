import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const prefix = process.argv[2] || "fallback";
const site = await createServer({
  server: { port: 4185, hmr: false },
  plugins: [
    {
      name: "expose-fallback",
      enforce: "pre",
      transform(source, id) {
        if (!process.argv.includes("--real") && id.includes("/tile.worker.js"))
          return source.replace(
            "local ? municipal(key, compact, progress) : null",
            "null",
          );
      },
    },
  ],
});
await site.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1250, height: 800 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|GL_INVALID|Tile unavailable/i.test(m.text())
    )
      errors.push(m.text().slice(-600));
  });
  await page.addInitScript(() => {
    globalThis.__HSL_REPLAY__ = true;
  });
  let municipal = false;
  page.on("request", (r) => {
    if (/city\/\d+-\d+-\d+.bin/.test(r.url())) municipal = true;
  });
  for (const view of process.argv.includes("--real")
    ? ["wood", "ruusulankatu", "taivallahti"]
    : [
        "wood",
        "ruusulankatu",
        "taivallahti",
        "leppasuo",
        "jatkasaari",
        "toolo",
      ]) {
    await page.goto(site.resolvedUrls.local[0] + "?district=day&view=" + view);
    await page.waitForTimeout(3500);
    assert.deepEqual(errors, []);
    if (!process.argv.includes("--real")) assert(!municipal);
    await page.addStyleTag({
      content: "#viewport > :not(canvas){visibility:hidden!important}",
    });
    for (const light of ["day", "night"]) {
      await page.screenshot({
        path: "/tmp/" + prefix + "-" + view + "-" + light + ".jpg",
        quality: 96,
      });
      if (light === "day") {
        await page.locator("#lighting").evaluate((e) => e.click());
        await page.waitForTimeout(800);
      }
    }
    assert.deepEqual(errors, []);
    console.log(view);
  }
} finally {
  await browser.close();
  await site.close();
}
