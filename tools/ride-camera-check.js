import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const live = process.argv.includes("--live");
const site = live
  ? null
  : await createServer({ server: { port: 4187, hmr: false } });
await site?.listen();
const url =
  site?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const [engine, mobile] of [
    [chromium, false],
    [chromium, true],
    [webkit, true],
  ]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      const page = await browser.newPage({
        viewport: mobile
          ? { width: 390, height: 844 }
          : { width: 1280, height: 720 },
        hasTouch: mobile,
        isMobile: mobile,
      });
      const name = engine.name() + (mobile ? "-phone" : "-desktop"),
        errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.setDefaultTimeout(14000);
      await page.goto(
        url +
          "?ride=" +
          (mobile ? "bus" : "tram") +
          "&light=day&view=passenger",
      );
      if (mobile) await page.tap("#ride-open");
      await page.waitForSelector("#ride-fold");
      await page.waitForSelector("#ride-stops:not([hidden])");
      await page.waitForTimeout(1400);
      const height = async () =>
        Math.round((await page.locator("#info").boundingBox()).height);
      const full = await height();
      const shot = (step) =>
        page.screenshot({
          path: "/tmp/ride-" + name + "-" + step + ".jpg",
          quality: 94,
        });
      const seat = await page.locator("#seat").boundingBox();
      const photo = await page.locator("#ride-photo").boundingBox();
      console.log(name, { seat, photo });
      assert(photo.y >= seat.y + seat.height);
      await shot("full");
      if (mobile) await page.tap("#ride-fold");
      else await page.keyboard.press("h");
      await page.waitForSelector(".ride-mini #ride-fold");
      await shot("mini");
      const mini = await height();
      console.log(name, { full, mini });
      assert(mini < full * 0.57);
      assert(await page.locator("#operator").isHidden());
      assert(await page.locator("#ride-stops").isVisible());
      if (mobile) await page.tap("#ride-photo");
      else await page.keyboard.press("p");
      await page.waitForSelector("#ride-print[open]");
      await shot("preview");
      const download = page.waitForEvent("download");
      await page.click("#ride-print a");
      const file = await download;
      const path = "/tmp/postcard-" + name + ".jpg";
      await file.saveAs(path);
      const jpg = await readFile(path);
      assert.equal(jpg.readUInt16BE(), 0xffd8);
      assert(jpg.length > 12000);
      console.log(file.suggestedFilename(), jpg.length);
      if (mobile) await page.tap("#ride-print button[autofocus]");
      else await page.keyboard.press("Escape");
      await page.waitForSelector("#ride-print", { state: "detached" });
      assert(await page.locator("body.seated #ride-fold").isVisible());
      await page.click("#ride-fold");
      await page.click("#operator");
      await page.waitForSelector("#operator[aria-pressed=true]");
      await page.click("#ride-fold");
      if (mobile) {
        await page.tap("#close");
        assert(await page.isVisible("body.chasing.seated #ride-open"));
        assert.equal(await page.locator("#info.ride-mini").count(), 0);
        await page.keyboard.press("h");
        assert(await page.isVisible("#operator"));
        await page.tap("#close");
        await page.tap("#ride-open");
        assert(await page.isVisible("#operator"));
        await page.tap("#close");
        await page.tap("#ride-leave");
      } else await page.keyboard.press("Escape");
      await page.waitForSelector("body.seated", { state: "detached" });
      assert.equal(await page.locator("#info.ride-mini").count(), 0);
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await site?.close();
}
