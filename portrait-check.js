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
  const errors = [],
    fallbacks = [];
  const fallback = process.argv.includes("--fallback");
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
  await page.routeWebSocket("wss://mqtt.hsl.fi/**", (socket) => socket.close());
  // Tight lens in the test browser only. Preserve the actual station, light,
  // geometry, crowd solver and skinning while holding the animation phase.
  await page.route("**/main.js*", async (route) => {
    const response = await route.fetch();
    const src = await response.text();
    const code = src
      .replace(
        "109.12, 398.97, 5.85, -1.5168, 0.46, -0.5",
        "106.2, 398.17, 3.78, -1.5168, .443, 1.447",
      )
      .replace("PerspectiveCamera(45,", "PerspectiveCamera(13,")
      .replace(
        "updateCrowd(street.x, street.z, street.range, now * 0.001,",
        "updateCrowd(street.x, street.z, street.range, window.poseTime??12.25,",
      );
    assert(code.includes("poseTime"));
    await route.fulfill({ response, body: code });
  });
  await page.goto(server.resolvedUrls.local[0] + "?station=day&view=stairs");
  await page.waitForTimeout(4300);
  assert.deepEqual(errors, []);
  assert.equal(fallbacks.length, fallback ? 2 : 0);
  if (!fallback)
    assert(
      await page.evaluate(() =>
        ["/commuters.webp", "/outerwear.webp"].every((path) =>
          performance
            .getEntriesByType("resource")
            .some((r) => r.name.endsWith(path) && r.decodedBodySize > 0),
        ),
      ),
    );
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
        window.poseTime = t;
      }, time);
      await page.waitForTimeout(270);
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
