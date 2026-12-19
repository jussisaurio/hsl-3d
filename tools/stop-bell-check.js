import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const live = process.argv.includes("--live");
const server = live
  ? null
  : await createServer({
      server: { host: "127.0.0.1", port: 4192, hmr: false },
    });
await server?.listen();
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      for (const mode of ["bus", "tram"]) {
        const page = await browser.newPage({
          viewport: phone
            ? {
                width: mode === "bus" ? 320 : 390,
                height: mode === "bus" ? 640 : 844,
              }
            : { width: 1280, height: 800 },
          isMobile: phone,
          hasTouch: phone,
        });
        page.setDefaultTimeout(16000);
        const errors = [];
        page.on("pageerror", (err) => errors.push(err.message));
        await page.addInitScript(() => {
          window.chimes = 0;
          window.tones = [];
          document.addEventListener("stop-chime", () => window.chimes++, true);
          const original = OscillatorNode.prototype.start;
          OscillatorNode.prototype.start = function (...args) {
            if ([784, 587].includes(this.frequency.value))
              window.tones.push(this.frequency.value);
            return original.apply(this, args);
          };
        });
        await page.goto(
          (server?.resolvedUrls.local[0] ??
            "https://jussisaurio.github.io/hsl-3d/") +
            "?ride=" +
            mode +
            "&light=day&view=passenger",
        );
        const bell = page.locator("#request-stop"),
          banner = page.locator("#ride-reminder");
        await bell.waitFor();
        const click = async (selector) =>
          phone ? page.tap(selector) : page.click(selector);
        if (mode === "tram") await click("#ambience");
        await page.waitForTimeout(1400);
        const stop = await page.locator("#ride-stops > summary b").innerText();
        const prefix = "/tmp/stop-bell-" + engine.name() + "-" + mode;
        await page.screenshot({ path: prefix + ".jpg" });
        await click("#request-stop");
        await banner.waitFor();
        assert.equal(await banner.locator("b").innerText(), stop);
        assert.match(await banner.innerText(), /Pysähtyy/i);
        assert(await bell.isHidden());
        assert.equal(
          await page.locator("#ride-stops").evaluate((el) => el.open),
          false,
        );
        await page.waitForTimeout(350);
        await page.screenshot({ path: prefix + "-lit.jpg" });
        const result = await page.evaluate(() => ({
          chimes: window.chimes,
          tones: window.tones,
        }));
        console.log(engine.name(), mode, stop, result);
        assert.equal(result.chimes, 1);
        assert.deepEqual(result.tones, mode === "tram" ? [784, 587] : []);
        if (mode === "tram") {
          await page.locator("#alight.requested").waitFor({ timeout: 26000 });
          assert(await banner.isHidden());
          const exit = page.locator("#alight");
          assert.match(await exit.innerText(), /Snellmaninkatu/);
          assert.equal(await page.evaluate(() => window.chimes), 1);
          await page.screenshot({ path: prefix + "-arrival.jpg" });
          await click("#alight");
          await page.waitForSelector("#mode-walk[aria-pressed=true]");
          assert(await banner.isHidden());
          assert(await bell.isHidden());
          if (process.argv.includes("--transfer")) {
            await page.waitForTimeout(500);
            await click("#search");
            await page.waitForSelector("#nearby");
            await page.waitForTimeout(350);
            console.log(
              (await page.locator("#results").innerText()).slice(0, 320),
            );
            await page.screenshot({ path: prefix + "-search.jpg" });
            const row = page.locator("#results [data-walk=H2061]");
            assert.match(await row.innerText(), /Kaisaniemenpuisto/);
            await page.fill("#finder input", "67");
            const code = await row.getAttribute("data-walk");
            await click("#results [data-walk=H2061]");
            await page.waitForFunction((code) => {
              const guide = document.querySelector("#walk-bearing");
              return (
                guide?.innerText.includes(code) && guide.innerText.includes("≈")
              );
            }, code);
            const guide = page.locator("#walk-bearing");
            console.log(code, await guide.innerText());
            await page.screenshot({ path: prefix + "-guide.jpg" });
            await click("#walk-bearing");
            assert(await page.isVisible("#mode-walk[aria-pressed=true]"));
            await click("#walk-path");
            await page.waitForFunction(
              () =>
                document.querySelector("#walk-path")?.innerText !== "×" ||
                document.querySelector("#walk-sign").hidden,
            );
          }
          assert.deepEqual(errors, []);
          await page.close();
          continue;
        }
        await click("#ride-reminder button");
        await bell.waitFor();
        if (phone) await click("#ride-open");
        await click("#operator");
        await bell.waitFor({ state: "hidden" });
        await click("#passenger");
        await bell.waitFor();
        assert.deepEqual(errors, []);
        await page.close();
      }
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
