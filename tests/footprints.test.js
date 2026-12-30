import { test } from "node:test";
import { closeSlice, inFull, openSlice } from "../domain/work-slice.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { rack } from "../domain/parking.js";
import { slideEye } from "../domain/camera.js";
import { anyFootprint, clearFootprints, footprintBlocked, footprintGrid, footprintTiles, publishFootprints, skirtFootprints } from "../domain/footprints.js";
import { atKerb, groundOf } from "../parked-cars.js";
import { carDesigns } from "../domain/road-car.js";
import { createWalkSweep } from "../walk-clearance.js";
import { locate, steer } from "../simulation/walk-cycle.js";
import { pedestrian } from "../simulation/pedestrian-state.js";
import { tileKey, tileSize } from "../domain/grid.js";

const rows = JSON.parse(await readFile(new URL("../public/parking.json", import.meta.url)));
const parked = rows.slice(0, 900).flatMap((row) => [...atKerb(row)]);
const grid = footprintGrid();
for (const car of parked) grid.add(groundOf(car));
const samples = [...parked.filter((c) => c.look).slice(0, 60), ...parked.filter((c) => c.bikes).slice(0, 10)];
assert(samples.length === 70);

test("nothing is solid before its owner has loaded", () => {
  const { x, z } = parked[0];
  assert.equal(footprintBlocked(x, z), false);
  assert.equal(createWalkSweep()({ x, y: 1.7, z }, { x, z }, [], ""), null);
  publishFootprints("parking", grid.near);
  assert.equal(footprintBlocked(x, z), true);
  publishFootprints("other", () => undefined);
  assert.equal(footprintBlocked(x, z), true);
  publishFootprints("other");
});

test("the player stops at a parked car from every side and slides along it", () => {
  const sweep = createWalkSweep();
  for (const car of samples) {
    const { boxes: [{ halfLength, halfDepth }] } = groundOf(car);
    for (const [along, aside] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
      const reach = along ? halfLength + 1.2 : halfDepth + 1.2;
      let eye = { x: car.x + (car.dx * along - car.dz * aside) * reach, y: 1.7, z: car.z + (car.dz * along + car.dx * aside) * reach };
      if (footprintBlocked(eye.x, eye.z)) continue;
      for (let i = 0; i < 40; i++) {
        const to = { x: eye.x + (car.x - eye.x) * 0.1, z: eye.z + (car.z - eye.z) * 0.1 };
        const next = slideEye(eye, to.x, to.z, () => 0, null, sweep(eye, to, [], "")) ?? to;
        eye = { ...eye, x: next.x, z: next.z };
        assert(!footprintBlocked(eye.x, eye.z, 0.3));
      }
    }
  }
  // Below the street the car above does not matter.
  const car = samples[0];
  const below = sweep({ x: car.x + 4, y: -6, z: car.z }, car, [], "");
  assert(!below(car.x, car.z));
});

test("the crowd walks round parked cars without a jump", () => {
  let crossed = 0, widest = 0, startled = 0;
  for (const car of samples)
    for (const offset of [-1.6, -0.7, 0.2, 0.9, 1.9])
      for (const [dx, dz] of [[-car.dz, car.dx], [car.dx, car.dz]]) {
        const length = 16;
        const p = pedestrian({
          x: car.x - dx * length / 2, z: car.z - dz * length / 2, dx, dz, yaw: Math.atan2(dx, dz),
          length, raise: 0, start: 0.9, speed: 1.3, offset, size: 1, phase: 0,
        });
        let last, step = 0;
        for (let t = 0; t < 10.5; t += 1 / 30) {
          locate(p, t);
          skirtFootprints(p);
          steer([p]);
          clearFootprints([p]);
          assert(!footprintBlocked(p.px, p.pz, 0.05), `Inside a car at ${p.px}, ${p.pz}`);
          if (last) step = Math.max(step, Math.hypot(p.px - last[0], p.pz - last[1]));
          last = [p.px, p.pz];
        }
        crossed++;
        startled += step > 0.25;
        widest = Math.max(widest, step);
      }
  assert(crossed === 700);
  // At 1.3 m/s a frame covers 4 cm. Lanes laid straight through several rows
  // may be pushed out of a neighbour now and then, but never thrown.
  assert(startled < crossed * 0.02, "Startled " + startled);
  assert(widest < 0.55, "Largest step " + widest);
});

test("frames cover the drawn car and bicycles keep apart", () => {
  for (const car of samples) {
    const { boxes: [box] } = groundOf(car);
    if (car.look) assert.equal(box.halfLength, carDesigns[car.look.kind].half);
    assert(anyFootprint(car.x + car.dx * 2 , car.z + car.dz * 2, (f) => f.x === car.x));
    if (car.bikes) assert(car.bikes >= rack.stands - 2 && car.bikes <= rack.stands);
  }
  const half = 0.89, bar = 0.3;
  assert(rack.pitch * Math.cos(rack.slant) > 2 * bar + 0.05);
  assert(half * Math.cos(rack.slant) + bar * Math.sin(rack.slant) < 0.95);
  assert((rack.stands - 1) / 2 * rack.pitch + half * Math.sin(rack.slant) + bar * Math.cos(rack.slant) < 2.85);
});

test("block lookups match the world grid across cell, block and tile edges", () => {
  const west = tileKey(-1, 0), east = tileKey(0, 0);
  const pieces = [
    { x: -33, z: 31 }, { x: -4, z: 32 }, { x: -1, z: 33 },
    { x: 1, z: 32 }, { x: 4, z: 31 }, { x: 32, z: 32 },
  ];
  const frame = (_, x, z) => ({ x, z, c: 1, s: 0, boxes: [{ x: 0.25, z: 0, halfLength: 0.6, halfDepth: 0.2 }] });
  const grid = footprintGrid();
  // The queried tile comes first, then the neighbour across the seam.
  const tiles = footprintTiles({
    pieces: (key) => key === west ? pieces.slice(0, 3).map(({ x, z }) => ({ x: x + tileSize, z })) :
      key === east ? pieces.slice(3) : [],
    frame,
  });
  for (const { x, z } of pieces) grid.add(frame(null, x, z));
  for (let x = -40; x <= 40; x++) for (let z = 24; z <= 40; z++) {
    const expected = [...grid.near(x, z) ?? []];
    if (x >= 0) expected.sort((a, b) => Number(a.x < 0) - Number(b.x < 0));
    assert.deepEqual(tiles.near(x, z) ?? [], expected, `at ${x}, ${z}`);
  }
});

test("whoever is shown meets the old pieces until the new ones are sorted, and waits for none", (t) => {
  let now = 0, state = {}, asked = 0;
  t.mock.method(performance, "now", () => (now += 1));
  let list = [{ x: 50, z: 50 }];
  const tiles = footprintTiles({
    pieces: () => (asked++, list), state: () => state,
    frame: (piece, x, z) => ({ x, z, c: 1, s: 0, boxes: [{ x: 0, z: 0, halfLength: 0.4, halfDepth: 0.4 }] }),
  });
  openSlice(0);
  t.after(closeSlice);
  assert.equal(inFull(() => tiles.near(50, 50)).length, 1, "a tile nobody knows is sorted at once");
  list = [...list, { x: 51, z: 50 }];
  state = {};
  assert.equal(inFull(() => tiles.near(50, 50)).length, 1);
  assert.equal(asked, 1, "the new ones can wait");
  closeSlice();
  assert.equal(inFull(() => tiles.near(50, 50)).length, 2);
});
