import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import config from "../vite.config.js";
import { createServer } from "vite";
import { webkit } from "./browser.js";
import assert from "node:assert/strict";
const cacheDir = await mkdtemp(join(tmpdir(), "passage-vite-"));
const server = await createServer({
  cacheDir,
  configFile: false,
  ...config,
  server: { host: "127.0.0.1", port: 4194, hmr: false, watch: null },
  plugins: [
    ...config.plugins,
    {
      name: "passage-eye",
      enforce: "pre",
      transform(source, id) {
        if (!id.endsWith("/main.js")) return;
        return source.replace(
          "  monitor?.mark('camera');",
          `window.pose = { x:camera.position.x, y:camera.position.y, z:camera.position.z, walking:session.walking, flyingFree, clearance:camera.position.y - freeCameraGround(camera.position.x,camera.position.z,camera.position.y) };`,
        );
      },
    },
  ],
});
let browser;
try {
  await server.listen();
  browser = await webkit.launch();
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    serviceWorkers: "block",
  });
  page.setDefaultTimeout(20000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message.slice(0, 200)));
  await page.addInitScript(() => (window.__HSL_REPLAY__ = true));
  await page.goto(server.resolvedUrls.local[0] + "?district=day&view=gate");
  const pose = () => page.evaluate(() => window.pose);
  await page.waitForFunction(() => window.pose && performance.now() > 3500);
  console.log("initial", await pose());
  await page.tap("#help");
  await page.getByText("Walk at street level", { exact: true }).tap();
  await page.locator("#walk-stick").waitFor();
  await page.waitForFunction(() => window.pose.walking);
  const start = await pose();
  assert(start.z < 2824);
  console.log("walk", start);
  await page.keyboard.down("Shift");
  await page.keyboard.down("w");
  await page.waitForFunction(() => window.pose.z > 2836, null, {
    timeout: 26000,
  });
  await page.keyboard.up("w");
  const middle = await pose();
  assert(middle.z < 2844);
  assert(Math.abs(middle.clearance - 1.7) < 0.001);
  console.log("middle", middle);
  if (process.env.PASSAGE_SHOTS)
    await page.screenshot({
      path: join(process.env.PASSAGE_SHOTS, "gate-middle.jpg"),
      quality: 90,
    });
  await page.keyboard.down("w");
  await page.waitForFunction(() => window.pose.z > 2850, null, {
    timeout: 14000,
  });
  await page.keyboard.up("w");
  await page.keyboard.up("Shift");
  const end = await pose();
  console.log("through", end);
  assert(Math.abs(end.clearance - 1.7) < 0.001);
  if (process.env.PASSAGE_SHOTS)
    await page.screenshot({
      path: join(process.env.PASSAGE_SHOTS, "gate-through.jpg"),
      quality: 90,
    });
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await server.close();
  await rm(cacheDir, { recursive: true, force: true });
}
