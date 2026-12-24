import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { extrude } from "../buildings.js";
import { buildingFootprints } from "../building-footprints.js";
import { tileSize } from "../domain/grid.js";
import { readSheet } from "../survey-sheet.js";
import { tileProps } from "../tile-props.js";
import { segmentWalls } from "../wall-frames.js";

const unzip = (b) => (b[0] === 31 && b[1] === 139 ? gunzipSync(b) : b);
const slope = (p) => {
  const [a, b] = [1, 2].map((k) => p[k].map((c, d) => c - p[0][d]));
  const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  return Math.abs(n[1]) / Math.hypot(...n);
};

// The piece that closes the cut corner of a house leans, and its foot comes to
// a point between two walls. With slates on it, it hung down the front.
test("no surveyed roof hangs down between two walls", () => {
  let pieces = 0;
  for (const file of readdirSync("public/city")) {
    const [, path, key] = /^((\d+-\d+)-\d+)\.bin$/.exec(file) ?? [];
    if (!path) continue;
    const bytes = unzip(readFileSync("public/city/" + file));
    const mesh = readSheet(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length), key, path);
    const { vertices: v, indices } = mesh, { owner, spires } = segmentWalls(mesh), edges = new Set();
    const at = (i, k) => [...v.subarray(indices[i * 3 + k] * 5, indices[i * 3 + k] * 5 + 3)];
    const edge = (a, b) => [a, b].map((p) => p.map((c) => Math.round(c * 50)).join()).sort().join("|");
    for (let i = 0; i < owner.length; i++) if (owner[i] >= 0) for (let k = 0; k < 3; k++) edges.add(edge(at(i, k), at(i, (k + 1) % 3)));
    for (let i = 0; i < owner.length; i++) {
      if (owner[i] >= 0 || spires[i]) continue;
      const p = [0, 1, 2].map((k) => at(i, k)).sort((a, b) => a[1] - b[1]), tilt = slope(p);
      if (!(tilt < (p[2][1] - p[0][1] < 8 ? 0.6 : 0.75)) || p[2][1] - p[0][1] < 1 || p[1][1] - p[0][1] < 0.4 * (p[2][1] - p[0][1])) continue;
      pieces++;
      assert(!edges.has(edge(p[0], p[1])) || !edges.has(edge(p[0], p[2])), `${path} triangle ${i} at ${p[0].map(Math.round)}`);
    }
  }
  assert(pieces > 1000);
});

test("no roof of a mapped house reaches past its outline", () => {
  let roofs = 0;
  for (const file of readdirSync("public/tiles")) {
    if (!file.endsWith(".pbf")) continue;
    const key = file.slice(0, -4), props = tileProps(key);
    const { building } = new VectorTile(new PbfReader(unzip(readFileSync("public/tiles/" + file)))).layers;
    if (!building) continue;
    const cell = 32, near = new Map(), slot = (x, z) => Math.floor(x / cell) * 4096 + Math.floor(z / cell);
    for (const { feature, rings } of buildingFootprints(building)) {
      const k = tileSize / feature.extent, sides = rings.map((ring) => ring.map((p) => [p.x * k, p.y * k])), xs = sides.flat().map((p) => p[0]), zs = sides.flat().map((p) => p[1]);
      for (let x = Math.min(...xs) - 1; x < Math.max(...xs) + 1 + cell; x += cell) for (let z = Math.min(...zs) - 1; z < Math.max(...zs) + 1 + cell; z += cell) {
        const list = near.get(slot(x, z)); if (list) list.push(sides); else near.set(slot(x, z), [sides]);
      }
    }
    const beyond = (x, z, sides) => {
      let inside = false, least = Infinity;
      for (const ring of sides) for (let i = 0; i < ring.length; i++) {
        const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length], dx = bx - ax, dz = bz - az;
        if (az > z !== bz > z && x < ax + ((z - az) / dz) * dx) inside = !inside;
        const t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
        least = Math.min(least, Math.hypot(x - ax - t * dx, z - az - t * dz));
      }
      return inside ? 0 : least;
    };
    const { xyz, normals } = extrude(building, key, null, null, null, props.finishes, props.ridges, props.roofs, { x: 0, z: 0, kinds: props.kinds, tops: props.heights });
    for (let i = 0; i < xyz.length; i += 3) {
      if (normals[i + 1] < 20 || xyz[i + 1] < 1) continue;
      const x = xyz[i], z = xyz[i + 2]; roofs++;
      assert((near.get(slot(x, z)) ?? []).some((sides) => beyond(x, z, sides) < 0.6), `${key} ${x.toFixed(1)},${xyz[i + 1].toFixed(1)},${z.toFixed(1)}`);
    }
  }
  assert(roofs > 100000);
});
