import { readFrames } from "./frame-csv.js";
import { chromium } from "playwright";
import { preview } from "vite";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const server = await preview({ preview: { port: 4189 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await page.goto(server.resolvedUrls.local[0] + "?station=day&view=wing");
  await page.waitForTimeout(3000);
  const failures = [];
  for (const [width, height] of [
    [1512, 945],
    [910, 645],
    [768, 690],
    [661, 650],
    [500, 710],
    [423, 812],
    [411, 844],
    [390, 844],
    [369, 780],
    [360, 740],
    [320, 568],
    [844, 390],
    [700, 420],
    [1280, 800],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(220);
    if (width >= 700) {
      for (const id of ["#mode-pan", "#mode-walk", "#mode-fly"]) await page.click(id, {trial:true, timeout:2500});
    }
    const covered = await page.evaluate(() => {
      const buttons = [
        ...document.querySelectorAll(
          "#camera-tools button,#top button,nav button,#status,#trips",
        ),
      ];
      const missed = buttons
        .filter((el) => {
          const r = el.getBoundingClientRect();
          const hit = document.elementFromPoint(
            r.x + r.width / 2,
            r.y + r.height / 2,
          );
          return (
            !r.width ||
            r.left < 0 ||
            r.right > innerWidth ||
            r.top < 0 ||
            r.bottom > innerHeight ||
            !el.contains(hit)
          );
        })
        .map((el) => el.id || el.dataset.mode || el.innerText);
      const space =
        document.querySelector("#top").getBoundingClientRect().left -
        document.querySelector("header").getBoundingClientRect().right;
      if (space < 4) missed.push("header gap " + space);
      return missed;
    });
    if (covered.length) {
      failures.push([width, height, covered]);
      await page.screenshot({ path: "/tmp/controls-" + width + ".jpg" });
    }
  }
  console.log(failures);
  assert.deepEqual(failures, []);
  await page.goto(server.resolvedUrls.local[0] + "?station=day&view=wing&perf");
  await page.waitForSelector("#frame-monitor");
  await page.waitForTimeout(2000);
  await page.click("#north");
  await page.waitForTimeout(300);
  const mark = () => page.evaluate(() => performance.now());
  const bearing = () => page.locator("#north svg").evaluate(el => el.style.transform);
  const mac = await page.evaluate(() => /Mac/.test(navigator.platform));
  const initial = await bearing();
  const start = await mark();
  await page.mouse.move(640, 400);
  await page.keyboard.down("w");
  await page.mouse.wheel(48, 0);
  await page.waitForTimeout(450);
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await page.waitForTimeout(200);
  const stop = await mark();
  await page.waitForTimeout(350);
  await page.keyboard.up("w");
  const end = await mark();
  const selected = id => page.locator("#mode-"+id).getAttribute("aria-pressed");
  const turned = await bearing();
  assert.notEqual(turned, initial, "Horizontal scroll must rotate while holding W");
  assert.equal(await selected("fly"), "true");
  const turnStart = await mark();
  const radians = async () => parseFloat((await bearing()).split("(")[1]);
  const before = await radians();
  for (const sign of [1,-1]) {
    const startAngle = await radians();
    for (let i=0; i<4; i++) {
      await page.mouse.wheel(sign*210, 0);
      await page.waitForTimeout(200);
    }
    const change = sign*((await radians())-startAngle);
    console.log("Continuous turn in degrees", change*180/Math.PI);
    assert(change > 2*Math.PI);
  }
  assert(Math.abs((await radians())-before)<.001);
  const turnEnd = await mark();
  await page.keyboard.press("Escape");
  assert.equal(await selected("pan"), "true");
  await page.mouse.wheel(48, 0);
  await page.waitForTimeout(250);
  assert.equal(await bearing(), turned, "Pan must preserve heading");
  await page.click("#mode-fly");
  assert.equal(await selected("fly"), "true");
  await page.click("#mode-pan");
  assert.equal(await selected("pan"), "true");
  await page.click("#north");
  await page.waitForTimeout(300);
  await page.keyboard.press("l");
  assert.equal(await selected("fly"), "true");
  await page.mouse.move(640, 400);
  await page.mouse.down();
  await page.mouse.move(720, 410, { steps: 8 });
  await page.mouse.up();
  await page.waitForTimeout(150);
  assert(!/rotate\(0rad/.test(await page.locator("#north svg").evaluate(el => el.style.transform)));
  await page.click("#mode-pan");
  await page.click("#search");
  await page.keyboard.type("wasdl");
  assert.equal(await page.inputValue("input"), "wasdl");
  assert.equal(await selected("pan"), "true");
  await page.keyboard.press("Escape");
  const file = page.waitForEvent("download");
  await page.click("#frame-monitor");
  const rows = readFrames(await readFile(await (await file).path(), "utf8"));
  const at = time => rows.filter(row => row.timestamp <= time).at(-1);
  if (mac) {
    assert.equal(at(turnEnd).distance, at(turnStart).distance, "Turning preserves zoom");
  }
  assert(at(start).focusZ > at(stop).focusZ, "W moves north");
  assert.equal(at(stop).focusZ, at(end).focusZ, "blur stops travel");
  await page.click("#help");
  assert.match(await page.innerText("#source"), /Hold .+ to move relative/);
  await page.click("#help");
  await page.evaluate(() => Object.defineProperty(navigator, "keyboard", {
    value: { getLayoutMap: async () => new Map([["KeyW","z"],["KeyA","q"],["KeyS","s"],["KeyD","d"]]) }
  }));
  await page.click("#help");
  await page.waitForSelector("#source:has-text('Hold ZQSD to move')");
  const phone = await browser.newPage({viewport:{width:390,height:844}, hasTouch:true, isMobile:true});
  await phone.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await phone.goto(server.resolvedUrls.local[0] + "?station=day&view=wing");
  await phone.tap("#help");
  const hint = await phone.innerText("#source");
  assert.match(hint, /one finger to pan/);
  assert.doesNotMatch(hint, /WASD/);
  await phone.tap("#source button");
  await phone.tap("#help");
  assert.match(await phone.innerText("#source"), /one finger to look around/);
  await phone.tap("#source button");
  assert(await phone.isHidden("#steer"));
  await phone.close();
  await page.setViewportSize({width:390,height:844});
  await page.click("#help");
  await page.click("#help");
  await page.click("#source button");
  assert(await page.isVisible("#steer"));
  await page.click("#steer");
} finally {
  await browser.close();
  server.httpServer.close();
}
