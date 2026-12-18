import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({ preview: { host: "127.0.0.1", port: 4195 } });
const browser = await chromium.launch({ channel: "chrome", args:["--ignore-gpu-blocklist"] });
try {
  for (const [width, height] of [[1440,900],[390,844],[844,390]]) {
    const page = await browser.newPage({viewport:{width,height}, hasTouch:width<900});
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.text().includes("Shader Error")) errors.push(m.text()); });
    await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
    await page.goto(server.resolvedUrls.local[0] + "?light=day");
    await page.waitForFunction(()=>document.querySelector("#status").textContent === "Replay");
    await page.waitForTimeout(3000);
    await page.click("#search");
    await page.fill("input","7");
    assert(await page.locator("#shuffle").isHidden());
    await page.fill("input","");
    await page.screenshot({path:"/tmp/ride-find-"+width+".jpg"});
    await page.click("#shuffle");
    await page.waitForSelector("#info");
    await page.waitForTimeout(2600);
    const first = await page.locator("#line").getAttribute("data-id");
    assert(first);
    async function expandRide() {
      if (await page.isVisible("#ride-open")) await page.click("#ride-open");
      if (await page.isVisible('#ride-fold[aria-expanded="false"]')) await page.click("#ride-fold");
    }
    await expandRide();
    if (height>=620) {
      await page.waitForSelector("#telemetry");
      assert(await page.locator("#speed-path").getAttribute("d"));
    }
    await page.screenshot({path:"/tmp/ride-card-"+width+".jpg"});
    if (await page.isVisible("#ride-leave") || await page.evaluate(()=>matchMedia("(pointer:coarse)").matches))
      await page.click("#close");
    const locked = async (id) => {
      assert.equal(await page.locator("body.chasing").count(), 1);
      assert.equal(await page.locator("#follow").innerText(), "Unlock");
      assert.equal(await page.locator("#line").getAttribute("data-id"), id);
    };
    await locked(first);
    const heading = () => page.locator("#north svg").evaluate(el => el.style.transform);
    const before = await heading();
    const [x,y] = await page.evaluate(() => {
      for (let y=innerHeight*.45; y<innerHeight*.85; y+=20)
        if (document.elementFromPoint(innerWidth*.5,y)?.id==="overlay") return [innerWidth*.5,y];
      throw Error("No usable ride viewport");
    });
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 85, y + 15, { steps: 8 });
    await page.mouse.up();
    await page.waitForTimeout(100);
    assert.notEqual(await heading(), before);
    await locked(first);
    await page.mouse.wheel(-170, 45);
    await page.keyboard.press("ArrowRight");
    await page.click("#north");
    await locked(first);
    await page.keyboard.press("r");
    await page.waitForFunction(id=>document.querySelector("#line").dataset.id !== id, first);
    await page.waitForTimeout(1700);
    console.log(width,await page.locator("#info").innerText(),errors);
    await locked(await page.locator("#line").getAttribute("data-id"));
    await expandRide();
    await page.click("#follow");
    await page.waitForFunction(()=>document.querySelector("#follow").textContent === "Follow vehicle");
    assert.equal(await page.locator("body.chasing").count(), 0);
    await page.keyboard.press("Escape");
    assert(await page.locator("#info").isHidden());
    assert.deepEqual(errors,[]);
    await page.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
