import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const site = await createServer({ server: { port: 4188, hmr: false } });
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
    page.on("console", (m) => {
      if (/Shader Error|GL_INVALID|Cabin detail unavailable/.test(m.text()))
        errors.push(m.text());
    });
    const press = (q) => (mobile ? page.tap(q) : page.click(q));
    page.setDefaultTimeout(12000);
    for (const mode of ["bus", "tram", "train", "ferry"]) {
      const query =
        mode === "ferry" ? "crossing=day" : "ride=" + mode + "&light=day";
      await page.goto(
        site.resolvedUrls.local[0] + "?" + query + "&view=passenger",
      );
      if (mobile) await press("#ride-open");
      await page.waitForSelector(
        "body.chasing.seated #passenger[aria-pressed=true]",
      );
      await page.waitForTimeout(2600);
      const vehicle = await page.locator("#line").innerText();
      // A filter changes the surrounding fleet without throwing the rider out.
      const other = mode === "bus" ? "tram" : "bus";
      const choice = 'nav [data-mode="' + other + '"]';
      await press(choice);
      assert.equal(await page.locator("body.chasing.seated").count(), 1);
      assert.equal(await page.locator("#line").innerText(), vehicle);
      assert.equal(await page.getAttribute(choice, "aria-pressed"), "true");
      await press(choice);
      assert.equal(await page.getAttribute('nav [data-mode=""]', "aria-pressed"), "true");
      for (const seat of ["passenger", "operator", "passenger"]) {
        await press("#" + seat);
        await page.waitForSelector(
          "body.chasing.seated #" + seat + "[aria-pressed=true]",
        );
        assert.equal(await page.locator("#line").innerText(), vehicle);
        assert(
          await page
            .locator("#seat-selector")
            .evaluate(
              (e) =>
                e.scrollWidth <= e.clientWidth + 1 &&
                e.getBoundingClientRect().right <= innerWidth,
            ),
        );
        await page.waitForTimeout(350);
        await page.screenshot({
          path:
            "/tmp/role-" + Number(mobile) + "-" + mode + "-" + seat + ".jpg",
          quality: 92,
        });
      }
      await press("#operator");
      await press("#seat");
      assert(await page.locator("#seat-selector").isHidden());
      await press("#seat");
      if (mobile) await press("#ride-open");
      await page.waitForSelector(
        "body.chasing.seated #passenger[aria-pressed=true]",
      );
      assert.equal(
        await page.locator("#operator").innerText(),
        mode === "ferry" ? "Captain" : "Driver",
      );
      await press("#chase");
      assert.equal(await page.locator("#chase").innerText(), "Orbit");
      assert.equal(
        await page.locator("#chase").getAttribute("title"),
        "Return to orbit",
      );
      await press("#chase");
      assert.equal(await page.locator("body.chasing").count(), 0);
      assert.deepEqual(errors, []);
      console.log(mobile ? "Touch" : "Desktop", mode, vehicle);
    }
    await page.close();
  }
} finally {
  await browser.close();
  await site.close();
}
