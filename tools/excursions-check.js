import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const local = !process.argv.includes("--live");
const server =
  local && (await preview({ preview: { host: "127.0.0.1", port: 4196 } }));
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--ignore-gpu-blocklist"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 850 },
  });
  page.setDefaultTimeout(7500);
  const errors = [],
    requested = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|WebGL: INVALID|GL_INVALID|Failed to fetch dynamically/.test(
        m.text(),
      )
    )
      errors.push(m.text());
  });
  page.on("request", (r) => requested.push(r.url()));
  await page.addInitScript((recorded) => {
    globalThis.__HSL_REPLAY__ = recorded;
    // Keep browser automation off the system clipboard.
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          window.challenge = text;
        },
      },
    });
    window.audioChecks = [];
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (dest, ...args) {
      if (dest === this.context.destination) {
        const analyser = this.context.createAnalyser();
        connect.call(this, analyser);
        window.audioChecks.push(analyser);
      }
      return connect.call(this, dest, ...args);
    };
    localStorage.setItem("hsl3d-light", "day");
  }, local);
  await page.goto(
    local
      ? server.resolvedUrls.local[0]
      : "https://jussisaurio.github.io/hsl-3d/",
  );
  await page.waitForFunction(
    (t) => document.querySelector("#status").textContent === t,
    local ? "Replay" : "Live",
    { timeout: 20000 },
  );
  await page.waitForTimeout(3500);
  assert(
    !requested.some((s) => s.includes("excursions") || s.includes("souvenir")),
  );
  const go = (name) => page.click('[data-go="' + name + '"]');
  const shot = async (n) => {
    await page.waitForTimeout(600);
    await page.screenshot({ path: "/tmp/side-" + n + ".jpg", quality: 86 });
  };
  const check = async () => {
    const missed = await page.evaluate(() => {
      const panel = document.querySelector("#excursion");
      const r = panel.getBoundingClientRect();
      return [
        r.x >= 0 &&
          r.right <= innerWidth + 1 &&
          r.y >= 0 &&
          r.bottom <= innerHeight + 1,
        panel.scrollWidth <= panel.clientWidth + 1,
      ];
    });
    assert.deepEqual(missed, [true, true]);
  };
  await page.click("#trips");
  await page.waitForSelector("[data-go=derby]");
  await check();
  await shot("home");
  console.log("Side trips opened");
  await go("derby");
  await page.evaluate(() => {
    window.racers = [
      ...document.querySelectorAll("#rivals .race-pin, #rivals polyline"),
    ];
    window.badRaceFrames = [];
    const panel = document.querySelector("#excursion");
    const observer = new MutationObserver(() => {
      if (!panel.querySelector(".racer")) return;
      const nodes = [
        ...document.querySelectorAll("#rivals .race-pin, #rivals polyline"),
      ];
      if (
        nodes.length !== 4 ||
        nodes.some(
          (n, i) =>
            n !== window.racers[i] ||
            (n.classList.contains("race-pin") && !n.style.transform),
        )
      )
        window.badRaceFrames.push(panel.innerText);
    });
    observer.observe(panel, { childList: true });
    window.endRaceCheck = () => observer.disconnect();
  });
  await go("a");
  await shot("race");
  await page.waitForSelector("#countdown", {
    state: "detached",
    timeout: 20000,
  });
  console.log(await page.locator("#excursion").innerText());
  assert.deepEqual(
    await page.evaluate(() => {
      window.endRaceCheck();
      return window.badRaceFrames;
    }),
    [],
  );
  await go("back");
  assert.equal(await page.locator("#rivals > *").count(), 0);
  await go("quiz");
  for (let i = 0; i < 4; i++) {
    await check();
    if (!i) {
      await page.waitForTimeout(1600);
      await shot("quiz");
    }
    await go("0");
    assert.match(
      await page.locator("#excursion a").getAttribute("href"),
      /^https:/,
    );
    await go("next");
  }
  await go("back");
  await go("lost");
  let firstAnswer;
  for (let i = 0; i < 3; i++) {
    await go("map");
    await page.waitForFunction(() =>
      [...document.querySelectorAll("#pin-map img")].every(
        (i) => i.complete && i.naturalWidth,
      ),
    );
    if (i === 1) {
      const area = await page.locator("#pin-map").boundingBox();
      await page.mouse.move(area.x + area.width / 2, area.y + area.height / 2);
      await page.mouse.wheel(0, -320);
      await page.waitForFunction(
        () =>
          parseFloat(
            document.querySelector("#pin-zoom button:nth-of-type(2)")
              .textContent,
          ) > 2,
      );
      await page.focus("#pin-map");
      await page.keyboard.press("Equal");
      await page.keyboard.press("Equal");
      assert.equal(await page.innerText('[aria-label="Reset map zoom"]'), "8×");
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("0");
      assert(
        Math.abs(Number(await page.getAttribute("#guess-pin", "cx")) - 50.125) <
          0.001,
      );
    }
    await page.click("#pin-map");
    await go("commit");
    if (!i) {
      firstAnswer = await page.locator("#map-hint b").innerText();
      await shot("guess");
    }
    assert.equal(await page.locator("#pin-map").isDisabled(), true);
    await go("next");
  }
  await go("copy");
  const challenge = await page.evaluate(() => window.challenge);
  assert.match(challenge, /\?challenge=\d{8}$/);
  await go("back");
  await go("music");
  await check();
  assert.equal(await page.evaluate(() => window.audioChecks.length), 0);
  await go("play");
  await page.waitForFunction(() => {
    const samples = new Float32Array(2048);
    const analyser = window.audioChecks[0];
    if (!analyser) return false;
    analyser.getFloatTimeDomainData(samples);
    return samples.some((v) => Math.abs(v) > 0.001);
  });
  await go("tempo");
  await go("remix");
  await go("bus");
  assert.equal(
    await page.locator('.channel[data-go="bus"]').getAttribute("aria-pressed"),
    "false",
  );
  assert.match(await page.locator("#fm-state").innerText(), /On air/i);
  await shot("music");
  await go("play");
  await page.waitForFunction(
    () => window.audioChecks[0].context.state === "suspended",
  );
  await go("back");
  await page.waitForFunction(
    () => window.audioChecks[0].context.state === "closed",
  );
  console.log(
    "Audio activation, output, tempo, mute, pause and disposal passed",
  );
  await go("radio");
  await go("0");
  await page.waitForSelector("#info");
  await page.keyboard.press("t");
  await page.waitForSelector("#ticket-print canvas");
  await shot("ticket");
  await check();
  const download = page.waitForEvent("download");
  await go("download");
  const png = await readFile(await (await download).path());
  assert.equal(png.readUInt32BE(16), 1260);
  assert.equal(png.readUInt32BE(20), 600);
  await go("book");
  await go("0");
  await page.waitForSelector("#ticket-print canvas");
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#info").isVisible(), true);
  await page.click("#home");
  console.log("Quiz, hunt, live awards, collection and PNG passed", png.length);
  for (const [width, height] of [
    [844, 390],
    [320, 568],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.click("#trips");
    await check();
    await shot("menu" + width);
    await go("quiz");
    await check();
    await shot("quiz" + width);
    await go("back");
    await go("lost");
    await go("map");
    await page.click("#pin-map");
    await go("commit");
    await check();
    await shot("map" + width);
    await go("back");
    await go("print");
    await go("0");
    await check();
    await shot("print" + width);
    await page.keyboard.press("Escape");
  }
  await page.reload();
  await page.click("#trips");
  await go("print");
  assert.match(await page.locator("[data-go=book]").innerText(), /4/);
  await page.setViewportSize({ width: 1366, height: 850 });
  await page.goto(challenge);
  await go("map");
  await page.click("#pin-map");
  await go("commit");
  assert.equal(await page.locator("#map-hint b").innerText(), firstAnswer);
  console.log("Responsive, challenge and reload checks passed", errors);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  if (server) await server.close();
}
