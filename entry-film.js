// Fixed-time review clip from the production WebGL canvas. Use entry-check
// for real-time performance measurements, capture and encoding are offline.
import { chromium } from "playwright";
import { preview } from "vite";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";
const server = await preview({ preview: { port: 4188 } });
const browser = await chromium.launch({ channel: "chrome" });
const output = process.argv[2] ?? "previews/commuters-review.mp4";
const fps = 60,
  duration = 12;
try {
  assert(!existsSync(output), "Choose an unused film output path");
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|Tile unavailable/i.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 350));
  });
  await page.routeWebSocket("wss://mqtt.hsl.fi/**", (socket) => socket.close());
  await page.goto(server.resolvedUrls.local[0] + "?station=night&view=stairs");
  await page.waitForTimeout(4600);
  await page.addStyleTag({
    content: "#viewport > :not(#city) {visibility:hidden!important}",
  });
  await page.evaluate(async () => {
    // Hold each animation callback until the encoder requests the next frame.
    let pending = [];
    const next = requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (callback) => pending.push(callback);
    await new Promise(next);
    window.captureReviewFrame = (stamp) =>
      new Promise((resolve) =>
        next(() => {
          const calls = pending;
          pending = [];
          for (const draw of calls) draw(stamp);
          resolve(calls.length);
        }),
      );
  });
  const encoder = spawn(
    "ffmpeg",
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-f",
      "image2pipe",
      "-framerate",
      String(fps),
      "-c:v",
      "mjpeg",
      "-i",
      "pipe:0",
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "17",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-n",
      output,
    ],
    { stdio: ["pipe", "ignore", "inherit"] },
  );
  const exit = once(encoder, "close");
  try {
    for (let frame = 0; frame < duration * fps; frame++) {
      assert(
        (await page.evaluate(
          (t) => window.captureReviewFrame(t),
          5600 + (1000 * frame) / fps,
        )) > 0,
      );
      let jpeg;
      // The compositor can return a blank during a surface swap. Request
      // the same held frame again before advancing the simulation.
      for (let attempt = 0; attempt < 4; attempt++) {
        jpeg = await page.screenshot({ type: "jpeg", quality: 96 });
        if (jpeg.length > 45000) break;
        console.log("Retry", frame, attempt, jpeg.length);
        await page.waitForTimeout(80);
        await page.evaluate(
          (t) => window.captureReviewFrame(t),
          5600 + (1000 * frame) / fps,
        );
      }
      assert(jpeg.length > 45000, "Missing canvas at " + frame);
      assert.deepEqual(errors, []);
      if (!encoder.stdin.write(jpeg)) await once(encoder.stdin, "drain");
      if (frame % 120 === 0) console.log(frame);
    }
  } finally {
    encoder.stdin.end();
  }
  assert.equal((await exit)[0], 0);
} finally {
  await browser.close();
  server.httpServer.close();
}
