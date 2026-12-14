import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { gzipSync, gunzipSync } from "node:zlib";
import { PbfReader } from "pbf";
import { VectorTile } from "@mapbox/vector-tile";
import { unpackTile } from "./tile-package.js";
import { packTile } from "./pack-tile.js";

const read = (path) => readFileSync("public/" + path);
const crossings = JSON.parse(read("crossings.json"));
const canopies = JSON.parse(read("canopies.json"));
const counts = JSON.parse(read("trees/index.json"));
const used = ["building", "landcover", "landuse", "transportation", "water"];
const worker = readFileSync("tile.worker.js", "utf8");
for (const [, name] of worker.matchAll(/(?:paths\("|layers\.)(\w+)/g))
  assert(used.includes(name), "Missing layer " + name);

function records(bytes) {
  const result = {};
  new PbfReader(bytes).readFields((tag, _, reader) => {
    if (tag !== 3) return;
    const raw = reader.readBytes();
    new PbfReader(raw).readFields((field, _, layer) => {
      if (field === 1) result[layer.readString()] = Buffer.from(raw);
    });
  });
  return result;
}
let before = 0,
  after = 0,
  tiles = 0;
for (const file of readdirSync("public/tiles").filter((f) =>
  f.endsWith(".pbf"),
)) {
  const key = file.slice(0, -4);
  const bytes = read("tiles/" + file);
  const packed = packTile(key, bytes);
  const { vector, props, trees } = unpackTile(
    Uint8Array.from(gunzipSync(packed)).buffer,
  );
  const original = records(bytes);
  const actual = records(vector);
  assert.deepEqual(
    actual,
    Object.fromEntries(
      used.filter((n) => original[n]).map((n) => [n, original[n]]),
    ),
  );
  const layers = new VectorTile(new PbfReader(vector)).layers;
  for (const layer of Object.values(layers)) layer.feature(0).loadGeometry();
  const { canopies: canopy, crossings: marks, ...rest } = props;
  assert.deepEqual(rest, JSON.parse(read("props/" + key + ".json")));
  assert.deepEqual(marks, crossings[key]);
  assert.deepEqual(canopy, canopies[key]);
  if (counts[key])
    assert.deepEqual(
      Buffer.from(trees.buffer, trees.byteOffset, trees.byteLength),
      read("trees/" + key + ".bin"),
    );
  else assert.equal(trees, undefined);
  before += gzipSync(bytes, { level: 9 }).length;
  after += packed.length;
  if (key === "9327-4742") assert(packed.length < 100000);
  tiles++;
}
assert.equal(tiles, 56);
console.log(
  "Vector tiles alone",
  before,
  "with props, canopies, crossings and trees",
  after,
);
assert(after < before);
