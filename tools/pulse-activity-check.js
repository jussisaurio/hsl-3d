import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const remote = process.argv.includes("--live");
const fixture = !process.argv.includes("--hsl");
const server = remote
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4195 } });
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const p = await browser.newPage({
        viewport: phone
          ? { width: 320, height: 780 }
          : { width: 1400, height: 910 },
        isMobile: phone,
        hasTouch: phone,
        serviceWorkers: "block",
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      if (fixture)
        await p.route("**/hfp.worker-*.js", (r) =>
          r.fulfill({
            contentType: "application/javascript",
            body: `
   let last=Math.floor(Date.now()/1000)-44;
   function send(){
    const t=Math.floor(Date.now()/1000);
    const rows=[];
    while(last<t){
     last++;
     for(let i=0;i<4;i++)rows.push([last,i===3?"tram":"bus","sample-"+i,String(60+i),"Pasila",60.17+i*.008,24.924+i*.014,0,i===0?0:8,0,0,i===0?1:0,[0,-1.2,1.1,null][i]]);
    }
    if(rows.length)postMessage(rows);
   }
   send();setInterval(send,200);`,
          }),
        );
      await p.goto(
        server?.resolvedUrls.local[0] ??
          "https://jussisaurio.github.io/hsl-3d/",
      );
      const go = (id) => p.click('.city-pulse [data-go="' + id + '"]');
      await p.click("#trips");
      await p.click('[data-go="pulse"]');
      await go("activity");
      await p.waitForSelector(".pulse-signals [data-go=opened]:enabled");
      await go("opened");
      await p.waitForTimeout(1000);
      console.log(
        engine.name(),
        await p.innerText(".pulse-signals"),
        await p.innerText(".pulse-pick"),
      );
      const bounds = () =>
        p
          .locator("#excursion")
          .evaluate((el) => el.scrollWidth <= el.clientWidth + 1);
      assert(await bounds());
      await p.screenshot({
        path:
          "/tmp/activity-" + (fixture ? "test-" : "") + engine.name() + ".png",
      });
      if (fixture) {
        assert.match(await p.innerText(".pulse-pick"), /Door open/);
        await go("slowing");
        assert.match(await p.innerText(".pulse-pick"), /-1.20/);
        await go("faster");
        assert.match(await p.innerText(".pulse-pick"), /\+1.10/);
      }
      const slider = p.locator(".pulse-scrub input");
      await p.waitForSelector(".pulse-scrub input:enabled");
      await slider.press("ArrowLeft");
      await p.waitForSelector(".by-activity [data-go=present]:enabled");
      const time = await p.innerText(".pulse-meta span");
      await p.waitForTimeout(1450);
      assert.equal(await p.innerText(".pulse-meta span"), time);
      assert.match(await p.innerText(".pulse-meta b"), /FROZEN/);
      assert(await p.isDisabled(".city-pulse [data-go=ride]"));
      await slider.press("Home");
      if (fixture) assert.match(await p.innerText(".pulse-pick"), /\+1.10/);
      if (fixture) {
        await go("playback");
        await p.waitForFunction(
          () => document.querySelector(".pulse-scrub input").valueAsNumber >= 1,
        );
        await go("playback");
        assert.match(await p.innerText(".pulse-meta b"), /FROZEN/);
      }
      await go("present");
      await go("region");
      await go("bus");
      await go("slowing");
      assert(await p.isEnabled(".city-pulse [data-go=ride]"));
      await go("colour");
      assert(await p.isHidden(".pulse-signals"));
      assert(await p.isVisible(".pulse-key"));
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
