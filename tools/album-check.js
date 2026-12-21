import { chromium, webkit } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const live = process.argv.includes("--live");
const server = live ? null : await preview({ preview: { port: 4183 } });
const root =
  server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit,
      name = engine.name();
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        viewport: phone
          ? { width: 390, height: 844 }
          : { width: 1280, height: 800 },
        hasTouch: phone,
        isMobile: phone,
      });
      const errors = [];
      page.on("pageerror", (e) => {
        errors.push(e.message);
        console.error(e.message);
      });
      page.setDefaultTimeout(11000);
      const click = (s) => (phone ? page.tap(s) : page.click(s));
      const shot = (s) =>
        page.screenshot({
          path: "/tmp/album-" + name + "-" + s + ".jpg",
          quality: 95,
        });
      const grid = ".album-photos button[aria-pressed]";
      const count = async (n) =>
        page.waitForFunction(
          ([selector, n]) => document.querySelectorAll(selector).length === n,
          [grid, n],
        );
      let i = 0;
      for (const ride of ["bus", "tram", "train"]) {
        await page.goto(
          root +
            "?ride=" +
            ride +
            "&view=passenger&light=" +
            (ride === "tram" ? "night" : "day"),
        );
        if (phone) await click("#ride-open");
        await page.waitForSelector("#ride-photo");
        await page.waitForTimeout(1700);
        await click("#ride-photo");
        await page.waitForSelector("#ride-print[open]");
        await shot("capture");
        await click("#keep-card");
        await page.waitForSelector("#keep-card[data-open]").catch(async (e) => {
          console.error(await page.textContent("#ride-print small"));
          throw e;
        });
        await click("#keep-card");
        await count(++i);
        assert.equal(
          await page
            .locator("#postcards")
            .evaluate((el) => el.scrollWidth <= el.clientWidth),
          true,
        );
        await click(".album-head button");
        await click("#ride-print button[autofocus]");
        await page.waitForSelector("body.seated");
      }
      await page.reload();
      await page.waitForSelector("body.seated");
      await click("#trips");
      await click("[data-go=album]");
      await count(3);
      for (const index of [1, 2, 0])
        await page.locator(grid).nth(index).click();
      assert.deepEqual(await page.locator(grid).allTextContents(), [
        "3",
        "1",
        "2",
      ]);
      await shot("grid");
      await click(".album-actions button");
      await page.waitForSelector(".album-view img");
      await shot("print");
      const download = page.waitForEvent("download");
      await click(".album-actions a");
      const file = await download;
      const path = "/tmp/album-" + name + ".jpg";
      await file.saveAs(path);
      const result = await readFile(path);
      assert.equal(result.readUInt16BE(), 0xffd8);
      assert(result.length > 20000);
      await click(".album-actions button:first-child");
      await count(3);
      await click(".album-photos div:first-child button:first-child");
      await click(".album-actions button:nth-child(2)");
      await click(".album-actions button:first-child");
      assert(await page.isVisible(".album-view"));
      await click(".album-actions button:nth-child(2)");
      await click(".album-actions button:nth-child(2)");
      await count(2);
      await page.keyboard.press("Escape");
      await page.waitForSelector("#postcards", { state: "detached" });
      assert(await page.isVisible("#excursion"));
      await click("[data-go=album]");
      await count(2);
      // A map action can retire the parent without a user pressing Escape
      // on the topmost native dialog.
      await page.evaluate(() =>
        document.querySelector('#excursion [data-go="close"]').click(),
      );
      await page.waitForSelector("#postcards", { state: "detached" });
      assert(await page.isHidden("#excursion"));
      assert.deepEqual(errors, []);
      console.log(
        name,
        "kept bus, tram and train across reload, printed JPEG",
        result.length,
        "bytes, removed one card",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
