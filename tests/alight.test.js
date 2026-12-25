// One of the quick checks: npm run test:contracts
import { decodeStops, decodeStop } from "../street-stop-codec.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { project } from "../domain/grid.js";
import { boardingOption } from "../domain/boarding.js";
import { landing } from "../alight.js";
import { onIsland } from "../island-profile.js";
import outlines from "../central-platforms.json" with { type: "json" };
const data = (name) => JSON.parse(readFileSync("public/" + name + ".json"));
const rows = decodeStops(data("stops")),
  islands = data("islands"),
  decks = data("harbor").decks;
const onPlatform = (x, z) => islands.some((p) => onIsland(p, x, z));
const bus = {
  id: "6-1082",
  mode: "bus",
  line: "67",
  x: 244.28,
  z: 382.33,
  angle: 176,
  speed: 0,
  time: 80,
};
const route = () => ({
  stops: [
    [931, 785, "Kauppatori"],
    [2486, 2785, "Suomenlinna"],
  ],
});
function leave(variant, clear = () => true, others = [], cars = []) {
  const v = { ...bus, ...variant };
  return landing(
    { v, time: 80, vehicles: [v, ...others], rows, cars },
    { route, clear, island: onPlatform },
  );
}
const foot = leave({});
assert.equal(foot.stop, "Rautatientori");
assert.equal(foot.station, boardingOption(bus, 80, 240, 385, rows, route).station);
// A stop name can cover a whole square. Changing the pole must
// invalidate an offer even if the safe ground happens to be the same.
{
  const alternate = landing(
    { v: bus, time: 80, vehicles: [bus], rows: rows.map(row => ({ ...row, code: row.code + "-alternate" })) },
    { route, clear: () => true, island: onPlatform },
  );
  assert.equal(alternate.stop, foot.stop);
  assert.notEqual(alternate.station, foot.station);
}
assert(Math.hypot(foot.x - 237.95, foot.z - 357.31) < 7);
assert.equal(
  leave({}, () => false),
  undefined,
);
assert.equal(
  leave({}, () => true, [{ ...bus, mode: "train", x: 238, z: 357 }]),
  undefined,
);
for (const invalid of [
  { speed: 0.36 },
  { speed: null },
  { time: 67 },
  { time: 81 },
  { line: "bogus" },
  { mode: "metro" },
])
  assert.equal(leave(invalid), undefined);
const tram = { mode: "tram", line: "2", x: -70, z: 432, angle: 143 };
const island = leave(tram);
assert.equal(island.stop, "Lasipalatsi");
assert(onPlatform(island.x, island.z));
assert.equal(leave({ ...tram, line: "12" }), undefined);
const rail = leave({ mode: "train", x: 156.55, z: 250, angle: 184 });
assert.equal(rail.stop, "Helsinki Central");
assert(Object.values(outlines).some((p) => onIsland(p, rail.x, rail.z)));
for (const [x, z, id] of [
  [927, 821, 443717286],
  [2480, 2778, 117426287],
]) {
  const pier = leave({ mode: "ferry", x, z, angle: 351 });
  assert(pier && onIsland(decks.find((d) => d[0] === id)[3], pier.x, pier.z));
}
assert.equal(leave({ mode: "ferry", x: 1100, z: 1000 }), undefined);
console.log(
  "Platform, stop register, dock, stale fix and obstruction checks passed",
);

// The full-city replay samples ferry 19 beside the terminal, 40 m
// north of the secondary piers. Check all nine fixes against the register.
const atGate = data("replay").filter(
  (r) => r[1] === "ferry" && r[2] === "60-4",
);
assert(atGate.length >= 2);
for (const [, , id, line, , lat, lon, angle, speed] of atGate) {
  const [x, z] = project(lat, lon);
  const v = { mode: "ferry", id, line, x, z, angle, speed };
  const gate = leave(v);
  assert.equal(gate.onward.row.code, "H0431");
  assert.deepEqual([gate.x, gate.z], [923.7, 777.1]);
  assert.equal(leave({ ...v, speed: 1 }), undefined);
  assert.equal(leave({ ...v, time: 69 }), undefined);
  assert.equal(
    leave(v, () => false),
    undefined,
  );
}

// A second terminal configuration must work without changing the solver.
{
  const v = { ...bus, mode: "ferry", x: 931, z: 785, angle: 0 };
  const connection = { mode: "tram", line: "9", pole: "H7771" };
  const access = { gates: [{ x: 919, z: 780, connection }], decks: [] };
  const row = decodeStop([800, 700, 0, 1, "H7771", "Other stop", "19 9"]);
  const exit = (pole, clear = () => true) =>
    landing({ v, time: 80, vehicles: [v], rows: [pole] }, { route, clear, island: onPlatform, access });
  assert.deepEqual(exit(row).onward, { mode: "tram", line: "9", row });
  assert.equal(exit(row, () => false), undefined);
  assert.equal(exit({...row,lines:"19",services:["19"]}).onward, undefined);
  assert.equal(exit({...row,mode:"bus"}).onward, undefined);
}

// A landing must be safe before Walk begins. Its overlap recovery would
// otherwise allow the first step to start inside a moving car.
{
  const car = { x: foot.x, z: foot.z, dx: 0, dz: 1, half: 2.45, alpha: 1 };
  const onlyHere = (x,z) => x === foot.x && z === foot.z;
  assert.equal(leave({}, onlyHere, [], [car]), undefined);
  const alternative = leave({}, () => true, [], [car]);
  assert.ok(alternative);
  assert.equal(alternative.station, foot.station);
  assert.ok(Math.abs(alternative.x-car.x) >= 1.75 || Math.abs(alternative.z-car.z) >= 3.27);
  assert.deepEqual(leave({}, onlyHere, [], [{...car, alpha: 0}]), foot);
}
