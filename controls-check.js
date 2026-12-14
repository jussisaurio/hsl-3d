import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({ preview: { port: 4189 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await page.goto(server.resolvedUrls.local[0] + "?station=day&view=wing");
  await page.waitForTimeout(3000);
  const failures = [];
  for (const [width, height] of [
    [1512, 945],
    [910, 645],
    [768, 690],
    [661, 650],
    [500, 710],
    [423, 812],
    [411, 844],
    [390, 844],
    [369, 780],
    [360, 740],
    [320, 568],
    [844, 390],
    [700, 420],
    [1280, 800],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(220);
    const covered = await page.evaluate(() => {
      const buttons = [
        ...document.querySelectorAll(
          "#camera-tools button,#top button,nav button,#status,#trips",
        ),
      ];
      const missed = buttons
        .filter((el) => {
          const r = el.getBoundingClientRect();
          const hit = document.elementFromPoint(
            r.x + r.width / 2,
            r.y + r.height / 2,
          );
          return (
            !r.width ||
            r.left < 0 ||
            r.right > innerWidth ||
            r.top < 0 ||
            r.bottom > innerHeight ||
            !el.contains(hit)
          );
        })
        .map((el) => el.id || el.dataset.mode || el.innerText);
      const space =
        document.querySelector("#top").getBoundingClientRect().left -
        document.querySelector("header").getBoundingClientRect().right;
      if (space < 4) missed.push("header gap " + space);
      return missed;
    });
    if (covered.length) {
      failures.push([width, height, covered]);
      await page.screenshot({ path: "/tmp/controls-" + width + ".jpg" });
    }
  }
  console.log(failures);
  assert.deepEqual(failures, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
