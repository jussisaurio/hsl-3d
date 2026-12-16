import assert from "node:assert/strict";
import { readFileSync as read, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { preview } from "vite";
import { chromium } from "playwright";
import { compactIndex, detailIndex } from "../detail-index.js";
import pages from "../roof-pages.json" with { type: "json" };

const dir = "dist-pages/";
const file = readdirSync(dir + "assets").find((s) => s.startsWith("data-"));
const files = (await import("../" + dir + "assets/" + file)).default;
const [desktop, compact] = [detailIndex, compactIndex].map((key) => {
  const data = read(dir + files[key]);
  assert(data.length < 32500);
  return JSON.parse(gunzipSync(data));
});
assert.deepEqual(Object.keys(compact), Object.keys(desktop));
for (const path in desktop)
  if (!path.startsWith("/roofs/survey/"))
    assert.equal(compact[path], desktop[path]);
let before = 0,
  after = 0;
const pairs = pages.map((key) => {
  const path = "/roofs/survey/" + key + ".webp";
  const urls = [desktop[path], compact[path]];
  const [big, small] = urls.map((url) => {
    const data = read(dir + url);
    assert.equal(
      url,
      "data/" +
        createHash("sha256").update(data).digest("hex").slice(0, 24) +
        ".webp",
    );
    return data;
  });
  assert(big.equals(read("public" + path)));
  assert(small.length <= big.length);
  before += big.length;
  after += small.length;
  return urls;
});
console.log(
  "Roof bytes",
  before,
  after,
  "reduced pages",
  pairs.filter(([a, b]) => a !== b).length,
);
assert(after < before * 0.65);
const server = await preview({
  configFile: false,
  base: "/hsl-3d/",
  build: { outDir: dir },
  preview: { host: "127.0.0.1", port: 4198 },
});
const root = server.resolvedUrls.local[0];
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  if (process.argv.includes("--images")) {
    const page = await browser.newPage();
    await page.goto(root + "credits.html");
    const results = await page.evaluate(async (pairs) => {
      const c = new OffscreenCanvas(1024, 1024).getContext("2d", {
        willReadFrequently: true,
      });
      const scores = [];
      for (const pair of pairs) {
        if (pair[0] === pair[1]) continue;
        const data = [];
        for (const url of pair) {
          const blob = await (await fetch(url)).blob();
          const bitmap = await createImageBitmap(blob, {
            resizeWidth: 1024,
            resizeQuality: "high",
            premultiplyAlpha: "none",
          });
          c.clearRect(0, 0, 1024, 1024);
          c.drawImage(bitmap, 0, 0);
          bitmap.close();
          data.push(c.getImageData(0, 0, 1024, 1024).data);
        }
        const [a, b] = data;
        let err = 0,
          alpha = 0,
          weight = 0;
        for (let i = 0; i < a.length; i += 4) {
          const w = a[i + 3] / 255;
          weight += w;
          alpha += Math.abs(a[i + 3] - b[i + 3]);
          for (let k = i; k < i + 3; k++) err += w * Math.abs(a[k] - b[k]);
        }
        scores.push([err, weight, alpha]);
      }
      return scores;
    }, pairs);
    const total = (i) => results.reduce((sum, row) => sum + row[i], 0);
    const rgb = total(0) / (3 * total(1)),
      alpha = total(2) / (1024 * 1024 * results.length);
    console.log("Alpha-weighted RGB MAE", rgb, "alpha MAE", alpha);
    assert(rgb < 4 && alpha < 1);
    await page.close();
  }
  for (const small of [true, false]) {
    const page = await browser.newPage({
      viewport: small
        ? { width: 390, height: 844 }
        : { width: 1400, height: 900 },
      serviceWorkers: "block",
    });
    await page.addInitScript(
      (cores) => {
        globalThis.__HSL_REPLAY__ = true;
        Object.defineProperty(navigator, "hardwareConcurrency", {
          value: cores,
        });
      },
      small ? 4 : 8,
    );
    const requests = new Set(),
      errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.ok()) requests.add(r.url().slice(root.length));
    });
    await page.goto(root + "?district=day&view=rooftops");
    await page.waitForTimeout(6500);
    assert.deepEqual(errors, []);
    assert(requests.has(files[small ? compactIndex : detailIndex]));
    assert(!requests.has(files[small ? detailIndex : compactIndex]));
    const hits = pairs.filter(
      ([a, b]) => a !== b && requests.has(small ? b : a),
    );
    assert(!pairs.some(([a, b]) => a !== b && requests.has(small ? a : b)));
    assert(hits.length > 0);
    console.log(
      small ? "Compact" : "Desktop",
      hits.length,
      "roofs",
      [0, 1].map((i) => hits.reduce((s, p) => s + read(dir + p[i]).length, 0)),
    );
    await page.close();
  }
} finally {
  await browser?.close();
  server.httpServer.close();
}
