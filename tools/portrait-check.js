import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const server = await createServer({
  server: { port: 4184, host: "127.0.0.1", hmr: false },
});
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
const prefix = process.argv[2] || "portrait";
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  // Test at peak population even if the host runs this after midnight.
  await page.addInitScript(() => {
    // Change Helsinki wall time without replacing the browser's real
    // animation clock or its resource timing entries.
    const delta = Date.parse("2026-02-02T06:00:00Z") - Date.now();
    const now = Date.now;
    Date.now = () => now() + delta;
  });
  const sheets = new Map();
  page.on("response", (r) => {
    const path = new URL(r.url()).pathname;
    if (path === "/commuters.webp" || path === "/outerwear.webp")
      sheets.set(path, r.status());
  });
  const errors = [],
    fallbacks = [];
  const fallback = process.argv.includes("--fallback");
  if (fallback)
    await page.addInitScript(() => {
      const warn = console.warn;
      window.procedural = 0;
      console.warn = (...args) => {
        if (String(args[0]).includes("Using procedural pedestrian"))
          window.procedural++;
        warn(...args);
      };
    });
  if (fallback)
    await page.route(/\/(commuters|outerwear)\.webp$/, (route) =>
      route.fulfill({ status: 503, body: "Unavailable" }),
    );
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.text().includes("Using procedural pedestrian"))
      fallbacks.push(m.text());
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|Tile unavailable/i.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 800));
  });
  await page.addInitScript(() => {
    globalThis.__HSL_REPLAY__ = true;
  });
  // Tight lens in the test browser only. Preserve the actual station, light,
  // geometry, crowd solver and skinning while holding the animation phase.
  await page.route("**/main.js*", async (route) => {
    const response = await route.fetch();
    const src = await response.text();
    const code =
      'import { portraits } from "/portrait.js"; window.portraits = portraits;\n' +
      src
        .replace(
          "focusPlace(preset(initialPlace, w, h), goToPlace);",
          `goToPlace(106.2, 398.17, 3.78, -1.5168, .443, 1.447);
         camera.zoom = Math.tan(camera.fov * Math.PI / 360) / Math.tan(13 * Math.PI / 360);
         camera.updateProjectionMatrix();`,
        )
        .replace(
          "sampleCrowd(street, now * 0.001,",
          "sampleCrowd(street, window.poseTime??12.25,",
        )
        .replace(
          "monitor?.mark('render');",
          `
          if (atCentralStation() && scene.children.some(mesh =>
            mesh.name === "near" && mesh.visible && mesh.count > 0))
            window.poseDrawn = window.poseTime;
          $&`,
        );
    assert(
      code.includes("poseDrawn") &&
        code.includes("window.poseTime??") &&
        code.includes("camera.zoom ="),
    );
    await route.fulfill({ response, body: code });
  });
  await page.goto(server.resolvedUrls.local[0] + "?station=day&view=stairs");
  try {
    if (fallback) {
      await page.waitForFunction(() => window.procedural === 2, null, {
        timeout: 15000,
      });
      assert(
        await page.evaluate(
          () =>
            !window.portraits.faceReady.value &&
            !window.portraits.fabricReady.value,
        ),
      );
    } else {
      await page.waitForFunction(
        () =>
          window.portraits?.faceReady.value &&
          window.portraits.fabricReady.value,
        null,
        { timeout: 15000 },
      );
    }
  } catch (error) {
    console.error(
      { errors, fallbacks, sheets },
      await page.evaluate(() => [
        document.body.className,
        document.getElementById("fps")?.innerText,
        performance.getEntriesByName("hsl-station").length,
        performance.getEntriesByType("resource").length,
      ]),
    );
    throw error;
  }
  assert.deepEqual(errors, []);
  assert.equal(fallbacks.length, fallback ? 2 : 0);
  assert.equal(sheets.size, 2);
  for (const status of sheets.values())
    assert.equal(status, fallback ? 503 : 200);
  for (const light of ["day", "night"]) {
    for (const [name, time] of [
      ["near", 12.25],
      ["approach", 11.6],
      ["second", 30.62],
      ["wool", 50.2],
      ["long", 67],
      ["shell", 86],
      ["fleece", 105],
      ["long2", 121.7],
      ["hat", 140.7],
      ["coat", 159.7],
    ]) {
      if (fallback && name !== "near") continue;
      await page.evaluate((t) => {
        window.poseDrawn = null;
        window.poseTime = t;
      }, time);
      await page.waitForFunction((t) => window.poseDrawn === t, time, {
        timeout: 15000,
      });
      await page.screenshot({
        path: "/tmp/" + prefix + "-" + light + "-" + name + ".jpg",
        quality: 98,
      });
    }
    await page.click("#lighting");
    await page.waitForTimeout(900);
  }
  assert.deepEqual(errors, []);
  console.log(
    "Portrait renders",
    prefix,
    await page.locator("#fps").textContent(),
  );
} finally {
  await browser.close();
  await server.close();
}
