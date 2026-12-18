import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const remote = process.argv.includes("--live");
const server = remote
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4186 } });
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
          : { viewport: { width: 1280, height: 720 } },
      );
      page.setDefaultTimeout(16000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      // Feed deterministic worker output into the real map clock, then scrub
      // back through deceleration, an open door, a gap and acceleration.
      await page.route("**/hfp.worker-*.js", (r) =>
        r.fulfill({
          contentType: "application/javascript",
          body: `
 const t=Math.floor(Date.now()/1000)-3;
 const rows=[];
 for(let i=-25;i<=18;i++) {
   let open=i>=-16 && i<=-10;
   rows.push([t+i,"bus","fixture","67","Torpparinmäki",60.17085+Math.min(i+16,0)*0.00004,24.94333,0,open?0:4,0,1020105,i===-9?null:+open,i<-16?-1.5:open?0:i===-9?null:0.75]);
 }
 for(let i=0;i<2;i++)rows.push([t,"bus","other"+i,"65","Rautatientori",60.17502,24.95049,0,0,0,1020106,null,null]);
 postMessage(rows);
 self.onmessage = ({data})=>{
   if (!data || data.id!=="fixture" || data.line!=="67") return;
   const at=Date.now()-4000;
   for (const event of [
     {kind:"ars",at:at-26000,stop:1020105},
     {kind:"doo",at:at-24000,stop:1020105},
     {kind:"doc",at:at-15100,stop:1020105},
     {kind:"dep",at:at-1000,stop:1020105},
     {kind:"doc",at:at-6000,stop:1020105},
     {kind:"doo",at:at-10000,stop:1020105},
     {kind:"tla",at,id:9,decision:"ACK"},
     {kind:"tlr",at,id:9,group:589,level:"normal"},
     {kind:"tlr",at:at+1000,id:10,level:"norequest",reason:"AHEAD"},
     {kind:"doo",at:at+3000,stop:1020105},
   ]) postMessage({token:data.token,status:"listening",event});
 };
 setInterval(()=>postMessage([[Math.floor(Date.now()/1000)-3,"bus","other0","65","Rautatientori",60.17502,24.95049,0,0,0,1020106,null,null]]),1000);
 `,
        }),
      );
      await page.goto(
        (server?.resolvedUrls.local[0] ??
          "https://jussisaurio.github.io/hsl-3d/") + "?station=day",
      );
      await page.waitForFunction(
        () => document.querySelector("#status").textContent === "Live",
      );
      await page.click("#search");
      await page.fill("#finder input", "67");
      await page.click("#results [data-mode=bus]");
      await page.waitForFunction(
        () =>
          document.querySelector(".timing small").textContent ===
          "Doors closed",
      );
      for (const selector of ["#vehicle-details", "#ride-open", "#ride-fold"]) {
        if (
          !(await page.isVisible(".speed-history")) &&
          (await page.isVisible(selector))
        )
          await page.click(selector);
      }
      await page.click(".speed-history");
      const slider = page.locator("#recorder input"),
        gauge = page.locator(".instruments output");
      await gauge.waitFor();
      await page.waitForSelector('.event-panel output[data-link="listening"]');
      const events = page.locator(".event-panel li");
      assert.equal(await events.count(), 9);
      const clock = page.locator(".stop-clock");
      await clock.waitFor();
      assert.match(await clock.innerText(), /12.9 s open .2×./);
      assert.match(await clock.innerText(), /25 s to exit area/);
      assert.equal(await clock.locator("i").count(), 2);
      assert.equal(
        await clock
          .locator("i")
          .first()
          .evaluate((el) => el.style.left),
        "8%",
      );
      assert.match(await events.nth(4).textContent(), /Open 4 s/);
      assert(
        await clock.evaluate((el) => {
          const box = el.getBoundingClientRect();
          const list = el.nextElementSibling.getBoundingClientRect();
          return (
            el.scrollWidth <= el.clientWidth &&
            box.bottom <= list.top &&
            box.right <= list.right + 1
          );
        }),
        "The timed visit must not cover the event log",
      );
      assert.match(await events.nth(0).textContent(), /Door opened/);
      assert.match(await events.nth(1).textContent(), /No request sent.*ahead/);
      assert.match(await events.nth(2).textContent(), /Group 589.*ACK/);
      assert.equal(await gauge.textContent(), "+0.75 m/s² · Doors closed");
      assert.equal(await page.locator(".instruments circle").count(), 9);
      assert.match(
        await page.innerText("#recorder p"),
        /Brake lights are simulated/,
      );
      await slider.press("Home");
      assert.equal(await gauge.textContent(), "-1.50 m/s² · Doors closed");
      async function seek(i) {
        await slider.evaluate((s, i) => {
          s.value = i;
          s.dispatchEvent(new Event("input"));
        }, i);
      }
      await seek(12);
      assert.equal(await gauge.textContent(), "0.00 m/s² · Door open");
      assert(
        await page.locator("#recorder").evaluate((el) => {
          const box = (selector) =>
            el.querySelector(selector).getBoundingClientRect();
          return (
            el.clientWidth >= el.scrollWidth &&
            box(".instruments").top >= box("strong").bottom &&
            box(".instruments svg").bottom <= box(".scrub").top &&
            box(".scrub").bottom <= box("p").top
          );
        }),
      );
      await page.screenshot({
        path: "/tmp/instruments-" + engine.name() + ".jpg",
      });
      await clock.scrollIntoViewIfNeeded();
      await page.screenshot({
        path: "/tmp/stop-clock-" + engine.name() + ".jpg",
      });
      await seek(16);
      assert.equal(
        await gauge.textContent(),
        "No acceleration data · Doors unknown",
      );
      await page.click("#recorder button[aria-label]");
      await page.waitForSelector("#recorder", { state: "detached" });
      if (!phone) {
        await page.click("#seat");
        await page.click("#operator");
        await page.waitForFunction(() =>
          document
            .querySelector("#info p")
            .textContent.includes("Priority not requested"),
        );
        await page.click("#passenger");
        await page.waitForFunction(() =>
          document.querySelector("#info p").textContent.includes("Passenger"),
        );
      }
      assert.deepEqual(errors, []);
      console.log(engine.name(), "state, scrub, gap and close passed");
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
