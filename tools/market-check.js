import { stand } from "../market.js";
import { kauppatori } from "../domain/kauppatori.js";
const { stalls } = kauppatori;
import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const compact = process.argv.includes("--compact");
const prefix = compact ? "compact-" : "";
const server = await preview({ preview: { port: 4197 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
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
  await page.addInitScript(
    ({ count, indices }) => {
      const gl = WebGL2RenderingContext.prototype,
        draw = gl.drawElementsInstanced;
      window.stallFrames = 0;
      gl.drawElementsInstanced = function (...args) {
        if (args[4] === count && indices.includes(args[1]))
          window.stallFrames++;
        return draw.apply(this, args);
      };
    },
    {
      count: stalls.length,
      indices: [stand(true).index.count, stand(false).index.count],
    },
  );
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|GL_INVALID|WebGL: INVALID|Using base municipal detail|Native wall unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 1300));
  });
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await page.goto(server.resolvedUrls.local[0] + "?harbor=day&view=market");

  for (const name of [
    "Market",
    "Stalls",
    "Textiles",
    "Aisle",
    "Keisarinnankivi",
    "Pohjoisesplanadi 7",
  ]) {
    if (name !== "Market") {
      await page.click("#search");
      await page.fill("input", "Kauppatori · " + name);
      await page.locator("#results .place").first().click();
    }
    await page.waitForTimeout(name === "Market" ? 4800 : 1800);
    for (const light of ["day", "night"]) {
      await page.evaluate(() => (window.stallFrames = 0));
      await page.waitForTimeout(1200);
      assert.deepEqual(errors, []);
      assert.equal(
        await page.evaluate(() => window.stallFrames > 0),
        light === "day",
      );
      await page.screenshot({
        path: "/tmp/" + prefix + "market-" + name + "-" + light + ".jpg",
        quality: 96,
      });
      console.log(name, light, await page.locator("#fps").innerText());
      await page.click("#lighting");
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
