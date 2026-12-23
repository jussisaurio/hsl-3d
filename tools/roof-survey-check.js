import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const compact = process.argv.includes("--compact"),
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
  const walls = new Set();
  page.on("response", (r) => {
    if (
      r.ok() &&
      /\/(?:city|ortho)\/(?:detail\/|low\/)?932[5-9]-4744/.test(r.url())
    )
      south.add(new URL(r.url()).pathname);
    if (r.url().includes("/city/walls/") && r.url().endsWith(".webp") && r.ok())
      walls.add(r.url());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|feedback loop|GL_INVALID|Tile unavailable|Window details unavailable/i.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 800));
  });
  await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
  const root = server?.resolvedUrls.local[0] ?? "http://localhost:5173/";
  const views = process.argv.slice(2).filter((s) => !s.startsWith("--"));
  for (const name of views.length ? views : ["rooftops", "solar", "evening"]) {
    const prefix =
      "/tmp/" +
      (compact ? "mobile-" : "") +
      "roof-" +
      name +
      "-";
    const ground = ["arrivals", "lounge", "span", "berth", "gate"].includes(
      name,
    );
    south.clear();
    walls.clear();
    await page.goto(
      root + "?district=day&view=" + name,
    );
    await page.waitForTimeout(4700);
    assert.deepEqual(errors, []);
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
      };
    });
    console.log(
      name,
      stats,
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
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
  server?.httpServer.close();
}
