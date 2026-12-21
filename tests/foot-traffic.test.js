import test from "node:test";
import assert from "node:assert/strict";
import {
  createFootTraffic,
  prepareWalkers,
} from "../simulation/foot-traffic.js";
import { appendFootway } from "../domain/footway.js";
import { createCrowdDrawList } from "../crowd-draw.js";
import { tileKey, tileSize } from "../domain/grid.js";

const tile = Object.freeze({ x: -1, y: 0, key: tileKey(-1, 0) });
const packed = [];
appendFootway(packed, 50, 100, 170, 100, 3, 0);
appendFootway(packed, 110, 40, 110, 160, 2, 0);
const lanes = new Float32Array(packed);

test("only publication replaces a pedestrian group and retirement follows its actual corridor", () => {
  const { walkers, sample } = createFootTraffic();
  const first = walkers(tile, lanes);
  const replacement = prepareWalkers(tile, lanes);
  assert.throws(
    () => walkers({ ...tile }, lanes, replacement),
    /different tile/,
  );
  const read = () => sample(110 - tileSize, 100, 130, 1, true, 1);
  assert(first.people.length > 0);
  assert.deepEqual(read(), first.people);
  assert.throws(() => walkers(tile, lanes.subarray(1)), /Incomplete/);
  assert(!first.corridor.retired);
  walkers(tile);
  assert(first.corridor.retired);
  assert(!replacement.corridor.retired);
  assert.equal(read().length, 0);
  walkers(tile, lanes, replacement);
  assert.throws(() => walkers(tile, lanes, first), /retired/);
  assert(read().every((p) => p.corridor === replacement.corridor));
  const next = walkers(tile, lanes);
  assert(replacement.corridor.retired);
  assert(!next.corridor.retired);
  walkers(tile);
  walkers(tile);
  assert(next.corridor.retired);
});

test("street trajectories and transfer input survive camera, filter and draw budget changes", () => {
  const simulate = (limit, filter, eye) => {
    const traffic = createFootTraffic();
    traffic.walkers(tile, lanes);
    const frames = [],
      select = createCrowdDrawList();
    const platform = {
      transfers: {
        released: [],
        used: new WeakSet(),
        step(actors) {
          frames.push(actors.map((p) => [p.px, p.pz, p.vx, p.vz, p.phase]));
        },
      },
    };
    for (let i = 0; i < 60; i++) {
      const actors = traffic.sample(
        110 - tileSize,
        100,
        130,
        i / 60,
        true,
        1,
        platform,
      );
      const draw = select(actors, limit, filter, eye);
      assert.equal(draw.length, Math.min(limit, actors.length));
    }
    assert.equal(frames.length, 60);
    assert(frames[0].length > 5);
    assert.notDeepEqual(frames[0], frames.at(-1));
    return frames;
  };
  const full = simulate(Infinity, "", { x: 5, z: 5 });
  assert.deepEqual(simulate(0, "tram", { x: 160, z: 160 }), full);
  assert.deepEqual(simulate(1, "bus", { x: 50, z: 95 }), full);
});

test("a station can supply commuters without mounting a concourse mesh", () => {
  let created = 0;
  const station = {
    near: () => true,
    create: () => {
      created++;
      return [];
    },
    sample: () => true,
  };
  const traffic = createFootTraffic(new Map([[tile.key, station]]));
  traffic.walkers(tile, lanes);
  for (let i = 0; i < 3; i++)
    traffic.sample(110 - tileSize, 100, 100, i, true, 1);
  assert.equal(created, 1);
});

test("separate views neither overwrite detail history nor reorder the street", () => {
  const east = createCrowdDrawList(), west = createCrowdDrawList();
  const a = Object.freeze({ px: 0, pz: 0 });
  const b = Object.freeze({ px: 10, pz: 0 });
  const actors = Object.freeze([a, b]);
  const first = east(actors, 1, "", { x: 9, z: 0 })[0];
  assert.equal(first.actor, b);
  first.detailed = true;
  const other = west(actors, 2, "", { x: 0, z: 0 });
  assert.equal(other[0].actor, a);
  assert.equal(other[1].actor, b);
  assert.equal(other[1].detailed, false);
  assert.equal(first.distance, 1);
  const resumed = east(actors, 2, "", { x: 0, z: 0 });
  assert.equal(resumed[1], first);
  assert.equal(resumed[1].detailed, true);
  assert.equal(resumed[1].distance, 100);
});
