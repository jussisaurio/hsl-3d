import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { islandProfile, onIsland } from "../island-profile.js";
const polygons = JSON.parse(readFileSync("public/islands.json", "utf8"));
assert.ok(polygons.length >= 47);
function area(p) {
  return Math.abs(
    p.reduce((a, [x, z], i) => {
      const [u, v] = p[(i + 1) % p.length];
      return a + x * v - z * u;
    }, 0) / 2,
  );
}
let n = 0;
for (const p of polygons) {
  const sections = islandProfile(p);
  assert.ok(sections.length > 0);
  let total = 0;
  for (const [a, b, c, d] of sections) {
    assert.ok([a, b, c, d].flat().every(Number.isFinite));
    assert.ok(c[2] - a[2] <= 2.500001);
    total += area([a, b, d, c]);
    n += 2;
  }
  assert.ok(Math.abs(area(p) - total) < 0.0001);
}
for (const [x, z] of [
  [336.33, 332.36],
  [334.77, 298.22],
])
  assert.ok(polygons.some((p) => onIsland(p, x, z)));
assert.ok(!polygons.some((p) => onIsland(p, 330, 330)));
console.log(polygons.length, "mapped tram platforms", n, "deck triangles");

// Re-expand all indexed triangles and compare each original shader input.
const { platformBuffers } = await import("../island-profile.js");
const height = (x,z) => Math.sin(x/11) * 2 + Math.cos(z/7);
let before = 0, after = 0, samples = 0;
for (const polygon of polygons) {
  const { position, profile, index } = platformBuffers(polygon, (x,z) => {
    samples++;
    return height(x,z);
  }, 0.18);
  let cursor = 0;
  function vertex([x,z,t,l,r], side) {
    const i = index[cursor++];
    const y = height(x,z) + 0.18 - (side === 1 ? 0.46 : 0);
    assert.deepEqual(position.subarray(i*3,i*3+3), new Float32Array([x,y,z]));
    assert.deepEqual(profile.subarray(i*4,i*4+4), new Float32Array([t,l,r,side]));
  }
  for (const [a,b,c,d] of islandProfile(polygon)) {
    for (const pt of [a,b,c,c,b,d]) vertex(pt, 0);
    for (const [u,v] of [[a,c],[b,d]]) {
      vertex(u,2); vertex(v,2); vertex(v,1);
      vertex(u,2); vertex(v,1); vertex(u,1);
    }
  }
  assert.equal(cursor,index.length);
  before += cursor * 28;
  after += position.byteLength + profile.byteLength + index.byteLength;
}
console.log("Platform bytes", {before, after, samples, previousSamples:before/28});
assert(after < before * 0.6);
assert(samples < before / 28 / 5);
