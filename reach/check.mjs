import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { serviceStart } from "./reach-engine.mjs";
const meta = JSON.parse(
  readFileSync(new URL("./network.source.json", import.meta.url)),
);
const day = new Date(Date.parse(meta.firstDay) + 86400000)
  .toISOString()
  .slice(0, 10);
const instant = serviceStart(day) + 8 * 3600000;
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
      preview: { host: "127.0.0.1", port: 4295 },
    });
const url =
  server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const p = await browser.newPage({
        viewport: phone
          ? { width: 320, height: 568 }
          : { width: 1280, height: 800 },
        isMobile: phone,
        hasTouch: phone,
        serviceWorkers: "block",
      });
      p.setDefaultTimeout(16000);
      const errors = [],
        loaded = [],
        workers = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("request", (r) => loaded.push(r.url()));
      p.on("worker", (w) => {
        if (w.url().includes("reach.worker")) workers.push(w);
      });
      const go = (k) => p.click('#excursion [data-go="' + k + '"]');
      const status = () => p.innerText(".reach-status");
      const ready = () =>
        p.waitForFunction(() =>
          / [\d,]+ stop points$/.test(
            document.querySelector(".reach-status")?.textContent,
          ),
        );
      await p.addInitScript(() => (window.__HSL_REPLAY__ = true));
      await p.goto(url + "?recording=1&district=day");
      await p.click("#trips");
      await p.waitForSelector("#excursion [data-go=reach]");
      const timetable = /\/(?:network|shore)-[^/]+\.pack$/;
      assert(!loaded.some((s) => timetable.test(s)));
      await p.evaluate((t) => {
        Date.now = () => t;
      }, instant);
      await go("reach");
      await ready();
      console.log(engine.name(), await status());
      assert.equal(loaded.filter((s) => timetable.test(s)).length, 2);
      assert.match(await status(), /08:00 → 08:30/);
      async function layout() {
        const panel = await p.locator("#excursion").evaluate((root) => {
          const canvas = root.querySelector("canvas").getBoundingClientRect();
          const rect = root.getBoundingClientRect();
          return {
            width: canvas.width,
            overflow: root.scrollWidth - root.clientWidth,
            offscreen:
              rect.left < 0 ||
              rect.top < 0 ||
              rect.right > innerWidth + 1 ||
              rect.bottom > innerHeight + 1,
            buttons: [...root.querySelectorAll(".reach-chart button")].some(
              (b) =>
                b.getBoundingClientRect().left < canvas.right ||
                b.scrollWidth > b.clientWidth + 1,
            ),
          };
        });
        assert.ok(panel.width >= 222, JSON.stringify(panel));
        assert.ok(
          panel.overflow <= 1 && !panel.offscreen && !panel.buttons,
          JSON.stringify(panel),
        );
      }
      await layout();
      const field = p.locator(".reach-search input");
      const hit = p.locator(".reach-hits button").first();
      await field.fill("pasila");
      await hit.waitFor();
      const code = (await hit.innerText()).match(/H[0-9]{4}/)[0];
      assert.match(await hit.innerText(), /min/);
      await field.press("Enter");
      await p.waitForSelector(".reach-route .reach-gap");
      const chosen = p.locator(".reach-picker div");
      assert((await chosen.innerText()).includes(code));
      if (process.argv.includes("--shots"))
        await p.screenshot({ path: "/tmp/selected-" + engine.name() + ".jpg" });
      const comparison = p.locator(".reach-options button");
      assert.equal(await comparison.count(), 3);
      assert.match(await comparison.first().innerText(), /08:00/);
      const later = await comparison.nth(1).innerText();
      assert.match(later, /08:30/);
      await comparison.nth(1).click();
      await ready();
      await p.waitForSelector(".reach-route .reach-gap");
      assert.equal(await comparison.nth(1).innerText(), later);
      assert.equal(
        await comparison.nth(1).getAttribute("aria-pressed"),
        "true",
      );
      assert((await chosen.innerText()).includes(code));
      await go("d0");
      await ready();
      await field.fill(code);
      assert((await hit.innerText()).includes(code));
      await hit.click();
      await go("m10");
      assert.match(await status(), /08:10/);
      await go("m60");
      assert.match(await status(), /09:00/);
      assert((await chosen.innerText()).includes(code));
      await go("reset");
      await ready();
      await go("previous");
      await p.waitForSelector(".reach-route strong");
      await go("plus");
      await go("minus");
      await go("fit");
      if (process.argv.includes("--shots"))
        await p.screenshot({ path: "/tmp/reach-" + engine.name() + ".jpg" });
      if (phone) {
        for (const [width, height] of [
          [844, 390],
          [390, 844],
          [320, 568],
        ]) {
          await p.setViewportSize({ width, height });
          await p.waitForFunction(
            ([w, h]) =>
              Math.abs(document.querySelector("#viewport").clientWidth - w) <
                2 &&
              Math.abs(document.querySelector("#viewport").clientHeight - h) <
                2,
            [width, height],
          );
          await layout();
          if (process.argv.includes("--shots"))
            await p.screenshot({ path: "/tmp/reach-" + width + ".jpg" });
        }
      }
      await go("start");
      await ready();
      assert.doesNotMatch(await p.innerText(".reach-origin"), /My location/);
      await go("reset");
      await ready();
      assert.match(await p.innerText(".reach-origin"), /My location/);
      await p.evaluate(
        (t) => {
          Date.now = () => t;
        },
        instant + 15.75 * 3600000,
      );
      await go("d30");
      await ready();
      assert.match(await status(), /00:15/);
      await p.evaluate(
        (t) => {
          Date.now = () => t;
        },
        serviceStart(meta.lastDay) + 86400000,
      );
      await go("d0");
      assert.match(await status(), /Outside this timetable/);
      await go("back");
      assert(!(await p.locator(".reach-status").count()));
      await go("reach");
      await go("back");
      await go("pulse");
      await p.waitForSelector(".city-pulse");
      assert(!(await p.locator(".reach-status").count()));
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        "scheduled travel, rollover and close passed",
        workers.length,
        "worker events",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
