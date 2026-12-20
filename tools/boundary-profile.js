import { readFrames } from "./frame-csv.js";
// Repeat a deep pinch across the map boundary at full desktop resolution.
import { chromium } from "playwright";
import { preview } from "vite";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const server = await preview({ preview: { host: "127.0.0.1", port: 4197 } });
const browser = await chromium.launch({ channel: "chrome" });
const rows = [];
try {
  for (let run = 0; run < 2; run++) {
    const page = await browser.newPage({ viewport: { width:1512, height:945 }, deviceScaleFactor: 2 });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
    await page.goto(server.resolvedUrls.local[0] + "?perf&flyover=day");
    await page.click("#home");
    await page.waitForTimeout(5000);
    const start = await page.evaluate(async () => {
      const start = performance.now(), overlay = document.querySelector("#overlay");
      for (let cycle = 0; cycle < 6; cycle++) {
        for (const direction of [1,-1]) {
          for (let frame = 0; frame < 60; frame++) {
            if (frame < 36) overlay.dispatchEvent(new WheelEvent("wheel", {
              deltaY: direction * 4.5, ctrlKey: true, clientX: 756, clientY: 472,
              cancelable: true, bubbles: true
            }));
            await new Promise(requestAnimationFrame);
          }
        }
      }
      return start;
    });
    const file = page.waitForEvent("download");
    await page.click("#frame-monitor");
    const trace = readFrames(await readFile(await (await file).path(), "utf8")).filter(r => r.timestamp > start);
    const returns = trace.filter((r,i) => !r.regional && trace[i-1]?.regional);
    assert.deepEqual(errors, []);
    assert.equal(returns.length, 6);
    assert(trace.length >= 700 && trace.every(r => r.width >= 1766));
    assert(returns.every(r => r.gpu > 0));
    console.log("First city GPU (ms)", returns.map(r => r.gpu));
    rows.push(...trace);
    await page.close();
  }
  const summary = values => {
    const sorted = values.sort((a,b) => a-b);
    return [.5,.95,.99,1].map(q => sorted[Math.floor(q * (values.length-1))]);
  };
  console.log("Median, p95, p99 and max (ms)", {
    frames: rows.length, gaps: rows.filter(r=>r.gap>25).length,
    cityGPU: summary(rows.filter(r=>r.gpu>0).map(r=>r.gpu)),
    returnGPU: summary(rows.filter((r,i)=>!r.regional && rows[i-1]?.regional).map(r=>r.gpu)),
  });
} finally {
  await browser.close();
  server.httpServer.close();
}
