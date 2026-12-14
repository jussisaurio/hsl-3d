import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const compact = process.argv.includes("--compact"),
  baseline = process.argv.includes("--before");
const server = await preview({ preview: { port: 4191 } });
const browser = await chromium.launch({ channel: "chrome" });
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
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|feedback loop|GL_INVALID|Tile unavailable/i.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 1200));
  });
  await page.routeWebSocket("wss://mqtt.hsl.fi/**", (socket) => socket.close());
  await page.addInitScript(() => {
    performance.setResourceTimingBufferSize(3000);
    const gl = WebGL2RenderingContext.prototype,
      viewport = gl.viewport;
    window.captures = 0;
    for (const key of ["texImage2D", "texSubImage2D"]) {
      const upload = gl[key];
      gl[key] = function (...args) {
        const src = args.at(-1);
        if (
          src?.src?.endsWith("/kirjatalo.webp") &&
          src.width === 2048 &&
          src.height === 1024
        )
          window.bookTexture = true;
        return upload.apply(this, args);
      };
    }
    gl.viewport = function (x, y, w, h) {
      if ((w === 640 && h === 384) || (w === 320 && h === 192))
        window.captures++;
      return viewport.apply(this, arguments);
    };
  });
  for (const [area, view] of process.argv.includes("--books")
    ? ["kirjatalo", "books", "arcade", "bookhouse"].map((v) => ["esplanadi", v])
    : process.argv.includes("--seats")
      ? [
          ["station", "waiting"],
          ["station", "line23"],
          ["station", "map"],
          ["station", "shelter"],
        ]
      : [
          ["station", "glass"],
          ["station", "shelter"],
          ["harbor", "palace"],
          ["esplanadi", "west"],
          ["station", "entrance"],
        ]) {
    const prefix =
      "/tmp/" +
      (compact ? "mobile-" : "") +
      (baseline ? "before-" : "") +
      "mirror-" +
      view +
      "-";
    await page.goto(
      server.resolvedUrls.local[0] + "?" + area + "=day&view=" + view,
    );
    await page.waitForTimeout(4100);
    assert.deepEqual(errors, []);
    for (const light of ["day", "night"]) {
      await page.waitForTimeout(740);
      await page.screenshot({ path: prefix + light + ".jpg", quality: 96 });
      const stats = await page.evaluate(async () => {
        const t = [],
          count = window.captures,
          el = document.querySelector("#overlay");
        for (let i = 0; i < 121; i++) {
          t.push(await new Promise(requestAnimationFrame));
          el.dispatchEvent(
            new WheelEvent("wheel", {
              altKey: true,
              deltaX: i < 60 ? 1 : -1,
              bubbles: true,
              cancelable: true,
            }),
          );
        }
        const elapsed = t
          .slice(1)
          .map((v, i) => v - t[i])
          .sort((a, b) => a - b);
        return {
          fps: +(120000 / (t[120] - t[0])).toFixed(1),
          p95: +elapsed[113].toFixed(1),
          max: +elapsed.at(-1).toFixed(1),
          captures: window.captures - count,
        };
      });
      console.log(view, light, stats);
      if (!baseline && process.argv.includes("--books"))
        assert(
          await page.evaluate(() => window.bookTexture),
          "Bookshop atlas missing",
        );
      if (!baseline && !(compact && view === "palace"))
        assert.ok(stats.captures > 0, view + " missing planar capture");
      if (["shelter", "waiting", "line23", "map"].includes(view)) {
        const loaded = await page.evaluate(() =>
          performance
            .getEntriesByType("resource")
            .map((entry) => new URL(entry.name).pathname),
        );
        assert.ok(
          loaded.includes("/stop-boards.json") &&
            loaded.includes("/stop-map.webp"),
        );
      }
      assert.deepEqual(errors, []);
      await page.click("#lighting");
    }
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
