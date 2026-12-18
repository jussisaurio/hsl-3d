import { chromium, webkit } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const server = live
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4196 } });
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const p = await browser.newPage(
        phone
          ? {
              viewport: { width: 390, height: 844 },
              isMobile: true,
              hasTouch: true,
            }
          : { viewport: { width: 1366, height: 850 } },
      );
      p.setDefaultTimeout(10000);
      const errors = [],
        loaded = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("request", (r) => loaded.push(r.url()));
      await p.addInitScript(() => (window.__HSL_REPLAY__ = true));
      const root =
        server?.resolvedUrls.local[0] ??
        "https://jussisaurio.github.io/hsl-3d/";
      await p.goto(root);
      await p.waitForFunction(
        () => document.querySelector("#status").textContent === "Replay",
      );
      const go = (id) => p.click('[data-go="' + id + '"]');
      await p.click("#trips");
      await p.waitForSelector("[data-go=radar]");
      assert(!loaded.some((s) => s.includes("fleet-radar")));
      await go("radar");
      await p.waitForSelector(".fleet-radar canvas");
      const pick = p.locator(".radar-picker b");
      await p.waitForSelector("[data-go=board]:enabled");
      for (const range of [500, 10000, 2000]) {
        await go(range);
        assert.equal(
          await p.getAttribute('[data-go="' + range + '"]', "aria-pressed"),
          "true",
        );
        console.log(
          engine.name(),
          range,
          await p.innerText(".radar-status"),
          await pick.innerText(),
        );
      }
      await go("train");
      assert.match(await pick.innerText(), /^Train /);
      await go("ferry");
      assert(await p.isDisabled("[data-go=board]"));
      await go("all");
      await go("next");
      await go("previous");
      await p.locator(".fleet-radar canvas").click();
      await p.waitForTimeout(1250);
      assert(
        await p
          .locator("#excursion")
          .evaluate(
            (el) =>
              el.scrollWidth <= el.clientWidth &&
              el.getBoundingClientRect().right <= innerWidth,
          ),
      );
      await p.screenshot({ path: "/tmp/radar-" + engine.name() + ".jpg" });
      await go("back");
      assert(!(await p.locator(".fleet-radar canvas").count()));
      await go("radar");
      await p.waitForSelector("[data-go=board]:enabled");
      const line = (await pick.innerText()).split(" · ")[0].split(" ")[1];
      await go("board");
      await p.waitForSelector("#info");
      await p.waitForFunction(
        (line) => document.querySelector("#line").textContent.includes(line),
        line,
      );
      assert(await p.isHidden("#excursion"));
      assert.deepEqual(errors, []);
      console.log("Boarded", line);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
