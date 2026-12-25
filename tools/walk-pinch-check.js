import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

const site = await createServer({
  server: { host: "127.0.0.1", port: 4195, hmr: false },
  plugins: [
    {
      name: "walk-lens",
      enforce: "pre",
      transform(source, id) {
        if (id.endsWith("/main.js"))
          return (
            source +
            "\nwindow.readLens=()=>({fov:camera.fov,height:camera.position.y-freeCameraGround(camera.position.x,camera.position.z,camera.position.y),x:camera.position.x,z:camera.position.z});"
          );
      },
    },
  ],
});
await site.listen();
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      const page = await browser.newPage({
        viewport: { width: 1280, height: 800 },
      });
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.addInitScript(() => (window.__HSL_REPLAY__ = true));
      await page.goto(site.resolvedUrls.local[0] + "?harbor=day&view=market");
      await page.waitForFunction(
        () =>
          window.readLens &&
          document.querySelector("#status").textContent === "Replay",
      );
      await page.click("#mode-walk");
      await page.waitForFunction(() => window.readLens().fov === 68);
      for (const { mode, metric, factor } of [
        { mode: "walk", metric: "fov", factor: 0.7 },
        { mode: "fly", metric: "height", factor: 0.9 },
      ]) {
        if (mode === "fly") {
          await page.click("#mode-fly");
          await page.waitForFunction(
            () =>
              document
                .querySelector("#mode-fly")
                .getAttribute("aria-pressed") === "true",
          );
        }
        for (const path of ["wheel", "gesture"]) {
          const lens = () => page.evaluate(() => window.readLens());
          const start = await lens();
          async function pinch(factor) {
            await page.evaluate(
              ({ path, factor }) => {
                const canvas = document.querySelector("#overlay");
                const at = {
                  clientX: 560,
                  clientY: 440,
                  bubbles: true,
                  cancelable: true,
                };
                if (path === "wheel")
                  canvas.dispatchEvent(
                    new WheelEvent("wheel", {
                      ...at,
                      ctrlKey: true,
                      deltaY: Math.log(factor) * 100,
                    }),
                  );
                else
                  for (const type of [
                    "gesturestart",
                    "gesturechange",
                    "gestureend",
                  ]) {
                    const event = new Event(type, at);
                    Object.assign(event, {
                      clientX: at.clientX,
                      clientY: at.clientY,
                      scale: type === "gesturestart" ? 1 : 1 / factor,
                      rotation: 0,
                    });
                    canvas.dispatchEvent(event);
                  }
              },
              { path, factor },
            );
            await page.waitForTimeout(360);
            return lens();
          }
          const close = await pinch(factor);
          const back = await pinch(1 / factor);
          console.log(
            engine.name(),
            mode,
            path,
            start[metric],
            close[metric],
            back[metric],
          );
          assert.ok(
            Math.abs(close[metric] / start[metric] - factor) < 0.001,
            mode + " pinch must zoom in from street level",
          );
          assert.ok(Math.abs(back[metric] - start[metric]) < 0.01);
          for (const view of [close, back])
            assert.ok(Math.hypot(view.x - start.x, view.z - start.z) < 0.001);
        }
      }
      assert.deepEqual(errors, []);
    } finally {
      await browser.close();
    }
  }
} finally {
  await site.close();
}
