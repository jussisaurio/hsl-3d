import { createServer } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const site = live
  ? null
  : await createServer({
      server: { host: "127.0.0.1", port: 4194, hmr: false },
    });
await site?.listen();
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        serviceWorkers: "block",
        ...(phone
          ? {
              viewport: { width: 390, height: 844 },
              isMobile: true,
              hasTouch: true,
            }
          : { viewport: { width: 1280, height: 720 } }),
      });
      page.setDefaultTimeout(16000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.addInitScript(() => {
        window.Worker = class extends window.Worker {
          constructor(url, options) {
            super(url, options);
            if (String(url).includes("hfp.worker")) window.testFeed = this;
          }
        };
      });
      await page.route("**/hfp.worker*.js*", (r) =>
        r.fulfill({
          contentType: "application/javascript",
          body: `
 const lat=Math.atan(Math.sinh(Math.PI*(1-(4742+417/1216)/8192)))*180/Math.PI;
 const lon=((244/1216+9327-8192)*360)/16384;
 let doors=null,last=0;
 function send(){
  const time=Math.floor(Date.now()/1000)-3;
  if(time<=last)return;
  last=time;
  postMessage([
    [time,"bus","fixture","78","Latokartano",lat,lon,0,0,0,1020105,doors,0],
    [time,"bus","other0","65","Rautatientori",60.189,24.955,0,0,0,1020106,null,null],
    [time,"bus","other1","65","Rautatientori",60.192,24.955,0,0,0,1020106,null,null]
  ]);
 }
 onmessage=e=>{if(typeof e.data==="number")doors=e.data};
 send();setInterval(send,100);
 `,
        }),
      );
      await page.goto(
        (site?.resolvedUrls.local[0] ??
          "https://jussisaurio.github.io/hsl-3d/") +
          "?station=day&view=junction",
      );
      await page.waitForFunction(
        () =>
          document.querySelector("#status").textContent === "Live" &&
          performance.getEntriesByName("hsl-station").length,
      );
      await page.click("#mode-walk");
      const board = page.locator('#boarding [data-vehicle="fixture"]');
      await board.waitFor();
      await board.focus();
      await board.evaluate((el) => (window.prevBoard = el));
      await page.evaluate(() => window.testFeed.postMessage(1));
      await page.waitForFunction(() =>
        document.querySelector("#boarding")?.textContent.includes("Door open"),
      );
      const stable = await board.evaluate(
        (el) => el === window.prevBoard && document.activeElement === el,
      );
      console.log(engine.name(), { stable, text: await board.innerText() });
      if (process.argv.includes("--before")) continue;
      assert(stable);
      await page.waitForFunction(() =>
        /\ds\+/.test(document.querySelector("#boarding")?.textContent),
      );
      console.log(await board.innerText());
      await page.screenshot({
        path: "/tmp/boarding-open-" + engine.name() + ".jpg",
      });
      const box = await board.boundingBox();
      await page.mouse.move(box.x + box.width - 30, box.y + box.height / 2);
      await page.mouse.down();
      await page.evaluate(() => window.testFeed.postMessage(0));
      await page.waitForFunction(() =>
        document
          .querySelector("#boarding")
          ?.textContent.includes("Just closed"),
      );
      await page.mouse.up();
      await page.waitForSelector("body.seated #passenger[aria-pressed=true]", {
        state: "attached",
      });
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await site?.close();
}
