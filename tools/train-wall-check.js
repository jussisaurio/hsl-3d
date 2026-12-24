import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const site = await createServer({
  server: { port: 4295, host: "127.0.0.1", hmr: false },
  plugins: [
    {
      name: "platform-clearance",
      enforce: "pre",
      transform(src, id) {
        if (!id.endsWith("/main.js")) return;
        return (
          src +
          `
   const trainZ=()=>transit.current.vehicles.find(v=>v.id==="90-6328");
   window.boardZ=()=>{const v=trainZ(); if(!v || v.speed>.35) return false; board(v);return true;};
   window.railDistance=()=>{
     const v=trainZ(),a=v.angle*Math.PI/180;
     return (x-v.x)*Math.cos(a)+(z-v.z)*Math.sin(a);
   };
   window.faceAlongside=()=>{
     const v=trainZ();
     yaw=-v.angle*Math.PI/180;
     return window.railDistance();
   };`
        );
      },
    },
  ],
});
await site.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 980, height: 700 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(
    site.resolvedUrls.local[0] + "?recording&station=day&view=forecourt",
  );
  await page.waitForFunction(() => window.boardZ?.());
  await page.waitForSelector("#alight:visible", { timeout: 12000 });
  await page.keyboard.press("e");
  await page.waitForSelector("#walk-hud", { state: "attached" });
  await page.waitForTimeout(500);
  const start = await page.evaluate(() => window.faceAlongside());
  assert(Math.abs(start) > 1.9);
  const key = start > 0 ? "a" : "d";
  await page.keyboard.down("Shift");
  await page.keyboard.down(key);
  await page.waitForTimeout(1500);
  await page.keyboard.up(key);
  await page.keyboard.up("Shift");
  const end = await page.evaluate(() => window.railDistance());
  console.log("Z lateral distance", start, end);
  await page.screenshot({ path: "/tmp/central-train-wall.jpg", quality: 94 });
  assert(
    end * Math.sign(start) >= 1.9 && Math.abs(end) < Math.abs(start),
    "walk stopped at train flank",
  );
  await page.click("#mode-walk");
  const boxes = await page.evaluate(() =>
    ["#walk-hud", "nav"].map((q) =>
      document.querySelector(q).getBoundingClientRect().toJSON(),
    ),
  );
  assert(boxes[0].bottom <= boxes[1].top || !boxes[1].width);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await site.close();
}
