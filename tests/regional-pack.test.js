import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { regionalPack } from "../regional-pack.js";
import { layers } from "../regional-style.js";

const paths = (await readdir("public/vector", { recursive: true })).filter(path => path.endsWith(".pbf"));
assert.equal(paths.length, 26);
let before = 0, after = 0, features = 0;
const used = new Set(layers.filter(l => l.source === "region").map(l => l["source-layer"]));
for (const path of paths) {
  const original = await readFile("public/vector/" + path);
  const bytes = regionalPack(original);
  if (process.argv.includes("--built")) {
    assert.deepEqual(await readFile("dist/vector/" + path), bytes);
  }
  if (process.argv.includes("--built") || process.argv.includes("--pages")) {
    const digest = createHash("sha256").update(bytes).digest("hex").slice(0, 24);
    assert.deepEqual(await readFile("dist-pages/data/" + digest + ".pbf"), bytes);
  }
  before += original.length;
  after += bytes.length;
  const src = new VectorTile(new PbfReader(original)).layers;
  const dst = new VectorTile(new PbfReader(bytes)).layers;
  assert.deepEqual(Object.keys(dst), Object.keys(src).filter(k => used.has(k)));
  for (const [name, layer] of Object.entries(dst)) {
    const expected = src[name];
    assert.equal(layer.version, expected.version);
    assert.equal(layer.extent, expected.extent);
    assert.equal(layer.length, expected.length);
    for (let i = 0; i < layer.length; i++) {
      const a = expected.feature(i), b = layer.feature(i);
      assert.equal(a.id, b.id);
      assert.equal(a.type, b.type);
      assert.deepEqual(a.properties, b.properties);
      assert.deepEqual(a.loadGeometry(), b.loadGeometry());
      features++;
    }
  }
}
assert(features > 0);
assert(after < before * 0.65);
console.log("Regional vector tiles", { before, after, features });
