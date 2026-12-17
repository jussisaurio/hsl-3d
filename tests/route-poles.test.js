import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { supplement, routePoles } from "../route-poles.js";
import { platforms } from "../platform-search.js";
import { stopIndex, searchRows, findStops, fold } from "../stop-search.js";
const read = (path) => JSON.parse(readFileSync(path));
const project = (lat, lon) => [
  ((lon / 360) * 16384 + 8192 - 9327) * 1216,
  (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) - 4742) *
    1216,
];
const limits = [-23 * 1216, 17 * 1216, -22 * 1216, 10 * 1216];
const base = stopIndex(
  searchRows(read("public/stops.json"), read("public/stop-ids.json")),
).concat(platforms(read("platform-stops.json"), project, limits));
const index = supplement(base, read("route-extras.json"), project, limits);
const lookup = routePoles(read("public/route-points.json"), index, project);
const counts = {};
let mismatch = 0;
for (const file of readdirSync("public/routes")) {
  const mode = /^(bus|tram|train|metro|ferry)/.exec(file)[0];
  const c = (counts[mode] ??= { matched: 0, multiple: 0, unknown: 0 });
  for (const pattern of read("public/routes/" + file))
    for (const [a, b, n] of pattern.stops) {
      const [x, z] = project(a, b);
      if (x < limits[0] || x > limits[1] || z < limits[2] || z > limits[3])
        continue;
      const rows = lookup([[x, z, n]], mode);
      if (!rows.length) c.unknown++;
      else if (rows.length === 1) c.matched++;
      else c.multiple++;
      for (const s of rows) {
        if (s.key !== fold(n)) mismatch++;
        assert(s.id && s.mode === mode);
        assert(Math.hypot(s.x - x, s.z - z) < 65);
      }
    }
}
console.log(counts, index.length - base.length, mismatch);
const refs = index.map((s) => s.ref ?? s.code);
assert.equal(new Set(refs).size, refs.length);
assert.equal(mismatch, 0);
assert(index.length - base.length >= 305);
const stats = Object.values(counts);
assert(stats.reduce((sum, c) => sum + c.unknown, 0) <= 19);
assert(stats.every((c) => c.matched > 0));
assert(counts.train.multiple > 0 && counts.bus.multiple > 0);
const ka = lookup(
  [[...project(60.17502, 24.95049), "Kaisaniemenpuisto"]],
  "bus",
);
assert.equal(ka.length, 1);
assert.equal(ka[0].name, "Kaisaniemenpuisto");
assert.equal(lookup([[ka[0].x + 500, ka[0].z + 500]], "bus").length, 0);
assert.deepEqual(lookup([[...project(60.17502, 24.95049)]], "tram"), []);
for (const s of index.slice(base.length)) {
  assert.equal(findStops(index, fold(s.ref), s.x, s.z)[0], s);
}
// Both official platforms occupy precisely the same location and public
// code. A second tap target in the same group must not duplicate either.
const shared = [...project(60.23029, 24.88344), "Pohjois-Haaga"];
assert.deepEqual(
  lookup([shared, shared], "train")
    .map((s) => s.ref)
    .sort(),
  ["H0082-1294502", "H0082-1294552"],
);
assert.equal(
  lookup([[...project(60.16587, 25.0188), "Haakoninlahdenpuisto"]], "tram")
    .length,
  0,
);
