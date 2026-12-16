import assert from "node:assert/strict";
import { createRace, startRace, updateRace } from "../prediction.js";

const bus = {
  id: "1-22",
  mode: "bus",
  line: "70",
  to: "Kamppi",
  speed: 6,
  x: 0,
  z: 0,
  time: 100,
};
const tram = { ...bus, id: "6-3", mode: "tram", line: "3", x: 150 };
const first = () => 0;
const make = () => createRace([bus, tram], 100, first);
for (const skip of [
  { id: bus.id },
  { time: 94 },
  { time: 101 },
  { x: 3001 },
  { z: NaN },
  { speed: 0 },
  { speed: null },
  { mode: "metro" },
])
  assert.equal(createRace([bus, { ...tram, ...skip }], 100, first), null);
const pair = createRace(
  [bus, { ...bus, id: "1-23", x: 100 }, tram],
  100,
  first,
);
assert.equal(pair.b.id, tram.id);
assert.equal(createRace([bus, tram], 100, () => 0.999).a.id, tram.id);

// Keep reusing two pose objects just like the animation loop.
const fleet = [{ ...bus }, { ...tram }];
const race = createRace(fleet, 100, first);
fleet[0].x = 30;
fleet[0].time = fleet[1].time = 105;
assert.equal(race.a.x, 0);
assert(startRace(race, fleet, 105));
assert.equal(race.a.x, 30);
assert.equal(race.start, 105);
assert.equal(race.a.distance, 0);
assert(!startRace(race, fleet, 106));
assert.equal(race.start, 105);
for (let i = 1; i <= 60; i++) {
  const t = 105 + i / 4;
  // Same reported speeds, but one turns back and the other stops.
  fleet[0].x += i <= 30 ? 1 : -1;
  if (i <= 20) fleet[1].z += 1.5;
  for (const v of fleet) v.time = Math.floor(t);
  updateRace(race, fleet, t);
  updateRace(race, fleet, t);
  assert.equal(race.a.distance, i);
  assert.equal(race.elapsed, i / 4);
  if (i < 60) assert.equal(race.result, null);
}
assert.equal(race.result, "a");
assert.equal(race.a.x, 30);
assert.equal(race.b.distance, 30);
assert(race.comment.length);
const final = structuredClone(race);
updateRace(race, [], 0);
assert(!startRace(race, fleet, 121));
assert.deepEqual(race, final);

for (const [speed, result] of [
  [6, "tie"],
  [6.2, "tie"],
  [9, "b"],
]) {
  const run = make();
  for (let t = 1; t <= 16; t++) {
    const time = 100 + t - 0.25;
    updateRace(
      run,
      [
        { ...bus, time, z: (time - 100) * 6 },
        { ...tram, time, z: (time - 100) * speed },
      ],
      time,
    );
  }
  assert.equal(run.elapsed, 15);
  assert.equal(run.b.distance, 15 * speed);
  assert.equal(run.result, result);
  assert(run.comment.length);
}

for (const [vehicles, time] of [
  [[bus, tram], 99],
  [[bus, tram], 104],
  [[bus, tram], NaN],
  [[bus], 101],
  [[bus, { ...tram, x: 1000 }], 101],
  [[bus, { ...tram, time: 91 }], 101],
  [[bus, { ...tram, line: "4" }], 101],
  [[bus, { ...tram, z: Infinity }], 101],
]) {
  const run = updateRace(make(), vehicles, time);
  assert.equal(run.result, "void");
  assert.equal(run.a.distance + run.b.distance, 0);
  assert(run.comment.length);
}
const stale = make();
assert(!startRace(stale, [], 105));
assert.equal(stale.result, "void");
console.log(
  "Prediction pairing, start, distance, close finishes and feed interruptions passed",
);
