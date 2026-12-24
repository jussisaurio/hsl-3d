import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const remote = process.argv.includes("--live");
const shelter = process.argv.includes("--shelter");
const observe = process.argv.includes("--fmi");
const server = remote
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4292 } });
const url =
  server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const engine of [chromium, webkit]) {
    const phone = engine === webkit;
    const browser = await engine.launch(phone ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        viewport: phone
          ? { width: 390, height: 844 }
          : { width: 1400, height: 840 },
        isMobile: phone,
        hasTouch: phone,
        serviceWorkers: "block",
      });
      const errors = [],
        fmi = [],
        chunks = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (
          /Shader Error|VALIDATE_STATUS|GL_INVALID|Weather unavailable|CORS policy/.test(
            m.text(),
          )
        )
          errors.push(m.text().slice(0, 480));
      });
      page.on("request", (r) => {
        const u = new URL(r.url());
        if (u.hostname.endsWith(".fmi.fi")) fmi.push(u.pathname);
        if (u.pathname.includes("precipitation-")) chunks.push(u.pathname);
      });
      const press = (key) => page.click('#excursion [data-go="' + key + '"]');
      async function open() {
        await page.click("#trips");
        await press("weather");
        await page.waitForSelector("#excursion.wx");
      }
      if (shelter)
        await page.addInitScript(() => {
          // Read actual Web Audio gain envelopes without audible test playback.
          window.beds = {};
          const connect = AudioNode.prototype.connect;
          AudioNode.prototype.connect = function (target, ...args) {
            if (target === this.context.destination) {
              const mute = this.context.createGain();
              mute.gain.value = 0;
              connect.call(mute, target);
              return connect.call(this, mute);
            }
            if (this instanceof AudioBufferSourceNode && this.buffer)
              target.bed = this.buffer.duration.toFixed(2);
            if (this instanceof ChannelMergerNode && target.gain)
              window.beds[this.bed] = target.gain;
            return connect.call(this, target, ...args);
          };
        });
      await page.goto(
        url +
          "?station=day&view=" +
          (shelter ? "undercover" : "forecourt") +
          (observe ? "" : "&recording"),
      );
      if (shelter) await page.click("#ambience");
      if (observe)
        await page.waitForFunction(
          () => document.querySelector("#status").textContent === "Live",
        );
      await open();
      assert.deepEqual(fmi, []);
      assert.deepEqual(chunks, []);
      const shot = (key) =>
        page.screenshot({
          path: "/tmp/weather-" + engine.name() + "-" + key + ".jpg",
          quality: 94,
        });
      for (const key of observe ? ["live"] : ["rain", "snow", "off"]) {
        await press(key);
        await page.waitForSelector(
          '#excursion [data-go="' + key + '"][aria-pressed=true]',
        );
        await page.waitForTimeout(observe ? 12000 : 1800);
        if (!observe && key !== "off")
          assert.match(await page.innerText(".wx-source"), /Simulated/i);
        assert(
          await page.evaluate(
            () =>
              document.querySelector("#excursion").scrollWidth <=
              document.querySelector("#excursion").clientWidth + 1,
          ),
        );
        console.log(
          engine.name(),
          key,
          await page.innerText(".wx-card"),
          fmi,
          chunks,
        );
        if (observe) {
          assert.match(await page.innerText(".wx-source"), /Observed/i);
          assert.match(await page.innerText(".wx-radar"), /Radar \d\d:\d\d/);
        }
        if (observe) {
          const map = page.locator(".wx-map canvas");
          const visit = page.locator('[data-go="visitCell"]');
          await map.click({ position: { x: 12, y: 12 } });
          assert.match(await page.innerText(".wx-pick"), /Outside 3D area/);
          assert(await visit.isHidden());
          const loaded = page.waitForResponse((r) =>
            r.url().includes("pulse-map-"),
          );
          await press("city");
          assert((await loaded).ok());
          await map.scrollIntoViewIfNeeded();
          if (phone) await map.tap();
          else await map.click();
          await visit.waitFor();
          await map.press("ArrowRight");
          assert.match(
            await page.innerText(".wx-pick"),
            /mm\/h|No echo|No data/,
          );
          await page.waitForTimeout(650);
          await shot("inspect");
          await press("visitCell");
          await page.waitForSelector("#excursion", { state: "hidden" });
          await open();
          await page.waitForSelector(".wx-map:visible");
        }
        await shot(key);
        await press("close");
        await page.waitForTimeout(500);
        const badge = page.locator("#trips .wx-badge");
        assert.equal(await badge.isVisible(), key !== "off");
        if (observe) {
          assert.match(await badge.innerText(), /FMI live/);
        } else if (key !== "off") {
          assert.equal(
            (await badge.innerText()).toLowerCase(),
            key + " preview",
          );
        }
        if (shelter) {
          const gains = await page.evaluate(() =>
            ["8.30", "7.10"].map((k) => window.beds[k]?.value),
          );
          console.log("Rain and shelter gains", gains);
          assert(gains.every((g) => (key === "rain" ? g > 0.01 : g < 0.001)));
        }
        await shot(key + "-scene");
        await open();
        assert.equal(
          await page.getAttribute(
            '#excursion [data-go="' + key + '"]',
            "aria-pressed",
          ),
          "true",
        );
      }
      if (!observe) {
        assert.equal(chunks.length, 1);
        assert.deepEqual(fmi, []);
      } else assert(fmi.length >= 2);
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
