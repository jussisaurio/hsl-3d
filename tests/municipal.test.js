import { gzipSync } from "node:zlib";
import { prepareMesh } from "../survey-sheet.js";
import { unpackBlock } from "../municipal.worker.js";
import * as T from "three";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { extrude } from "../buildings.js";
import { sampleTile } from "../surface.js";
import { heightAt, loadTerrain } from "../terrain.js";
import { duration, flyover } from "../flyover.js";
const read = (path) => readFile(new URL("../public/" + path, import.meta.url));
const get = globalThis.fetch;
try {
  globalThis.fetch = async (path) => new Response(await read(path.slice(1)));
  await loadTerrain();
} finally {
  globalThis.fetch = get;
}
const city = JSON.parse(await read("city/index.json"));
const masks = {};
let count = 0;
for (const [key, tile] of Object.entries(city)) {
  const [a, b] = key.split("-").map(Number),
    x = a - 9327,
    z = b - 4742;
  const mask = new Uint8Array(await read("city/" + key + ".mask"));
  masks[key] = mask;
  assert.equal(mask.length, 608 * 608);
  assert.ok(mask.some((p) => p > 0));
  const layers = new VectorTile(
    new PbfReader(await read("tiles/" + key + ".pbf")),
  ).layers;
  const grid = sampleTile(x, z, heightAt);
  const hybrid = extrude(layers.building, key, grid, mask);
  const osm = extrude(layers.building, key, grid);
  assert.ok(hybrid.xyz.length < osm.xyz.length);
  assert.ok(hybrid.xyz.every(Number.isFinite));
  if (key === "9327-4742") {
    assert.ok(mask[181 * 608 + 95] > 45, "Station");
    assert.ok(mask[218 * 608 + 365] > 65, "Cathedral");
  }
  for (let i = 0; i < tile.parts; i++) {
    const path = "city/" + key + "-" + i;
    const bytes = await read(path + ".bin");
    const packed = gzipSync(bytes);
    assert.ok(
      bytes.equals(Buffer.from(await unpackBlock(new Response(packed)))),
    );
    assert.ok(
      bytes.equals(Buffer.from(await unpackBlock(new Response(bytes)))),
    );
    const reduced = await read("city/base/" + key + "-" + i + ".webp");
    assert.equal(reduced.toString("ascii", 8, 12), "WEBP");
    const v = new Float32Array(
      bytes.buffer,
      bytes.byteOffset,
      bytes.byteLength / 4,
    );
    assert.ok(v.length > 0 && v.length % 15 === 0);
    for (let j = 0; j < v.length; j += 5) {
      assert.ok(v[j] >= x * 1216 - 0.01 && v[j] <= (x + 1) * 1216 + 0.01);
      assert.ok(
        v[j + 2] >= z * 1216 - 0.01 && v[j + 2] <= (z + 1) * 1216 + 0.01,
      );
      assert.ok(v[j + 1] >= -10 && v[j + 1] < 200);
      assert.ok(
        v[j + 3] >= 0 && v[j + 3] <= 1 && v[j + 4] >= 0 && v[j + 4] <= 1,
      );
    }
    const { normals, min, max, center, radius } = prepareMesh(v);
    const geo = new T.BufferGeometry();
    geo.setAttribute(
      "position",
      new T.InterleavedBufferAttribute(new T.InterleavedBuffer(v, 5), 3, 0),
    );
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    geo.computeVertexNormals();
    assert.deepEqual(min, geo.boundingBox.min.toArray());
    assert.deepEqual(max, geo.boundingBox.max.toArray());
    assert.deepEqual(center, geo.boundingSphere.center.toArray());
    assert.equal(radius, geo.boundingSphere.radius);
    const reference = geo.attributes.normal.array;
    const quantized = prepareMesh(v, true).normals;
    assert.equal(quantized.byteLength, normals.byteLength / 3);
    assert(normals.every((n,i)=>Math.abs(n-quantized[i+Math.floor(i/3)]/127)<=.5/127+1e-6));
    assert.equal(normals.length, reference.length);
    assert(normals.every((n, i) => Math.abs(n - reference[i]) < 1e-6));
    count += v.length / 15;
    assert.equal((await read(path + ".webp")).toString("ascii", 8, 12), "WEBP");
  }
}
assert.deepEqual(flyover(0), flyover(duration));
for (let t = 0; t < duration; t += 0.05) {
  const [x, z, r, el, yaw] = flyover(t);
  const dx = r * Math.sin(yaw) * Math.cos(el),
    dz = r * Math.cos(yaw) * Math.cos(el);
  const altitude = heightAt(x, z) + r * Math.sin(el);
  assert.ok(altitude - heightAt(x + dx, z + dz) > 35);
  const a = Math.floor((x + dx) / 1216),
    b = Math.floor((z + dz) / 1216);
  const roof =
    masks[9327 + a + "-" + (4742 + b)]?.[
      Math.floor((x + dx - 1216 * a) / 2) +
        608 * Math.floor((z + dz - 1216 * b) / 2)
    ] || 0;
  assert.ok(altitude - roof > 20);
}
console.log(
  "Verified",
  count,
  "municipal triangles, coverage masks, atlas references and camera path",
);
