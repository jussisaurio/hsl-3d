import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  findStops,
  fold,
  sightings,
  stopIndex,
  searchRows,
  siblings,
  wantsStops,
} from "../stop-search.js";
const ids = JSON.parse(readFileSync("public/stop-ids.json"));
const index = stopIndex(
  searchRows(JSON.parse(readFileSync("public/stops.json")), ids),
);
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
assert.equal(new Set(Object.values(ids)).size, Object.keys(ids).length);
assert(index.filter((s) => s.id).length > 6400);
assert.equal(stop.id, 1020444);
assert.deepEqual(
  siblings(stop, index).map((s) => s.code),
  ["H0102"],
);
const exact = { ...tram, x: stop.x + 880, id: "in" };
const other = { ...tram, id: "out" };
const live = {
  online: true,
  history: (id) => ({
    points: [
      { time: 100, nextStop: id === "in" ? stop.id : ids.H0102 },
      { time: 101, nextStop: id === "in" ? ids.H0102 : stop.id },
    ],
  }),
  time: 100.6,
  vehicles: [other, tram, tram, exact],
};
assert.deepEqual(
  sightings(stop, live).map((m) => [m.next, m.d]),
  [
    [true, 880],
    [false, 0],
    [false, 0],
  ],
);
assert.equal(
  sightings(stop, { ...live, online: false }).some((m) => m.next),
  false,
);
assert.equal(
  sightings(stop, { ...live, vehicles: [{ ...exact, line: "99X" }] })[0].next,
  true,
);
assert.equal(
  sightings(stop, { ...live, vehicles: [{ ...exact, time: 88 }] }).length,
  0,
);
assert.equal(
  sightings(
    { ...stop, id: 0 },
    { ...live, vehicles: [{ ...tram, nextStop: 0 }] },
  )[0].next,
  false,
);
