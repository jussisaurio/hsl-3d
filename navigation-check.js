// Expose the actual Three camera only through the temporary test server.
// Check displacement in view space, independently of the compass and yaw.
import { createServer } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";

const site = await createServer({
  server: { host: "127.0.0.1", port: 4195, hmr: false },
  plugins: [
    {
      name: "navigation-pose",
      enforce: "pre",
      transform(src, id) {
        if (!id.endsWith("/main.js")) return;
        const hook = "  monitor?.mark(4);";
        assert(src.includes(hook));
        return src.replace(
          hook,
          `window.pose = {
        x:camera.position.x, z:camera.position.z, height:camera.position.y-freeCameraGround(camera.position.x,camera.position.z),
        right:camera.matrixWorld.elements[0], rz:camera.matrixWorld.elements[2],
        forward:-camera.matrixWorld.elements[8], fz:-camera.matrixWorld.elements[10],
        vertical:-camera.matrixWorld.elements[9], fov:camera.fov, now
      };`,
        );
      },
    },
  ],
});
await site.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    globalThis.__HSL_REPLAY__ = true;
  });
  await page.goto(site.resolvedUrls.local[0] + "?station=day&view=junction");
  await page.waitForFunction(() => window.pose && performance.now() > 4500);
  const position = () => page.evaluate(() => window.pose);
  for (const mode of ["walk", "fly"]) {
    await page.click("#mode-" + mode);
    await page.mouse.move(600, 400);
    await page.waitForTimeout(mode === "walk" ? 500 : 1600);
    const hud = page.locator("#walk-hud");
    if (mode === "walk") {
      const start = await position();
      assert(Math.abs(start.height - 1.7) < 1e-5);
      await hud.waitFor();
      await hud.screenshot({ path: "/tmp/commuter.png" });
      for (const [code, label] of [
        ["iddqd", "infinite"],
        ["idkfa", "annual"],
      ]) {
        await page.keyboard.type(code, { delay: 60 });
        await page.waitForFunction(
          (t) => document.querySelector("#walk-hud").ariaLabel.includes(t),
          label,
        );
      }
      await hud.screenshot({ path: "/tmp/commuter-pass.png" });
      const end = await position();
      assert(
        Math.hypot(start.x - end.x, start.z - end.z) < 0.01,
        "Cheats moved the player",
      );
    } else assert(await hud.isHidden());
    for (const arrow of ["Left", "Right", "Up", "Down"]) {
      let prev = await position();
      await page.keyboard.down("Arrow" + arrow);
      for (let i = 0; i < 3; i++) {
        await page.waitForTimeout(76);
        const next = await position();
        const lateral = next.forward * prev.right + next.fz * prev.rz;
        const vertical = next.vertical - prev.vertical;
        const delta = {
          Left: -lateral,
          Right: lateral,
          Up: vertical,
          Down: -vertical,
        }[arrow];
        assert(delta > 0.005 && delta < 0.42, mode + arrow + " " + delta);
        prev = next;
      }
      await page.keyboard.up("Arrow" + arrow);
    }
    if (mode === "walk") {
      await page.keyboard.down("w");
      async function speed() {
        await page.waitForTimeout(60);
        const a = await position();
        await page.waitForTimeout(160);
        const b = await position();
        return (1000 * Math.hypot(b.x - a.x, b.z - a.z)) / (b.now - a.now);
      }
      const walk = await speed();
      await page.keyboard.down("Shift");
      const run = await speed();
      await page.keyboard.up("Shift");
      const resume = await speed();
      console.log("Walk, run, walk", walk, run, resume);
      assert(
        Math.abs(walk - 1.7) < 0.05 &&
          Math.abs(run - 5) < 0.05 &&
          Math.abs(resume - 1.7) < 0.05,
      );
      await page.evaluate(() => window.dispatchEvent(new Event("blur")));
      assert((await speed()) < 0.01);
      await page.keyboard.up("w");
    }
    for (const keys of ["w", "a", "s", "d", "wd"]) {
      const initial = await position();
      await page.mouse.wheel(182, 0);
      await page.waitForTimeout(230);
      const before = await position();
      const drift = Math.hypot(initial.x - before.x, initial.z - before.z);
      assert(drift < 0.04, "Eye moved while turning " + mode + " " + drift);
      assert(
        Math.abs(before.right - initial.right) +
          Math.abs(before.rz - initial.rz) >
          0.5,
      );
      for (const key of keys) await page.keyboard.down(key);
      await page.waitForTimeout(140);
      for (const key of keys) await page.keyboard.up(key);
      const after = await position();
      const dx = after.x - before.x,
        dz = after.z - before.z;
      const along =
        (dx * before.forward + dz * before.fz) /
        Math.hypot(before.forward, before.fz);
      const right = dx * before.right + dz * before.rz;
      const expected =
        (keys.includes("w") - keys.includes("s")) * along +
        (keys.includes("d") - keys.includes("a")) * right;
      const alignment =
        expected / (Math.sqrt(keys.length) * Math.hypot(dx, dz));
      console.log(
        mode,
        keys,
        "metres",
        Math.hypot(dx, dz).toFixed(3),
        "alignment",
        alignment.toFixed(5),
      );
      assert(alignment > 0.99 && expected > 0.03);
    }
    await page.keyboard.down("w");
    await page.keyboard.down("ArrowLeft");
    let previous = await position();
    for (let i = 0; i < 6; i++) {
      if (i === 3) await page.keyboard.up("ArrowLeft");
      if (i >= 3) await page.mouse.wheel(52, 0);
      await page.waitForTimeout(90);
      const next = await position();
      const dx = next.x - previous.x,
        dz = next.z - previous.z;
      if (i < 3)
        assert(next.forward * previous.right + next.fz * previous.rz < -0.01);
      const dot =
        (dx * next.forward + dz * next.fz) /
        (Math.hypot(next.forward, next.fz) * Math.hypot(dx, dz));
      assert(dot > 0.87, "Forward diverged while turning " + dot);
      previous = next;
    }
    await page.keyboard.up("w");
    if (mode === "walk") {
      const before = await position();
      await page.click("#plus");
      await page.waitForTimeout(240);
      const after = await position();
      assert(
        after.fov < before.fov && after.x === before.x && after.z === before.z,
      );
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await site.close();
}
