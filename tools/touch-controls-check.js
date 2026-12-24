import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("previews", { recursive: true });
const live = process.argv.includes("--live");
const server = live
  ? null
  : await createServer({
      server: { port: 4183, hmr: false },
      plugins: [
        {
          name: "test-navigation-pose",
          enforce: "pre",
          transform(src, id) {
            if (id.endsWith("/walk-hud.js"))
              return "await new Promise(resolve => window.finishWalkHud = resolve);\n" + src + "\nwindow.walkHudLoaded = true;";
            if (id.endsWith("/walk-clearance.js"))
              return src.replace(/function walkObstacles[^{]+\{/, "$& window.walkSweeps = (window.walkSweeps || 0) + 1;");
            if (id.endsWith("/main.js"))
              return (
                src +
                "\nwindow.testPose = () => [...camera.position.toArray(), yaw, camera.rotation.x, camera.fov, camera.near];"
              );
          },
        },
      ],
    });
await server?.listen();
const url =
  server?.resolvedUrls.local[0] ?? "https://jussisaurio.github.io/hsl-3d/";
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      });
      const errors = [];
      page.on("pageerror", (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      page.setDefaultTimeout(10500);
      await page.addInitScript(() => (globalThis.__HSL_REPLAY__ = true));
      const shot = (name) =>
        page.screenshot({
          path: "previews/touch-" + engine.name() + "-" + name + ".jpg",
          quality: 95,
        });
      const tap = (selector) => page.tap(selector);
      const box = (selector) => page.locator(selector).boundingBox();
      const cdp =
        engine === chromium ? await page.context().newCDPSession(page) : null;
      const touches = (type, ...touchPoints) =>
        cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
      async function stickMotion(mode) {
        if (!cdp || live) return;
        const stick = await box("#walk-stick");
        const pose = () => page.evaluate(() => window.testPose());
        const start = await pose();
        const forward = { x: stick.x + 39, y: stick.y + 6, id: 1 };
        await touches("touchStart", forward);
        await page.waitForTimeout(330);
        await touches("touchStart", forward, { x: 235, y: 402, id: 2 });
        await touches("touchMove", forward, { x: 300, y: 402, id: 2 });
        await page.waitForTimeout(120);
        await touches("touchEnd");
        const end = await pose();
        const travel = Math.hypot(
          ...end.slice(0, 3).map((v, i) => v - start[i]),
        );
        console.log(mode, "joystick metres", travel, "turn", end[3] - start[3]);
        assert(travel > (mode === "Walk" ? 0.3 : 3));
        assert(Math.abs(end[3] - start[3]) > 0.12);
        await page.waitForTimeout(200);
        const stopped = await pose();
        assert(
          Math.hypot(...stopped.slice(0, 3).map((v, i) => v - end[i])) < 0.02,
        );
      }
      await page.goto(url + "?station=day");
      await page.waitForTimeout(1500);
      await shot("home");
      await tap("#mode-walk");
      await page.waitForSelector("#walk-stick");
      await page.waitForTimeout(750);
      if (!live) {
        await page.waitForFunction(() => !!window.finishWalkHud);
        assert.equal(await page.locator("#walk-hud").count(), 0);
      } else await shot("walk");
      await stickMotion("Walk");
      if (!live && cdp)
        assert(await page.evaluate(() => window.walkSweeps > 0),
          "Walk must check collisions while the HUD is still loading");
      const walkingPose = !live && await page.evaluate(() => window.testPose());
      await tap("#mode-fly");
      await page.waitForTimeout(500);
      if (!live) {
        const flyingPose = await page.evaluate(() => window.testPose());
        assert.deepEqual(flyingPose, walkingPose, "Fly jumped away from walking pose");
      }
      if (!live) {
        await page.evaluate(() => window.finishWalkHud());
        await page.waitForFunction(() => window.walkHudLoaded);
        assert.equal(await page.locator("#walk-hud, #walk-sign, #boarding").count(), 0);
        await tap("#mode-walk");
        await page.waitForSelector("#walk-hud", { state: "attached" });
        assert.equal(await page.locator("#walk-stick").count(),1);
        await shot("walk");
        await tap("#mode-fly");
      }
      await shot("fly");
      await stickMotion("Fly");
      assert(await page.isVisible("#walk-stick"));
      assert(await page.isHidden("#walk-hud"));
      await tap("#mode-pan");
      assert(await page.isHidden("#walk-stick"));
      if (!live) {
        assert.equal(await page.locator("#walk-stick, #walk-hud, #walk-sign, #boarding").count(), 0);
        await tap("#mode-walk");
        await page.waitForSelector("#walk-hud", { state: "attached" });
        assert.equal(await page.locator("#walk-stick, #walk-hud, #walk-sign, #boarding").count(), 4);
        await tap("#mode-pan");
        assert.equal(await page.locator("#walk-stick, #walk-hud, #walk-sign, #boarding").count(), 0);
      }
      await page.goto(url + "?challenge=touch123");
      await tap('[data-go="map"]');
      await page.waitForTimeout(1500);
      await shot("map");
      if (cdp) {
        const b = await box("#pin-map"),
          x = b.x + b.width / 2,
          y = b.y + b.height / 2;
        await touches(
          "touchStart",
          { x: x - 27, y, id: 1 },
          { x: x + 27, y, id: 2 },
        );
        await touches(
          "touchMove",
          { x: x - 72, y, id: 1 },
          { x: x + 72, y, id: 2 },
        );
        await touches("touchEnd");
        assert(
          parseFloat(await page.innerText('[aria-label="Reset map zoom"]')) > 2,
        );
        const left = () =>
          page
            .locator(".pin-world")
            .evaluate((el) => parseFloat(el.style.left));
        const first = await left();
        await touches("touchStart", { x, y });
        await touches("touchMove", { x: x + 54, y });
        await touches("touchEnd");
        assert((await left()) > first + 10);
        assert(await page.isDisabled('[data-go="commit"]'));
        await tap('[aria-label="Reset map zoom"]');
      }
      await tap('[aria-label="Zoom in"]');
      const map = await box("#pin-map");
      await page.touchscreen.tap(
        Math.round(map.x + 0.75 * map.width),
        Math.round(map.y + 0.25 * map.height),
      );
      await tap('[aria-label="Zoom in"]');
      await shot("zoom");
      const coord = () =>
        page
          .locator("#guess-pin")
          .evaluate((el) =>
            ["cx", "cy"].map((k) => Number(el.getAttribute(k))),
          );
      let [cx, cy] = await coord();
      assert(Math.abs(cx - 50) < 1 && Math.abs(cy - 50) < 1);
      await tap('[data-go="peek"]');
      await tap('[data-go="map"]');
      assert.equal(await page.innerText('[aria-label="Reset map zoom"]'), "4×");
      await tap('[data-go="commit"]');
      [cx, cy] = await coord();
      assert(Math.abs(cx - 62.5) < 1 && Math.abs(cy - 37.5) < 1);
      await shot("score");
      await page.goto(url + "?ride=bus&light=day&view=passenger");
      await page.waitForSelector("body.seated #ride-open");
      await page.waitForTimeout(1300);
      await shot("pocket");
      const summary = "#ride-stops > summary";
      await page.waitForSelector(summary);
      assert.equal(await page.innerText(summary + " b"), "Kaisaniemenpuisto");
      assert.match(await page.innerText(summary + " span"), /≈ .+ m/);
      for (const size of [
        { width: 320, height: 568 },
        { width: 844, height: 390 },
      ]) {
        await page.setViewportSize(size);
        await page.waitForTimeout(220);
        assert((await box("#info")).height <= 94);
        assert(
          await page
            .locator("#line")
            .evaluate((el) => el.scrollWidth <= el.clientWidth),
        );
        await tap(summary);
        await tap("#ride-stops li:first-child summary");
        const panel = await box("#info");
        // Landscape uses separate columns. The two controls must never overlap.
        const trips = await box("#trips");
        console.log("Sheet and Side Trips", size, panel, trips);
        assert(
          panel.y + panel.height <= trips.y ||
          panel.x + panel.width <= trips.x ||
          trips.x + trips.width <= panel.x,
          "ride sheet covers Side Trips",
        );
        await page.locator("#trips").tap({ trial: true, timeout: 3000 });
        await page
          .locator("#ride-stops")
          .evaluate((el) => (el.scrollTop = el.scrollHeight));
        for (const selector of ["#ride-open", "#ride-leave", summary])
          await page.locator(selector).tap({ trial: true, timeout: 3000 });
        await tap(summary);
        assert(await page.isVisible("body.seated #ride-open"));
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await tap("#ride-open");
      await shot("expanded");
      await tap("#operator");
      await tap("#close");
      assert(await page.isVisible("body.chasing.seated #ride-open"));
      await tap("#ride-open");
      assert.equal(
        await page.getAttribute("#operator", "aria-pressed"),
        "true",
      );
      await tap("#close");
      await tap("#ride-leave");
      assert(await page.isHidden("#info"));
      for (const size of [
        { width: 320, height: 568 },
        { width: 844, height: 390 },
      ]) {
        await page.setViewportSize(size);
        await page.waitForTimeout(220);
        for (const mode of ["pan", "fly", "walk"])
          await page
            .locator("#mode-" + mode)
            .tap({ trial: true, timeout: 3000 });
      }
      assert.deepEqual(errors, []);
      console.log(engine.name(), "passed");
    } finally {
      await browser.close();
    }
  }
} finally {
  await server?.close();
}
