// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { tread } from "./tread.js";
import {
  createFootTraffic,
  prepareWalkers,
} from "../simulation/foot-traffic.js";
import { appendFootway, packFootways } from "../domain/footway.js";
import { pose } from "../simulation/walk-cycle.js";
import { angleCount } from "../domain/pedestrian-rig.js";
import { createStreetPlatform } from "../application/street-platform.js";
import { decodeStop } from "../street-stop-codec.js";
import { createCrowdDrawList } from "../crowd-draw.js";
import { tileKey, tileSize } from "../domain/grid.js";
import { footprintTiles, publishFootprints } from "../domain/footprints.js";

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
  assert.equal(first.people, undefined, "nobody before somebody looks");
  const seen = [...read()];
  assert(seen.length > 0);
  assert.deepEqual(seen, first.people);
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

test("the borrowed list shrinks before seats and company see it, including released passengers", () => {
  const { walkers, sample } = createFootTraffic();
  const group = walkers(tile, lanes, prepareWalkers(tile, lanes));
  const [released] = prepareWalkers(tile, lanes).people;
  const transfers = { used: new WeakSet(), released: [released] };
  const here = 110 - tileSize;
  const read = (level, platform = { transfers }) => sample(here, 100, 130, 1, true, level, platform);
  const borrowed = read(1);
  assert.deepEqual(borrowed, [...group.people, released]);
  // Transfers can splice a list between samples. No old tail may survive.
  transfers.used.add(borrowed.shift());
  transfers.released.length = 0;
  const check = (list) => assert.deepEqual(list, group.people.slice(1));
  const platform = { transfers, shelters: { skirtShelter() {}, collectSeats: check }, company: { collect: check } };
  assert.equal(read(1, platform), borrowed);
  assert.equal(read(0), borrowed);
  assert.deepEqual(borrowed, []);
  assert.equal(read(1), borrowed);
  check(borrowed);
  assert.deepEqual(sample(here, 100, 0, 2, true, 1), []);
});

test("a tile has people only near the camera, and the same ones when it comes back", () => {
  let turns = 0;
  const { walkers, sample } = createFootTraffic(new Map(), () => turns), group = walkers(tile, lanes);
  const at = (x, radius = 130) => sample(x, 100, radius, 5, true, 1), near = 110 - tileSize;
  const places = () => at(near).map((p) => [p.ax, p.az, p.size, p.coat]);
  at(near);
  assert.equal(group.people, undefined, "not its turn");
  turns = Infinity;
  at(near, 0);
  assert.equal(group.people, undefined, "nobody is seen from high above");
  const before = places(), { corridor } = group;
  assert(before.length > 0);
  at(near + 500);
  assert(group.people, "a short way off they stay");
  at(near + 3000);
  assert.equal(group.people, undefined);
  assert(corridor.retired, "whoever still knows one of them hears of it");
  assert.deepEqual(places(), before);
  for (let i = 0; i < 1000; i++) at(near, 0);
  assert.equal(group.people, undefined, "a long look from above");
});

test("the first crowd comes in small steps, whole, and as it would at once", (t) => {
  // A clock that goes on by 0.4 ms whenever somebody looks.
  let now = 0, looks = 0;
  t.mock.method(performance, "now", () => (looks++, (now += 0.4)));
  const stalls = footprintTiles({
    pieces: () => Array.from({ length: 900 }, (_, i) => ({ x: 4 * (i % 40), z: 6 * Math.floor(i / 40) })),
    frame: (piece, x, z) => ({ x, z, c: 1, s: 0, boxes: [{ x: 0, z: 0, halfLength: 0.4, halfDepth: 0.4 }] }),
  });
  const places = (list) => list.map((p) => [p.ax, p.az, p.size]);
  const crowd = (pace) => {
    // The other crowd must not know the pieces already.
    publishFootprints("stalls", (x, z) => stalls.near(x, z));
    const { walkers, sample } = createFootTraffic(new Map(), () => pace);
    walkers(tile, lanes);
    return () => sample(110 - tileSize, 100, 130, 5, true, 1);
  };
  t.after(() => publishFootprints("stalls"));
  const slow = crowd(3);
  let pictures = 0, list;
  do {
    looks = 0;
    list = slow();
    assert(++pictures < 100);
    if (!list.length) assert(looks < 100);
  } while (!list.length);
  assert(pictures > 3 && pictures < 60, `not in one piece, but ${pictures} pictures`);
  // Whoever stands sways a little from the second sample on.
  const spread = places(slow());
  assert(spread.length > 0);
  stalls.forget(tile.key);
  const whole = crowd(Infinity);
  whole();
  assert.deepEqual(spread, places(whole()));
});

test("people come a few at a time, the nearest tile first, and are prepared from above", (t) => {
  let now = 0;
  t.mock.method(performance, "now", () => (now += 0.1));
  publishFootprints("none", () => undefined);
  t.after(() => publishFootprints("none"));
  const far = { x: tile.x + 1, y: tile.y, key: "far" };
  const lanesFrom = (x) => {
    const list = [];
    for (let k = 0; k < 40; k++) appendFootway(list, x, 20 + 5 * k, x + 200, 20 + 5 * k, 6, 0);
    return new Float32Array(list);
  };
  const begin = () => {
    const { walkers, sample } = createFootTraffic(new Map(), () => 3);
    const groups = [walkers(far, lanesFrom(20)), walkers(tile, lanesFrom(tileSize - 320))];
    return { groups, at: (radius, soon) => sample((tile.x + 1) * tileSize - 100, 100, radius, 5, true, 1, undefined, soon).length };
  };
  const come = ({ groups, at }) => {
    const counts = [];
    for (let k = 0; k < 300 && !(groups[0].shown >= groups[0].people?.length); k++) {
      counts.push(at(400));
      assert(!groups[0].shown || groups[1].shown >= groups[1].people.length, "the nearest tile first");
    }
    return counts;
  };
  const cold = come(begin()), first = cold.findIndex((n) => n > 0);
  assert(new Set(cold).size > 3, `not all at once: ${cold}`);
  assert(cold.every((n, i) => !i || n >= cold[i - 1]), "and nobody goes again");
  const warm = begin();
  for (let k = 0; k < 300; k++) assert.equal(warm.at(0, 455), 0, "nobody is seen from above");
  assert(warm.groups.every((group) => group.people && !group.shown));
  const counts = come(warm);
  assert(counts[0] > 0 && first > 0, "no empty street after a look from above");
  assert.equal(counts.at(-1), cold.at(-1));
});

test("the opening forecast saves obstacle lookups without starting the walkers", (t) => {
  t.after(() => publishFootprints("opening"));
  const run = (lead, start) => {
    let misses = 0;
    publishFootprints("opening", () => { misses++; });
    const { walkers, sample } = createFootTraffic();
    const group = walkers(tile, lanes, prepareWalkers(tile, lanes));
    const at = (time, radius) => sample(110 - tileSize, 100, radius, time, true, 1, undefined, 130, lead);
    assert.equal(at(10, 0).length, 0);
    assert(misses > 0 && !group.shown && group.people.every(p => p.time === undefined));
    misses = 0;
    const frames = [start, start + 0.03].map(time => at(time, 130).map(p =>
      [p.start, p.time, p.dt, p.ax, p.az, p.px, p.pz, p.dir, p.leg, p.walk, p.phase]));
    assert.equal(frames[0].length, group.people.length);
    return { frames, misses };
  };
  for (const start of [10.01, 13, 90]) {
    const live = run(0, start), forecast = run(3, start);
    assert.deepEqual(forecast.frames, live.frames);
    if (start === 13) assert(forecast.misses < live.misses);
  }
});

test("an interrupted forecast cannot hide new obstacles at admission", (t) => {
  let now = 0;
  t.mock.method(performance, "now", () => now);
  t.after(() => publishFootprints("opening"));
  const { walkers, sample } = createFootTraffic(new Map(), () => 3);
  const group = walkers(tile, lanes, prepareWalkers(tile, lanes));
  publishFootprints("opening", () => { now += 4; });
  const at = (time, radius) => sample(110 - tileSize, 100, radius, time, true, 1, undefined, 130, 3);
  at(10, 0);
  assert(now > 0 && !group.asked && !group.shown);
  const first = group.people[0];
  const obstacle = { x: first.ax, z: first.az, c: 1, s: 0,
    boxes: [{ x: 0, z: 0, halfLength: 0.4, halfDepth: 0.4 }] };
  publishFootprints("opening", () => [obstacle]);
  assert.equal(at(13, 130)[0], first);
  assert(Math.hypot(first.ax - obstacle.x, first.az - obstacle.z) > 0.4);
  assert.equal(first.time, 13);
  assert.equal(first.dt, 0);
});

test("only the current picture can reuse a newcomer's successful rehearsal", () => {
  const { walkers, sample } = createFootTraffic();
  const group = walkers(tile, lanes, prepareWalkers(tile, lanes));
  let visits = 0, lastVisit;
  const platform = {
    shelters: { skirtShelter(p) { visits++; lastVisit = p.time; }, collectSeats() {} },
    transfers: { used: new WeakSet(), released: [] },
  };
  const here = 110 - tileSize;
  const read = (time, radius = 130) => sample(here, 100, radius, time, true, 1, platform, 130, 3);
  const [away, first] = group.people;
  platform.transfers.used.add(away);
  const list = read(2);
  assert.equal(visits, group.people.length, "place each newcomer only once");
  assert.deepEqual(list, group.people.slice(1));
  assert.equal(away.time, undefined);
  assert.equal(first.time, 2);
  assert.equal(first.dt, 0);
  // There can be another rehearsal from above between two visible pictures.
  visits = 0;
  read(3, 0);
  assert.equal(lastVisit, 3, "no forecast once anyone has walked");
  assert.equal(visits, group.people.length);
  visits = 0;
  read(3);
  assert.equal(visits, group.people.length - 1, "even an unchanged clock needs a new sample");
  // Jump away and back within one step. The previous clock still exists
  // when the walkers rehearse, but the new appearance starts from rest.
  sample(here + 310, 100, 130, 3.01, true, 1, platform);
  read(3.02);
  assert.equal(first.time, 3.02);
  assert.equal(first.dt, 0);
});

test("admission after a rehearsal timeout still checks missing obstacles in full", (t) => {
  let now = 0, queries = 0;
  t.mock.method(performance, "now", () => now++);
  publishFootprints("late", () => { queries++; });
  t.after(() => publishFootprints("late"));
  // The slice admits one batch but runs out before the first footprint lookup.
  const { walkers, sample } = createFootTraffic(new Map(), () => 2);
  // Use cells that have never had a cached answer from another owner.
  const fresh = { x: -3, y: 0, key: tileKey(-3, 0) };
  walkers(fresh, lanes, prepareWalkers(fresh, lanes));
  const read = (platform) => sample(110 - 3 * tileSize, 100, 130, 1, true, 1, platform);
  for (let i = 0; i < 20; i++) assert.equal(read().length, 0);
  assert.equal(queries, 0);
  let placed = false;
  const platform = { shelters: { skirtShelter() { if (queries) placed = true; }, collectSeats() {} } };
  assert(read(platform).length > 0);
  assert(placed, "queried while placing walkers, before clearance");
});

test("the rehearsal comes to an end although everybody walks on", (t) => {
  let now = 0, second = 5;
  t.mock.method(performance, "now", () => (now += 0.1));
  // The first question about a place always takes time, as if everything there were new.
  publishFootprints("slow", () => void performance.now());
  t.after(() => publishFootprints("slow"));
  const { walkers, sample } = createFootTraffic(new Map(), () => 3), crowded = [];
  for (let k = 0; k < 12; k++) appendFootway(crowded, 20, 20 + 12 * k, 220, 20 + 12 * k, 6, 0);
  walkers(tile, new Float32Array(crowded));
  let pictures = 0;
  while (!sample(110 - tileSize, 100, 130, second += 1 / 30, true, 1).length) pictures++;
  assert(pictures < 32, `empty for ${pictures} pictures`);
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

test("the crowd limit respects fractional distances and stable ties", () => {
  const select = createCrowdDrawList(), eye = { x: 0, y: 1, z: 0 };
  const group = [1.4, 1.2, -1.2, 1.1, 0, 900, 1023].map(px => ({ px, pz: 0 }));
  group.push({ px: 0, pz: 0, seated: true, y: 2.3 });
  const compare = (actors, limit) => {
    const distance = p => p.px ** 2 + (p.seated ? (p.y - eye.y) ** 2 : 0);
    const expected = [...actors].sort((a, b) => distance(a) - distance(b)).slice(0, limit);
    const actual = select(actors, limit, "", eye);
    assert.equal(actual.length, expected.length);
    for (let i = 0; i < actual.length; i++) assert.equal(actual[i].actor, expected[i]);
  };
  for (const limit of [0, 1, 3, 5, Infinity]) compare(group, limit);
  compare([...group, { px: 1024, pz: 0 }], 3);
  const large = Array.from({ length: 4097 }, (_, i) => ({ px: (4096 - i) / 8, pz: 0 }));
  compare(large, 460);
  compare(large.slice(1), 460);
  compare(group.reverse(), 3);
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
  // Shrink before sorting, even if an old record would be nearer.
  assert.deepEqual(east([b], 2, "", { x: 0, z: 0 }), [first]);
  assert.deepEqual(east([], 2, "", { x: 0, z: 0 }), []);
  assert.equal(east(actors, 1, "", { x: 10, z: 0 })[0], first);
});

test("walking lanes keep their population across permutations and unrelated edits", () => {
  const east = [50, 100, 170, 100, 3, 0, 0];
  const south = [110, 40, 110, 160, 2, 0, 0];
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
    [0, 0, 0, 0, 1, 0, 0],
    [0, 0, 1, 0, -1, 0, 0],
    [0, 0, 1, 0, NaN, 0, 0],
  ])
    assert.throws(() => people(lane), /Invalid walking lane/);
});

test("steering at a tile seam survives reversed publication and remount", () => {
  const right = { x: 0, y: 0, key: tileKey(0, 0) };
  const west = [tile, [tileSize - 0.1, 50, tileSize - 0.1, 110, 5, 0, 0]];
  const east = [right, [0.1, 50, 0.1, 110, 5, 0, 0]];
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

test("the simulation owns bench passengers even when no stop furniture is drawn", async () => {
  const platform = createStreetPlatform({ height: () => 2 });
  const world = createFootTraffic();
  const row = decodeStop([0, 0, 0, 6, "H2044", "Rautatientori", "23", 0, 0]);
  const feed = { actors: [], online: false, time: 12 };
  await platform.prepare();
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

test("companions walk, turn and stop beside each other with everyone's usual clearance", () => {
  const world = createFootTraffic();
  const paths = [];
  appendFootway(paths, 50, 100, 170, 100, 5, 0);
  appendFootway(paths, 50, 130, 110, 130, 1, 0);
  world.walkers(tile, new Float32Array(paths));
  let stops = 0, trios = 0, closest = Infinity;
  const out = { angles: new Float32Array(angleCount) };
  const feet = new Map();
  let slip = 0, planted = 0;
  for (let f = 0; f < 60 * 120; f++) {
    const people = world.sample(110 - tileSize, 115, 140, 500 + f / 60, true, 1);
    const parties = new Map();
    for (const p of people) {
      if (p.party) parties.set(p.party, [...(parties.get(p.party) ?? []), p]);
      pose(p, out);
      for (let k = 0; k < 2; k++) {
        const at = tread(p, out, k), [, , down] = at;
        const key = people.indexOf(p) * 2 + k, last = feet.get(key);
        if (down && last?.[2]) {
          slip += Math.hypot(at[0] - last[0], at[1] - last[1]) * 60;
          planted++;
        }
        feet.set(key, at);
      }
    }
    assert(parties.size > 0);
    for (const party of parties.values()) {
      assert(party.length === 2 || party.length === 3);
      if (party.length === 3) trios++;
      const [a, b] = party;
      const gap = Math.hypot(a.px - b.px, a.pz - b.pz);
      assert(gap < 2.6, "Companions parted by " + gap);
      const along = (a.ax - a.x) * a.dx + (a.az - a.z) * a.dz;
      if (a.walk < 0.01 && a.rest && Math.abs(along - a.stop) < 0.001) {
        stops++;
        // They face each other across the gap.
        const apart = Math.hypot(b.ax - a.ax, b.az - a.az);
        assert(apart > 0.55 && apart < 0.8, "Standing " + apart + " m apart");
        const x = (b.ax - a.ax) / apart, z = (b.az - a.az) / apart;
        assert(Math.sin(a.dir) * x + Math.cos(a.dir) * z > 0.9);
        assert(Math.sin(b.dir) * x + Math.cos(b.dir) * z < -0.9);
      }
    }
    for (let i = 0; i < people.length; i++)
      for (let j = 0; j < i; j++)
        closest = Math.min(closest, Math.hypot(people[i].px - people[j].px, people[i].pz - people[j].pz));
  }
  assert(stops > 100 && trios > 0, `stops ${stops} trios ${trios}`);
  assert(closest > 0.5, "Minimum separation " + closest);
  assert(slip / planted < 0.08, "Mean slip of a planted foot " + slip / planted);
});

// Two crowds with the same people: one is worked out in full, the other by what is seen.
function twoCrowds(view, step = 1 / 30) {
  const list = [];
  for (let k = 0; k < 24; k++) {
    appendFootway(list, 40, 30 + 6 * k, 240, 30 + 6 * k, 3, 0);
    appendFootway(list, 45 + 8 * k, 25, 45 + 8 * k, 180, 2, 0);
  }
  const lanes = new Float32Array(list), crowds = [undefined, view].map((view) => {
    const traffic = createFootTraffic(), group = traffic.walkers(tile, lanes);
    return { group, sample: (time) => traffic.sample(140 - tileSize, 100, 200, time, true, 1, view && { view }) };
  });
  let time = 100;
  return { crowds, next() { time += step; return crowds.map(({ sample }) => [...sample(time)]); } };
}
const nearest = (list) => {
  let least = Infinity;
  for (let i = 0; i < list.length; i++) for (let j = 0; j < i; j++) {
    const a = list[i], b = list[j];
    if (a.party && a.party === b.party || Math.abs(a.raise - b.raise) > 0.38 || a.locked && b.locked) continue;
    least = Math.min(least, Math.hypot(a.px - b.px, a.pz - b.pz) / (0.337 * (Math.max(0.872, a.size) + Math.max(0.872, b.size))));
  }
  return least;
};

test("unseen people take turns, evenly, and stay where they would have been", () => {
  const { next } = twoCrowds({ eye: { x: 0, z: 0 }, sees: () => false });
  let most = 0, off = 0, sum = 0, looked = 0;
  const waits = new Map();
  for (let k = 0; k < 600; k++) {
    const [full, some] = next();
    assert.equal(some.length, full.length);
    if (k < 10) continue;
    const worked = some.filter((p) => !p.coasts);
    most = Math.max(most, worked.length / some.length);
    for (const p of some) { waits.set(p, p.coasts ? (waits.get(p) ?? 0) + 1 : 0); assert(waits.get(p) < 8); }
    for (const [i, p] of some.entries()) {
      const d = Math.hypot(p.px - full[i].px, p.pz - full[i].pz);
      off = Math.max(off, d); sum += d; looked++;
    }
  }
  assert(most < 0.2, `${most} of them in one picture`);
  assert(sum / looked < 0.05, `${sum / looked} m off in the mean`);
  // They may give way to somebody on the other side.
  assert(off < 1.5, `${off} m off at most`);
});

test("nobody jumps when they come into view, and all keep their distance there, also from stalls", (t) => {
  // Stalls beside the middle of the lanes and posts on them.
  const pieces = [];
  for (let k = 0; k < 40; k++) pieces.push({ x: 50 + 22 * (k % 9) - tileSize, z: 31 + 6 * (k % 23), c: 1, s: 0,
    boxes: [k % 2 ? { x: 0, z: 0, halfLength: 0.1, halfDepth: 0.1 } : { x: 0, z: 0.4, halfLength: 1.2, halfDepth: 0.6 }] });
  publishFootprints("pieces", () => pieces);
  t.after(() => publishFootprints("pieces"));
  const inside = (p) => pieces.some(({ x, z, boxes: [b] }) => Math.abs(p.px - x - b.x) < b.halfLength + 0.1 && Math.abs(p.pz - z - b.z) < b.halfDepth + 0.1);
  let within = 0, leaps = 0, leapsFull = 0;
  // The view swings over the lanes, as when somebody looks about.
  let edge = 0;
  const { next } = twoCrowds({ eye: { x: 140 - tileSize, z: 100 }, sees: (x) => Math.abs(x + tileSize - edge) < 46 });
  const last = new Map();
  let jump = 0, usual = 0, close = Infinity, closeFull = Infinity, came = 0;
  for (let k = 0; k < 900; k++) {
    edge = 140 + 100 * Math.sin(k / 25);
    const [full, some] = next(), seen = [];
    for (const [list, all] of [["full", full], ["some", some]]) for (const p of all) {
      const before = last.get(p), step = before && Math.hypot(p.px - before.x, p.pz - before.z);
      const inView = Math.abs(p.px + tileSize - edge) < 45;
      if (k > 10 && list === "full") {
        usual = Math.max(usual, step);
        if (inView && step > 0.3) leapsFull++;
      }
      if (k > 10 && list === "some" && inView) {
        assert(!p.coasts, "whoever is seen is worked out");
        jump = Math.max(jump, step);
        if (step > 0.3) leaps++;
        if (!before.inView) came++;
        seen.push(p);
        if (inside(p)) within++;
      }
      last.set(p, { x: p.px, z: p.pz, inView });
    }
    if (k > 10 && k % 5 === 0) {
      close = Math.min(close, nearest(seen));
      closeFull = Math.min(closeFull, nearest(full));
    }
  }
  assert(came > 100);
  assert(jump < usual + 0.05, `a step of ${jump} m, ${usual} is usual`);
  // Among so many pieces some are pushed round a corner at once, also in the full crowd.
  assert(leaps <= leapsFull * 1.1 + 5, `${leaps} steps over 0.3 m, ${leapsFull} are usual`);
  assert.equal(within, 0, "nobody in a stall");
  assert(close > closeFull - 0.05, `${close} of their room, ${closeFull} is usual`);
});

test("lanes that come sorted from the worker have the same people", () => {
  const list = [];
  for (let k = 0; k < 40; k++) appendFootway(list, 300 - 7 * (k % 17), 20 + 9 * k, 420, 30 + 9 * k, 1 + k % 3, k % 5 ? 0 : 0.2, k % 7 ? 0 : 1);
  const loose = Float32Array.from([...list, ...list.slice(0, 21)]), sorted = packFootways(loose);
  assert.equal(sorted.length, list.length, "doubles are out");
  assert.notDeepEqual([...sorted], list, "they were in another order");
  assert.deepEqual(packFootways(sorted), sorted);
  const plain = (lanes) => prepareWalkers(tile, lanes).people.map((p) => [p.x, p.z, p.offset, p.start, p.speed, p.size, p.skin, p.level, p.party, p.tour?.total]);
  assert(plain(loose).length > 100);
  assert.deepEqual(plain(sorted), plain(loose));
});
