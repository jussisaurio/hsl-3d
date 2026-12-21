import test from "node:test";
import assert from "node:assert/strict";
import {
  createFootTraffic,
  prepareWalkers,
} from "../simulation/foot-traffic.js";
import { appendFootway } from "../domain/footway.js";
import { createStreetPlatform } from "../application/street-platform.js";
import { decodeStop } from "../street-stop-codec.js";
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
    const platform = createStreetPlatform({ sampleCars: () => [] });
    platform.transfers = {
      released: [],
      used: new WeakSet(),
      step(actors) {
        frames.push(actors.map((p) => [p.px, p.pz, p.vx, p.vz, p.phase]));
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
      platform.resolve({ actors, radius: 130, nearbySidewalks: traffic.nearbySidewalks }, null, 0);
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
  const east = createCrowdDrawList(),
    west = createCrowdDrawList();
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

test("walking lanes keep their population across permutations and unrelated edits", () => {
  const east = [50, 100, 170, 100, 3, 0];
  const south = [110, 40, 110, 160, 2, 0];
  const people = (...paths) =>
    prepareWalkers(tile, new Float32Array(paths.flat())).people;
  const baseline = people(east, south);
  assert.deepEqual(people(south, east), baseline);
  assert.deepEqual(people(east, south, east), baseline);
  assert.deepEqual(
    people(south, east).filter((p) => p.dx === 1),
    people(east),
  );
  for (const lane of [
    [0, 0, 0, 0, 1, 0],
    [0, 0, 1, 0, -1, 0],
    [0, 0, 1, 0, NaN, 0],
  ])
    assert.throws(() => people(lane), /Invalid walking lane/);
});

test("steering at a tile seam survives reversed publication and remount", () => {
  const right = { x: 0, y: 0, key: tileKey(0, 0) };
  const west = [tile, [tileSize - 0.1, 50, tileSize - 0.1, 110, 5, 0]];
  const east = [right, [0.1, 50, 0.1, 110, 5, 0]];
  function sample(order) {
    const world = createFootTraffic();
    for (const [entry, paths] of order) world.walkers(entry, paths);
    const frames = [];
    for (let i = 0; i < 30; i++) {
      const people = world.sample(0, 80, 40, i / 60, true, 1);
      assert(people.some((p) => p.x < 0) && people.some((p) => p.x > 0));
      frames.push(people.map((p) => [p.x, p.px, p.pz, p.speed, p.phase]));
    }
    return frames;
  }
  const expected = sample([west, east]);
  assert.deepEqual(sample([east, west]), expected);
  assert.deepEqual(sample([west, east, west]), expected);
});

test("the simulation owns bench passengers even when no stop furniture is drawn", () => {
  const platform = createStreetPlatform({ height: () => 2 });
  const world = createFootTraffic();
  const row = decodeStop([0, 0, 0, 6, "H2044", "Rautatientori", "23", 0, 0]);
  const feed = { actors: [], online: false, time: 12 };
  platform.sample(feed, 12, 30, [row]);
  const actors = world.sample(0, 0, 50, 12, true, 1, platform);
  const seat = actors.find((p) => p.bench?.row === row);
  assert(seat);
  const view = createCrowdDrawList();
  const draw = (visible) =>
    view(actors, 100, "", { x: 0, y: 2, z: 0 }, undefined, visible);
  assert.equal(draw(() => false).length, 0);
  assert.equal(draw((stop) => stop === row)[0].actor, seat);
  platform.sample(feed, 12.1, 30, [row]);
  assert(world.sample(0, 0, 50, 12.1, true, 1, platform).includes(seat));
  platform.sample(feed, 12.2, Infinity);
  assert.equal(world.sample(0, 0, 50, 12.2, true, 1, platform).length, 0);
  assert.equal(platform.shelters.roofs.length, 0);
});
