import { chromium } from "playwright";
import { preview } from "vite";
import { readFile, readdir } from "node:fs/promises";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";

const dir = "dist-pages";
const manifest = (await readdir(dir + "/assets")).find((p) =>
  p.startsWith("data-"),
);
const table = (await import("../" + dir + "/assets/" + manifest)).default;
assert(
  !Object.keys(table).some(
    (k) => k.startsWith("/ortho/pages/") || /^\/ortho\/\d/.test(k),
  ),
);
const index = await readFile(dir + "/" + table["/ground.pack"]);
const ground = JSON.parse(gunzipSync(index));
assert.equal(Object.keys(ground).length, 368);
assert(index.length < 8000);
const outer = {};
const packs = ["/west-ground.pack", "/east-ground.pack"].map(
  (path) => table[path],
);
for (const filename of packs) {
  const bytes = await readFile(dir + "/" + filename);
  assert(bytes.length < 8000);
  const entries = JSON.parse(gunzipSync(bytes));
  for (const path in entries) {
    assert(!table[path] && !ground[path] && !outer[path]);
    outer[path] = entries[path];
  }
}
assert.equal(Object.keys(outer).length, 33 * 17);
const outerNames = new Map(Object.entries(outer).map(([k, v]) => [v, k]));
for (const value of new Set([...Object.values(ground), ...outerNames.keys()])) {
  const bytes = await readFile(dir + "/" + value);
  assert.equal(
    value,
    "data/" +
      createHash("sha256").update(bytes).digest("hex").slice(0, 24) +
      ".webp",
  );
}
const site = await preview({
  configFile: false,
  base: "/hsl-3d/",
  build: { outDir: dir },
  preview: { host: "127.0.0.1", port: 4198 },
});
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const compact of [false, true]) {
    const page = await browser.newPage({
      viewport: compact
        ? { width: 390, height: 844 }
        : { width: 1440, height: 900 },
      hasTouch: compact,
      serviceWorkers: "block",
    });
    const errors = [],
      seen = [],
      extra = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (
        /Shader Error|INVALID_|unavailable|GL_INVALID|too many textures|not renderable/i.test(
          m.text(),
        )
      )
        errors.push(m.text().slice(0, 500));
    });
    page.on("response", (r) => {
      const key = new URL(r.url()).pathname.slice("/hsl-3d/".length);
      if (!r.ok() && r.status() >= 400) errors.push([key, r.status()]);
      if (packs.includes(key) || outerNames.has(key))
        extra.push(outerNames.get(key) ?? key);
      if (Object.values(ground).includes(key)) seen.push(key);
    });
    await page.addInitScript(() => {
      window.__HSL_REPLAY__ = true;
      window.pagesLoaded = [];
      const p = WebGL2RenderingContext.prototype,
        upload = p.texSubImage3D;
      const tables = new WeakSet(),
        locate = p.getUniformLocation,
        write = p.uniformMatrix4fv;
      window.maps = new Set();
      p.getUniformLocation = function (program, name) {
        const location = locate.call(this, program, name);
        if (name === "pageTable" && location) tables.add(location);
        return location;
      };
      p.uniformMatrix4fv = function (location, transpose, data, ...args) {
        if (tables.has(location)) window.maps.add([...data].join());
        return write.call(this, location, transpose, data, ...args);
      };
      p.texSubImage3D = function (...args) {
        const bitmap = args.at(-1);
        if (
          bitmap instanceof ImageBitmap &&
          [528, 792, 1056].includes(bitmap.width) &&
          bitmap.height === bitmap.width
        ) {
          window.pagesLoaded.push([
            bitmap.width,
            Math.round(performance.now()),
          ]);
          window.arrayGL = this;
          window.arrayTexture = this.getParameter(
            this.TEXTURE_BINDING_2D_ARRAY,
          );
        }
        return upload.apply(this, args);
      };
    });
    await page.goto(site.resolvedUrls.local[0] + "?station=day&view=forecourt");
    await page.waitForTimeout(8000);
    // The portrait forecourt camera faces east. The western sheet can
    // be completely culled, so look west too before checking both tables.
    // Orbit around the original focus to keep the same four resident pages.
    if (compact) {
      console.log(
        "Initial shader tables",
        await page.evaluate(() => [...window.maps]),
      );
      await page.keyboard.down("ArrowLeft");
      await page.waitForTimeout(1570);
      await page.keyboard.up("ArrowLeft");
      await page.waitForTimeout(300);
      console.log("After turn", await page.evaluate(() => [...window.maps]));
    }
    const uploads = await page.evaluate(() => window.pagesLoaded);
    let bytes = 0;
    for (const k of seen) bytes += (await readFile(dir + "/" + k)).length;
    console.log({
      compact,
      seen: seen.map((k) => Object.keys(ground).find((p) => ground[p] === k)),
      bytes,
      uploads,
      errors: errors.slice(0, 3),
    });
    assert.deepEqual(errors, []);
    assert.equal(uploads.length, 4);
    assert.equal(seen.length, 4);
    assert(uploads.every(([width]) => width === (compact ? 528 : 1056)));
    assert(bytes < 1100000);
    const result = await page.evaluate(() => {
      const gl = window.arrayGL;
      const previous = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING);
      const target = gl.createFramebuffer();
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, target);
      const values = [];
      for (let layer = 0; layer < 4; layer++) {
        gl.framebufferTextureLayer(
          gl.READ_FRAMEBUFFER,
          gl.COLOR_ATTACHMENT0,
          window.arrayTexture,
          2,
          layer,
        );
        if (
          gl.checkFramebufferStatus(gl.READ_FRAMEBUFFER) !==
          gl.FRAMEBUFFER_COMPLETE
        )
          throw Error("Incomplete array layer");
        const n = window.pagesLoaded[0][0] / 4,
          data = new Uint8Array(n * n * 4);
        gl.readPixels(0, 0, n, n, gl.RGBA, gl.UNSIGNED_BYTE, data);
        values.push(data.reduce((a, b) => a + b, 0) / data.length);
      }
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, previous);
      gl.deleteFramebuffer(target);
      return { tables: [...window.maps], values };
    });
    console.log("GPU mip averages", result.values);
    assert(result.values.every((n) => n > 20 && n < 245));
    assert.equal(new Set(result.values).size, 4);
    for (const entries of [
      [
        [11, 4],
        [15, 2],
      ],
      [
        [8, 3],
        [12, 1],
      ],
    ]) {
      const mapping = new Array(16).fill(0);
      for (const [index, layer] of entries) mapping[index] = layer;
      assert(
        result.tables.includes(mapping.join()),
        "Missing shader page table " + mapping,
      );
    }
    assert.deepEqual(extra, []);
    await page.goto(site.resolvedUrls.local[0] + "?district=day&view=wood");
    await page.waitForFunction(() => window.pagesLoaded.length >= 4, null, {
      timeout: 15000,
    });
    console.log("Kumpula", extra);
    assert.deepEqual(errors, []);
    assert(extra.includes(packs[1]));
    assert(extra.includes("/ortho/low/9327-4739.webp"));
    assert.deepEqual(
      extra.filter((p) => p.startsWith("/ortho/pages/")).sort(),
      [2, 3, 6, 7].map((i) => "/ortho/pages/9327-4739-" + i + ".webp"),
    );
    await page.close();
  }
} finally {
  await browser.close();
  site.httpServer.close();
}
