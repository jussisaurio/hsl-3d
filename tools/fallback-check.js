import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const balconies = process.argv.includes("--balconies");
const prefix = process.argv[2] || "fallback";
const site = await createServer({
  server: { port: 4185, hmr: false },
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
    const gl = WebGL2RenderingContext.prototype,
      draw = gl.drawElementsInstanced;
    globalThis.bayCount = 0;
    gl.drawElementsInstanced = function (...args) {
      if (args[1] === 360 && !globalThis.bayCount) {
        const program = this.getParameter(this.CURRENT_PROGRAM);
        if (this.getAttribLocation(program, "anchor") >= 0)
          globalThis.bayCount = args[4];
      }
      return draw.apply(this, args);
    };
  });
  const fallback = !balconies && !process.argv.includes("--real");
  let manifestRequests = 0;
  if (fallback) {
    await page.route("**/city/index.json*", route => {
      manifestRequests++;
      return route.fulfill({ json: {} });
    });
  }
  let municipal = false;
  page.on("request", (r) => {
    if (/city\/\d+-\d+-\d+.bin/.test(r.url())) municipal = true;
  });
  for (const view of balconies
    ? ["balconies", "panel", "brick"]
    : process.argv.includes("--real")
      ? ["wood", "ruusulankatu", "taivallahti"]
      : [
          "wood",
          "ruusulankatu",
          "taivallahti",
          "leppasuo",
          "jatkasaari",
          "toolo",
        ]) {
    const before = manifestRequests;
    await page.goto(site.resolvedUrls.local[0] + "?district=day&view=" + view);
    await page.waitForTimeout(3500);
    assert.deepEqual(errors, []);
    if (balconies) {
      await page.waitForFunction(() => window.bayCount > 0, null, {
        timeout: 6000,
      });
    } else if (fallback) {
      assert(manifestRequests > before, "Missing fallback manifest request for " + view);
      assert(!municipal, "Loaded municipal geometry for " + view);
    }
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
    if (balconies) {
      const stats = await page.evaluate(async () => {
        const el = document.querySelector("#overlay"),
          t = [];
        for (let i = 0; i < 181; i++) {
          t.push(await new Promise(requestAnimationFrame));
          el.dispatchEvent(
            new WheelEvent("wheel", {
              altKey: true,
              deltaX: i < 90 ? 2 : -2,
              bubbles: true,
              cancelable: true,
            }),
          );
        }
        const intervals = t
          .slice(1)
          .map((v, i) => v - t[i])
          .sort((a, b) => a - b);
        return {
          instances: window.bayCount,
          p95: intervals[171],
          gaps: intervals.filter((t) => t > 25).length,
        };
      });
      console.log(view, stats);
      assert(stats.p95 <= 18 && stats.gaps <= 3, "Balcony pan frame budget");
      assert.deepEqual(errors, []);
    } else console.log(view);
  }
} finally {
  await browser.close();
  await site.close();
}
