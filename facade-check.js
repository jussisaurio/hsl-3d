import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({
  preview: { port: 4186, host: "127.0.0.1" },
});

const browser = await chromium.launch({ channel: "chrome" });
const prefix = process.argv[2] || "facade";
const compact = process.argv.includes("--compact");
try {
  const page = await browser.newPage({
    viewport: compact
      ? { width: 390, height: 844 }
      : { width: 1400, height: 900 },
  });
  if (compact) {
    const c = await page.context().newCDPSession(page);
    await c.send("Emulation.setHardwareConcurrencyOverride", {
      hardwareConcurrency: 4,
    });
    await c.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  }
  await page.addInitScript(() => {
    window.openingDraws = 0;
    const gl = WebGL2RenderingContext.prototype,
      draw = gl.drawElementsInstanced;
    gl.drawElementsInstanced = function (...args) {
      if (args[1] === 84 && args[4] > 100) window.openingDraws++;
      return draw.apply(this, args);
    };
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|Tile unavailable|Using base municipal detail|Base municipal imagery only|Window details unavailable|Native wall unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 600));
  });
  await page.routeWebSocket("wss://mqtt.hsl.fi/**", (socket) => socket.close());
  await page.goto(server.resolvedUrls.local[0] + "?esplanadi=day&view=north");
  for (const name of ["north", "oblique", "west", "south", "park", "east"]) {
    if (name !== "north") {
      await page.click("#search");
      await page.fill("input", "Esplanadi · " + name);
      await page.locator(".place").first().click({ timeout: 4000 });
    }
    await page.waitForTimeout(name === "north" ? 5000 : 1850);
    for (const light of ["day", "night"]) {
      await page.screenshot({
        path: "/tmp/" + prefix + "-" + name + "-" + light + ".jpg",
        quality: 96,
      });
      console.log(name, light, await page.locator("#fps").innerText());
      await page.click("#lighting");
      await page.waitForTimeout(740);
    }
    if (name === "west") {
      const stats = await page.evaluate(async () => {
        const times = [],
          initial = window.openingDraws;
        const target = document.querySelector("#overlay");
        for (let i = 0; i < 121; i++) {
          times.push(await new Promise(requestAnimationFrame));
          target.dispatchEvent(
            new WheelEvent("wheel", {
              altKey: true,
              deltaX: i < 60 ? 1 : -1,
              bubbles: true,
              cancelable: true,
            }),
          );
        }
        const intervals = times
          .slice(1)
          .map((t, i) => t - times[i])
          .sort((a, b) => a - b);
        return {
          fps: 120000 / (times[120] - times[0]),
          p95: intervals[113],
          max: intervals.at(-1),
          draws: window.openingDraws - initial,
        };
      });
      console.log("Moving", stats);
      assert(stats.draws > 0);
    }
    assert.deepEqual(errors, []);
  }
  const pages = await page.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .filter((r) => r.name.includes("/city/") && r.name.endsWith(".webp"))
      .map((r) => r.name.split("/city/")[1]),
  );
  assert(pages.some((path) => path.startsWith("walls/")));
  console.log(pages);
} finally {
  await browser.close();
  server.httpServer.close();
}
