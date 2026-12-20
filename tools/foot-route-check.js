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
          "\nwindow.here=()=>[x,z];window.pose=()=>[...camera.position.toArray(),flyCamera.covered];window.stand=(a,b)=>{steer('walk');x=a;z=b;lastTiles=-Infinity;};"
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
      let launches = 0;
      if (process.argv.includes("--retry")) {
        await page.route(/\/foot-route\.worker\.js(?:\?|$)/, (route) => {
          launches++;
          return launches === 1 ? route.abort("failed") : route.continue();
        });
      }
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
      if (process.argv.includes("--canopy")) {
        await page.evaluate(() => window.stand(641.4, -34));
        await page.waitForTimeout(1700);
        const before = await page.evaluate(() => window.pose());
        await page.click("#mode-fly");
        await page.waitForTimeout(480);
        const after = await page.evaluate(() => window.pose());
        console.log(engine.name(), "covered takeoff", before, after);
        assert(after[3]);
        assert(Math.hypot(before[0] - 641.4, before[2] + 34) < 0.05);
        assert(
          Math.hypot(...after.slice(0, 3).map((v, i) => v - before[i])) < 0.05,
        );
        await page.click("#mode-walk");
        await page.waitForTimeout(500);
        const back = await page.evaluate(() => window.pose());
        assert(
          Math.hypot(...back.slice(0, 3).map((v, i) => v - before[i])) < 0.05,
        );
        assert.deepEqual(errors, []);
        continue;
      }
      await page.evaluate(() => window.stand(195, 431));
      await button.waitFor();
      assert.equal(packs.length, 0);
      if (process.argv.includes("--retry")) {
        await button.click();
        await guide
          .locator("small")
          .filter({ hasText: /No clear path|Path unavailable/ })
          .waitFor();
        assert.equal(launches, 1);
        assert.equal(packs.length, 0);
      }
      if (process.argv.includes("--search")) {
        await page.click("#search");
        await page.fill("#finder input", "H2041");
        await page.waitForSelector("[data-walk=H2041]");
        assert.equal(packs.length, 0);
        if (phone) await page.tap("[data-walk=H2041]");
        else await page.keyboard.press("Enter");
      } else await button.click();
      await page.waitForFunction(() =>
        document.querySelector("#walk-bearing em").textContent.startsWith("≈"),
      );
      await page.waitForTimeout(480);
      const before = await guide.innerText();
      console.log(engine.name(), before, packs);
      assert.match(before, /Crossing ahead/);
      if (process.argv.includes("--retry")) assert.equal(launches, 2);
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
      if (process.argv.includes("--board")) {
        const board = page
          .locator("#boarding button")
          .filter({ hasText: "Latokartano" });
        await page.keyboard.down("Shift");
        await page.keyboard.down("w");
        let previous = "",
          turn = false,
          handoff = false;
        try {
          const deadline = Date.now() + 32000;
          while (!(await board.isVisible()) && Date.now() < deadline) {
            const msg = await guide.innerText();
            if (msg !== previous) {
              if (msg.includes("To bus · H2041")) handoff = true;
              previous = msg;
              if (!turn && msg.includes("Right in")) {
                turn = true;
                await page.screenshot({
                  path: "/tmp/turn-" + engine.name() + ".jpg",
                });
              }
            }
            await guide.evaluate((el) => el.click());
            await page.waitForTimeout(330);
          }
        } finally {
          await page.keyboard.up("w");
          await page.keyboard.up("Shift");
        }
        await page.screenshot({
          path: "/tmp/endwalk-" + engine.name() + ".jpg",
        });
        assert(await board.isVisible());
        assert(turn);
        console.log({
          turn,
          handoff,
          arrival: await page.evaluate(() => window.here()),
        });
        await board.click();
        await page.waitForSelector("body.seated");
      } else {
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
      }
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await site.close();
}
