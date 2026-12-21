import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";

const functional = process.argv.includes("--functional");
const server = await preview({ preview: { port: 4194 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const mode of ["mobile", "desktop", "fallback"]) {
    const mobile = mode === "mobile",
      fallback = mode === "fallback";
    const page = await browser.newPage({
      hasTouch: mobile,
      isMobile: mobile,
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1400, height: 900 },
    });
    if (mobile) {
      const session = await page.context().newCDPSession(page);
      await session.send("Emulation.setHardwareConcurrencyOverride", {
        hardwareConcurrency: 4,
      });
    }
    const errors = [],
      warnings = [],
      assets = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (
        /Shader Error|VALIDATE_STATUS|WebGL: INVALID|GL_INVALID/.test(m.text())
      )
        errors.push(m.text().slice(0, 1000));
      if (
        /Using procedural cloud cover|Using plain ferry benches/.test(m.text())
      )
        warnings.push(m.text());
    });
    const city = new Set();
    const files = /\/(sky-\d+.webp|ferry-wood.jpg)$/;
    if (fallback) await page.route(files, (r) => r.abort());
    if (fallback)
      await page.route("**/city/detail/sections.bin", (r) => r.abort());
    page.on("response", (r) => {
      if (r.ok() && r.url().includes("/city/detail/"))
        city.add(r.url().split("/").at(-1));
      if (files.test(r.url()) && r.ok()) assets.push(new URL(r.url()).pathname);
    });
    await page.goto(server.resolvedUrls.local[0] + "?crossing=day&view=deck");
    await page.waitForSelector('#alongside[aria-pressed="true"]', {
      state: "attached",
    });
    await page.waitForTimeout(4300);
    assert.deepEqual(
      assets.sort(),
      fallback
        ? []
        : ["/ferry-wood.jpg", mobile ? "/sky-2048.webp" : "/sky-4096.webp"],
    );
    assert.equal(warnings.length, fallback ? 2 : 0);
    assert.equal(await page.locator("#status").textContent(), "Replay");
    for (const light of ["day", "night"]) {
      if (!functional) {
        const stats = await page.evaluate(async () => {
          const t = [];
          for (let i = 0; i < 151; i++)
            t.push(await new Promise(requestAnimationFrame));
          const dt = t
            .slice(1)
            .map((v, i) => v - t[i])
            .sort((a, b) => a - b);
          return {
            fps: 150000 / (t.at(-1) - t[0]),
            p95: dt[142],
            max: dt.at(-1),
          };
        });
        console.log(mode, light, stats);
      } else
        await page.waitForFunction(
          (day) => document.body.classList.contains("day") === day,
          light === "day",
        );
      await page.screenshot({
        path: "/tmp/" + mode + "-promenade-" + light + ".jpg",
        quality: 96,
      });
      await page.click("#lighting");
    }
    console.log(
      "Shoreline",
      mode,
      [...city].filter((name) => name.endsWith(".webp")),
    );
    assert.equal(city.has("sections.bin"), !fallback);
    assert.equal(city.has("17-74621-37940.webp"), !fallback);
    if (mobile) await page.tap("#ride-open");
    await page.click("#alongside");
    assert.equal(await page.locator("#alongside").innerText(), "Deck");
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
