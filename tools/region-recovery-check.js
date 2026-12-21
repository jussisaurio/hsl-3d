import { createCanvas } from "@napi-rs/canvas";
import { preview } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";

// The camera stays still. A failed patch must be retried without an
// eviction, and the recovered image must make it through the GPU upload.
// Unique test dimensions distinguish these uploads from unrelated atlases.
const photoBytes = createCanvas(1019, 1009).toBuffer("image/webp", 80);
const site = await preview({ preview: { host: "127.0.0.1", port: 4186 } });
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      const page = await browser.newPage({
        viewport: { width: 1024, height: 690 },
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (/Shader Error|GL_INVALID|feedback loop/.test(m.text()))
          errors.push(m.text());
      });
      await page.addInitScript(() => {
        globalThis.__HSL_REPLAY__ = true;
        window.uploads = 0;
        const gl = WebGL2RenderingContext.prototype;
        for (const name of ["texImage2D", "texSubImage2D"]) {
          const upload = gl[name];
          gl[name] = function (...args) {
            const image = args.at(-1);
            if (
              image instanceof ImageBitmap &&
              image.width === 1019 &&
              image.height === 1009
            )
              window.uploads++;
            return upload.apply(this, args);
          };
        }
      });
      const attempts = new Map();
      await page.route("**/region/*.webp", (route) => {
        const url = route.request().url();
        const n = (attempts.get(url) ?? 0) + 1;
        attempts.set(url, n);
        if (n === 1) return route.fulfill({ status: 503, body: "test" });
        return route.fulfill({ contentType: "image/webp", body: photoBytes });
      });
      const recovered = page.waitForResponse(
        (r) => r.ok() && attempts.get(r.url()) === 2,
        { timeout: 35000 },
      );
      await page.goto(site.resolvedUrls.local[0] + "?district=day&view=coast");
      const photo = await recovered;
      await page.waitForFunction(() => window.uploads > 0);
      assert(attempts.size >= 2);
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        new URL(photo.url()).pathname,
        "recovered",
        await page.evaluate(() => window.uploads),
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  site.httpServer.close();
}
