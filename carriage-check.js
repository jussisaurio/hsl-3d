import { closeModel } from "./vehicle-model.js";
import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const fallback = process.argv.includes("--fallback");
const compact = process.argv.includes("--compact"),
  dev = process.argv.includes("--dev");
const server = dev ? null : await preview({ preview: { port: 4197 } });
const root = server?.resolvedUrls.local[0] ?? "http://localhost:5173/";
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
  if (fallback) await page.route("**/carriage-light.bin", (r) => r.abort());
  await page.addInitScript(
    (counts) => {
      const gl = WebGL2RenderingContext.prototype,
        draw = gl.drawArraysInstanced;
      window.coachPasses = [0, 0];
      window.baked = false;
      const ctx = CanvasRenderingContext2D.prototype;
      const write = ctx.fillText;
      ctx.fillText = function (label) {
        if (
          this.canvas.width === 512 &&
          this.canvas.height === 768 &&
          /^\d+ km\/h$/.test(label)
        )
          window.screenSpeed = label;
        return write.apply(this, arguments);
      };
      const location = gl.getUniformLocation,
        uniform = gl.uniform1i;
      const flags = new WeakSet();
      gl.getUniformLocation = function (program, name) {
        const result = location.apply(this, arguments);
        if (name === "litCarriage" && result) flags.add(result);
        return result;
      };
      gl.uniform1i = function (loc, value) {
        if (flags.has(loc) && value) window.baked = true;
        return uniform.apply(this, arguments);
      };
      gl.drawArraysInstanced = function (...args) {
        const index = counts.indexOf(args[2]);
        if (index >= 0 && args[3] > 0) window.coachPasses[index]++;
        return draw.apply(this, args);
      };
    },
    closeModel("train").map((g) => g.attributes.position.count),
  );
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|Cabin detail unavailable|GL_INVALID|Tile unavailable|VALIDATE_STATUS/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 200));
  });
  for (const view of fallback || process.argv.includes("--aisle")
    ? ["seat"]
    : process.argv.includes("--baseline")
      ? ["side"]
      : ["seat", "window", "side"]) {
    await page.goto(root + "?ride=train&light=day&view=" + view);
    await page.waitForTimeout(3800);
    const side = page.locator(
      view === "side" ? "#alongside" : view === "window" ? "#cab" : "#seat",
    );
    assert.deepEqual(errors, []);
    if (!fallback)
      await page.waitForFunction(() => window.baked, null, { timeout: 8000 });
    assert.equal(await side.getAttribute("aria-pressed"), "true");
    for (const light of view === "seat"
      ? ["day", "night", "curve"]
      : ["day", "night"]) {
      if (light !== "day") await page.click("#lighting");
      await page.waitForTimeout(light === "curve" ? 8900 : 700);
      assert.ok(
        await page.evaluate(
          () =>
            !!window.screenSpeed &&
            document
              .querySelector("p")
              .textContent.startsWith(window.screenSpeed + " "),
        ),
        "passenger LCD speed differs from HUD",
      );
      await page.screenshot({
        path:
          "/tmp/" +
          (fallback ? "fallback-" : compact ? "compact-" : "") +
          view +
          "-carriage-" +
          light +
          ".jpg",
        quality: 96,
      });
      console.log(
        light,
        await page.locator("#fps").textContent(),
        await page.locator("#line").textContent(),
      );
    }
    assert.equal(await page.evaluate(() => window.baked), !fallback);
    assert.ok(
      await page.evaluate(() => window.coachPasses.every((n) => n > 5)),
      "carriage and glass must both render",
    );
    assert.ok(
      await page.evaluate(
        () =>
          document.querySelector("#seat").getBoundingClientRect().right <
          document.querySelector("#cab").getBoundingClientRect().left,
      ),
    );
    await side.click();
    assert.equal(
      await side.textContent(),
      view === "side" ? "Roof" : view === "window" ? "Window" : "Seat",
    );
    await page.click("#chase");
    assert.equal(
      await page.locator("#chase").getAttribute("aria-pressed"),
      "true",
    );
    await side.click();
    assert.equal(await side.getAttribute("aria-pressed"), "true");
    await page.click("#home");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server?.httpServer.close();
}
