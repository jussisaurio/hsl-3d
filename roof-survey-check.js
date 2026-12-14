import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const compact = process.argv.includes("--compact"),
  baseline = process.argv.includes("--before"),
  dev = process.argv.includes("--dev");
const server = dev ? null : await preview({ preview: { port: 4184 } });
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
  const south = new Set();
  const photos = new Set(),
    walls = new Set();
  page.on("response", (r) => {
    if (
      r.ok() &&
      /\/(?:city|ortho)\/(?:detail\/|low\/)?932[5-9]-4744/.test(r.url())
    )
      south.add(new URL(r.url()).pathname);
    if (r.url().includes("/city/walls/") && r.url().endsWith(".webp") && r.ok())
      walls.add(r.url());
    if (/\/roofs\/survey\/.*\.webp/.test(r.url()) && r.ok())
      photos.add(r.url());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|feedback loop|GL_INVALID|Tile unavailable|Window details unavailable|Roof survey unavailable/i.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 800));
  });
  await page.routeWebSocket("wss://mqtt.hsl.fi/**", (socket) => socket.close());
  await page.addInitScript(() => {
    window.roofUploads = 0;
    const gl = WebGL2RenderingContext.prototype;
    const get = gl.getUniformLocation,
      write = gl.uniform4fv;
    const locs = new WeakSet();
    gl.getUniformLocation = function (p, name) {
      const loc = get.call(this, p, name);
      if (loc && name.startsWith("roofArea")) locs.add(loc);
      return loc;
    };
    gl.uniform4fv = function (loc, value, ...args) {
      if (locs.has(loc)) {
        let count = 0;
        for (let i = 0; i < value.length; i += 4) if (value[i] < 1e5) count++;
        window.roofUploads = Math.max(window.roofUploads, count);
        if (location.search.includes("hideRoof"))
          return write.call(
            this,
            loc,
            new Float32Array(value.length).fill(1e6),
            ...args,
          );
      }
      return write.call(this, loc, value, ...args);
    };
  });
  const root = server?.resolvedUrls.local[0] ?? "http://localhost:5173/";
  const views = process.argv.slice(2).filter((s) => !s.startsWith("--"));
  for (const name of views.length ? views : ["rooftops", "solar", "evening"]) {
    const prefix =
      "/tmp/" +
      (compact ? "mobile-" : "") +
      (baseline ? "before-" : "") +
      "roof-" +
      name +
      "-";
    const ground = ["arrivals", "lounge", "span", "berth", "gate"].includes(
      name,
    );
    south.clear();
    photos.clear();
    walls.clear();
    await page.goto(
      root + "?district=day&view=" + name + (baseline ? "&hideRoof" : ""),
    );
    await page.waitForTimeout(4700);
    if (!ground && !photos.size) {
      console.log(
        "Scene requests",
        [...south],
        await page.locator("body").innerText(),
      );
      await page.screenshot({ path: prefix + "diagnostic.jpg" });
    }
    assert.deepEqual(errors, []);
    if (!baseline && !ground)
      await page.waitForFunction(() => window.roofUploads > 0, null, {
        timeout: 6000,
      });
    for (const light of ["day", "night"]) {
      await page.waitForTimeout(750);
      await page.screenshot({ path: prefix + light + ".jpg", quality: 96 });
      if (light === "day") await page.click("#lighting");
    }
    const stats = await page.evaluate(async () => {
      const t = [],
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
        uploads: window.roofUploads,
      };
    });
    console.log(
      name,
      stats,
      photos.size,
      "survey pages",
      walls.size,
      "wall groups",
    );
    const island = ["church", "beacon", "landing", "berth", "gate"].includes(
      name,
    );
    if (ground || island || ["port", "terminal", "islands"].includes(name)) {
      const key = island
        ? "9329-4744"
        : ["span", "islands"].includes(name)
          ? "9328-4744"
          : "9325-4744";
      assert(south.has("/city/" + key + "-0.bin"), name);
      assert(
        [...south].some((s) => s.includes("/ortho/") && s.includes(key)),
        name,
      );
      if (ground || island)
        assert(
          [...south].some(
            (s) =>
              s.includes("/city/detail/" + key + "-") && s.endsWith(".bin"),
          ),
          name,
        );
    }
    if (!baseline && !ground)
      assert(photos.size > 0, name + " needs roof images");
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
  server?.httpServer.close();
}
