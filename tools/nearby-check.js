import assert from "node:assert/strict";
import { createServer, preview } from "vite";
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
mkdirSync("previews", { recursive: true });
const dev = process.argv.includes("--dev");
const server = dev
  ? await createServer({ server: { host: "127.0.0.1", port: 4191, hmr: false } })
  : await preview({
      configFile: false,
      base: "/hsl-3d/",
      build: { outDir: "dist-pages" },
      preview: { host: "127.0.0.1", port: 4191 },
    });
if (dev) await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1360, 390, 844]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 844 ? 390 : 844 },
      hasTouch: width === 390,
    });
    const errors = [];
    page.setDefaultTimeout(7500);
    page.on("pageerror", (e) => errors.push(e.message));
    // Capture the real label anchors without adding test APIs to the renderer.
    await page.addInitScript(() => {
      window.__HSL_REPLAY__ = true;
      window.poles = [];
      const p = CanvasRenderingContext2D.prototype,
        clear = p.clearRect,
        fill = p.fillText;
      p.clearRect = function (...args) {
        if (this.canvas.id === "overlay") window.poles.length = 0;
        return clear.apply(this, args);
      };
      p.fillText = function (code, x, y, ...rest) {
        if (this.canvas.id === "overlay" && /^[A-Za-z]{1,2}\d{4}$/.test(code)) {
          const rect = this.canvas.getBoundingClientRect();
          window.poles.push({ code, x: rect.left + x, y: rect.top + y });
        }
        return fill.call(this, code, x, y, ...rest);
      };
    });
    const url = server.resolvedUrls.local[0];
    const gate = dev && width === 1360 ? Promise.withResolvers() : null;
    let identityRequests = 0;
    if (gate) {
      await page.route("**/stop-ids.json", async route => {
        identityRequests++;
        await gate.promise;
        await route.continue();
      });
    }
    await page.goto(url + (width === 390 ? "?stop=nearby" : ""));
    if (width !== 390) {
      await page.click("#search");
      if (gate) {
        try {
          await page.click("#nearby");
          await page.waitForSelector("#nearby[aria-busy=true]");
          await page.keyboard.press("Escape");
          await page.waitForSelector("#nearby:enabled:not([aria-busy])");
          assert.match(await page.innerText("#nearby"), /Stops near map centre/);
          assert.equal(await page.locator("#nearby-poles").count(), 0);
        } finally {
          gate.resolve();
        }
      }
      await page.click("#nearby");
    }
    await page.waitForSelector("#nearby-poles");
    if (gate) assert.equal(identityRequests, 1);
    await page.waitForTimeout(3600);
    const codes = () =>
      page
        .locator("#nearby-poles [data-stop]")
        .evaluateAll((rows) => rows.map((row) => row.dataset.stop));
    const before = await codes();
    const labels = await page.evaluate(() => window.poles);
    console.log({ width, before, labels: labels.slice(0, 5), errors });
    await page.screenshot({
      path: "previews/nearby-" + width + ".jpg",
      quality: 95,
    });
    const nav = await page.locator("nav").boundingBox();
    const card = await page.locator("#nearby-poles").boundingBox();
    assert(card.y + card.height <= nav.y);
    assert.equal(before.length, 3);
    assert(labels.length);
    for (let i = 0; i < labels.length; i++) {
      const { x, y } = labels[i];
      for (const b of labels.slice(i + 1))
        assert(Math.abs(x - b.x) >= 74 || Math.abs(y - b.y) >= 44);
      assert.equal(
        await page.evaluate(
          ([x, y]) => document.elementFromPoint(x, y).id,
          [x, y],
        ),
        "overlay",
      );
    }
    const first = labels[0];
    if (width === 390) await page.touchscreen.tap(first.x, first.y);
    else await page.mouse.click(first.x, first.y);
    await page.waitForSelector("#stop-watch");
    assert.equal(
      await page.locator("#stop-watch a").getAttribute("href"),
      "?stop=" + first.code,
    );
    await page.keyboard.press("Escape");
    await page.click("#search");
    await page.fill("input", "");
    await page.click("#nearby");
    await page.waitForTimeout(900);
    const centre = await codes();
    const start = await page.evaluate(() => window.poles[0]);
    assert(start);
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await page.mouse.move(start.x, start.y + (start.y < 410 ? 305 : -305), {
      steps: 20,
    });
    await page.mouse.up();
    await page.waitForTimeout(450);
    assert.notDeepEqual(await codes(), centre);
    await page.locator("#nearby-poles [data-stop]").first().click();
    await page.waitForSelector("#stop-watch");
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
  if (dev) await server.close();
  else server.httpServer.close();
}
