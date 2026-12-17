import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const dev = process.argv.includes("--dev");
const server = dev ? null : await preview({ preview: { port: 4198 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    window.lines = [];
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        getVoices: () => [{ lang: "fi-FI", localService: true }],
        speak: (line) => window.lines.push(line.text),
        cancel: () => window.lines.push(null),
      },
    });
    window.SpeechSynthesisUtterance = class {
      constructor(text) {
        this.text = text;
      }
    };
    const Native = AudioContext;
    window.AudioContext = class extends Native {
      constructor(opts) {
        super(opts);
        window.audio = this;
        window.probe = this.createAnalyser();
        const create = this.createGain.bind(this);
        let first = true;
        this.createGain = () => {
          const node = create();
          if (first) {
            first = false;
            node.connect(window.probe);
          }
          return node;
        };
      }
    };
  });
  await page.goto(
    (dev ? "http://localhost:5173/" : server.resolvedUrls.local[0]) +
      "?ride=bus&view=passenger&light=day",
  );
  await page.waitForSelector("body.seated");
  const button = page.locator("#ambience");
  assert.equal(await button.getAttribute("aria-pressed"), "false");
  assert.ok(await page.evaluate(() => !window.audio));
  await button.click();
  await page.waitForFunction(
    () =>
      window.audio?.state === "running" &&
      (() => {
        const wave = new Float32Array(window.probe.fftSize);
        window.probe.getFloatTimeDomainData(wave);
        return wave.some((v) => Math.abs(v) > 0.001);
      })(),
    null,
    { timeout: 10000 },
  );
  assert.equal(await button.getAttribute("aria-pressed"), "true");
  await page.waitForFunction(() => window.lines.length > 0, null, {
    timeout: 10000,
  });
  assert.deepEqual(await page.evaluate(() => window.lines), [
    "Seuraava pysäkki, Kaisaniemenpuisto.",
  ]);
  await button.click();
  assert.deepEqual(await page.evaluate(() => window.lines), [
    "Seuraava pysäkki, Kaisaniemenpuisto.",
    null,
  ]);
  await page.waitForFunction(() => window.audio.state === "suspended");
  assert.equal(await button.getAttribute("aria-pressed"), "false");
  for (const width of [
    320, 340, 360, 375, 390, 412, 430, 486, 690, 691, 768, 851, 1320, 1400,
    1451, 1570,
  ]) {
    await page.setViewportSize({ width, height: 840 });
    const gap = await page.evaluate(() => {
      const box = (q) => document.querySelector(q).getBoundingClientRect();
      const nav = box("nav");
      return Math.round(
        box("#top").left -
          Math.max(box("header").right, nav.top < 80 ? nav.right : 0),
      );
    });
    if (gap < 0) errors.push("overlap at " + width + "px by " + -gap + "px");
  }
  assert.deepEqual(errors, []);
  console.log(
    "Ambience off by default, signal, mute, suspension and toolbar verified",
  );
} finally {
  await browser.close();
  server?.httpServer.close();
}
