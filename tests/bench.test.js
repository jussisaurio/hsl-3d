// One of the quick checks: npm run test:contracts
import { decodeStop } from "../street-stop-codec.js";
import test from "node:test";
import assert from "node:assert/strict";
import { createShelterLife } from "../simulation/shelter-life.js";
function setup() {
  const { collectSeats, placeShelters } = createShelterLife();
  const seat = decodeStop([
    0,
    0,
    -Math.PI / 2,
    6,
    "H2044",
    "Rautatientori",
    "23",
    0,
    0,
  ]);
  seat.poleId = 1020116;
  placeShelters([seat], () => 0);
  const v = {
    id: "bench-bus",
    mode: "bus",
    line: "23",
    x: -4,
    z: 21,
    speed: 5,
    time: 11,
    angle: 0,
    doors: 0,
  };
  const point = { line: v.line, time: 11, nextStop: 1020115 };
  const stream = {
    id: v.id,
    mode: v.mode,
    cursor: 0,
    points: [point, { ...point, time: 12, nextStop: 1020116 }],
  };
  const world = {
    time: 11.2,
    online: true,
    history: () => stream,
    vehicles: [v],
  };
  let clock = 0;
  function tick(frames = 90) {
    const list = [];
    for (let i = 0; i < frames; i++) {
      list.length = 0;
      collectSeats(list, [[1, 1, 1]], 0, 0, 50, 1, world, (clock += 1 / 60));
    }
    return list[0].bench.pose;
  }
  return { v, point, world, tick };
}
test("a bench follows the displayed next pole, tracks an arrival and relaxes on departure", () => {
  const { v, point, tick } = setup();
  assert.equal(tick().focus, 0);
  point.nextStop = 1020116;
  const start = tick(18);
  assert(start.focus > 0 && start.focus < 1);
  const look = tick();
  assert(look.turn < -1 && look.focus > 0.99 && look.open === 0);
  v.speed = 0;
  v.z = -2;
  v.doors = 1;
  point.nextStop = 1020117;
  assert(tick().turn > 0 && look.open > 0.99);
  v.doors = 0;
  v.speed = 4;
  assert(tick(150).focus < 0.01 && look.open < 0.01);
});
test("attention ignores display filters", () => {
  const { v, point, world, tick } = setup();
  point.nextStop = 1020116;
  world.filter = "tram";
  assert(tick().focus > 0.99);
});
test("reject stale or unrelated traffic", () => {
  const { v, point, world, tick } = setup();
  point.nextStop = 1020116;
  for (const patch of [
    { x: 4 },
    { mode: "tram" },
    { angle: 180 },
    { time: 7 },
    { time: 12 },
    { speed: 0 },
    { line: "23N" },
  ]) {
    const initial = { ...v };
    Object.assign(v, patch);
    assert.equal(tick().focus, 0);
    Object.assign(v, initial);
  }
  world.online = false;
  v.z = 10;
  v.line = "23N";
  assert.equal(tick().focus, 0);
  v.line = "23";
  assert(tick().focus > 0.99);
});
test("an open door on a reassigned run cannot inherit the last arrival", () => {
  const { v, point, tick } = setup();
  point.nextStop = 1020116;
  assert(tick().focus > 0.99);
  v.speed = 0;
  v.z = -2;
  v.doors = 1;
  v.to = point.to = "Depot";
  point.nextStop = 1020117;
  assert(tick(150).focus < 0.01);
});

test("stop refresh preserves bench state and independent scenes cannot clear it", () => {
  const a = createShelterLife(),
    b = createShelterLife();
  const row = decodeStop([0, 0, 0, 6, "H2044", "Rautatientori", "23", 0, 0]);
  const second = decodeStop([9, 0, 0, 2, "H0010", "Test", "", 9, 0]);
  const read = (world) => {
    const seats = [];
    world.collectSeats(seats, [1], 0, 0, 50);
    return seats[0];
  };
  a.placeShelters([row], () => 3);
  const seat = read(a);
  seat.bench.pose.focus = 0.8;
  b.placeShelters([row], () => 9);
  assert.notEqual(read(b), seat);
  b.placeShelters([], () => 0);
  assert(!read(b));
  a.placeShelters([second, row], () => 4);
  assert.equal(read(a), seat);
  assert.equal(seat.bench.pose.focus, 0.8);
  assert.equal(seat.y, 4.074);
  const roofs = a.roofs;
  assert.throws(
    () =>
      a.placeShelters([row, second], (x) => {
        if (x === 0) throw Error("terrain");
        return 10;
      }),
    /terrain/,
  );
  assert.equal(a.roofs, roofs);
  assert.equal(read(a), seat);
  assert.equal(seat.y, 4.074);
  a.placeShelters([], () => 0);
  assert(!read(a));
});

test("preparing a stop keeps its shelter and people off the street until entry", () => {
  const life = createShelterLife(), direct = createShelterLife();
  const rows = [decodeStop([0, 0, 0, 6, "H2044", "Rautatientori", "23", 0, 0])];
  const seats = (street) => {
    const people = [];
    street.collectSeats(people, [1], 0, 0, 50);
    return people;
  };
  assert(life.canPrepare);
  let reads = 0;
  Object.defineProperty(rows[0], "angle", { get() { reads++; return 0; } });
  life.prepareShelters(rows);
  const prepared = reads;
  assert(prepared > 0);
  life.placeShelters(undefined, assert.fail);
  assert(!life.canPrepare);
  assert.deepEqual(life.roofs, []);
  assert.deepEqual(seats(life), []);

  // The terrain can arrive after the approach.
  life.placeShelters(rows, () => 6);
  assert.equal(reads, prepared, "the same rows need no second layout");
  direct.placeShelters(rows, () => 6);
  assert.deepEqual(life.roofs, direct.roofs);
  assert.deepEqual(seats(life), seats(direct));
  assert.equal(seats(life)[0].y, 6.074);
  life.placeShelters(undefined, assert.fail);
  assert(life.canPrepare);
  life.prepareShelters(rows);
  // A pan or a replacement page changes the register's list before entry.
  life.placeShelters([], assert.fail);
  assert.deepEqual(life.roofs, []);
  assert.deepEqual(seats(life), []);
});
