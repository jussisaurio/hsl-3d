// Isolate driver/browser cadence on a touch surface without HSL rendering.
import { chromium } from "playwright";
import { dispatchDrag, summary } from "./loading-pan.js";
import assert from "node:assert/strict";

const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const stream of [false, true]) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true, isMobile: true, deviceScaleFactor: 3,
    });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.setContent(`<meta name="viewport" content="width=device-width,initial-scale=1">
      <style>*{margin:0;touch-action:none;overscroll-behavior:none}</style>
      <canvas width="390" height="844"></canvas>`);
    await page.evaluate(() => {
      const canvas = document.querySelector("canvas");
      const ctx = canvas.getContext("2d");
      let last, point, previous;
      window.samples = { frames: [], delivery: [], draw: [] };
      canvas.onpointerdown = e => canvas.setPointerCapture(e.pointerId);
      canvas.onpointermove = e => {
        point = e.clientX;
        last = performance.now();
        samples.delivery.push(last - e.timeStamp);
      };
      function render(time) {
        samples.frames.push(time);
        if (point !== previous) {
          ctx.clearRect(0, 0, 390, 844);
          ctx.fillRect(point, 420, 10, 10);
          samples.draw.push(performance.now() - last);
          previous = point;
        }
        requestAnimationFrame(render);
      }
      requestAnimationFrame(render);
    });
    const result = await dispatchDrag(cdp, 4100, stream);
    const { frames, delivery, draw } = await page.evaluate(() => window.samples);
    assert(draw.length > 0 && frames.length > 1);
    console.log("Canvas control", {
      stream, ...result, frames: frames.length, movedFrames: draw.length,
      dispatch: summary(delivery), handlerToDraw: summary(draw),
      gap: summary(frames.slice(1).map((t, i) => t - frames[i])),
    });
    await page.close();
  }
} finally {
  await browser.close();
}
