import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { islandProfile, onIsland } from "./island-profile.js";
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
