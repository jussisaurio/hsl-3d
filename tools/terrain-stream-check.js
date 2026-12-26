import { readdir } from "node:fs/promises";
import { preview } from "vite";
import { chromium } from "./browser.js";
import assert from "node:assert/strict";
import { flatSteps } from "../opening-region.js";
import { regionSteps } from "../terrain-grid.js";

const server = await preview({
  configFile: false,
  base: "/hsl-3d/",
  build: { outDir: "dist-pages" },
  preview: { host: "127.0.0.1", port: 4197 },
});
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    serviceWorkers: "block",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 200));
  });
  await page.addInitScript(
    ([flat, full]) => {
      window.__HSL_REPLAY__ = true;
      window.patches = { flat: 0, full: 0, tiles:0, indices:0, uv:0 };
      const upload = WebGL2RenderingContext.prototype.bufferData;
      WebGL2RenderingContext.prototype.bufferData = function (
        target,
        array,
        ...args
      ) {
        if (target===this.ELEMENT_ARRAY_BUFFER && array instanceof Uint16Array &&
            array.length===76*76*6 && array[0]===0 && array[1]===77 && array[2]===1)
          patches.indices++;
        if (target===this.ARRAY_BUFFER && array instanceof Float32Array) {
          if(array.length===77*77*2 && array[0]===0 && array[1]===1 && array.at(-2)===1 && array.at(-1)===0)
            patches.uv++;
          if(array.length===77*77*3 && array[0]===0 && array[2]===0 && array.at(-3)===1216 && array.at(-1)===1216)
            patches.tiles++;
        }
        if (
          target === this.ARRAY_BUFFER &&
          array instanceof Float32Array &&
          (array.length === flat || array.length === full) &&
          array[0] === 0 &&
          array[2] === 0 &&
          array.at(-3) === 9728 &&
          array.at(-1) === 9728
        ) {
          if (array.length === flat) patches.flat++;
          else patches.full++;
        }
        return upload.call(this, target, array, ...args);
      };
    },
    [flatSteps, regionSteps].map((n) => 3 * (n + 1) ** 2),
  );
  // Delay the outer crop until the opening view is actually drawn.
  const table = (await readdir("dist-pages/assets")).find((f) =>
    /^data-.*\.js$/.test(f),
  );
  const files = (await import("../dist-pages/assets/" + table)).default;
  let release, requests = 0;
  const gate = new Promise((resolve) => { release = resolve; });
  await page.route("**/" + files["/surround.bin"], async (route) => {
    requests++;
    await gate;
    await route.continue();
  });
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.goto(server.resolvedUrls.local[0], {
    waitUntil: "domcontentloaded",
  });
  await page.waitForFunction(() => patches.flat > 0);
  assert.equal(await page.evaluate(() => patches.full), 0);
  assert.equal(await page.evaluate(() =>
    performance.getEntriesByName("hsl-surround").length), 0);
  release();
  await page.waitForFunction(() =>
    performance.getEntriesByName("hsl-surround").length === 1);
  assert.equal(requests, 1);
  const touch = async (type, y) =>
    session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: y ? [{ id: 1, x: 190, y }] : [],
    });
  // Under the title a swipe does not move the map, and a busy machine shows it for long.
  // Each swipe leaves the ground time to arrive: the fourth already ends over open sea.
  for (let i = 0; i < 40 && !await page.evaluate(() => patches.full); i++) {
    await touch("touchStart", 110);
    for (let y = 150; y < 750; y += 40) await touch("touchMove", y);
    await touch("touchEnd");
    await page.waitForTimeout(1000);
  }
  await page.waitForFunction(() => patches.full > 0);
  await page.click("#home");
  await page.waitForTimeout(500);
  await page.waitForFunction(()=>patches.tiles>=2);
  // Tiles share one index. The first ones may need none: sea and level ground have their own.
  assert(await page.evaluate(()=>patches.indices)<=1, "The index of the ground was sent again");
  assert.equal(await page.evaluate(()=>patches.uv),1);
  console.log(
    "Regional position buffers uploaded",
    await page.evaluate(() => patches),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
