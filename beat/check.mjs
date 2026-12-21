// Run from the repository root, outside GPU profiling. Pins only the
// opening replay instant until the street, controls and player are ready.
// Releases the actual app clock for both the countdown and sprint.
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "playwright";
import { createServer } from "vite";

const out = resolve(
  process.env.BEAT_OUT || (await mkdtemp(join(tmpdir(), "tram-race-"))),
);
await mkdir(out, { recursive: true });
console.log("Evidence", out);
const cacheDir = await mkdtemp(join(tmpdir(), "beat-vite-"));
const errors = [];
let server, browser;
function transform(source, id) {
  const insert = (key, code) => {
    assert.equal(source.split(key).length, 2, "hook drift " + key);
    return source.replace(key, () => key + "\n" + code);
  };
  if (id === resolve("application/replay.js"))
    return insert(
      "function time(now) {",
      "if(span && window.holdOpening) origin = pausedAt ?? now;",
    );
  if (id === resolve("main.js")) {
    // Limit R to the actual recorded tram near the opening camera.
    source = source.replace(
      "pickRide(transit.current.vehicles, transit.second,",
      'pickRide(transit.current.vehicles.filter(v=>v.id==="40-633"), transit.second,',
    );
    return insert(
      "// @frame overlay",
      `
   window.raceProbe={time:feedTime,count:vehicles.length,walking:session.walking,chasing:session.chasing,selected:session.selected,
   seated:session.seated, active:!!sprint?.running, online,
   ready:session.walking && raceStreetReady(x,z) && (!touchScreen || !!movement.stick)};
 `,
    );
  }
}
async function run(phone) {
  const tag = phone ? "phone" : "desktop";
  const context = await browser.newContext({
    viewport: phone
      ? { width: 390, height: 844 }
      : { width: 1280, height: 760 },
    isMobile: phone,
    hasTouch: phone,
    serviceWorkers: "block",
  });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(18000);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (/Shader Error|WebGL: INVALID|Tram race unavailable/.test(m.text()))
        errors.push(m.text().slice(0, 250));
    });
    page.on("websocket", (ws) => {
      if (ws.url().includes("mqtt.hsl.fi"))
        errors.push("live worker during replay");
    });
    let loaded = false;
    page.on("request", (r) => {
      if (new URL(r.url()).pathname.endsWith("/beat/beat.mjs")) loaded = true;
    });
    await page.addInitScript(() => (window.holdOpening = true));
    await page.goto(server.resolvedUrls.local[0] + "?station=day&recording=1", {
      waitUntil: "domcontentloaded",
    });
    await page.waitForFunction(() => window.raceProbe?.count > 100);
    assert(!loaded, "Race loaded before first opening");
    const shot = (name) =>
      page.screenshot({
        path: join(out, tag + "-" + name + ".jpg"),
        quality: 90,
      });
    const arm = async () => {
      await page.locator("#trips").click();
      await page.locator('#excursion [data-go="beat"]').click();
      await page.locator('#excursion.beat-panel [data-go="local"]').click();
      await page.waitForFunction(
        () => window.raceProbe.active && window.raceProbe.ready,
      );
      assert(loaded);
      assert.equal(
        await page.locator("#mode-walk").getAttribute("aria-pressed"),
        "true",
      );
      assert(await page.locator("#excursion").isHidden());
      assert(await page.locator("#info").isHidden());
      assert.equal(await page.locator("#beat-hud").count(), 1);
      assert.match(
        await page.locator("#beat-hud small").innerText(),
        /Replay · Tram/,
      );
      const close = page.locator("#beat-hud .beat-cancel");
      await close.click({ trial: true });
    };
    if (!phone) {
      await page.keyboard.press("r");
      await page.waitForFunction(
        () => window.raceProbe.seated && window.raceProbe.selected === "40-633",
      );
      await arm();
      await page.evaluate(() => {
        window.dispatchEvent(
          new PageTransitionEvent("pagehide", { persisted: true }),
        );
        window.dispatchEvent(
          new PageTransitionEvent("pageshow", { persisted: true }),
        );
      });
      await page.waitForFunction(() => !window.raceProbe.active);
      assert.equal(
        await page.locator("#beat-hud strong").textContent(),
        "No result",
      );
      await shot("suspended");
      await page.locator("#beat-hud .beat-again").click();
      await page.waitForFunction(() => window.raceProbe.active);
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("#beat-hud").count(), 0);
      assert.equal(
        await page.locator("#mode-walk").getAttribute("aria-pressed"),
        "true",
      );
      await arm();
      await page.keyboard.press("g");
      await page.locator("#excursion.trip-menu").waitFor();
      assert.equal(await page.locator("#beat-hud").count(), 0);
      await page.locator('#excursion [data-go="close"]').click();
      await arm();
      await page.keyboard.press("r");
      await page.waitForFunction(
        () => window.raceProbe.seated && window.raceProbe.selected === "40-633",
      );
      assert.equal(await page.locator("#beat-hud").count(), 0);
    }
    await arm();
    if (phone) {
      const hud = await page.locator("#beat-hud").boundingBox();
      const compass = await page.locator("#north").boundingBox();
      assert(hud.x + hud.width <= compass.x, "Race overlaps the compass");
    }
    await shot("countdown");
    const cdp = await context.newCDPSession(page);
    if (phone) {
      const pad = await page.locator("#walk-stick").boundingBox();
      assert(pad, "No movement stick");
      const x = pad.x + pad.width / 2,
        y = pad.y + pad.height / 2;
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x, y }],
      });
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: x + 2, y: pad.y + 1 }],
      });
    } else {
      await page.keyboard.down("Shift");
      await page.keyboard.down("w");
    }
    await page.evaluate(() => (window.holdOpening = false));
    await page.waitForFunction(
      () => document.querySelector("#beat-hud strong")?.textContent === "GO!",
    );
    await shot("sprint");
    await page.waitForFunction(() => !window.raceProbe.active);
    if (phone)
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
    else {
      await page.keyboard.up("w");
      await page.keyboard.up("Shift");
    }
    await shot("finish");
    assert.equal(
      await page.locator("#beat-hud strong").textContent(),
      "You won.",
    );
    await page.locator("#beat-hud .beat-cancel").click();
    assert.equal(await page.locator("#beat-hud").count(), 0);
    assert.equal(
      await page.locator("#mode-walk").getAttribute("aria-pressed"),
      "true",
    );
    assert.deepEqual(errors, []);
    console.log(tag, "passed");
  } finally {
    await context.close();
  }
}
try {
  server = await createServer({
    cacheDir,
    server: { host: "127.0.0.1", hmr: false, watch: null },
    plugins: [{ name: "beat-check", enforce: "pre", transform }],
  });
  await server.listen();
  browser = await chromium.launch({ channel: "chrome" });
  await run(false);
  await run(true);
} finally {
  if (errors.length) console.error(errors);
  await browser?.close();
  await server?.close();
  await rm(cacheDir, { recursive: true, force: true });
}
