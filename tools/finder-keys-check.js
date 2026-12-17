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
    await page.addInitScript(() => (window.__HSL_REPLAY__ = true));
    await page.goto(
      (server?.resolvedUrls.local[0] ??
        "https://jussisaurio.github.io/hsl-3d/") + "?station=day",
    );
    const key = (s) => page.keyboard.press(s);
    await page.waitForTimeout(2600);
    await page.click("#mode-walk");
    await key("/");
    await page.waitForSelector("#nearby");
    await page.fill("input", "bus");
    await key("ArrowDown");
    await key("ArrowDown");
    const rows = page.locator("#results [data-mode=bus]");
    const chosen = await rows.nth(1).getAttribute("data-vehicle");
    assert.equal(
      await page.getAttribute("#results [aria-current]", "data-vehicle"),
      chosen,
    );
    await page.screenshot({ path: "/tmp/keys-" + width + ".jpg", quality: 94 });
    await key("Escape");
    assert.equal(await page.getAttribute("#mode-walk", "aria-pressed"), "true");
    await key("Control+k");
    await key("ArrowDown");
    await key("ArrowDown");
    const id = await rows.nth(1).getAttribute("data-vehicle");
    if (width === 390) await page.locator(".ride-direct").nth(1).tap();
    else await key("Shift+Enter");
    await page.waitForSelector("body.seated");
    await page.waitForFunction(
      (id) => document.querySelector("#line").dataset.id === id,
      id,
    );
    assert.equal(await page.getAttribute("#passenger", "aria-pressed"), "true");
    await key("/");
    await page.fill("input", "metro");
    await page.waitForSelector("#results [data-mode=metro]");
    assert.equal(await page.locator(".ride-direct").count(), 0);
    await page.keyboard.down("Escape");
    await page.keyboard.down("Escape");
    await page.keyboard.up("Escape");
    assert.equal(await page.locator("body.seated").count(), 1);
    assert.equal(await page.getAttribute("#line", "data-id"), id);
    await key("/");
    await page.fill("input", "Böle");
    await key("ArrowDown");
    await key("ArrowDown");
    await key("Enter");
    await page.waitForSelector("#stop-watch");
    assert.match(await page.innerText("#stop-watch"), /Track 2 /);
    await key("Escape");
    await key("/");
    await page.fill("input", "tram");
    await key("ArrowUp");
    assert.equal(
      await page.getAttribute("#results [aria-current]", "data-vehicle"),
      await page
        .locator("#results [data-mode=tram]")
        .last()
        .getAttribute("data-vehicle"),
    );
    await key("Enter");
    await page.waitForSelector("#info");
    assert.equal(await page.locator("body.seated").count(), 0);
    await key("/");
    await page.fill("input", "H0101");
    await key("Enter");
    const direct = page.locator("#stop-watch .ride-direct").first();
    await direct.waitFor();
    const tram = await page.getAttribute(
      "#stop-watch [data-mode=tram]",
      "data-vehicle",
    );
    if (width === 390)
      assert((await page.locator("#stop-watch").boundingBox()).y >= 422);
    await page.waitForTimeout(1400);
    await page.screenshot({
      path: "/tmp/keys-stop-" + width + ".jpg",
      quality: 95,
    });
    await direct.click();
    await page.waitForSelector("body.seated");
    await page.waitForFunction(
      (id) => document.querySelector("#line").dataset.id === id,
      tram,
    );
    assert.equal(await page.locator("#stop-watch").count(), 0);
    assert.deepEqual(errors, []);
    console.log(
      width,
      "selection, direct passenger ride, Walk and ride escape, pending stop search, wrap and follow passed",
    );
    await page.close();
  }
} finally {
  await browser.close();
  server?.httpServer.close();
}
