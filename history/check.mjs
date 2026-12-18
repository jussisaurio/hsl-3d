// Run from the repository root after npm run build.
import { preview } from "vite";
import { chromium, webkit } from "playwright";
import { readFileSync as read } from "node:fs";
import assert from "node:assert/strict";
const records = JSON.parse(read(new URL("photos.json", import.meta.url)));
const live = process.argv.includes("--live");
const packed = process.argv.includes("--pages");
const server = live ? null : await preview({
  ...(packed && {configFile: false, base: "/hsl-3d/", build: {outDir: "dist-pages"}}),
  preview: { host: "127.0.0.1", port: 4293 },
});
const url = server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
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
      await click("close");
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        "Time machine, lazy archive and five-photo round passed",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
