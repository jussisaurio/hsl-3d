import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const repeat = process.argv.includes("--repeat-orbit");
const paint = process.argv.includes("--street");
const compact = process.argv.includes("--compact");
const server = await preview({ preview: { port: 4195 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const errors = [];
  const page = await browser.newPage({
    viewport: compact
      ? { width: 390, height: 844 }
      : { width: 1400, height: 900 },
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|GL_INVALID|Tile unavailable|unavailable/i.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 600));
  });
  if (compact) {
    const session = await page.context().newCDPSession(page);
    await session.send("Emulation.setHardwareConcurrencyOverride", {
      hardwareConcurrency: 4,
    });
    await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  }
  await page.addInitScript(() => {
    performance.setResourceTimingBufferSize(3000);
  });
  for (const v of process.argv.includes("--door")
    ? ["base"]
    : process.argv.includes("--wing")
      ? ["wing", "base", "east-roof"]
      : process.argv.includes("--kiosk")
        ? ["grilli", "lights"]
        : paint
          ? ["grilli", "lights", "kaivokatu", "junction"]
          : repeat
            ? ["l"]
            : ["stairs", "k", "l"]) {
    const shot = "/tmp/" + (compact ? "mobile-" : "") + "entry-" + v + "-";
    await page.goto(server.resolvedUrls.local[0] + "?station=day&view=" + v);
    await page.waitForTimeout(4300);
    assert.deepEqual(errors, []);
    if (v === "wing" || v === "base") {
      await page.waitForFunction(() =>
        performance
          .getEntriesByType("resource")
          .some((e) => e.name.endsWith("/ravintola.jpg")),
      );
      const loaded = await page.evaluate(async () => {
        const records = performance
          .getEntriesByType("resource")
          .filter((e) => e.name.endsWith("/ravintola.jpg"));
        const image = new Image();
        image.src = records[0].name;
        await image.decode();
        return [records.length, image.naturalWidth, image.naturalHeight];
      });
      assert.deepEqual(loaded, [1, 1200, 800]);
    }
    if (v === "grilli") {
      const count = await page.evaluate(
        () =>
          performance
            .getEntriesByType("resource")
            .filter((e) => e.name.endsWith("/rautatieaseman-grilli.jpg"))
            .length,
      );
      assert.equal(count, 1);
    }
    for (const light of ["day", "night"]) {
      await page.waitForTimeout(1100);
      await page.screenshot({ path: shot + light + ".jpg", quality: 96 });
      console.log(
        v,
        light,
        await page.evaluate(async () => {
          const t = [];
          for (let i = 0; i < 121; i++)
            t.push(await new Promise(requestAnimationFrame));
          const d = t
            .slice(1)
            .map((a, i) => a - t[i])
            .sort((a, b) => a - b);
          return { fps: 120000 / (t[120] - t[0]), p95: d[114], max: d.at(-1) };
        }),
      );
      if (!compact && v === "stairs" && light === "day") {
        // Sample only the two tread beds. Require movement on each
        // independently, avoiding the sky, HUD and clock. Riders can
        // occlude the treads, so also test phase alignment in station-flow.test.
        const frames = [];
        for (let i = 0; i < 3; i++) {
          frames.push(
            (
              await page.screenshot({
                clip: { x: 425, y: 420, width: 550, height: 65 },
              })
            ).toString("base64"),
          );
          await page.waitForTimeout(157);
        }
        const changes = await page.evaluate(async (images) => {
          const ctx = new OffscreenCanvas(550, 65).getContext("2d");
          const pixels = [];
          for (const image of images) {
            const bitmap = await createImageBitmap(
              new Blob([Uint8Array.from(atob(image), (c) => c.charCodeAt(0))], {
                type: "image/png",
              }),
            );
            ctx.drawImage(bitmap, 0, 0);
            pixels.push(ctx.getImageData(0, 0, 550, 65).data);
            bitmap.close();
          }
          return [0, 380].map((offset) => {
            let n = 0;
            for (let y = 0; y < 65; y++)
              for (let x = offset; x < offset + 170; x++) {
                const i = 4 * (550 * y + x);
                if (pixels.some((p) => Math.abs(p[i] - pixels[0][i]) > 14)) n++;
              }
            return n;
          });
        }, frames);
        console.log("Tread changes", changes);
        assert(changes.every((n) => n > 80));
      }
      await page.click("#lighting");
    }
    for (let n = 0; n < (repeat ? 6 : 1); n++) {
      const end = v === "k" ? 300 : 20;
      await page.mouse.move(n % 2 ? end : 160, n % 2 ? 270 : 280);
      await page.mouse.down({ button: "right" });
      const moving = page.evaluate(async () => {
        const frames = [];
        for (let i = 0; i <= 60; i++)
          frames.push(await new Promise(requestAnimationFrame));
        const elapsed = frames.slice(1).map((t, j) => t - frames[j]);
        const slow = elapsed.flatMap((dt, i) =>
          dt > 22 ? [[i, Math.round(dt)]] : [],
        );
        const p95 = elapsed.sort((a, b) => a - b)[56];
        return { fps: 60000 / (frames.at(-1) - frames[0]), p95, slow };
      });
      await page.mouse.move(n % 2 ? 160 : end, n % 2 ? 280 : 270, {
        steps: 60,
      });
      console.log("Orbit", v, n, await moving);
      await page.mouse.up({ button: "right" });
      await page.waitForTimeout(450);
      if (!n) await page.screenshot({ path: shot + "orbit.jpg", quality: 96 });
    }
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
