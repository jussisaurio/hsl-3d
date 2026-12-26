// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BufferAttribute, Mesh, Raycaster, Vector3, DoubleSide } from "three";
import { portals } from "../domain/station-entrances.js";
import { toLocal, toWorld, well } from "../domain/great-hall.js";
import { holeAt, openStairs } from "../domain/open-stairs.js";
import {
  localTerrain,
  prepareTerrain,
  terrainGeometry,
} from "../terrain-blocks.js";
import { sampleTile, localHeight, terrainNormals, span } from "../surface.js";

const patch = JSON.parse(readFileSync("entrance-patch.json"));
const grid = sampleTile(
  0,
  0,
  (x, z) => 6 * Math.sin(x * 0.021) * Math.cos(z * 0.047),
);
const g = localTerrain(),
  old = g.attributes.position.count;
grid.forEach((v, i) => g.attributes.position.setY(i, v));
g.setAttribute("normal", new BufferAttribute(terrainNormals(grid), 3));
function receive(patch) {
  const transfer = [];
  const original = prepareTerrain(grid, patch, transfer);
  const packet = structuredClone(original, { transfer });
  assert(transfer.every((buffer) => !buffer.byteLength));
  assert.equal(transfer.length, patch ? 5 : 3);
  const surface = terrainGeometry(packet);
  assert.equal(packet.boxes.length, Math.ceil(surface.index.count / 96) * 6);
  for (let i = 0; i < surface.index.count; i++) {
    const k = Math.floor(i / 96) * 6;
    for (let d = 0; d < 3; d++) {
      const v = surface.attributes.position.getComponent(
        surface.index.getX(i),
        d,
      );
      assert(v >= packet.boxes[k + d] && v <= packet.boxes[k + d + 3]);
    }
  }
  return surface;
}
const regular = receive(null);
assert.equal(regular.index, g.index);
assert.equal(regular.attributes.uv, g.attributes.uv);
assert.deepEqual(
  regular.attributes.position.array,
  g.attributes.position.array,
);
// The card gets them in 16 bits.
const three = ({ array }) => array.length % 4 ? array : Float32Array.from({ length: (array.length / 4) * 3 }, (_, i) => array[Math.floor(i / 3) * 4 + (i % 3)] / 32767);
three(regular.attributes.normal).forEach((v, i) => assert.ok(Math.abs(v - g.attributes.normal.array[i]) < 2e-5));
const mesh = new Mesh(receive(patch));
mesh.material.side = DoubleSide;
const { position: p, uv, normal } = mesh.geometry.attributes;
const ids = mesh.geometry.index.array;
const edges = new Set();
let area = 0;
for (let i = 0; i < ids.length; i += 3) {
  const a = ids[i],
    b = ids[i + 1],
    c = ids[i + 2];
  const twice =
    (p.getZ(b) - p.getZ(a)) * (p.getX(c) - p.getX(a)) -
    (p.getX(b) - p.getX(a)) * (p.getZ(c) - p.getZ(a));
  assert(twice > 0);
  area += twice / 2;
  for (const [u, v] of [
    [a, b],
    [b, c],
    [c, a],
  ]) {
    assert(!edges.has(u + ":" + v));
    if (!edges.delete(v + ":" + u)) edges.add(u + ":" + v);
  }
}
let rim = 0;
for (const edge of edges) {
  const [a, b] = edge.split(":").map(Number);
  if (a < old || b < old) {
    assert(
      [0, span].some(
        (v) =>
          (p.getX(a) === v && p.getX(b) === v) ||
          (p.getZ(a) === v && p.getZ(b) === v),
      ),
      "Crack beside portal",
    );
  } else rim += Math.hypot(p.getX(a) - p.getX(b), p.getZ(a) - p.getZ(b));
}
const holes = [[well.west, well.east, well.north, well.south], ...openStairs.map(holeAt)].map(([a, b, n, s]) => [b - a, s - n]);
const sum = (of) => holes.reduce((all, hole) => all + of(hole), 0);
const expected = portals.reduce((a, v) => a + (v.width - 0.74) * 7.73, sum(([a, b]) => a * b));
assert(Math.abs(span * span - area - expected) < 0.001);
assert(
  Math.abs(rim - portals.reduce((a, v) => a + 2 * (v.width - 0.74 + 7.73), sum(([a, b]) => 2 * (a + b)))) <
    0.001,
);
for (let i = old; i < p.count; i++) {
  const x = p.getX(i),
    z = p.getZ(i);
  assert(Math.abs(p.getY(i) - localHeight(grid, x, z)) < 1e-6);
  assert(
    Math.abs(uv.getX(i) - x / span) < 1e-6 &&
      Math.abs(uv.getY(i) - 1 + z / span) < 1e-6,
  );
  for (let d = 0; d < 3; d++) {
    const channel = g.attributes.normal.array.filter((_, k) => k % 3 === d);
    assert(
      Math.abs(normal.getComponent(i, d) - localHeight(channel, x, z)) < 2e-5,
    );
  }
}
for (const { x, z, yaw, width } of portals) {
  for (const t of [1.45, 1.47, 5, 9.18, 9.2])
    for (const u of [
      0,
      width / 2 - 0.38,
      width / 2 - 0.36,
      0.36 - width / 2,
      0.38 - width / 2,
    ]) {
      const hole = t > 1.46 && t < 9.19 && Math.abs(u) < width / 2 - 0.37;
      for (const dir of [-1, 1]) {
        const ray = new Raycaster(
          new Vector3(
            x - t * Math.sin(yaw) + u * Math.cos(yaw),
            -10 * dir,
            z - t * Math.cos(yaw) - u * Math.sin(yaw),
          ),
          new Vector3(0, dir, 0),
        );
        assert.equal(ray.intersectObject(mesh).length === 0, hole);
      }
    }
}
for (const u of [well.west - 0.02, well.west + 0.02, 1, well.east - 0.02, well.east + 0.02])
  for (const w of [well.north - 0.02, well.north + 0.02, -6, well.south - 0.02, well.south + 0.02]) {
    const [x, z] = toWorld(u, w), [a, b] = toLocal(x, z), ray = new Raycaster(new Vector3(x, 10, z), new Vector3(0, -1, 0));
    assert.equal(ray.intersectObject(mesh).length === 0, a > well.west && a < well.east && b > well.north && b < well.south);
  }
assert.deepEqual(g.index.array, localTerrain().index.array);
console.log("Entrance area and perimeter", span * span - area, rim);
