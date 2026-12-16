// Run with node --expose-gc tools/harbor-profile.js. Sample JS heap and backing
// stores at generator boundaries, retaining the whole transfer until done.
import { readFile } from "node:fs/promises";
import { harborMeshes } from "../harbor-meshes.js";
import { loadTerrain, heightAt } from "../terrain.js";
import assert from "node:assert/strict";

assert(global.gc, "Run node --expose-gc tools/harbor-profile.js");
const original = globalThis.fetch;
globalThis.fetch = async path => new Response(await readFile("public" + path));
try {
  await loadTerrain();
} finally {
  globalThis.fetch = original;
}
const pages = process.argv.includes("--pages");
const data = JSON.parse(pages
  ? await (await import("../pack-harbor.js")).readPackedHarbor()
  : await readFile("public/harbor.json"));
function memory() {
  const { heapUsed, arrayBuffers } = process.memoryUsage();
  return heapUsed + arrayBuffers;
}
function build(measure) {
  const parts = [];
  let peak = 0, bytes = 0;
  for (const part of harborMeshes(data, heightAt)) {
    if (part) {
      parts.push(part);
      bytes += part.xyz.byteLength + part.uv.byteLength + part.index.byteLength + part.finish.byteLength;
    }
    if (measure) peak = Math.max(peak, memory());
  }
  assert.equal(parts.length, 66);
  return { peak, bytes };
}
// Let terrain decompression and file reads release temporary backing stores.
await new Promise(setImmediate);
global.gc();
await new Promise(setImmediate);
global.gc();
const base = memory();
const { peak, bytes } = build(true);
const peakBytes = peak - base;
assert(peakBytes >= bytes, "Baseline still includes temporary input allocations");
const times = [];
for (let i = -4; i < 15; i++) {
  global.gc();
  const t = performance.now();
  build(false);
  const elapsed = performance.now() - t;
  if (i >= 0) times.push(elapsed);
}
times.sort((a, b) => a - b);
console.log({ bytes, peakBytes, medianMs: +times[7].toFixed(2), maxMs: +times[14].toFixed(2) });
