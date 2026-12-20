import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
const dev = process.argv.includes("--dev");
const live = process.argv.includes("--live");
const server = dev || live ? null : await preview({ preview: { port: 4198 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    window.lines = [];
    const train = location.search.includes("ride=train");
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        getVoices: () =>
          ["fi-FI", "sv-FI", "en-GB"].map((lang) => ({
            lang,
            localService: true,
          })),
        speak: (line) => {
          window.lines.push(line.text);
          if (train) setTimeout(() => line.onend(), 100);
        },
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
  const root = live
    ? "https://jussisaurio.github.io/hsl-3d/"
    : dev
      ? "http://localhost:5173/"
      : server.resolvedUrls.local[0];
  await page.goto(root + "?ride=bus&view=passenger&light=day");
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
    "Kaisaniemenpuisto.",
  ]);
  await button.click();
  assert.deepEqual(await page.evaluate(() => window.lines), [
    "Kaisaniemenpuisto.",
    null,
  ]);
  await page.waitForFunction(() => window.audio.state === "suspended");
  assert.equal(await button.getAttribute("aria-pressed"), "false");
  for (const width of [
    320, 340, 351, 360, 366, 375, 390, 412, 430, 439, 446, 456, 486, 541, 690, 691, 768, 851, 1320, 1400,
    1451, 1561, 1570,
  ]) {
    await page.setViewportSize({ width, height: 840 });
    await page.waitForFunction(
      () =>
        Math.abs(
          document.querySelector("#viewport").getBoundingClientRect().width -
            innerWidth,
        ) < 1,
    );
    const gap = await page.evaluate(() => {
      const box = (q) => document.querySelector(q).getBoundingClientRect();
      const nav = box("nav");
      return Math.floor(
        Math.min(
          box("#top").left - (nav.top < 80 ? nav.right : box("header").right),
          nav.top < 80 ? nav.left - box("header").right : Infinity,
        ),
      );
    });
    if (gap < 4)
      errors.push("toolbar clearance at " + width + "px is " + gap + "px");
  }
  await page.goto(root + "?ride=train&view=seat&light=day");
  await page.waitForSelector("body.seated");
  await button.click();
  await page.waitForFunction(() => window.lines.length >= 3, null, {
    timeout: 10000,
  });
  assert.deepEqual(await page.evaluate(() => window.lines), [
    "Seuraavana, Pasila.",
    "Nästa, Böle.",
    "The next stop, Pasila.",
  ]);
  await button.click();
  assert.deepEqual(errors, []);
  console.log(
    "Ambience off by default, signal, mute, suspension and toolbar verified",
  );
} finally {
  await browser.close();
  server?.httpServer.close();
}
