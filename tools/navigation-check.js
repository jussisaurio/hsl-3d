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
        const hook = "  monitor?.mark('camera');";
        assert(src.includes(hook));
        return src.replace(
          hook,
          `window.pose = {
        x:camera.position.x, y:camera.position.y, z:camera.position.z, height:camera.position.y-freeCameraGround(camera.position.x,camera.position.z,camera.position.y),
        right:camera.matrixWorld.elements[0], rz:camera.matrixWorld.elements[2],
        forward:-camera.matrixWorld.elements[8], fz:-camera.matrixWorld.elements[10],
        vertical:-camera.matrixWorld.elements[9], range:dist, mode:session.view, head:rideLens.yaw, fov:camera.fov, near:camera.near, now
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
  // Measure free travel in a pedestrian square. On the junction preset
  // a simulated car can legitimately stop the walker on the first step.
  await page.goto(site.resolvedUrls.local[0] + "?harbor=day&view=market");
  await page.waitForFunction(() => window.pose && performance.now() > 4500);
  const position = () => page.evaluate(() => window.pose);
  for (const mode of ["walk", "fly"]) {
    if (mode === "fly") {
      await page.mouse.move(600, 400);
      await page.mouse.wheel(57, 110);
      await page.waitForTimeout(200);
    }
    const beforeSwitch = await position();
    await page.click("#mode-" + mode);
    await page.mouse.move(600, 400);
    await page.waitForTimeout(mode === "walk" ? 500 : 1600);
    const hud = page.locator("#walk-hud");
    if (mode === "walk") {
      const start = await position();
      assert(Math.abs(start.height - 1.7) < 1e-5);
      // Walk starts with a free view. Pressing it again brings the dashboard.
      await hud.waitFor({ state: "attached" });
      assert(await hud.isHidden());
      await page.focus("#mode-walk");
      await page.keyboard.press("Enter");
      await hud.waitFor();
      assert.equal(await page.getAttribute("#mode-walk", "aria-pressed"), "true");
      // The wheel turns the view only over the picture.
      await page.mouse.move(600, 400);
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
    } else {
      assert(await hud.isHidden());
      const afterSwitch = await position();
      assert(beforeSwitch.vertical > 0.15 && beforeSwitch.fov < 68);
      for (const key of [
        "x",
        "y",
        "z",
        "forward",
        "vertical",
        "fz",
        "fov",
        "near",
      ])
        assert(
          Math.abs(beforeSwitch[key] - afterSwitch[key]) < 1e-5,
          "Walk to Fly changed " + key,
        );
      console.log(
        "Walk to Fly at eye height",
        afterSwitch.height,
        "pitch sine",
        afterSwitch.vertical,
        "FOV",
        afterSwitch.fov,
      );
      // Take off deliberately before testing unrestricted flight.
      await page.keyboard.down("w");
      await page.waitForTimeout(170);
      await page.keyboard.up("w");
      assert((await position()).y > afterSwitch.y + 0.3);
      for (let i = 0; i < 11; i++) await page.click("#minus");
      await page.waitForTimeout(180);
      assert((await position()).height > 60);
      await page.mouse.move(600, 400);
    }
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
    if (mode === "fly") {
      await page.keyboard.down("a");
      const rate = async () => {
        await page.waitForTimeout(80);
        const a = await position();
        await page.waitForTimeout(180);
        const b = await position();
        const speed =
          (Math.hypot(b.x - a.x, b.z - a.z) * 1000) / (b.now - a.now);
        return speed / Math.max(20, (a.range + b.range) / 2);
      };
      const cruise = await rate();
      await page.keyboard.down("Shift");
      const boost = await rate();
      await page.keyboard.up("Shift");
      const normal = await rate();
      await page.keyboard.up("a");
      console.log("Fly ranges per second", cruise, boost, normal);
      assert(
        Math.abs(cruise - 1) < 0.1 &&
          Math.abs(boost - 3) < 0.3 &&
          Math.abs(normal - 1) < 0.1,
      );
    }
    for (const keys of ["w", "a", "s", "d", "wd"]) {
      const initial = await position();
      await page.mouse.wheel(182, 0);
      await page.waitForTimeout(230);
      const before = await position();
      const drift = Math.hypot(
        initial.x - before.x,
        initial.y - before.y,
        initial.z - before.z,
      );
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
      const dy = mode === "fly" ? after.y - before.y : 0;
      const along =
        (dx * before.forward + dy * before.vertical + dz * before.fz) /
        (mode === "fly" ? 1 : Math.hypot(before.forward, before.fz));
      const right = dx * before.right + dz * before.rz;
      const expected =
        (keys.includes("w") - keys.includes("s")) * along +
        (keys.includes("d") - keys.includes("a")) * right;
      const alignment =
        expected / (Math.sqrt(keys.length) * Math.hypot(dx, dy, dz));
      console.log(
        mode,
        keys,
        "metres",
        Math.hypot(dx, dy, dz).toFixed(3),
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
      const dy = mode === "fly" ? next.y - previous.y : 0;
      const dot =
        (dx * next.forward + dy * next.vertical + dz * next.fz) /
        ((mode === "fly" ? 1 : Math.hypot(next.forward, next.fz)) *
          Math.hypot(dx, dy, dz));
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
  // Tilt both ways at altitude, then check the complete camera ray.
  for (const [pitch, key] of [
    [0.62, "w"],
    [0.62, "s"],
    [-0.92, "w"],
    [-1.56, "s"],
  ]) {
    const start = await position();
    await page.mouse.wheel(4, (pitch - Math.asin(start.vertical)) / 0.003);
    await page.waitForTimeout(210);
    const a = await position();
    assert(Math.abs(a.vertical - Math.sin(pitch)) < 0.01);
    assert(
      Math.hypot(a.x - start.x, a.y - start.y, a.z - start.z) < 0.001,
      "Tilt moved eye",
    );
    await page.keyboard.down(key);
    await page.waitForTimeout(175);
    await page.keyboard.up(key);
    const b = await position();
    const x = b.x - a.x,
      y = b.y - a.y,
      z = b.z - a.z;
    const dot =
      (x * a.forward + y * a.vertical + z * a.fz) / Math.hypot(x, y, z);
    console.log("Fly", key, "pitch", pitch, "alignment", dot);
    assert((key === "w" ? dot : -dot) > 0.99999);
  }
  // Automatic entry must preserve the rendered heading, including the
  // pitch of a Pan camera that was aiming at an elevated landmark.
  await page.goto(site.resolvedUrls.local[0] + "?station=day&view=wing");
  await page.waitForFunction(() => window.pose && performance.now() > 4300);
  const a = await position();
  await page.keyboard.down("w");
  await page.waitForTimeout(140);
  await page.keyboard.up("w");
  const b = await position();
  assert.equal(
    await page.locator("#mode-fly").getAttribute("aria-pressed"),
    "true",
  );
  const dx = b.x - a.x,
    dy = b.y - a.y,
    dz = b.z - a.z;
  const alignment =
    (dx * a.forward + dy * a.vertical + dz * a.fz) / Math.hypot(dx, dy, dz);
  console.log("Automatic Fly alignment", alignment);
  assert(alignment > 0.99999);
  // Run into a surveyed wall in Walk. Enabling flight must not hoist
  // the camera over it, including on the next collision sweep.
  await page.goto(
    site.resolvedUrls.local[0] + "?district=day&view=kasarmitori",
  );
  await page.waitForFunction(() => window.pose && performance.now() > 4600);
  await page.click("#mode-walk");
  await page.waitForTimeout(300);
  const approach = await position();
  await page.keyboard.down("Shift");
  await page.keyboard.down("w");
  await page.waitForTimeout(2800);
  await page.keyboard.up("w");
  await page.keyboard.up("Shift");
  await page.waitForTimeout(180);
  const wall = await position();
  const travel = Math.hypot(wall.x - approach.x, wall.z - approach.z);
  console.log("Kasarmitori wall", travel, wall.height);
  assert(travel > 1 && travel < 13);
  await page.click("#mode-fly");
  await page.waitForTimeout(370);
  const hover = await position();
  for (const field of [
    "x",
    "y",
    "z",
    "vertical",
    "forward",
    "fz",
    "fov",
    "near",
  ])
    assert(Math.abs(hover[field] - wall[field]) < 1e-5, field);
  await page.keyboard.down("w");
  await page.waitForTimeout(230);
  await page.keyboard.up("w");
  const stopped = await position();
  assert(
    stopped.height < 2 &&
      Math.hypot(stopped.x - wall.x, stopped.z - wall.z) < 1,
  );
  // Capture the last displayed frame and click synchronously so a bus
  // turning between Playwright commands cannot change the comparison.
  await page.goto(site.resolvedUrls.local[0] + "?ride=bus&light=day&view=passenger");
  await page.waitForSelector("body.chasing.seated #passenger[aria-pressed=true]");
  await page.mouse.move(640, 320);
  await page.mouse.wheel(-300, -45);
  await page.waitForFunction(() => Math.abs(window.pose?.head) > 1);
  const seat = await page.evaluate(() => {
    const before = window.pose;
    document.querySelector("#mode-fly").click();
    return before;
  });
  await page.waitForFunction(() => window.pose.mode === "fly");
  const airborne = await position();
  const dot = seat.forward * airborne.forward + seat.vertical * airborne.vertical + seat.fz * airborne.fz;
  console.log("Passenger to Fly alignment", dot);
  assert(dot > 0.99999);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await site.close();
}
