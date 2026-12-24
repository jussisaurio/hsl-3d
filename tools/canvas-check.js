// Confirm geometry keeps its antialiased edges when only the canvas is single-sampled.
import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

// This fixture imports Three directly as well as through the renderer.
// Serve the same ESM files for both paths without waiting for the app's
// shared dependency optimizer during an isolated canvas check.
const server = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true, include: [] },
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
    const pending = new Set();
    page.on("request", (r) => pending.add(r.url()));
    page.on("requestfinished", (r) => pending.delete(r.url()));
    page.on("requestfailed", (r) => pending.delete(r.url()));
    let timer;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(
        () =>
          reject(
            new Error(
              "Canvas initialization timed out. Pending requests " +
                JSON.stringify([...pending]) +
                " Browser errors " +
                JSON.stringify(errors),
            ),
          ),
        30000,
      );
    });
    const firstDraw = page.evaluate(async (compact) => {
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
      // The first frames of a page wait for the last pass to link.
      renderer.setSize(64, 64);
      for (const end = performance.now() + 5000; performance.now() < end;) {
        renderCity(renderer, scene, camera, 0.7);
        if (pixels(64, 64).some((c) => c)) break;
        await new Promise(requestAnimationFrame);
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
        // The city glows at every quality, a portrait never does. So look for
        // a tone between the dark around the square and its white wherever the
        // portrait has a pixel that is covered in part.
        const dark = city.reduce((most, c, i) => (card[i] ? most : Math.max(most, c)), 0);
        const partly = [...card.keys()].filter((i) => card[i] > 60 && card[i] < 195);
        sizes.push({
          partly: partly.length,
          soft: partly.filter((i) => city[i] > dark && city[i] < 250).length,
          dimmed: city.filter((c, i) => card[i] === 255 && c < 250).length,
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
    const result = await Promise.race([firstDraw, timeout]).finally(() =>
      clearTimeout(timer),
    );
    console.log(compact ? "compact" : "desktop", result);
    assert.deepEqual(errors, []);
    assert.equal(result.error, 0);
    assert.equal(result.canvas, false);
    assert.equal(result.samples, compact ? 0 : 4);
    for (const frame of result.sizes) {
      assert(frame.white > 3000);
      if (compact) {
        assert.equal(frame.differences, 0);
        assert.equal(frame.edges, 0);
      } else {
        assert(frame.partly > 60);
        assert(frame.soft > 0.9 * frame.partly);
        assert.equal(frame.dimmed, 0);
      }
    }
    await page.evaluate(async () => {
      const { createStopTexture } = await import("/stops.js");
      const { renderer } = await import("/renderer.js");
      const signs = createStopTexture(renderer.domElement);
      const gl = renderer.getContext();
      function update(i, color) {
        signs.image.data.fill(color, i * 65536, (i + 1) * 65536);
        signs.addLayerUpdate(i);
        signs.needsUpdate = true;
      }
      function check() {
        renderer.initTexture(signs);
        const previous = gl.getParameter(gl.FRAMEBUFFER_BINDING);
        const fb = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
        const pixel = new Uint8Array(4);
        for (const i of [1, 35, 63]) {
          gl.framebufferTextureLayer(
            gl.FRAMEBUFFER,
            gl.COLOR_ATTACHMENT0,
            renderer.properties.get(signs).__webglTexture,
            0,
            i,
          );
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
          if (pixel[0] !== signs.image.data[i * 65536])
            throw Error("Stop layer mismatch " + i);
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, previous);
        gl.deleteFramebuffer(fb);
        if (gl.getError() !== gl.NO_ERROR)
          throw Error("Stop texture upload failed");
      }
      update(1, 63);
      update(35, 91);
      update(63, 143);
      check();
      window.restoreSigns = () => {
        update(35, 210);
        check();
      };
    });
    await page.context().setOffline(true);
    await page.evaluate(async () => {
      const canvas = document.getElementById("city");
      const ext = canvas
        .getContext("webgl2")
        .getExtension("WEBGL_lose_context");
      const once = (name) =>
        new Promise((resolve, reject) => {
          const timer = setTimeout(
            () => reject(Error("Timed out waiting for " + name)),
            10000,
          );
          canvas.addEventListener(
            name,
            () => {
              clearTimeout(timer);
              resolve();
            },
            { once: true },
          );
        });
      const lost = once("webglcontextlost");
      ext.loseContext();
      await lost;
      const gl = canvas.getContext("webgl2");
      if (gl.getError() !== gl.CONTEXT_LOST_WEBGL)
        throw Error("Expected WebGL context loss");
      await new Promise((resolve) => setTimeout(resolve, 100));
      const restored = once("webglcontextrestored");
      ext.restoreContext();
      await restored;
    });
    await page.evaluate(() => window.restoreSigns());
    await page.context().setOffline(false);
    assert.deepEqual(errors, []);
    console.log("Verified stop signs restored offline", compact ? "compact" : "full");
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
