// Trunks, posts and piers stop the player, and the crowd goes round them.
import assert from "node:assert/strict";
import { test } from "node:test";
import { slideEye } from "../domain/camera.js";
import { shrub } from "../domain/foliage-atlas.js";
import { footprintBlocked, sortBlocks } from "../domain/footprints.js";
import { tileSize } from "../domain/grid.js";
import { north, pasilaPiers, pasilaTile, supports, west } from "../pasila.js";
import { clearFootprints, skirtFootprints } from "../domain/footprints.js";
import { pedestrian } from "../simulation/pedestrian-state.js";
import { locate } from "../simulation/walk-cycle.js";
import { useDecks } from "../terrain.js";
import { publishTrunks, standing } from "../trunks.js";
import { createWalkSweep } from "../walk-clearance.js";
import { tileKey } from "../domain/grid.js";

// Without a terrain the ground is at zero, where only registered trees stand.
const birch = 3, tiles = new Map(), home = tileKey(0, 0);
const plant = (grove, posts = []) => tiles.set(home, { x: 0, y: 0, grove: Float32Array.from(grove), posts: Float32Array.from(posts) });
publishTrunks(tiles, tileSize);

test("a trunk is as thick as its crown is wide, and a bush lets everybody through", () => {
  plant([100, 100, 5, 6, birch, 120, 100, 5, 6, shrub], [140, 100]);
  assert(footprintBlocked(100.3, 100, 0) && !footprintBlocked(100.4, 100, 0));
  assert(!footprintBlocked(120, 100));
  assert(footprintBlocked(140, 100, 0) && !footprintBlocked(140.2, 100, 0));
});

test("a new grove counts at once and leaves with its tile", () => {
  plant([200, 200, 4, 5, birch]);
  assert(footprintBlocked(200, 200) && !footprintBlocked(100, 100));
  tiles.delete(home);
  assert(!footprintBlocked(200, 200));
});

test("nobody on a bridge is stopped by the tree below it", () => {
  useDecks((x, z, y) => (x > 300 ? 6 : y));
  plant([299, 50, 4, 5, birch, 310, 50, 4, 5, birch]);
  assert(footprintBlocked(299, 50) && !footprintBlocked(310, 50));
  useDecks();
});

test("the player stops at a trunk, slides round it and is never held inside", () => {
  plant([100, 100, 5, 6, birch], [103, 100]);
  const sweep = createWalkSweep();
  const go = (eye, x, z) => { const to = { x, z }; return { ...eye, ...(slideEye(eye, x, z, () => 0, null, sweep(eye, to, [], "")) ?? to) }; };
  let eye = { x: 90, y: 1.7, z: 100 };
  for (let i = 0; i < 60; i++) eye = go(eye, eye.x + 0.3, eye.z);
  assert(eye.x < 99.4 && eye.x > 99);
  for (let i = 0; i < 90; i++) eye = go(eye, eye.x + 0.2, eye.z + 0.1);
  assert(eye.x > 105, `held at ${eye.x}, ${eye.z}`);
  eye = { x: 100, y: 1.7, z: 100 };
  for (let i = 0; i < 20; i++) eye = go(eye, eye.x + 0.2, eye.z);
  assert(eye.x > 101);
});

test("the crowd passes a row of trunks without touching or jumping", () => {
  plant(Array.from({ length: 6 }, (_, i) => [20 + 7 * i, 300 + 0.3 * (i % 3), 5, 6, birch]).flat(), [24, 300.2]);
  for (const offset of [-1.2, -0.5, 0, 0.4, 1.1]) {
    const p = pedestrian({ x: 10, z: 300, dx: 1, dz: 0, yaw: Math.PI / 2, length: 60, start: 0, speed: 1.4, offset, size: 1, raise: 0 });
    let last;
    for (let t = 0; t < 42; t += 1 / 30) {
      locate(p, t);
      skirtFootprints(p);
      p.px = p.ax; p.pz = p.az;
      clearFootprints([p]);
      assert(!footprintBlocked(p.px, p.pz, 0.2), `${offset} at ${p.px}, ${p.pz}`);
      if (last) assert(Math.hypot(p.px - last[0], p.pz - last[1]) < 0.2, `jump of ${Math.hypot(p.px - last[0], p.pz - last[1])} at ${p.px}`);
      last = [p.px, p.pz];
    }
  }
});

test("the piers of Pasila are solid as soon as their tile stands", () => {
  pasilaPiers(Object.values(supports).flat(), (u, v) => assert(!footprintBlocked(u + west, v + north)));
  tiles.set(pasilaTile, { x: west / tileSize, y: north / tileSize });
  pasilaPiers(Object.values(supports).flat(), (u, v) => {
    if (u < 0 || v < 0 || u > tileSize || v > tileSize) return;
    assert(footprintBlocked(u + west, v + north) && !footprintBlocked(u + west + 1, v + north));
  });
});

test("a post beyond the seam of a tile stops whoever walks beside it", () => {
  const next = tileKey(0, 1);
  plant([], []);
  tiles.set(next, { x: 0, y: 1, grove: new Float32Array(), posts: Float32Array.of(500, 0.1) });
  assert(footprintBlocked(500, tileSize - 0.1) && footprintBlocked(500, tileSize + 0.2) && !footprintBlocked(500, tileSize - 1));
  tiles.delete(next);
  assert(!footprintBlocked(500, tileSize - 0.1));
});

test("trees that come sorted from the worker stand where unsorted ones do", (t) => {
  // Everywhere in the tile, at its seams and a little beyond them, with a few bushes.
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647, grove = new Float32Array(5 * 3000);
  for (let i = 0; i < grove.length; i += 5) grove.set([random() * (tileSize + 8) - 4, random() * (tileSize + 8) - 4, 3 + 5 * random(), 6, random() < 0.1 ? shrub : birch], i);
  const posts = Float32Array.of(140, 100, 31.9, 64.1), plain = new Map(), sorted = new Map();
  for (const [x, y] of [[0, 0], [1, 0], [0, 1]]) {
    plain.set(tileKey(x, y), { x, y, grove, posts });
    sorted.set(tileKey(x, y), { x, y, grove, posts, groveBlocks: sortBlocks(grove, 5) });
  }
  assert.equal(standing(home, sorted.get(home), tileSize).filter(({ tree }) => tree).length, 0, "nothing is left to sort");
  assert(standing(home, plain.get(home), tileSize).filter(({ tree }) => tree).length > 2500);
  t.after(() => publishTrunks(tiles, tileSize));
  const places = Array.from({ length: 120000 }, (_, k) => k % 4 ? [random() * tileSize * 1.5, random() * tileSize * 1.5] : [tileSize + 8 * random() - 4, random() * tileSize]);
  const found = [plain, sorted].map((map) => {
    publishTrunks(map, tileSize);
    return places.map(([x, z]) => footprintBlocked(x, z));
  });
  assert(found[0].filter(Boolean).length > 300);
  assert.deepEqual(found[1], found[0]);
});
