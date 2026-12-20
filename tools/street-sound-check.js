import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const site = await createServer({ server: { port: 4195, hmr: false } });
await site.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.route("**/sound-check.html", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: "<title>Spatial test</title>",
    }),
  );
  await page.goto(site.resolvedUrls.local[0] + "sound-check.html");
  const levels = await page.evaluate(async () => {
    const { streetSound } = await import("/street-sound.js");
    const { loadTerrain, heightAt } = await import("/terrain.js");
    await loadTerrain();
    const camera = {
      position: { x: 141, y: heightAt(141, 405) + 1.7, z: 405 },
      matrixWorld: { elements: [1, 0, 0] },
    };
    const ctx = new OfflineAudioContext(2, 48000 * 10, 48000);
    const sound = streetSound(ctx, ctx.destination);
    const car = { x: 148, z: 405, speed: 8, alpha: 1, dx: 1, dz: 0 };
    const people = [
      { px: 140, pz: 405 },
      { px: 143, pz: 405 },
    ];
    sound.update(camera, [], [car], []);
    const tram = {
      id: "tram",
      mode: "tram",
      line: "7",
      to: "Pasila",
      x: 134,
      z: 405,
      speed: 0,
    };
    function report(time, doors) {
      Object.assign(tram, { time, doors });
      sound.update(camera, [tram], [], []);
    }
    const events = [
      [
        0.25,
        () => {
          car.speed = 0;
          car.braking = true;
          sound.update(camera, [], [car], []);
        },
      ],
      [1, () => sound.update(camera, [], [], people)],
      [2.95, () => sound.update(camera, [], [], people)],
      [5, () => report(1, 0)],
      [5.5, () => report(2, 1)],
      [7, () => report(3, 0)],
      [8.5, () => report(10, 1)],
    ];
    const pauses = events.map(([t, run]) =>
      ctx.suspend(t).then(() => {
        run();
        return ctx.resume();
      }),
    );
    const audio = await ctx.startRendering();
    await Promise.all(pauses);
    return [0, 1].map((ch) => {
      const data = audio.getChannelData(ch);
      function rms(a, b) {
        const s = data.subarray(48000 * a, 48000 * b);
        return Math.sqrt(s.reduce((acc, v) => acc + v * v, 0) / s.length);
      }
      return {
        horn: rms(0.26, 0.64),
        question: rms(1.05, 1.8),
        reply: rms(3, 3.55),
        first: rms(5.01, 5.4),
        motor: rms(5.5, 5.7),
        close: rms(7, 7.44),
        stale: rms(8.5, 9.7),
        peak: data.reduce((a, v) => Math.max(a, Math.abs(v)), 0),
      };
    });
  });
  console.log(levels);
  const [left, right] = levels;
  assert.equal(left.first, 0);
  assert.equal(left.stale, 0);
  for (const cue of ["motor", "close"]) {
    assert.ok(left[cue] > 0.0001 && left[cue] > 2 * right[cue]);
  }
  assert.ok(right.horn > 2 * left.horn);
  assert.ok(left.question > 1.5 * right.question && left.question > 0.001);
  assert.ok(right.reply > left.reply && right.reply > 0.001);
  assert.ok(Math.max(left.peak, right.peak) < 0.9);
} finally {
  await browser.close();
  await site.close();
}
