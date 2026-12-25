import { strip, stripStride, stripType, stripWidth } from "../domain/street-strips.js";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { markedStrips, roads } from "../road-strips.js";
import { surveyBounds } from "../survey-view.js";
import { strict as assert } from "node:assert";
import {
  BufferGeometry,
  InterleavedBuffer,
  InterleavedBufferAttribute,
} from "three";
import { drape, sampleTile } from "../surface.js";
import { meshSphere, roadMesh } from "../tile-bounds.js";
import { stationPaint } from "../station-paint.js";

const grid = sampleTile(
  0,
  0,
  (x, z) => Math.sin(x * 0.1) * 10 + Math.cos(z * 0.004) * 35,
);
const paint = stationPaint();
assert.equal(meshSphere(null, 3), null);
assert.equal(roadMesh(new Float32Array(), grid).index.length, 0);
for (const n of [1, Math.ceil((36 * 17000) / paint.length)]) {
  const strips = new Float32Array(n * paint.length);
  for (let i = 0; i < n; i++) strips.set(paint, i * paint.length);
  const original = drape(strips, grid);
  const { road, index, bounds, parts: [{ boxes }] } = roadMesh(strips, grid);
  assert.deepEqual(boxes, surveyBounds(original, 6));
  assert.equal(index.length * 6, original.length);
  assert(index instanceof (n === 1 ? Uint16Array : Uint32Array));
  const recovered = new Float32Array(original.length);
  for (let i = 0; i < index.length; i++)
    for (let j = 0; j < 6; j++) recovered[i * 6 + j] = road[index[i] * 6 + j];
  assert.deepEqual(
    new Uint32Array(recovered.buffer),
    new Uint32Array(original.buffer),
  );
  const geo = new BufferGeometry();
  geo.setAttribute(
    "position",
    new InterleavedBufferAttribute(new InterleavedBuffer(original, 6), 3, 0),
  );
  geo.computeBoundingSphere();
  const { center, radius } = geo.boundingSphere;
  assert.deepEqual(bounds, [center.x, center.y, center.z, radius]);
  assert(road.byteLength + index.byteLength + boxes.byteLength < 0.91 * original.byteLength);
  console.log(
    "Road bytes",
    original.byteLength,
    road.byteLength + index.byteLength + boxes.byteLength,
  );
}

// Reference captured from the pre-pooling worker (7b03fc8). Use an uneven,
// reproducible grid and check every corner, including crossing and rail paint.
// Compare to the original six-float buffer byte for byte. Only this
// compatibility fixture reconstructs the former width/tag conventions.
function referenceLane(word) {
  const width = stripWidth(word);
  switch (stripType(word)) {
    case strip.road:
    case strip.junction: // the station's own carriageway, once drawn as a road
    case strip.tram:
    case strip.railway: return width;
    case strip.pavement: return -width;
    case strip.zebra: return -20 - width;
    case strip.line: return -40;
    case strip.hatch: return -41;
    case strip.border: return -42;
    case strip.speed30: return -43;
    case strip.exposedTram: return -45;
    default: throw Error("Unexpected road material");
  }
}
// Junction mouths, lowered kerbs and repeated rails came later. They must only ever add
// to the reference geometry.
function without(raw, kind) {
  const kept = [];
  for (let i = 0; i < raw.length; i += stripStride)
    if (stripType(raw[i + 5]) !== kind) kept.push(...raw.subarray(i, i + stripStride));
  return new Float32Array(kept);
}
const terrain = sampleTile(0, 0, (x, z) => ((x * 3 + z * 7) % 211) / 8);
const crossings = JSON.parse(readFileSync("public/crossings.json"));
const hash = createHash("sha256");
let bytes = 0, vertices = 0;
for (const name of readdirSync("public/tiles").sort()) {
  if (!name.endsWith(".pbf")) continue;
  const key = name.slice(0, -4);
  const tile = new VectorTile(new PbfReader(readFileSync("public/tiles/" + name)));
  const raw = without(roads(tile.layers.transportation, []).road, strip.junction);
  const strips = without(without(markedStrips(raw, key, crossings[key]), strip.tactile), strip.exposedTram);
  const { road, index } = roadMesh(strips, terrain);
  const expanded = new Float32Array(index.length * 6);
  for (let i = 0; i < index.length; i++) {
    for (let j = 0; j < 6; j++) expanded[6 * i + j] = road[6 * index[i] + j];
  }
  for (let i = 5; i < expanded.length; i += 6) expanded[i] = referenceLane(expanded[i]);
  hash.update(expanded);
  bytes += road.byteLength + index.byteLength;
  vertices += road.length / 6;
  if (key === "9327-4742") {
    assert.equal(index.length, 150846);
    assert(road.length / 6 <= 54000);
  }
}
assert.equal(hash.digest("hex"),
  "a267259976e0a86909596b334ed38cd6746f9b0740e640aa9c751a1995806dd7");
assert(bytes <= 27000000);
console.log("All bundled road tiles", { vertices, bytes });
