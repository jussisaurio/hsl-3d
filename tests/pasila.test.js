import assert from "node:assert/strict";
import { readFileSync as file } from "node:fs";
import { gunzipSync } from "node:zlib";
import { VectorTile, classifyRings } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { compileLayers } from "../compile-layers.js";
import { tileProps } from "../tile-props.js";
import { tileLayers } from "../tile-layers.js";
import { unpack, columns } from "../terrain-grid.js";
import { sampleTile, localHeight } from "../surface.js";
import { extrude } from "../buildings.js";
import { roads } from "../road-strips.js";
import { walkLanding, slideEye } from "../domain/camera.js";
import { pasilaPart, underPasila } from "../pasila.js";

const key = "9326-4739";
const pbf = file("public/tiles/" + key + ".pbf");
const props = tileProps(key);
const canopy = JSON.parse(file("public/canopies.json"))[key];
const layers = new VectorTile(new PbfReader(pbf)).layers;
const packed = tileLayers(compileLayers(pbf));
const { heights } = unpack(gunzipSync(file("public/terrain.bin")));
const grid = sampleTile(
  -1,
  -3,
  (x, z) => heights[(z / 16 + 22 * 76) * columns + x / 16 + 23 * 76] * 0.1,
);
function geometry(l, tile = key) {
  return extrude(
    l.building,
    tile,
    grid,
    null,
    canopy,
    props.finishes,
    props.ridges,
    props.roofs,
    { x: 0, z: 0, tops: props.heights },
  );
}
const mesh = geometry(layers),
  original = geometry(layers, "other");
assert.deepEqual(geometry(packed), mesh);
const railway = roads(layers.transportation, props.lamps, key);
assert.deepEqual(
  roads(packed.transportation, props.lamps, key).railway,
  railway.railway,
);
const base = roads(layers.transportation, props.lamps);
const delta = railway.railway.length - base.railway.length;
assert.equal(delta, 13 * 4);
assert.deepEqual(railway.railway.subarray(delta), base.railway);
const lines = Array.from(railway.railway.subarray(0, delta));
let joined = 0;
for (let i = 0; i < base.railway.length; i += 4) {
  const [x, z, u, v] = base.railway.subarray(i, i + 4);
  const matches = (a, b) => {
    for (let j = 0; j < delta; j += 2)
      if (a === lines[j] && b === lines[j + 1]) return true;
    return false;
  };
  if (matches(x, z) || matches(u, v)) {
    joined++;
    lines.push(x, z, u, v);
  }
}
assert.equal(joined, 12);
// Check approach lines through the hall and the connected lines north.
let pi = 0;
const changed = [],
  shelters = [];
for (let i = 0; i < packed.building.length; i++) {
  const f = packed.building.feature(i),
    r = f.properties;
  if (r.hide_3d || (r.render_height || 9) <= (r.render_min_height || 0))
    continue;
  for (const rings of classifyRings(f.loadGeometry())) {
    const n = rings[0].length;
    const kind = pasilaPart(f.id, rings, 1);
    if (kind || n !== rings[0].length) changed.push(pi);
    if (kind?.shelter) shelters.push(pi);
    pi++;
  }
}
assert.deepEqual(
  changed,
  [21, 101, 102, 103, 104, 105, 106, 134, 148, 224, 231, 236, 238, 487, 488],
);
assert.deepEqual(shelters, [101, 102, 103, 104, 105, 148]);
function obstructions(geom) {
  const xyz = geom.xyz,
    blockers = new Map();
  for (let i = 0; i < xyz.length; i += 9) {
    const x0 = xyz[i],
      z0 = xyz[i + 2];
    const u = [x0, xyz[i + 3], xyz[i + 6]],
      v = [z0, xyz[i + 5], xyz[i + 8]];
    if (
      Math.max(...u) < 780 ||
      Math.min(...u) > 1000 ||
      Math.max(...v) < 810 ||
      Math.min(...v) > 980
    )
      continue;
    const minY = Math.min(xyz[i + 1], xyz[i + 4], xyz[i + 7]);
    const maxY = Math.max(xyz[i + 1], xyz[i + 4], xyz[i + 7]);
    for (let j = 0; j < lines.length; j += 4) {
      const x = lines[j],
        z = lines[j + 1],
        dx = lines[j + 2] - x,
        dz = lines[j + 3] - z;
      const length = Math.hypot(dx, dz),
        ux = dx / length,
        uz = dz / length;
      // Clip each triangle against a vertical prism extending 1.8 m to
      // either side of the centre line from rail level to pantograph.
      let points = [0, 3, 6].map((k) => {
        const a = xyz[i + k] - x,
          b = xyz[i + k + 2] - z;
        return [a * ux + b * uz, b * ux - a * uz, xyz[i + k + 1]];
      });
      for (const [d, sign, limit] of [
        [0, 1, 0],
        [0, -1, length],
        [1, 1, 1.8],
        [1, -1, 1.8],
      ]) {
        const cut = [];
        for (let k = 0; k < points.length; k++) {
          const a = points[k],
            b = points[(k + 1) % points.length];
          const va = sign * a[d] + limit,
            vb = sign * b[d] + limit;
          if (va >= 0) cut.push(a);
          if (va < 0 !== vb < 0)
            cut.push(a.map((p, n) => p + ((b[n] - p) * va) / (va - vb)));
        }
        points = cut;
        if (!points.length) break;
      }
      for (const [t, u, y] of points) {
        const h = localHeight(grid, x + ux * t - uz * u, z + uz * t + ux * u);
        if (y - h < 6.2 && maxY > h - 0.05) {
          const name = [
            j / 4,
            x0.toFixed(1),
            z0.toFixed(1),
            minY.toFixed(1),
            maxY.toFixed(1),
          ].join("/");
          blockers.set(name, (y - h).toFixed(2));
        }
      }
    }
  }
  return blockers;
}
const before = obstructions(original),
  after = obstructions(mesh);
assert.ok(before.size > 100);
assert.equal(after.size, 0, JSON.stringify([...after].slice(0, 6)));

// Approach the station from the H0087 platform's north end. A Walk
// camera can enter it without destroying the roof field used for Fly.
const ground = (x, z) => localHeight(grid, x + 1216, z + 3648);
const roof = (x, z) =>
  mesh.heights[Math.floor((z + 3648) / 2) * 608 + Math.floor((x + 1216) / 2)] ||
  -Infinity;
const walkingRoof = (x, z) => (underPasila(x, z) ? -Infinity : roof(x, z));
const start = { x: -307.47, z: -2812.73 };
start.y = ground(start.x, start.z) + 1.7;
const end = { x: start.x + 83 * 0.2266, z: start.z + 83 * 0.974 };
assert.ok(Number.isFinite(roof(end.x, end.z)));
assert.ok(slideEye(start, end.x, end.z, roof));
assert.equal(slideEye(start, end.x, end.z, walkingRoof), null);
assert.equal(walkLanding(end.x, end.z, walkingRoof, ground), null);
assert.equal(underPasila(-459, -2711), false);
assert.equal(underPasila(-257, -2841), false);
assert.equal(underPasila(0, 0), false);
console.log("Pasila", {
  joined,
  before: before.size,
  after: after.size,
  housingReplaced: shelters.length,
  triangles: [original.xyz.length / 9, mesh.xyz.length / 9],
});

import { tramTile, alignStream, rideReady } from "../tram.js";
await rideReady();
function alignRailway(v) {
  const stream = { mode: "train" };
  alignStream(stream, v, 0, []);
  return stream.rail;
}
tramTile({ key, x: -1, y: -3 }, null, railway.railway);
const stopped = {
  mode: "train",
  speed: 0,
  angle: 278,
  x: -294.08,
  z: -2773.65,
};
const pose = { ...stopped };
assert.ok(alignRailway(pose));
assert.ok(Math.abs(pose.angle - 347) < 1);
assert.ok(Math.hypot(pose.x - stopped.x, pose.z - stopped.z) < 0.5);
for (const speed of [5, undefined, null])
  assert.equal(alignRailway({ ...stopped, speed }), undefined);
