import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const server = await createServer({
  server: { port: 4191, hmr: false },
  plugins: [
    {
      name: "street-audit",
      enforce: "pre",
      transform(src, id) {
        if (id.endsWith("/main.js")) {
          const hook = "monitor?.finish(regional, dist, x, z);";
          assert(src.includes(hook), "Missing camera audit hook");
          const actors = "const pedestrians = updateCrowd(";
          assert(src.includes(actors), "Missing pedestrian audit hook");
          return src.replace(actors, "const pedestrians = window.people = updateCrowd(")
            .replace(hook, "window.sample(camera.position, view.lift, cars, vehicles, pins); $&");
        }
      },
    },
  ],
});
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (/Shader Error|WebGL: INVALID/.test(m.text())) errors.push(m.text());
  });
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await page.addInitScript(() => {
    const real = Date.now,
      delta = Date.parse("2026-02-02T06:00:00Z") - real();
    Date.now = () => real() + delta;
    window.stats = {
      frames: 0,
      maxJump: 0,
      lift: 0,
      cars: 0,
      walkers: 0,
      overlaps: 0,
      transit: 0,
      hidden: 0,
    };
    let last;
    window.sample = (eye, lift, cars, vehicles, pins) => {
      const s = stats;
      if (!window.record) return;
      s.frames++;
      s.lift = Math.max(s.lift, lift || 0);
      if (last && Math.abs(eye.y - last.y) > s.maxJump) {
        s.maxJump = Math.abs(eye.y - last.y);
        s.jumpAt = [last.x, last.z, eye.x, eye.z];
      }
      s.last = last = { x: eye.x, y: eye.y, z: eye.z };
      const box = document.querySelector("#north").getBoundingClientRect();
      if (!box.width || box.right > innerWidth || box.bottom > innerHeight)
        s.hidden++;
      if (!cars || !people.length) return;
      s.walkers = Math.max(s.walkers, people.length);
      s.cars = Math.max(s.cars, cars.length);
      const overlap = (v, dx, dz, half, width, key) => {
        for (const p of people) {
          const x = p.px - v.x,
            z = p.pz - v.z;
          if (Math.abs(x) > 19 || Math.abs(z) > 19) continue;
          if (
            Math.abs(x * dx + z * dz) < half &&
            Math.abs(z * dx - x * dz) < width
          ) {
            s[key]++;
            s[key + "Example"] ??= [p.px, p.pz, v.x, v.z, v.mode ?? v.paint];
          }
        }
      };
      for (const c of cars)
        if (c.alpha > 0.05) overlap(c, c.dx, c.dz, 2.4, 1, "overlaps");
      for (const v of vehicles)
        if (
          (v.mode === "bus" || v.mode === "tram") &&
          Math.abs(v.x - eye.x) < 220 &&
          Math.abs(v.z - eye.z) < 220
        )
          overlap(
            v,
            Math.sin((v.angle * Math.PI) / 180),
            -Math.cos((v.angle * Math.PI) / 180),
            v.mode === "bus" ? 6 : 13,
            1.3,
            "transit",
          );
    };
  });
  const faults = [];
  for (const view of [
    "wing",
    "wing-back",
    "junction",
    "kaivokatu",
    "shelter",
  ]) {
    await page.goto(
      server.resolvedUrls.local[0] + "?station=day&view=" + view.split("-")[0],
    );
    await page.waitForTimeout(3600);
    await page.evaluate(() => (window.record = true));
    const shot = async (label) =>
      page.screenshot({
        path: "/tmp/street-" + view + label + ".jpg",
        quality: 90,
      });
    await shot("-start");
    if (view === "junction") await page.waitForTimeout(6000);
    else {
      await page.mouse.move(620, 395);
      await page.mouse.down();
      await page.mouse.move(623, view === "wing" ? 690 : 40, { steps: 32 });
      await page.mouse.up();
      await shot("-wall");
      await page.mouse.move(620, 395);
      await page.mouse.down({ button: "right" });
      await page.mouse.move(1150, 405, { steps: 45 });
      await page.mouse.up({ button: "right" });
    }
    await page.waitForTimeout(550);
    await shot("-end");
    const stats = await page.evaluate(() => window.stats);
    console.log(view, JSON.stringify(stats));
    assert(stats.frames > 0, "Missing street samples");
    if (!stats.frames || stats.hidden || stats.maxJump > 3 || stats.overlaps)
      faults.push(view);
  }
  // Hover either side of the regional cut while magnifying, then cross it.
  await page.click("#home");
  await page.waitForTimeout(2400);
  const region = async (factor) => {
    await page.locator("#overlay").evaluate(
      (el, f) =>
        el.dispatchEvent(
          new WheelEvent("wheel", {
            ctrlKey: true,
            deltaY: Math.log(f) * 100,
            clientX: 640,
            clientY: 400,
            cancelable: true,
          }),
        ),
      factor,
    );
    await page.waitForTimeout(300);
    return page.evaluate(() => document.body.classList.contains("regional"));
  };
  assert.equal(await region(4050 / 1370), true);
  assert.equal(await region(3950 / 4050), true);
  assert.equal(await region(3850 / 3950), false);
  assert.equal(await region(3950 / 3850), false);
  // The animated approach from the regional map must reach the same
  // eye position as opening the station preset directly.
  await page.click("#search");
  await page.fill("input", "East wing");
  await page.locator("#results .place").first().click();
  await page.waitForTimeout(2200);
  const position = await page.evaluate(() => stats.last);
  const reach = 29 * Math.cos(0.088);
  assert.ok(
    Math.hypot(
      position.x - 194 - reach * Math.sin(1.36),
      position.z - 371 - reach * Math.cos(1.36),
    ) < 0.1,
    JSON.stringify(position),
  );
  assert.deepEqual(errors, []);
  assert.deepEqual(faults, []);
} finally {
  await browser.close();
  await server.close();
}
