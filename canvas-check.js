// Confirm geometry keeps its antialiased edges when only the canvas is single-sampled.
import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

const server = await createServer({
  server: { host: "127.0.0.1", port: 4193, hmr: false },
});
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const compact of [false, true]) {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (/Shader Error|WebGL: INVALID|FRAMEBUFFER_INCOMPLETE/.test(m.text()))
        errors.push(m.text());
    });
    await page.route("**/sample.html", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: '<canvas id="city"></canvas>',
      }),
    );
    await page.goto(server.resolvedUrls.local[0] + "sample.html");
    const result = await page.evaluate(async (compact) => {
      Object.defineProperty(navigator, "hardwareConcurrency", {
        value: compact ? 4 : 8,
      });
      const { renderer } = await import("/renderer.js");
      const { renderCity, renderPortrait, displayMaterial } =
        await import("/optics.js");
      const T = await import("/node_modules/three/build/three.module.js");
      const gl = renderer.getContext();
      const scene = new T.Scene();
      const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      camera.position.z = 2;
      const square = new T.Mesh(
        new T.PlaneGeometry(1, 1),
        displayMaterial({ color: 0xffffff }),
      );
      square.rotation.z = 0.49;
      scene.add(square);
      function pixels(w, h) {
        const data = new Uint8Array(4 * w * h);
        gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, data);
        return data.filter((_, i) => i % 4 === 0);
      }
      const sizes = [];
      for (const [w, h] of [
        [256, 128],
        [173, 101],
      ]) {
        renderer.setSize(300, 200);
        renderer.setViewport(0, 0, w, h);
        renderPortrait(renderer, scene, camera, w, h);
        const card = pixels(w, h);
        renderer.setSize(w, h);
        renderCity(renderer, scene, camera, 0.7);
        const city = pixels(w, h);
        sizes.push({
          edges: city.filter((c) => c > 0 && c < 255).length,
          white: city.filter((c) => c === 255).length,
          differences: city.filter((c, i) => c !== card[i]).length,
        });
      }
      return {
        samples: renderer.sceneSamples,
        canvas: gl.getContextAttributes().antialias,
        sizes,
        error: gl.getError(),
      };
    }, compact);
    console.log(compact ? "compact" : "desktop", result);
    assert.deepEqual(errors, []);
    assert.equal(result.error, 0);
    assert.equal(result.canvas, false);
    assert.equal(result.samples, compact ? 0 : 4);
    for (const frame of result.sizes) {
      assert.equal(frame.differences, 0);
      assert(frame.white > 3000);
      assert(compact ? frame.edges === 0 : frame.edges > 100);
    }
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
