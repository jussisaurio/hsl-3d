import { createServer } from "vite";
import { webkit, chromium } from "playwright";
import assert from "node:assert/strict";
const site = await createServer({
  server: { host: "127.0.0.1", port: 4198, hmr: false },
  plugins: [
    {
      name: "walking-test",
      enforce: "pre",
      transform(src, id) {
        if (!id.endsWith("/main.js")) return;
        return (
          src +
          "\nwindow.stand=(a,b)=>{steer(true,true);x=a;z=b;lastTiles=-Infinity;};"
        );
      },
    },
  ],
});
await site.listen();
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage(
        phone
          ? {
              viewport: { width: 390, height: 844 },
              hasTouch: true,
              isMobile: true,
            }
          : { viewport: { width: 1400, height: 840 } },
      );
      page.setDefaultTimeout(9000);
      const errors = [],
        packs = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("request", (r) => {
        if (r.url().includes("footpaths/")) packs.push(r.url());
      });
      await page.goto(
        site.resolvedUrls.local[0] + "?recording&station=day&view=junction",
      );
      await page.waitForFunction(
        () =>
          window.stand && performance.getEntriesByName("hsl-station").length,
      );
      await page.waitForTimeout(2200);
      const button = page.locator("#walk-path"),
        guide = page.locator("#walk-bearing");
      await page.evaluate(() => window.stand(195, 431));
      await button.waitFor();
      assert.equal(packs.length, 0);
      await button.click();
      await page.waitForFunction(() =>
        document.querySelector("#walk-bearing em").textContent.startsWith("≈"),
      );
      await page.waitForTimeout(480);
      const before = await guide.innerText();
      console.log(engine.name(), before, packs);
      assert.match(before, /Crossing ahead/);
      assert.equal(packs.length, 1);
      await page.screenshot({
        path: "/tmp/foot-" + engine.name() + "-195.jpg",
      });
      await guide.click();
      await page.keyboard.down("w");
      await page.waitForTimeout(1700);
      await page.keyboard.up("w");
      const after = await guide.innerText();
      console.log(after);
      assert.ok(
        Number(after.match(/≈(\d+)/)[1]) < Number(before.match(/≈(\d+)/)[1]),
      );
      await button.click();
      await page.waitForFunction(
        () => document.querySelector("#walk-path").textContent === "Path",
      );
      await page.evaluate(() => window.stand(239, 422));
      await page.waitForTimeout(500);
      await button.click();
      await page.waitForFunction(
        () =>
          document.querySelector("#walk-bearing small").textContent ===
          "No clear path",
      );
      assert.equal(packs.length, 1);
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await site.close();
}
