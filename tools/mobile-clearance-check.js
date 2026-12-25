import assert from "node:assert/strict";
import { webkit } from "./browser.js";
import { createServer } from "vite";

const server = await createServer({
  server: { host: "127.0.0.1", port: 4186, hmr: false },
});
await server.listen();
const url = server.resolvedUrls.local[0];
let browser;
try {
  browser = await webkit.launch();
  const page = await browser.newPage({
    viewport: { width: 667, height: 375 },
    hasTouch: true,
    isMobile: true,
  });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  async function check(pairs, targets) {
    const issues = await page.evaluate(
      ({ pairs, targets }) => {
        const bad = [];
        const rect = (s) => document.querySelector(s).getBoundingClientRect();
        for (const [a, b] of pairs) {
          const p = rect(a),
            q = rect(b);
          if (
            p.left < q.right &&
            p.right > q.left &&
            p.top < q.bottom &&
            p.bottom > q.top
          )
            bad.push(a + " overlaps " + b);
        }
        for (const selector of targets) {
          const el = document.querySelector(selector);
          const r = rect(selector);
          for (const fraction of [0.19, 0.5, 0.87]) {
            const hit = document.elementFromPoint(
              r.left + r.width * fraction,
              r.top + r.height / 2,
            );
            if (!el.contains(hit))
              bad.push(selector + " blocked by " + (hit?.id || hit?.tagName));
          }
        }
        return bad;
      },
      { pairs, targets },
    );
    assert.deepEqual(issues, []);
  }
  await page.goto(url + "?ride=bus&light=day&view=passenger&recording");
  await page.tap("#ride-open");
  const stops = "#ride-stops > summary";
  await page.waitForSelector(stops);
  for (const [width, height] of [
    [667, 375],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForFunction(
      (w) => document.querySelector("#viewport").clientWidth === w,
      width,
    );
    const pairs = [
      ["#info", "nav"],
      ["#info", "#trips"],
      ["nav", "#trips"],
    ];
    const targets = ["nav button", "#trips", stops];
    await check(pairs, targets);
    await page.tap(stops);
    await page.waitForSelector("#ride-stops[open]");
    await check(pairs, targets);
    await page.tap(stops);
    await page.waitForSelector("#ride-stops:not([open])");
    console.log("Clear ride controls", width, height);
  }
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto(url + "?recording");
  await page.tap("#mode-walk");
  await page.waitForSelector("#walk-hud", { state: "hidden" });
  await page.tap("#mode-walk");
  await page.waitForSelector("#walk-hud:visible");
  await check(
    ["#camera-tools", "#walk-stick", "nav", "#trips"].map((s) => [
      "#walk-hud",
      s,
    ]),
    ["#walk-hud", "#region"],
  );
  await page.tap("#walk-hud");
  await page.waitForSelector("#walk-hud", { state: "hidden" });
  console.log("Clear walking dashboard", 375, 667);
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await server.close();
}
