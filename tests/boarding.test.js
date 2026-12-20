import { decodeStops } from "../street-stop-codec.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { boardingOptions } from "../boarding.js";
import { dimensions } from "../vehicle-model.js";
const stops = decodeStops(JSON.parse(readFileSync("public/stops.json")));
const base = {
  mode: "bus",
  line: "67",
  x: 244.28,
  z: 382.33,
  id: "6-1082",
  speed: 0,
  time: 80,
  angle: 176,
};
const options = (vehicles, x = 240, z = 385, route = () => null, filter = "") =>
  boardingOptions(vehicles, 80, x, z, stops, dimensions, route, filter);
assert.equal(options([base])[0].stop, "Rautatientori");
for (const change of [
  { speed: 0.6 },
  { speed: null },
  { speed: -1 },
  { time: 69 },
  { time: 82 },
  { line: "6700" },
  { x: 280 },
])
  assert.equal(options([{ ...base, ...change }]).length, 0);
assert.equal(options([base], 240, 385, undefined, "tram").length, 0);
const second = { ...base, id: "other", x: 246, line: "65", z: 380 };
assert.deepEqual(
  options([second, base]).map((o) => o.v.id),
  [base.id, second.id],
);
const tram = { ...base, mode: "tram", line: "4", x: -366, z: -94, angle: 333 };
assert.equal(options([tram], -364, -92)[0].stop, "Kansallismuseo");
const train = { ...base, mode: "train", x: 152, z: 284, angle: 0 };
for (const z of [248, 317])
  assert.equal(options([train], 156, z)[0].stop, "Helsinki Central");
assert.equal(options([train], 163, 284).length, 0);
for (const mode of ["ferry", "train", "metro"]) {
  const v = { ...base, mode, x: 1000, z: 1000 };
  assert.equal(options([v], 1000, 1004).length, 0);
  assert.equal(
    options([v], 1000, 1004, () => ({ stops: [[1002, 1004, "Pier"]] }))[0].stop,
    "Pier",
  );
}
let loads = 0;
options([base, train, tram], -1000, 1000, () => loads++);
assert.equal(loads, 0);
console.log(
  "Boarding range, routes, freshness, dwell, mode filters and multiple services passed",
);
