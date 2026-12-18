import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const server = live ? null : await preview({ preview: { port: 4183 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1290, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 844 },
      hasTouch: width === 390,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(9000);
    await page.goto(
      (server?.resolvedUrls.local[0] ??
        "https://jussisaurio.github.io/hsl-3d/") +
        "?ride=bus&view=passenger&light=day",
    );
    await page.waitForSelector("body.seated");
    await page.waitForTimeout(width === 390 ? 25000 : 4700);
    const trigger = page.locator(".speed-history");
    for (const sel of ["#ride-open", "#ride-fold"])
      if (!(await trigger.isVisible()) && (await page.isVisible(sel)))
        await page.click(sel);
    if (width === 390) await trigger.tap();
    else await trigger.click();
    await page.waitForSelector("#recorder");
    assert.equal(await page.locator("#recorder .event-panel").count(), 0);
    await page.screenshot({ path: "/tmp/rec-" + width + ".jpg", quality: 94 });
    const slider = page.locator("#recorder input"),
      pin = page.locator("#recorder .pin");
    const point = () => pin.getAttribute("transform");
    const end = await point();
    console.log(width, await page.innerText("#recorder"), errors);
    assert.equal(await slider.inputValue(), await slider.getAttribute("max"));
    await slider.press("Home");
    assert.equal(await slider.inputValue(), "0");
    assert.notEqual(await point(), end);
    await slider.press("End");
    assert.equal(await point(), end);
    await page.click("#recorder .play");
    await page.waitForFunction(() => {
      const s = document.querySelector("#recorder input");
      return s.valueAsNumber > 0 && s.valueAsNumber < Number(s.max);
    });
    await slider.press("Home");
    assert.equal(await page.innerText("#recorder .play"), "Play 4×");
    if (width === 390) await page.tap("#recorder button[aria-label]");
    else await page.keyboard.press("Escape");
    await page.waitForSelector("#recorder", { state: "detached" });
    assert(await page.isVisible("body.seated"));
    assert.equal(await page.getAttribute("#passenger", "aria-pressed"), "true");
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
  await server?.close();
}
