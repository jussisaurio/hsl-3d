import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { gunzipSync } from "node:zlib";
import { openReplay } from "../replay-codec.js";

const dir = "dist-pages";
const manifest = (await readdir(dir + "/assets")).find(path => path.startsWith("data-"));
const files = (await import("../" + dir + "/assets/" + manifest)).default;
assert(!files["/replay.json"]);
const expected = new Map(), actual = new Map();
function insert(map, row) {
  if (!map.has(row[2])) map.set(row[2], []);
  map.get(row[2]).push(row);
}
for (const row of JSON.parse(await readFile("public/replay.json"))) insert(expected, row);
let total = 0;
for (const key of ["/replay-start.pack","/replay.pack"]) {
  const blob = await readFile(dir + "/" + files[key]);
  total += blob.length;
  const stream = openReplay(Uint8Array.from(gunzipSync(blob)).buffer);
  if (key === "/replay-start.pack") {
    assert(blob.length < 28000);
    assert.equal(stream.metadata.hours.length, 2);
  }
  stream.read((...row) => insert(actual, row));
}
assert.deepEqual([...actual], [...expected]);
assert(total < 150000, "Replay payload budget exceeded");
console.log("Verified Pages recording", total, "bytes");

const live = process.argv.includes("--live");
const server = !live && await preview({configFile:false, base:"/hsl-3d/",build:{outDir:dir},
  preview:{host:"127.0.0.1",port:4198}});
const url = live ? "https://jussisaurio.github.io/hsl-3d/" : server.resolvedUrls.local[0];
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: {width:390,height:844}, hasTouch:true, isMobile:true });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  for (const [mode, id] of [["bus","6-1082"],["tram","40-422"],["tram&line=12","40-649"],["tram&line=11","40-645"],["train","90-1020"]]) {
    await page.goto(url + "?ride=" + mode, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(id => document.querySelector("#line")?.dataset.id === id &&
      performance.getEntriesByName("hsl-replay-ready").length === 1, id);
    const paths = await page.evaluate(() => performance.getEntriesByType("resource").map(r => r.name));
    for (const key of ["/replay-start.pack", "/replay.pack"])
      assert.equal(paths.filter(path => path === url + files[key]).length, 1, key);
    assert.deepEqual(errors, []);
    console.log("Verified direct ride", mode, id);
  }
} finally {
  await browser.close();
  if (server) await server.close();
}
