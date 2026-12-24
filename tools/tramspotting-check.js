import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "vite";
const site = await createServer({ server: { port: 4195, hmr: false } });
await site.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const mobile of [false, true]) {
    const page = await browser.newPage({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1280, height: 720 },
      hasTouch: mobile,
      isMobile: mobile,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(
      site.resolvedUrls.local[0] +
        "?station=day&view=junction&recording&sunset",
    );
    await page.waitForFunction(
      () => performance.getEntriesByName("hsl-station").length,
    );
    await page.click("#trips");
    await page.click("[data-go=spotting]");
    for (let i = 0; i < 5; i++) {
      await page.waitForTimeout(i === 0 ? 3000 : 1350);
      assert(
        await page
          .locator("#excursion")
          .evaluate(
            (el) =>
              el.scrollWidth <= el.clientWidth + 1 &&
              el.getBoundingClientRect().bottom <= innerHeight + 1,
          ),
      );
      await page.screenshot({ path: "/tmp/tram" + mobile + i + ".jpg" });
      if (i < 4) await page.click("[data-go=next]");
    }
    await page.waitForTimeout(8000);
    await page.screenshot({ path: "/tmp/tram" + mobile + "5.jpg" });
    assert(
      await page
        .locator("#excursion")
        .evaluate(
          (el) =>
            el.scrollWidth <= el.clientWidth + 1 &&
            el.getBoundingClientRect().bottom <= innerHeight + 1,
        ),
    );
    await page.waitForSelector(".scope-car:enabled", { timeout: 5000 });
    if (mobile) await page.tap(".scope-car");
    else await page.click(".scope-car");
    await page.waitForSelector("body.chasing", { timeout: 3000 });
    await page.click("#trips");
    await page.click("[data-go=spotting]");
    await page.click("[data-go=next]");
    await page.click("[data-go=centre]");
    if (mobile) await page.tap("[data-go=walk]");
    else await page.click("[data-go=walk]");
    await page.waitForSelector("#mode-walk[aria-pressed=true]", {
      state: "attached",
      timeout: 3000,
    });
    await page.waitForSelector("#walk-hud", { state: "attached" });
    assert(await page.locator("#excursion").isHidden());
    assert.deepEqual(errors, []);
    console.log(
      mobile ? "Phone" : "Desktop",
      "cycled platforms, rode a tram and walked",
    );
    await page.close();
  }
} finally {
  await browser.close();
  await site.close();
}
