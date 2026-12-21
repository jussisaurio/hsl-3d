import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
import { rideFor } from "../domain/replay.js";

const functional = process.argv.includes("--functional");
const seat = process.argv.includes("--seat");
const driver = seat || process.argv.includes("--driver");
const front = driver || process.argv.includes("--front");
const fallback = driver && process.argv.includes("--fallback");
const compact = process.argv.includes("--compact");
const shot =
  (seat
    ? "/tmp/seat-"
    : driver
      ? fallback
        ? "/tmp/fallback-driver-"
        : "/tmp/driver-"
      : front
        ? "/tmp/front-"
        : "/tmp/ride-") + (compact ? "mobile-" : "");
const server = await preview({ preview: { port: 4192 } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const [mode, light, line] of [
    ["tram", "night", "12"],
    ["bus", "day", "67"],
  ]) {
    const ride = rideFor(mode, line);
    assert(ride, "Missing recorded " + mode + " " + line);
    const page = await browser.newPage({
      viewport: compact
        ? { width: 390, height: 844 }
        : { width: 1440, height: 900 },
    });
    if (compact) {
      const session = await page.context().newCDPSession(page);
      await session.send("Emulation.setHardwareConcurrencyOverride", {
        hardwareConcurrency: 4,
      });
    }
    const checkProbe = compact && driver && !seat;
    if (checkProbe)
      await page.addInitScript(() => {
        window.streetCaptures = 0;
        const gl = WebGL2RenderingContext.prototype;
        const viewport = gl.viewport;
        gl.viewport = function (x, y, w, h) {
          if (w === 96 && h === 96) window.streetCaptures++;
          return viewport.call(this, x, y, w, h);
        };
      });
    const errors = [];
    let lightMaps = 0,
      lightFallback = false;
    let portraits = 0,
      failed = false;
    if (driver) {
      if (fallback) await page.route("**/*-irradiance.bin", (r) => r.abort());
      if (fallback) await page.route("**/commuters.webp", (r) => r.abort());
      page.on("response", (r) => {
        if (r.url().endsWith("/" + mode + "-irradiance.bin") && r.ok())
          lightMaps++;
        if (r.url().endsWith("/commuters.webp") && r.ok()) portraits++;
      });
      page.on("console", (m) => {
        if (m.text().includes("Using ambient cab lighting " + mode))
          lightFallback = true;
        if (
          m
            .text()
            .includes("procedural pedestrian material for /commuters.webp")
        )
          failed = true;
      });
    }
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("websocket", (ws) => {
      if (ws.url().includes("mqtt.hsl.fi"))
        errors.push("Live feed during replay");
    });
    page.on("console", (m) => {
      if (
        /Cabin detail unavailable|Night ground detail unavailable|Shader Error|WebGL: INVALID|GL_INVALID/.test(
          m.text(),
        )
      )
        errors.push(m.text());
    });
    await page.goto(
      server.resolvedUrls.local[0] +
        "?ride=" +
        mode +
        "&line=" + encodeURIComponent(ride.line) +
        "&light=" +
        light +
        (seat
          ? "&view=seat"
          : driver
            ? "&view=driver"
            : front
              ? "&view=front"
              : ""),
    );
    const tracking = seat ? "#seat" : driver ? "#cab" : "#alongside";
    await page.waitForSelector(tracking + '[aria-pressed="true"]');
    await page.waitForTimeout(4600);
    if (checkProbe) {
      const captures = await page.evaluate(() => window.streetCaptures);
      console.log(mode, "compact reflection viewports", captures);
      assert(captures >= 4);
    }
    if (seat && compact) {
      const nav = await page.locator("nav").boundingBox();
      const credits = await page.locator("footer div").boundingBox();
      assert(nav.y + nav.height <= credits.y, "Filters overlap credits");
    }
    assert.equal(await page.locator("#status").textContent(), "Replay");
    assert.equal(await page.locator("#line").getAttribute("data-id"), ride.id);
    assert.ok((await page.locator("#line").textContent()).includes(line));
    assert.equal(
      await page.locator("body.day").count(),
      light === "day" ? 1 : 0,
    );
    await page.screenshot({ path: shot + mode + ".jpg", quality: 96 });
    if (!functional) console.log(
      mode,
      await page.evaluate(async () => {
        const t = [];
        for (let i = 0; i < 241; i++)
          t.push(await new Promise(requestAnimationFrame));
        const dt = t
          .slice(1)
          .map((v, i) => v - t[i])
          .sort((a, b) => a - b);
        return {
          fps: 240000 / (t.at(-1) - t[0]),
          p95: dt[228],
          max: dt.at(-1),
          counts: document.querySelector("nav").innerText,
        };
      }),
    );
    await page.screenshot({
      path: shot + mode + "-moving.jpg",
      quality: 96,
    });
    if (front) {
      if (functional) {
        await page.click("#lighting");
        assert.equal(await page.locator("body.day").count(), light === "day" ? 0 : 1);
      } else console.log(
        mode,
        "lighting switch",
        await page.evaluate(async () => {
          const t = [];
          for (let i = 0; i < 91; i++) {
            t.push(await new Promise(requestAnimationFrame));
            if (i === 0) document.querySelector("#lighting").click();
          }
          const dt = t.slice(1).map((v, i) => v - t[i]);
          return {
            fps: 90000 / (t.at(-1) - t[0]),
            max: Math.max(...dt),
            slowFrames: dt.map((ms, i) => [i, ms]).filter(([, ms]) => ms > 24),
          };
        }),
      );
      await page.screenshot({
        path: shot + mode + "-alternate.jpg",
        quality: 96,
      });
    }
    await page.click("#chase");
    assert.equal(
      await page.locator("#chase").getAttribute("aria-pressed"),
      "true",
    );
    await page.click(tracking);
    assert.equal(
      await page.locator(tracking).getAttribute("aria-pressed"),
      "true",
    );
    assert.deepEqual(errors, []);
    if (driver) {
      if (seat) await page.click("#operator");
      // Camera controls update immediately, the live speed line on the next frame.
      await page
        .locator("#info p")
        .filter({ hasText: "Simulated driver" })
        .waitFor({ timeout: 2000 });
      assert.equal(
        await page.locator("#alongside").getAttribute("aria-pressed"),
        "false",
      );
      await page.click(tracking);
      assert.equal(
        await page.locator(tracking).getAttribute("aria-pressed"),
        "false",
      );
      assert.equal(portraits, fallback ? 0 : 1);
      assert.equal(failed, fallback);
      assert.equal(lightMaps, fallback ? 0 : 1);
      assert.equal(lightFallback, fallback);
      if (seat) {
        assert.equal(await page.locator("body.seated").count(), 0);
        await page.click("#cab");
        await page.click("#seat");
        assert.equal(await page.locator("body.seated").count(), 1);
        assert.equal(
          await page.locator("#cab").getAttribute("aria-pressed"),
          "false",
        );
        await page.click("#home");
        assert.equal(await page.locator("body.seated").count(), 0);
      }
    }

    await page.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
