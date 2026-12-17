import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const daylight = process.argv.includes("--day");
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
  const photos = new Set();
  const retailPages = {
    shopfronts: "17-74620-37941",
    kasarmitori: "17-74619-37942",
  };
  let wallPrefix, prints;
  page.on("response", (r) => {
    if (r.url().endsWith("/city/prints.webp") && r.ok()) prints++;
    if (
      r.url().includes("/city/walls/" + wallPrefix) &&
      r.url().includes(".webp") &&
      r.ok()
    )
      photos.add(r.url());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|feedback loop|GL_INVALID|Tile unavailable|Door details unavailable|Window details unavailable|Native wall unavailable/i.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 800));
  });
  await page.addInitScript(() => {
    globalThis.__HSL_REPLAY__ = true;
  });
  if (baseline)
    await page.route("**/city/openings/**", (r) =>
      r.fulfill({ body: Buffer.alloc(0) }),
    );
  await page.addInitScript(() => {
    const gl = WebGL2RenderingContext.prototype,
      draw = gl.drawElementsInstanced;
    window.panes = window.doors = 0;
    const target = {
      oak: 441,
      "north-wing": 441,
      shopfronts: 24,
      kasarmitori: 27,
    }[new URLSearchParams(location.search).get("view")];
    const checked = new WeakMap();
    gl.drawElementsInstanced = function (...args) {
      if (args[1] === 36 && args[4] === target && !window.doors) {
        const program = this.getParameter(this.CURRENT_PROGRAM);
        if (!checked.has(program))
          checked.set(program, this.getAttribLocation(program, "finish") >= 0);
        if (checked.get(program)) window.doors = target;
      }
      if (args[1] === 84) window.panes = Math.max(args[4], window.panes);
      return draw.apply(this, args);
    };
  });
  const root = server?.resolvedUrls.local[0] ?? "http://localhost:5173/";
  const views = process.argv.slice(2).filter((s) => !s.startsWith("--"));
  for (const name of views.length
    ? views
    : [
        "north-wing",
        "oak",
        "shopfronts",
        "kasarmitori",
        "ruusulankatu",
        "taivallahti",
        "leppasuo",
        "ground-floor",
        "jatkasaari",
        "toolo",
      ]) {
    const prefix =
      "/tmp/" +
      (compact ? "mobile-" : "") +
      (baseline ? "before-" : "") +
      "street-" +
      name +
      "-";
    wallPrefix = retailPages[name] ?? "93";
    photos.clear();
    prints = 0;
    await page.goto(root + "?district=day&view=" + name);
    await page.waitForTimeout(3300);
    assert.deepEqual(errors, []);
    if (!baseline)
      await page.waitForFunction(() => window.panes > 0, null, {
        timeout: 6000,
      });
    for (const light of ["day", "night"]) {
      await page.waitForTimeout(750);
      await page.screenshot({ path: prefix + light + ".jpg", quality: 96 });
      if (light === "day") await page.click("#lighting");
    }
    if (daylight) {
      await page.click("#lighting");
      await page.waitForTimeout(750);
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
        panes: window.panes,
        doorParts: window.doors,
      };
    });
    console.log(name, daylight ? "day" : "night", stats, photos.size, "wall images", prints, "print atlases");
    if (!baseline && retailPages[name]) assert.equal(prints, 1, "missing or duplicate print atlas");
    if (
      !baseline &&
      (name === "oak" || name === "north-wing" || retailPages[name])
    )
      assert(stats.doorParts > 0, "missing entrance geometry");
    if (name !== "north-wing" && name !== "oak")
      assert(photos.size > 0, name + " needs native wall images");
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
  server?.httpServer.close();
}
