import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  findStops,
  fold,
  sightings,
  stopIndex,
  wantsStops,
} from "../stop-search.js";
const index = stopIndex(JSON.parse(readFileSync("public/stops.json")));
const lookup = (q) => findStops(index, fold(q), -67, 430);
for (const q of ["", "7", "67", "550", "bus", "tram 4"]) assert(!wantsStops(q));
for (const q of ["h0", "2044", "töölö"]) assert(wantsStops(q));
assert.equal(lookup(" Lasipalatsi ")[0].code, "H0101");
assert.equal(lookup("h2044")[0].name, "Rautatientori");
assert(lookup("2044").some((s) => s.code === "H2044"));
assert(lookup("Leppavaaran asema").some((s) => s.code === "E0760"));
const stop = lookup("H0101")[0];
const tram = { x: stop.x, z: stop.z, mode: "tram", line: "1", time: 100 };
const vehicles = [
  { ...tram, time: 90 },
  { ...tram, time: 101 },
  { ...tram, mode: "bus" },
  { ...tram, line: "11" },
  { ...tram, x: stop.x + 1001 },
  { ...tram, x: stop.x + 1000 },
  { ...tram, time: 91, x: stop.x + 45 },
  tram,
];
assert.deepEqual(
  sightings(stop, { vehicles, time: 100.6 }).map((m) => m.d),
  [0, 45, 1000],
);
assert.deepEqual(sightings(stop, { vehicles, time: undefined }), []);
