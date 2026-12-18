import { chromium } from "playwright";
import { preview } from "vite";
import { readdir, readFile } from "node:fs/promises";
import { detailIndex, isDetail } from "../detail-index.js";
import { gzipSync, gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
const dir = "dist-pages";
const manifest = (await readdir(dir + "/assets")).find((f) =>
  f.startsWith("data-"),
);
const files = (await import("../" + dir + "/assets/" + manifest)).default;
const packed = await readFile(dir + "/" + files[detailIndex]);
const table = JSON.parse(gunzipSync(packed));
assert(gzipSync(await readFile(dir + "/assets/" + manifest)).length < 24500);
assert(packed.length < 32500);
assert(!Object.keys(files).some(isDetail));
const all = new Set(Object.keys(table));
for (const [name, url] of Object.entries(table)) {
  if (!/^\/city\/walls\/\d+-\d+\.json$/.test(name)) continue;
  const {photos} = JSON.parse(gunzipSync(await readFile(dir + "/" + url)));
  for (const photo of Object.keys(photos)) all.add(photo);
}
assert(all.size >= 1686 && [...all].every(isDetail));
Object.assign(files, table);
const printBytes = (await readFile(dir + "/" + files["/kirjatalo.webp"])).length;
const site = await preview({
  configFile: false,
  base: "/hsl-3d/",
  build: { outDir: dir },
  preview: { host: "127.0.0.1", port: 4196 },
});
const url = site.resolvedUrls.local[0];
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    serviceWorkers: "block",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.url().startsWith(url) && r.status() >= 400)
      errors.push([r.status(), r.url()]);
  });
  const fallback = process.argv.includes("--fallback");
  await page.addInitScript(({printBytes,fallback}) => {
    // Follow this specific bitmap from the decode worker through WebGL.
    const post = Worker.prototype.postMessage;
    let print;
    Worker.prototype.postMessage = function (message, ...args) {
      if (message?.page?.key === "17-74617-37940") {
        window.bookshopSent = true;
        if (fallback) throw new DOMException("Test local mesh decode", "DataCloneError");
        this.addEventListener("message", ({data}) => {
          if (data.id === message.id) {
            window.openArcade = data.mesh?.bookshop;
            window.detailLayout = [message.page.flat, !!data.mesh?.indices];
          }
        });
      }
      if (message?.source instanceof Blob && message.source.size === printBytes) {
        this.addEventListener("message", ({data}) => {
          if (data.id === message.id) print = data.image;
        });
      }
      return post.call(this, message, ...args);
    };
    const gl = WebGL2RenderingContext.prototype;
    for (const key of ["texImage2D", "texSubImage2D"]) {
      const upload = gl[key];
      gl[key] = function (...args) {
        const result = upload.apply(this, args);
        if (print && args.at(-1) === print) window.printUploaded = performance.now();
        return result;
      };
    }
    globalThis.__HSL_REPLAY__ = true;
    performance.setResourceTimingBufferSize(2000);
  }, {printBytes,fallback});
  const session = await page.context().newCDPSession(page);
  await session.send("Network.enable");
  await session.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 80,
    downloadThroughput: 3500000,
    uploadThroughput: 500000,
  });
  const names = [
    "/detail-index.pack",
    "/city/detail/index.json",
    "/city/detail/17-74617-37940.bin",
    "/city/detail/17-74617-37940.webp",
    "/kirjatalo.webp",
  ];
  await page.goto(url + "?esplanadi=night&view=kirjatalo", {
    waitUntil: "domcontentloaded",
  });
  await page.waitForFunction(
    () => window.printUploaded,
    null,
    { timeout: 45000 },
  );
  assert(await page.evaluate(() => window.bookshopSent));
  if (!fallback) {
    assert(await page.evaluate(() => window.openArcade));
    const [requested, indexed] = await page.evaluate(() => window.detailLayout);
    assert.equal(indexed, requested);
    console.log("Indexed bookshop", indexed);
  }
  console.log("Bookshop texture upload", await page.evaluate(() => window.printUploaded));
  const rows = await page.evaluate(
    (paths) =>
      paths.map((p) =>
        performance
          .getEntriesByName(p)
          .map((e) => [
            Math.round(e.startTime),
            Math.round(e.responseEnd),
            e.transferSize,
          ]),
      ),
    names.map((n) => url + files[n]),
  );
  console.log(Object.fromEntries(names.map((n, i) => [n, rows[i].flat()])));
  console.log(errors.slice(0, 5));
  assert.deepEqual(errors, []);
  for (let i = 0; i < names.length; i++)
    assert.equal(rows[i].length, 1, names[i]);
  assert(rows[0][0][0] < rows[1][0][1], "Detail index started late");
  assert(rows[4][0][0] < rows[3][0][1], "Bookshop print started late");
} finally {
  await browser.close();
  await site.close();
}
