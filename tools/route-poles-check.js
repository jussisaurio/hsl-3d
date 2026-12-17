import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const packaged = process.argv.includes("--pages");
const server = live
  ? null
  : await preview({
      ...(packaged
        ? {
            configFile: false,
            base: "/hsl-3d/",
            build: { outDir: "dist-pages" },
          }
        : {}),
      preview: { port: 4183 },
    });
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1290, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 844 },
      hasTouch: width === 390,
    });
    page.setDefaultTimeout(7500);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(() => {
      window.__HSL_REPLAY__ = true;
      const c = CanvasRenderingContext2D.prototype,
        arc = c.arc,
        clear = c.clearRect;
      c.clearRect = function (...args) {
        if (this.canvas.id === "overlay") window.dots = [];
        return clear.apply(this, args);
      };
      c.arc = function (x, y, r, ...args) {
        if (
          this.canvas.id === "overlay" &&
          r === 4 &&
          this.fillStyle === "#ffffff" &&
          this.strokeStyle === "#39adff" &&
          x > 20 &&
          x < innerWidth - 20 &&
          y > 95 &&
          y < innerHeight - 100
        )
          window.dots.push({ x, y });
        return arc.call(this, x, y, r, ...args);
      };
    });
    await page.goto(
      (server?.resolvedUrls.local[0] ??
        "https://jussisaurio.github.io/hsl-3d/") + "?station=day",
    );
    await page.waitForTimeout(2600);
    assert.deepEqual(errors, []);
    await page.click("#search");
    await page.fill("#finder input", "67");
    await page.locator("#results [data-mode=bus]").first().click();
    await page.waitForTimeout(750);
    await page.evaluate(() => {
      for (let i = 0; i < 9; i++) document.querySelector("#minus").click();
    });
    await page.waitForTimeout(1500);
    let target;
    for (let i = 0; i < 4 && !target; i++) {
      for (const { x, y } of await page.evaluate(() => window.dots)) {
        await page.mouse.move(x, y);
        const name = await page.getAttribute("#overlay", "title");
        if (
          name &&
          (await page.evaluate(
            ([x, y]) => document.elementFromPoint(x, y)?.id === "overlay",
            [x, y],
          ))
        ) {
          target = { x, y, name };
          break;
        }
      }
      if (!target) {
        await page.click("#minus");
        await page.waitForTimeout(600);
      }
    }
    console.log(width, target, errors);
    await page.screenshot({ path: "/tmp/pole-map-" + width + ".jpg" });
    assert(target);
    const { x, y, name } = target;
    if (width === 1290 && !live && !packaged) {
      // A late register response cannot move the camera after dismissal.
      let resume;
      const delay = new Promise((r) => (resume = r));
      await page.route("**/route-points.json", async (r) => {
        await delay;
        await r.continue();
      });
      const sent = page.waitForRequest("**/route-points.json");
      await page.mouse.click(x, y);
      await sent;
      await page.keyboard.press("Escape");
      const done = page.waitForResponse("**/route-points.json");
      resume();
      await done;
      await page.waitForTimeout(300);
      assert(!(await page.isVisible("#stop-watch")));
      assert(!(await page.isVisible("#finder")));
      assert(await page.isVisible("#info"));
      await page.mouse.move(x, y);
      assert.equal(await page.getAttribute("#overlay", "title"), name);
    }
    if (width === 390) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
    await page.waitForSelector("#stop-watch");
    console.log(await page.innerText("#stop-watch"));
    assert.equal(
      await page.innerText("#stop-watch .pole strong"),
      name.split(" · ")[0],
    );
    await page.screenshot({ path: "/tmp/pole-watch-" + width + ".jpg" });
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
  await server?.close();
}
