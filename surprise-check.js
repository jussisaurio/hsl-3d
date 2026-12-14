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
    if (height>740) {
      await page.waitForSelector("#telemetry");
      assert(await page.locator("#speed-path").getAttribute("d"));
    }
    await page.screenshot({path:"/tmp/ride-card-"+width+".jpg"});
    await page.keyboard.press("r");
    await page.waitForFunction(id=>document.querySelector("#line").dataset.id !== id, first);
    await page.waitForTimeout(1700);
    console.log(width,await page.locator("#info").innerText(),errors);
    await page.keyboard.press("Escape");
    assert(await page.locator("#info").isHidden());
    assert.deepEqual(errors,[]);
    await page.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
