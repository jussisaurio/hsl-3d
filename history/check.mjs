// Run from the repository root after npm run build.
import { preview } from "vite";
import { chromium, webkit } from "playwright";
import { readFileSync as read } from "node:fs";
import assert from "node:assert/strict";
const records = JSON.parse(read(new URL("photos.json", import.meta.url)));
const live = process.argv.includes("--live");
const packed = process.argv.includes("--pages");
const server = live
  ? null
  : await preview({
      ...(packed && {
        configFile: false,
        base: "/hsl-3d/",
        build: { outDir: "dist-pages" },
      }),
      preview: { host: "127.0.0.1", port: 4293 },
    });
const url =
  server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit,
      browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const p = await browser.newPage({
        serviceWorkers: "block",
        isMobile: phone,
        hasTouch: phone,
        viewport: phone
          ? { width: 320, height: 568 }
          : { width: 1280, height: 800 },
      });
      const errors = [],
        images = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("request", (r) => {
        const src = new URL(r.url());
        if (src.hostname.endsWith("finna.fi")) errors.push(src.href);
        if (
          src.pathname.includes("/assets/") &&
          records.some(
            (q) =>
              src.pathname.includes("/" + q.name + "-") &&
              src.pathname.endsWith(".jpg"),
          )
        )
          images.push(src.href);
      });
      const click = (k) => p.click('#excursion [data-go="' + k + '"]');
      await p.goto(url + "?recording=1&district=day&view=pasila");
      await p.click("#trips");
      await p.waitForSelector('[data-go="timeMachine"]');
      assert.equal(images.length, 0);
      await click("timeMachine");
      const ready = () =>
        p.waitForFunction(
          () => document.querySelector(".chrono-image img")?.naturalWidth > 0,
        );
      await ready();
      assert.equal(images.length, 1);
      await click("zoom");
      assert.equal(images.length, 1);
      await click("visit");
      await p.waitForSelector(".chrono-pin:not([hidden])");
      await click("return");
      await click("quiz");
      const ids = new Set();
      for (let i = 1; i <= 5; i++) {
        await ready();
        const src = await p.getAttribute(".chrono-image img", "src");
        const item = records.find((r) => src.includes("/" + r.name + "-"));
        assert.ok(item);
        ids.add(item.id);
        assert.equal(await p.innerText(".chrono-top b"), "????");
        assert.ok(
          await p.evaluate(() => {
            const root = document.querySelector("#excursion");
            return root.scrollWidth <= root.clientWidth + 1;
          }),
        );
        await p
          .locator(".chrono-guess button")
          .filter({ hasText: String(Math.floor(item.year / 10) * 10) + "s" })
          .click();
        assert.match(
          await p.innerText(".chrono-score"),
          new RegExp("^" + i + " correct"),
        );
        if (i !== 5) await click("quiz");
      }
      assert.equal(ids.size, 5);
      await p.screenshot({ path: "/tmp/archive-" + engine.name() + ".jpg" });
      await click("browse");
      await click("compare");
      const slider = p.locator(".chrono-stage input");
      const years = new Set();
      for (let i = 0; i < 4; i++) {
        if (i) await click("another");
        await p.waitForFunction(
          () => document.querySelector(".chrono-old img")?.naturalWidth > 0,
        );
        const year = await p.innerText(".chrono-stage b:first-of-type");
        years.add(year);
        assert.equal(await slider.inputValue(), "50");
        assert(await p.isVisible(".chrono-dock .chrono-credit a"));
        assert(
          await p.evaluate(() =>
            Array.from(
              document.querySelectorAll(".chrono-dock, .chrono-dock button"),
            ).every((node) => {
              const rect = node.getBoundingClientRect();
              return (
                rect.left >= 0 &&
                rect.right <= innerWidth + 1 &&
                rect.bottom <= innerHeight + 1 &&
                rect.top >= 0
              );
            }),
          ),
        );
        await p.waitForTimeout(2000);
        await p.screenshot({ path: "/tmp/then-" + engine.name() + i + ".jpg" });
        if (phone) await p.touchscreen.tap(78, 180);
        else {
          await slider.focus();
          await p.keyboard.press("Home");
        }
        assert(Number(await slider.inputValue()) < 35);
      }
      assert.equal(years.size, 4);
      await click("album");
      assert(await p.isVisible(".chrono-film .chrono-credit"));
      await click("compare");
      assert.equal(
        await p.innerText(".chrono-stage b:first-of-type"),
        Array.from(years).at(-1),
      );
      if (phone) {
        await p.setViewportSize({ width: 568, height: 320 });
        await p.waitForTimeout(500);
        await p.screenshot({ path: "/tmp/then-landscape.jpg" });
      } else {
        const box = await slider.boundingBox();
        await p.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.44);
        await p.mouse.down();
        await p.mouse.move(
          box.x + box.width * 0.85,
          box.y + box.height * 0.44,
          { steps: 6 },
        );
        await p.mouse.up();
        assert(Number(await slider.inputValue()) > 75);
      }
      await click("walkHere");
      assert(await p.isHidden("#excursion"));
      assert.equal(await p.getAttribute("#mode-walk", "aria-pressed"), "true");
      assert.equal(await p.locator(".chrono-split").count(), 0);
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        "Time machine, lazy archive, five-photo round and four street comparisons passed",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
