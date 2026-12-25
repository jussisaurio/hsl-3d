import { chromium, webkit } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const server = live ? null : await preview({ preview: { port: 4183 } });
const url =
  server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      });
      const errors = [];
      page.on("pageerror", (e) => {
        errors.push(e.message);
        console.error(e.message);
      });
      page.setDefaultTimeout(10500);
      await page.addInitScript(() => {
        window.__HSL_REPLAY__ = true;
        window.copies = 0;
        const c = CanvasRenderingContext2D.prototype,
          draw = c.drawImage;
        c.drawImage = function (...args) {
          if (this.canvas.id === "portrait") window.copies++;
          return draw.apply(this, args);
        };
      });
      const tap = (s) => page.tap(s);
      const copies = () => page.evaluate(() => window.copies);
      const shot = (name) =>
        page.screenshot({
          path: "/tmp/strip-" + engine.name() + "-" + name + ".jpg",
          quality: 94,
        });
      const select = async (query) => {
        await tap("#search");
        await page.fill("#finder input", query);
        await page.locator("#results [data-mode]").first().tap();
        await page.waitForSelector("#info.vehicle-strip");
        await page.waitForTimeout(500);
      };
      await page.goto(url + "?station=day");
      await page.waitForTimeout(2800);
      await select("67");
      assert.equal(await copies(), 0);
      const id = await page.getAttribute("#line", "data-id");
      const changes = await page.evaluate(async () => {
        let count = 0;
        const observer = new MutationObserver(
          (records) => (count += records.length),
        );
        for (const selector of ["#line", "#info h2", "#portrait"]) {
          observer.observe(document.querySelector(selector), {
            childList: true,
            attributes: true,
            attributeFilter: ["hidden", "data-id"],
          });
        }
        await new Promise((resolve) => setTimeout(resolve, 850));
        observer.disconnect();
        return count;
      });
      assert.equal(
        changes,
        0,
        "Stable route, headsign and preview should not mutate",
      );
      for (const [width, height] of [
        [390, 844],
        [320, 568],
        [375, 620],
        [844, 390],
        [390, 844],
      ]) {
        await page.setViewportSize({ width, height });
        await page.waitForTimeout(450);
        const box = await page.locator("#info").boundingBox();
        console.log(engine.name(), width, box, await page.innerText("#info"));
        await shot(width);
        assert(box.height <= 64 && box.y + box.height < height);
        assert.equal(await page.innerText("#seat"), "Ride");
        for (const sel of ["#seat", "#close", "#vehicle-details"])
          await page.tap(sel, { trial: true });
        await tap("#vehicle-details");
        await page.waitForSelector("#info:not(.vehicle-strip)");
        if (height > 650) await page.waitForFunction(() => window.copies === 1);
        await shot(width + "-expanded");
        for (const selector of [
          "#close",
          "#seat",
          "#cab",
          "#chase",
          "#follow",
          "#alongside",
          "#punch",
          "#vehicle-details",
        ]) {
          await page.tap(selector, { trial: true, timeout: 2500 });
        }
        const rect = (sel) => page.locator(sel).boundingBox();
        const header = await rect("#seat"),
          destination = await rect("#info h2");
        assert(header.y + header.height <= destination.y);
        const info = await rect("#info"),
          nav = await rect("nav");
        assert(info.y + info.height <= nav.y);

        assert(
          await page
            .locator("#info")
            .evaluate((e) => e.scrollWidth <= e.clientWidth),
        );
        await tap("#vehicle-details");
        assert.equal(await page.getAttribute("#line", "data-id"), id);
        assert.equal(await copies(), 1);
      }
      await tap("#seat");
      await page.waitForSelector("body.seated #ride-open");
      await tap("#ride-open");
      assert.equal(
        await page.getAttribute("#passenger", "aria-pressed"),
        "true",
      );
      assert.equal(await page.innerText("#seat"), "Orbit");
      await tap("#seat");
      await page.waitForSelector("#info.vehicle-strip");
      await tap("#close");
      assert(await page.isHidden("#info"));
      await select("metro");
      // The nearest one is under the centre, and has a seat there too.
      assert(await page.isVisible("#seat"));
      await tap("#vehicle-details");
      assert(await page.isVisible("#follow"));
      assert.equal(await copies(), 1);
      await tap("#close");
      await select("train");
      await tap("#vehicle-details");
      await page.waitForFunction(() => window.copies === 2);
      await shot("train");
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        "two preview copies, no extra copies on collapse, orbit, boarding or metro",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
