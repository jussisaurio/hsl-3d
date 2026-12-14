import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const server = await createServer({ server: { port: 4183, hmr: false } });
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1512, height: 945 },
    deviceScaleFactor: 2,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /GL_INVALID|Tile unavailable|WebGL: INVALID|Shader Error|Street photo unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text());
  });
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await page.goto(
    server.resolvedUrls.local[0] + "?station=day&view=forecourt&perf",
  );
  await page.waitForTimeout(3800);
  await page.mouse.move(650, 430);
  for (let i = 0; i < 20; i++) await page.mouse.wheel(4.5, 2);
  const download = page.waitForEvent("download");
  await page.click("#frame-monitor");
  const file = await download;
  await file.saveAs("/tmp/map-profile.csv");
  await page.screenshot({ path: "/tmp/perf-day.jpg", quality: 92 });
  const result = await page.evaluate(async () => {
    const T = await import("/node_modules/three/build/three.module.js");
    const { uploadOrtho } = await import("/ortho.js");
    const renderer = new T.WebGLRenderer();
    const width = 2048,
      height = 2048;
    const data = new Uint8ClampedArray(width * height * 4);
    for (let i = 0; i < width * height; i++) {
      data[4 * i] = i % 251;
      data[4 * i + 1] = (i >> 11) % 253;
      data[4 * i + 2] = i % 223;
      data[4 * i + 3] = 255;
    }
    const bitmap = await createImageBitmap(new ImageData(data, width, height), {
      premultiplyAlpha: "none",
    });
    const tex = new T.Texture(bitmap);
    tex.needsUpdate = true;
    await uploadOrtho(renderer, tex, new AbortController().signal);
    const gl = renderer.getContext();
    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      renderer.properties.get(tex).__webglTexture,
      0,
    );
    const bytes = new Uint8Array(data.length);
    gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
    const mismatch = bytes.findIndex((v, i) => v !== data[i]);
    const error = gl.getError();
    gl.deleteFramebuffer(fb);
    tex.dispose();
    bitmap.close();
    renderer.dispose();
    return { mismatch, error };
  });
  console.log(result, errors.slice(0, 3));
  assert.equal(result.mismatch, -1);
  assert.equal(result.error, 0);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
