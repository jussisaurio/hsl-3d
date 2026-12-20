import { readFrames } from "./frame-csv.js";
import { framePhases } from "../frame-schema.js";
import { previewDir, timing } from "../release-timing.js";
import { chromium } from "playwright";
import { preview } from "vite";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const pair = process.argv.includes("--traffic-pair");
const baseline = process.argv.includes("--baseline");
const site = await preview({ build: { outDir: previewDir }, preview: { host: "127.0.0.1", port: 4191 } });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--ignore-gpu-blocklist"],
});
try {
  for (const mode of pair ? ["sync","worker","worker","sync"] : ["auto","compact"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1.5,
    });
    if (mode === "compact")
      await page.addInitScript(() =>
        Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 }),
      );
    if (pair) await page.addInitScript((sync) => {
      const stats = window.trafficSteps = {workers:0, steps:0, resets:0};
      window.Worker = class extends Worker {
        constructor(url,options){
          const traffic=String(url).includes("traffic-ahead.worker");
          if(traffic && sync) throw Error("Measure the synchronous fallback");
          super(url,options);
          if(traffic) {
            stats.workers++;
            this.postMessage = (data,transfer)=>{
              if(data.state) {
                stats.steps++;
                if(data.reset)stats.resets++;
              }
              return super.postMessage(data,transfer);
            };
          }
        }
      };
    },mode==="sync");
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
    await page.goto(site.resolvedUrls.local[0] + "?perf");
    await page.waitForSelector("#frame-monitor");
    await page.waitForTimeout(10000);
    const start = await page.evaluate(() => performance.now());
    await page.waitForTimeout(8500);
    if (pair) await page.evaluate(() => {
      const t = window.trafficSteps;
      t.idleSteps = t.steps;
      t.idleResets = t.resets;
    });
    const active = await page.evaluate(() => performance.now());
    await page.evaluate(async () => {
      for (let i = 0; i < 100; i++) {
        document.querySelector("#overlay").dispatchEvent(
          new WheelEvent("wheel", {
            deltaX: i < 50 ? 4 : -4,
            clientX: 720,
            clientY: 450,
            cancelable: true,
            bubbles: true,
          }),
        );
        await new Promise(requestAnimationFrame);
      }
    });
    if (pair) await page.evaluate(() => {
      const t = window.trafficSteps;
      t.panHits = t.steps - t.idleSteps - t.resets + t.idleResets;
    });
    const end = await page.evaluate(() => performance.now());
    await page.waitForTimeout(400);
    const file = page.waitForEvent("download");
    await page.click("#frame-monitor");
    const rows = readFrames(await readFile(await (await file).path(), "utf8"));
    for (const [phase, from, to] of [
      ["startup", 0, 3000],
      ["idle", start, active],
      ["pan", active, end],
    ]) {
      const sample = rows.filter((r) => r.timestamp >= from && r.timestamp < to);
      const median = (i) => {
        const values = sample.map((r) => r[i]).filter(Number.isFinite);
        return (
          values.sort((a, b) => a - b)[Math.floor(values.length / 2)] ?? "n/a"
        );
      };
      const perSecond = (i) =>
        sample.every((r) => Number.isFinite(r[i]))
          ? Math.round(
              (sample.reduce((s, r) => s + r[i], 0) * 1000) / (to - from),
            )
          : "n/a";
      assert(sample.length, `Missing ${phase} samples`);
      const rate = Math.round((sample.length * 1000) / (to - from));
      console.log(
        mode,
        phase,
        rate,
        "FPS",
        median("cpu"),
        median("gpu"),
        "median CPU/GPU",
        perSecond("cpu"),
        "CPU ms/s",
        perSecond("gpu"),
        "GPU ms/s",
        "width",
        sample.at(-1)?.width,
        "first frame",
        Math.round(sample[0]?.timestamp - from),
      );
      if (phase!=="startup") console.log(phase, "CPU ms/s (feed, camera, tiles, street, fleet, draw, overlay)", framePhases.map(perSecond).join(" "));
      if (process.argv.includes("--gate")) {
        const compact = mode === "compact";
        const age = sample[0].timestamp - from;
        assert(
          sample.at(-1).width >= (compact ? 1131 : 1766),
          "Resolution regression",
        );
        if (phase === "startup")
          assert(age < 650, "First frame exceeded 650 ms");
        if (phase === "idle") {
          const expected = compact ? 10 : 12;
          assert(Math.abs(rate - expected) <= 1, "Unexpected idle cadence");
          assert(
            perSecond("cpu") <= 42 && perSecond("gpu") <= (compact ? 38 : 82),
            "Idle CPU/GPU budget exceeded or unavailable",
          );
        }
        if (phase === "pan") {
          assert(rate >= 58 && age < 42, "Delayed wake or missed pan frames");
          timing(mode + ".pan.cpu50", median("cpu"), 2);
          timing(mode + ".pan.gpu50", median("gpu"), compact ? 3 : 5.7);
        }
      }
      if (!baseline && phase === "idle") assert(rate <= 18);
      if (!baseline && phase === "pan") assert(sample[0].timestamp - from < 100);
    }
    assert.deepEqual(errors, []);
    if (pair) {
      const stats=await page.evaluate(()=>window.trafficSteps);
      console.log(mode,stats);
      if (mode==="worker") {
        assert.equal(stats.workers,1);
        assert(stats.idleSteps-stats.idleResets>75);
        assert(stats.panHits>70);
      } else assert.equal(stats.workers,0);
    }
    await page.close();
    if (baseline) break;
  }
} finally {
  await browser.close();
  await site.close();
}
