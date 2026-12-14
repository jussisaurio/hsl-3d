import { preview } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const server = await preview({
  configFile: false,
  base: "/hsl-3d/",
  build: { outDir: "dist-pages" },
  preview: { host: "127.0.0.1", port: 4197 },
});
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    serviceWorkers: "block",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 200));
  });
  await page.addInitScript(() => (window.__HSL_REPLAY__ = true));
  for (const q of [
    "station=night&view=shelter",
    "station=day&view=shelter",
    "ride=bus&view=driver",
    "ride=train&view=window",
    "crossing=day",
    "",
  ]) {
    await page.goto(server.resolvedUrls.local[0] + "?" + q, {
      waitUntil: "domcontentloaded",
    });
    await page.waitForFunction(
      () => performance.getEntriesByName("hsl-skyline").length > 0,
    );
    await page.waitForTimeout(2250);
    const result = await page.evaluate(async () => {
      const engine = document.querySelector('script[src*="/three-"]');
      const api = await import(engine.src);
      const r = Object.values(api).find((v) => v?.isWebGLRenderer);
      if (!r) throw Error("missing renderer");
      const gl = r.getContext();
      const colorspace = r.outputColorSpace;
      const render = r.render;
      return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(Error("No main scene")), 3500);
        r.render = function (s, c) {
          if (
            !s.isScene ||
            r.getRenderTarget() ||
            !c.isPerspectiveCamera ||
            s.children.length < 6
          )
            return render.call(r, s, c);
          clearTimeout(timeout);
          r.render = render;
          function snapshot(space) {
            r.outputColorSpace = space;
            render.call(r, s, c);
            const bytes = new Uint8Array(
              gl.drawingBufferWidth * gl.drawingBufferHeight * 4,
            );
            gl.readPixels(
              0,
              0,
              gl.drawingBufferWidth,
              gl.drawingBufferHeight,
              gl.RGBA,
              gl.UNSIGNED_BYTE,
              bytes,
            );
            return bytes;
          }
          // Freeze water animation and prime time uniforms before comparing the same frame.
          const t = performance.now(),
            clock = Date.now,
            date = clock();
          performance.now = () => t;
          Date.now = () => date;
          snapshot("srgb");
          const a = snapshot("srgb"),
            b = snapshot(colorspace);
          delete performance.now;
          Date.now = clock;
          let changed = 0,
            peak = 0;
          for (let i = 0; i < a.length; i++)
            if (a[i] !== b[i]) {
              changed++;
              peak = Math.max(peak, Math.abs(a[i] - b[i]));
            }
          resolve({
            colorspace,
            changed,
            peak,
            total: a.length,
            calls: r.info.render.calls,
          });
        };
      });
    });
    console.log(q, result);
    assert.equal(result.colorspace, "srgb-linear");
    assert(result.calls > 0 && result.total > 0);
    assert.equal(result.changed, 0);
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
  await server.close();
}
