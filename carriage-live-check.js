import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { closeModel } from "./vehicle-model.js";
const server = await preview({ preview: { port: 4198 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1400, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|GL_INVALID|Tile unavailable|Cabin detail unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 200));
  });
  await page.addInitScript((count) => {
    const gl = WebGL2RenderingContext.prototype,
      draw = gl.drawArraysInstanced;
    window.draws = 0;
    window.busiest = 0;
    gl.drawArraysInstanced = function (...args) {
      if (args[2] === count && args[3] > 0) {
        window.draws++;
        window.busiest = Math.max(window.busiest, args[3]);
      }
      return draw.apply(this, args);
    };
  }, closeModel("train")[0].attributes.position.count);
  const paired = process.argv.includes("--paired");
  if (paired) {
    // Deterministic stress fixture only. Shift a copy one platform
    // east of the recorded I train, leaving replay.json untouched.
    await page.route("**/replay.json", async (route) => {
      const response = await route.fetch();
      const rows = await response.json();
      const neighbour = rows
        .filter((r) => r[2] === "90-1020")
        .map((r) => {
          const copy = [...r];
          copy[2] = "90-fixture";
          copy[6] += 0.000188;
          return copy;
        });
      await route.fulfill({
        json: rows.concat(neighbour).sort((a, b) => a[0] - b[0]),
      });
    });
    await page.goto(
      server.resolvedUrls.local[0] + "?ride=train&view=seat&light=day",
    );
  } else {
    await page.goto(server.resolvedUrls.local[0] + "?flyover=day");
    await page.click("#home");
    await page.waitForTimeout(5000);
    console.log(await page.locator("#status").textContent());
    await page.click("#search");
    await page.fill("input", "train ");
    await page
      .locator("#results [data-mode=train]")
      .first()
      .click({ timeout: 8000 });
    await page.click("#seat");
  }
  await page.waitForFunction(() => window.draws > 8, null, {timeout: 15000});
  for (const id of ["seat", "cab", "alongside", "chase"]) {
    if (id !== "seat") await page.click("#" + id);
    assert.equal(
      await page.locator("#" + id).getAttribute("aria-pressed"),
      "true",
    );
    await page.waitForTimeout(850);
    const timing = await page.evaluate(async () => {
      const times = [],
        start = window.draws;
      for (let i = 0; i <= 150; i++)
        times.push(await new Promise(requestAnimationFrame));
      const dt = times
        .slice(1)
        .map((t, i) => t - times[i])
        .sort((a, b) => a - b);
      return {
        fps: Math.round(150000 / (times.at(-1) - times[0])),
        p95: dt[142],
        max: dt[149],
        draws: window.draws - start,
        busiest: window.busiest,
      };
    });
    console.log(id, timing);
    assert.ok(timing.draws > 0 && timing.busiest <= 2);
    if (paired && id === "seat") assert.equal(timing.busiest, 2);
    await page.screenshot({
      path:
        (paired ? "/tmp/paired-carriage-" : "/tmp/live-carriage-") +
        id +
        ".jpg",
      quality: 94,
    });
    await page.click("#lighting");
  }
  await page.click("#home");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
