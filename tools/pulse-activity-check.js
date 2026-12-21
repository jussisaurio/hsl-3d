import { createServer, preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const remote = process.argv.includes("--live");
const fixture = !process.argv.includes("--hsl");
const headway = fixture && !remote && process.argv.includes("--headway");
const server = remote
  ? null
  : headway
    ? await createServer({
        server: { host: "127.0.0.1", port: 4195, hmr: false },
      })
    : await preview({ preview: { host: "127.0.0.1", port: 4195 } });
if (headway) await server.listen();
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
        await p.route("**/hfp.worker*.js*", (r) =>
          r.fulfill({
            contentType: "application/javascript",
            body: `
   let last=Math.floor(Date.now()/1000)-44;
   function send(){
    const t=Math.floor(Date.now()/1000);
    const rows=[];
    while(last<t){
     last++;
     for(let i=0;i<4;i++)rows.push([last,i===3?"tram":"bus","sample-"+i,String(60+i),"Pasila",60.17+i*.008,24.924+i*.014,0,i===0?0:8,0,1020105+i,i===0?1:0,[0,-1.2,1.1,null][i],"10"+(60+i)]);
     for(let i=0;i<4;i++)rows.push([last,"bus","pair-"+i,i<2?"42":"43","Kamppi",60.17,24.935+i*.002,90,4+i,0,i<2?123:125+i,0,0]);
    }
    if(rows.length)postMessage(rows);
   }
   send();setInterval(send,200);`,
          }),
        );
      let requests = 0;
      if (headway)
        await p.route("**/api/departures?*", (route) => {
          requests++;
          assert.equal(route.request().postDataJSON(), 1020108);
          const time = Date.now(),
            at = Math.floor(time / 1000) + 120;
          const rows = ["1063X", "1063X", "1063", "1063"].map((id, i) => ({
            routeId: "HSL:" + id,
            tripId: "HSL:" + i,
            line: "63",
            to: "Pasila",
            live: true,
            at: at + [0, 60, 90, 390][i],
            scheduledAt: at + [0, 60, 90, 390][i],
          }));
          return route.fulfill({ json: { code: "H0108", time, rows } });
        });
      await p.goto(
        server?.resolvedUrls.local[0] ??
          "https://jussisaurio.github.io/hsl-3d/",
      );
      const go = (id) => p.click('.city-pulse [data-go="' + id + '"]');
      await p.click("#trips");
      await p.click('[data-go="pulse"]');
      if (headway) {
        await go("tram");
        await p.waitForSelector(".city-pulse [data-go=headway]:enabled");
        assert.equal(requests, 0);
        await go("headway");
        await p
          .locator(".pulse-gap output")
          .filter({ hasText: "Predicted gap 5 min" })
          .waitFor();
        await go("bus");
        await p
          .locator(".pulse-gap output")
          .filter({ hasText: /Next stop|No next stop/ })
          .waitFor();
        assert.equal(requests, 1);
        assert.deepEqual(errors, []);
        console.log(
          engine.name(),
          "Headway used the reported route and cleared when switching modes.",
        );
        continue;
      }
      if (fixture) {
        await p.waitForSelector(".city-pulse [data-go=pairs]:enabled");
        await go("pairs");
        await p.waitForSelector(".pulse-pair:visible");
        assert(
          await p.locator(".pulse-pair canvas").evaluate((canvas) => {
            const rect = canvas.getBoundingClientRect();
            const panel = canvas.parentElement.getBoundingClientRect();
            return (
              rect.top >= panel.top &&
              rect.bottom <= panel.bottom &&
              rect.width > 90
            );
          }),
        );
        assert.match(await p.innerText(".pulse-pair"), /m apart/);
        const first = await p.innerText(".pulse-pick b");
        await go("pairB");
        assert.equal(
          await p.getAttribute("[data-go=pairB]", "aria-pressed"),
          "true",
        );
        await go("another");
        assert.notEqual(await p.innerText(".pulse-pick b"), first);
        assert.equal(
          await p.getAttribute("[data-go=pairA]", "aria-pressed"),
          "true",
        );
        assert(
          await p
            .locator("#excursion")
            .evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
        );
        await p.screenshot({
          path: "/tmp/close-pairs-" + engine.name() + ".png",
        });
      } else {
        await go("region");
        await p
          .waitForSelector(".city-pulse [data-go=pairs]:enabled", {
            timeout: 20000,
          })
          .catch(() => {});
        if (await p.isEnabled("[data-go=pairs]")) {
          await go("pairs");
          await p.waitForTimeout(16000);
          console.log(
            "Live pair",
            await p.innerText(".pulse-pick"),
            await p.innerText(".pulse-pair"),
          );
          await p.screenshot({
            path: "/tmp/live-pairs-" + engine.name() + ".png",
          });
        }
        await go("city");
      }
      await go("activity");
      assert(await p.isHidden(".pulse-pair"));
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
