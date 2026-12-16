import assert from "node:assert/strict";
import { preview } from "vite";
import { chromium } from "playwright";
const server = await preview({ preview: { port: 4173 } });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-webgl", "--ignore-gpu-blocklist"],
});
try {
  const context = await browser.newContext({
    viewport: { width: 1366, height: 840 },
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (/Shader Error|VALIDATE_STATUS|WebGL: INVALID/.test(m.text()))
      errors.push(m.text().slice(0, 600));
    if (["warning", "error"].includes(m.type()))
      console.log(m.text().slice(0, 500));
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForTimeout(5500);
  console.log(await page.locator("body").innerText());
  await page.screenshot({ path: "/tmp/city.jpg", quality: 90 });
  const bearing = () =>
    page.locator("#north svg").evaluate((el) => el.style.transform);
  const initial = await bearing();
  // Safari sends the cumulative twist angle even when magnification is unchanged.
  await page.locator("#overlay").evaluate((canvas) => {
    for (const name of ["gesturestart", "gesturechange", "gestureend"]) {
      const gesture = new Event(name, { cancelable: true, bubbles: true });
      if (name === "gesturechange") Object.assign(gesture, { rotation: 30 });
      canvas.dispatchEvent(gesture);
    }
  });
  await page.waitForTimeout(100);
  assert.ok(
    Math.abs(
      parseFloat((await bearing()).slice(7)) -
        parseFloat(initial.slice(7)) -
        Math.PI / 6,
    ) < 0.0001,
  );
  await page.click("#home");
  await page.waitForTimeout(150);
  const scroll = async (options) => {
    const consumed = await page.locator("#overlay").evaluate(
      (canvas, options) =>
        !canvas.dispatchEvent(
          new WheelEvent("wheel", {
            clientX: 790,
            clientY: 490,
            cancelable: true,
            ...options,
          }),
        ),
      options,
    );
    assert.ok(consumed);
    await page.waitForTimeout(100);
  };
  const scale = () => page.locator("#scale").evaluate((e) => e.style.width);
  const before = await scale();
  if (await page.evaluate(() => /Mac/.test(navigator.platform))) {
    await scroll({ deltaX: 31, deltaY: 46 });
    assert.equal(await scale(), before);
    assert.equal(await bearing(), initial);
  }
  await scroll({ deltaX: 50, deltaY: -5, altKey: true });
  assert.notEqual(await bearing(), initial);
  await scroll({ deltaY: -24, ctrlKey: true });
  assert.notEqual(await scale(), before);
  await page.click("#home");
  await page.click("#right");
  await page.waitForTimeout(100);
  assert.notEqual(await bearing(), initial);
  await page.click("#left");
  await page.waitForTimeout(100);
  assert.equal(await bearing(), initial);
  // Turning integrates held keys on animation frames. A synthetic tap
  // can deliver both events before the first frame.
  await page.keyboard.down("ArrowLeft");
  await page.waitForFunction(
    (start) => document.querySelector("#north svg").style.transform !== start,
    initial,
  );
  const firstTurn = await bearing();
  await page.waitForTimeout(100);
  await page.keyboard.up("ArrowLeft");
  assert.notEqual(await bearing(), firstTurn);
  await page.click("#home");
  await page.mouse.move(650, 430);
  await page.mouse.down({ button: "right" });
  console.log(
    "rotating FPS",
    await page.evaluate(async () => {
      const start = performance.now();
      let count = 0;
      while (performance.now() - start < 2500) {
        await new Promise(requestAnimationFrame);
        document.querySelector("#overlay").dispatchEvent(
          new PointerEvent("pointermove", {
            pointerId: 1,
            buttons: 2,
            clientX: 650 + Math.sin(count / 32) * 160,
            clientY: 430,
          }),
        );
        count++;
      }
      return (count * 1000) / (performance.now() - start);
    }),
  );
  await page.mouse.up({ button: "right" });
  await page.click("#home");
  await page.click("#search");
  // Overnight there may be no live service on line 7. Check exact
  // ordering separately with the deterministic replay below.
  await page.fill("input", "7 ");
  const vehicles = page.locator("#results button[data-mode]");
  if (!(await vehicles.count())) await page.fill("input", "");
  await vehicles.first().click({ timeout: 3000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "/tmp/follow.jpg" });
  console.log(await page.locator("#info").innerText());
  if (await page.locator("#chase").isVisible()) {
    await page.click("#chase");
    await page.waitForTimeout(1400);
    assert.equal(
      await page.locator("#chase").getAttribute("aria-pressed"),
      "true",
    );
    await page.screenshot({ path: "/tmp/chase.jpg", quality: 95 });
    await page.click("#chase");
    assert.equal(
      await page.locator("#chase").getAttribute("aria-pressed"),
      "false",
    );
  }
  await page.click("#home");
  await page.locator('nav [data-mode="tram"]').click();
  assert.equal(
    await page.locator("nav .active").getAttribute("data-mode"),
    "tram",
  );
  await page.click("#tilt");
  await page.waitForTimeout(100);
  assert.equal(await page.locator("#tilt").innerText(), "3D");
  await page.click("#home");
  const dev = await page.context().newCDPSession(page);
  await dev.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.waitForTimeout(3000);
  console.log("4x CPU throttle", await page.locator("#fps").innerText());
  await dev.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  await page.click("#region");
  await page
    .locator("body.regional #atlas canvas")
    .waitFor({ state: "visible" });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: "/tmp/region.jpg", quality: 95 });
  await page.click("#left");
  await page.click("#plus");
  await page.waitForTimeout(900);
  await page.screenshot({ path: "/tmp/atlas-zoom.jpg", quality: 92 });
  await page.click("#search");
  await page.fill("input", "Airport");
  await page.locator("#results .place").first().click();
  await page.waitForTimeout(5000);
  await page.screenshot({ path: "/tmp/airport.jpg" });
  await page.click("#home");
  await page.click("#search");
  await page.fill("input", "bus ");
  await page.locator("#results [data-mode=bus]").first().click();
  await page.waitForTimeout(2500);
  await page.screenshot({ path: "/tmp/bus.jpg", quality: 94 });
  for (const light of ["Day", "Night"]) {
    if (light === "Night") await page.click("#lighting");
    await page.mouse.move(630, 430);
    await page.mouse.down({ button: "right" });
    await page.mouse.move(732, 430, { steps: 24 });
    await page.mouse.up({ button: "right" });
    await page.waitForTimeout(300);
    assert.equal(await page.locator("#lighting").innerText(), light);
  }
  await page.screenshot({ path: "/tmp/daybus.jpg", quality: 95 });
  await page.click("#cab");
  await page.waitForTimeout(1500);
  assert.equal(await page.locator("#cab").getAttribute("aria-pressed"), "true");
  assert.match(await page.locator("#info p").innerText(), /Simulated driver/);
  await page.screenshot({ path: "/tmp/live-cab.jpg", quality: 96 });
  await page.click("#alongside");
  assert.equal(
    await page.locator("#cab").getAttribute("aria-pressed"),
    "false",
  );
  await page.click("#home");
  await page.reload();
  await page.waitForTimeout(3800);
  assert.equal(await page.locator("#lighting").innerText(), "Night");
  await page.screenshot({ path: "/tmp/day.jpg", quality: 94 });
  const other = await page.context().newPage();
  for (const pageScaleFactor of [1.35, 2, 1]) {
    await dev.send("Emulation.setPageScaleFactor", { pageScaleFactor });
    await other.bringToFront();
    await page.bringToFront();
    await page.waitForTimeout(350);
    assert.ok(
      await page.evaluate(() => {
        const v = visualViewport;
        return ["#north", "#plus", "#lighting", "#tilt"].every((q) => {
          const r = document.querySelector(q).getBoundingClientRect();
          return (
            r.width > 0 &&
            r.left >= v.offsetLeft &&
            r.right <= v.width + v.offsetLeft + 1 &&
            r.top >= v.offsetTop &&
            r.bottom <= v.height + v.offsetTop + 1
          );
        });
      }),
      "controls clipped at " + pageScaleFactor,
    );
  }
  await other.close();
  await page.click("#lighting");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click("#home");
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  await page.reload();
  await page.waitForTimeout(3000);
  console.log(await page.locator("body").innerText());
  assert.equal(await page.locator("#status").textContent(), "Replay");
  await page.click("#search");
  await page.fill("input", "metro ");
  await page.locator("#results [data-mode=metro]").first().click();
  await page.waitForTimeout(900);
  assert.equal(await page.locator("#portrait").isVisible(), false);
  await page.screenshot({ path: "/tmp/metro.jpg" });
  await page.click("#home");
  await page.click("#search");
  await page.fill("input", "Pohjoisesplanadi 7");
  assert.match(
    await page.locator("#results button").first().innerText(),
    /Pohjoisesplanadi 7/,
  );
  for (const query of ["7", "7 "]) {
    await page.fill("input", query);
    assert.equal(
      await page.locator("#results button").first().locator("b").innerText(),
      "7",
    );
    assert.ok((await page.locator("#results .place").count()) > 0);
  }
  await page.locator("#results button").first().click();
  await page.getByText(/Estimated route/).waitFor({ timeout: 5000 });
  await page.waitForTimeout(1700);
  assert.deepEqual(errors, []);
  await page.screenshot({ path: "/tmp/mobile.jpg" });
} finally {
  await browser.close();
  server.httpServer.close();
}
