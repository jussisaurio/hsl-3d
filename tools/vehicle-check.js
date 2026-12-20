import { closeModel } from "../vehicle-model.js";
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { preview } from "vite";

const alongside = process.argv.includes("--alongside");
const ferry = process.argv.includes("--ferry"),
  berth = process.argv.includes("--berth");
const recording = JSON.parse(
  await readFile(
    ferry && !berth ? "public/crossing.json" : "public/replay.json",
    "utf8",
  ),
);
const records = recording.rows ?? recording;
// Compare the same trips on every run. Rebase their clocks together
// and keep the original GPS samples, speed, bearing and time intervals.
const trains = process.argv.includes("--train");
const trips = (
  ferry ? [berth ? "60-4" : records.find(r => r[1] === "ferry")[2]] : trains ? ["90-1020"] : ["40-633", "6-1082"]
).map((id) =>
  records.filter(
    (r) => r[2] === id && r[0] >= (trains ? 1797190573 : 1797190533),
  ),
);
const rows = trips
  .flatMap((trip) =>
    trip.map(([time, ...fields]) => [time - trip[0][0] + 100, ...fields]),
  )
  .sort((a, b) => a[0] - b[0]);
const server = await preview({ preview: { port: 4181 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const compact = process.argv.includes("--compact");
  const page = await browser.newPage({
    viewport: compact
      ? { width: 390, height: 844 }
      : { width: 1400, height: 900 },
  });
  if (compact) {
    const session = await page.context().newCDPSession(page);
    await session.send("Emulation.setHardwareConcurrencyOverride", {
      hardwareConcurrency: 4,
    });
  }
  const errors = [];
  const counts = alongside
    ? ["bus", "tram"].flatMap((m) =>
        Object.values(closeModel(m)).map((g) => g.attributes.position.count),
      )
    : [];
  await page.addInitScript((counts) => {
    window.shotTimes = [];
    window.cabinDraws = {};
    const measure = (t) => {
      window.shotTimes.push(t);
      requestAnimationFrame(measure);
    };
    requestAnimationFrame(measure);
    // Indexed cabins draw clipped ranges. Identify a layer by its full
    // element buffer and count positive draws, including reused VAOs.
    const proto = WebGL2RenderingContext.prototype;
    const sizes = new WeakMap(), bindings = new WeakMap();
    let vao, index;
    const bindArray = proto.bindVertexArray;
    proto.bindVertexArray = function (next) {
      vao = next;
      index = bindings.get(vao || this);
      return bindArray.call(this, next);
    };
    const bindBuffer = proto.bindBuffer;
    proto.bindBuffer = function (target, buffer) {
      if (target === this.ELEMENT_ARRAY_BUFFER) {
        index = buffer;
        bindings.set(vao || this, index);
      }
      return bindBuffer.call(this, target, buffer);
    };
    const upload = proto.bufferData;
    proto.bufferData = function (target, data) {
      if (target === this.ELEMENT_ARRAY_BUFFER && index)
        sizes.set(index, data.length);
      return upload.apply(this, arguments);
    };
    const draw = proto.drawElementsInstanced;
    proto.drawElementsInstanced = function (mode, count, type, offset, instances) {
      const n = sizes.get(index);
      if (counts.includes(n) && count > 0 && instances > 0)
        window.cabinDraws[n] = (window.cabinDraws[n] || 0) + 1;
      return draw.apply(this, arguments);
    };
    window.probeFaces = 0;
    const gl = WebGL2RenderingContext.prototype,
      attach = gl.framebufferTexture2D;
    gl.framebufferTexture2D = function (...args) {
      if (
        args[2] >= this.TEXTURE_CUBE_MAP_POSITIVE_X &&
        args[2] <= this.TEXTURE_CUBE_MAP_NEGATIVE_Z
      )
        window.probeFaces++;
      return attach.apply(this, args);
    };
  }, counts);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Cabin detail unavailable|Shader Error|VALIDATE_STATUS|WebGL: INVALID|GL_INVALID|Tile unavailable|Base municipal imagery only/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 800));
  });
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await page.route("**/replay.json", (r) => r.fulfill({ json: rows }));
  const direct = ferry && !berth;
  const skies = [];
  if (ferry)
    page.on("response", (response) => {
      const file = new URL(response.url()).pathname;
      if (file.startsWith("/sky-") && response.ok()) skies.push(file);
    });
  await page.goto(
    server.resolvedUrls.local[0] +
      (direct
        ? compact
          ? "?crossing=night"
          : "?crossing=day"
        : "?flyover=day"),
  );
  if (!direct) await page.click("#home");
  await page.waitForTimeout(3300);
  if (ferry)
    assert.deepEqual(skies, [compact ? "/sky-2048.webp" : "/sky-4096.webp"]);
  for (const mode of ferry ? ["ferry"] : trains ? ["train"] : ["tram", "bus"]) {
    if (!direct) {
      await page.click("#search");
      await page.fill("input", mode + " ");
      await page
        .locator("#results [data-mode=" + mode + "]")
        .first()
        .click({ timeout: 4000 });
      await page.waitForTimeout(1250);
      await page.click(alongside ? "#alongside" : "#chase");
    } else {
      assert.equal(await page.locator("#status").textContent(), "Replay");
      assert.match(await page.locator("#line").textContent(), /19/);
    }
    for (const light of direct && compact
      ? ["night", "day"]
      : ["day", "night"]) {
      assert.equal(
        await page.locator("body").evaluate((b) => b.classList.contains("day")),
        light === "day",
      );
      const name =
        (alongside ? "along-" : "") +
        (berth ? "berth-" : compact ? "mobile-" : "street-") +
        mode +
        "-" +
        light;
      if (alongside) await page.evaluate(() => (window.shotTimes.length = 0));
      await page.waitForTimeout(1400);
      if (alongside)
        console.log(
          name,
          await page.evaluate(() => {
            const frames = window.shotTimes;
            const durations = frames
              .slice(1)
              .map((t, i) => t - frames[i])
              .sort((a, b) => a - b);
            return {
              fps: Math.round(
                ((frames.length - 1) * 1000) / (frames.at(-1) - frames[0]),
              ),
              p95: durations[Math.floor(durations.length * 0.95)],
              max: durations.at(-1),
            };
          }),
        );
      assert.equal(
        await page
          .locator(alongside ? "#alongside" : "#chase")
          .getAttribute("aria-pressed"),
        "true",
      );
      await page.screenshot({ path: "/tmp/" + name + ".jpg", quality: 96 });
      console.log(name, await page.locator("#fps").textContent());
      await page.click("#lighting");
    }
    if (direct) {
      assert.equal(await page.locator("#alongside").innerText(), "Deck");
      await page.click("#alongside");
      for (const light of compact ? ["night", "day"] : ["day", "night"]) {
        await page.waitForTimeout(1400);
        assert.equal(
          await page.locator("#alongside").getAttribute("aria-pressed"),
          "true",
        );
        await page.screenshot({
          path: "/tmp/" + (compact ? "mobile-" : "") + "deck-" + light + ".jpg",
          quality: 96,
        });
        console.log("deck", light, await page.locator("#fps").textContent());
        await page.click("#lighting");
      }
      await page.click("#chase");
    }
    if (direct && compact) await page.click("#lighting");
    if (trains && !compact) {
      await page.waitForTimeout(10600);
      await page.screenshot({
        path: "/tmp/street-train-curve.jpg",
        quality: 96,
      });
      console.log("train curve", await page.locator("#fps").textContent());
    }
    await page.click(alongside ? "#alongside" : "#chase");
    await page.waitForTimeout(900);
    await page.screenshot({
      path:
        "/tmp/" +
        (alongside ? "along-" : "") +
        (berth ? "berth-" : compact ? "mobile-" : "street-") +
        mode +
        "-side.jpg",
      quality: 96,
    });
  }
  assert.deepEqual(errors, []);
  if (alongside) {
    const draws = await page.evaluate(() => window.cabinDraws);
    console.log("Cabin draws", draws);
    for (const n of counts)
      assert.ok(draws[n] > 15, "Missing instanced cabin layer " + n);
  }
  const stats = await page.evaluate(() => ({
    cores: navigator.hardwareConcurrency,
    mem: navigator.deviceMemory,
    probeFaces: window.probeFaces,
    pages: performance
      .getEntriesByType("resource")
      .filter((r) => r.name.includes("detail/") && r.name.endsWith(".webp"))
      .map((r) => r.name.split("/").pop()),
  }));
  console.log(stats);
  if (compact) assert.equal(stats.probeFaces, 0);
} finally {
  await browser.close();
  server.httpServer.close();
}
