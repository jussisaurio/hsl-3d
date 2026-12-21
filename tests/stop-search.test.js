import { searchRows } from "../street-stop-codec.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  findStops,
  fold,
  sightings,
  stopIndex,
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
  connected: true,
  history: (id) => ({
    id,
    mode: tram.mode,
    cursor: 0,
    points: [
      { ...tram, time: 100, nextStop: id === "in" ? stop.id : ids.H0102 },
      { ...tram, time: 101, nextStop: id === "in" ? ids.H0102 : stop.id },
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
  sightings(stop, {
    ...live,
    vehicles: [{ ...exact, line: "99X" }],
    history(id) {
      const stream = live.history(id);
      stream.points[0].line = "99X";
      return stream;
    },
  })[0].next,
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

import { nearestPoles, badgeY } from "../nearby-poles.js";
const nearest = nearestPoles();
for (const [x, z] of [
  [185, 515],
  [-67, 430],
  [-6920, -4853],
  [18000, -17000],
  [185, 515],
]) {
  const dist = (s) => (s.x - x) ** 2 + (s.z - z) ** 2;
  const sorted = index
    .slice()
    .sort((a, b) => dist(a) - dist(b))
    .slice(0, 48);
  assert.deepEqual(
    nearest(index, x, z).map((item) => item.s),
    sorted,
  );
}
const pins = [];
for (let i = 0; i < 3; i++) {
  const y = badgeY(pins, 180, 302, 390, 844);
  if (y !== undefined) pins.push({ x: 180, y, anchor: 302 });
}
assert.equal(pins.length, 2);
assert(Math.abs(pins[0].y - pins[1].y) >= 44);
assert.equal(badgeY([], 180, 650, 390, 844), undefined);
assert.equal(badgeY([], 350, 420, 390, 844), undefined);

import { savedStops } from "../saved-stops.js";
{
  let raw = '["H0101","H0101",null,"Ka1701","<tag>"]';
  const store = {
    getItem: () => raw,
    setItem: (_, text) => {
      raw = text;
    },
  };
  const saved = savedStops(() => store);
  assert.deepEqual(saved.read(), ["H0101", "Ka1701"]);
  saved.set("H0102", true);
  saved.set("H0102", true);
  assert.deepEqual(saved.read(), ["H0102", "H0101", "Ka1701"]);
  saved.set("H0101", false);
  assert.deepEqual(saved.read(), ["H0102", "Ka1701"]);
  raw = "{";
  assert.deepEqual(saved.read(), []);
  const denied = () => {
    throw Error("Storage blocked");
  };
  for (const get of [denied, () => ({ ...store, setItem: denied })]) {
    const temp = savedStops(get);
    temp.set("H0101", true);
    assert.equal(temp.temporary, true);
    assert.deepEqual(temp.read(), ["H0101"]);
  }
}

import { platforms, serviceLabel } from "../platform-search.js";
const project = (lat, lon) => [
  ((lon / 360) * 16384 + 8192 - 9327) * 1216,
  (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) - 4742) *
    1216,
];
const rail = platforms(
  JSON.parse(readFileSync("platform-stops.json")),
  project,
  [-23 * 1216, 17 * 1216, -22 * 1216, 10 * 1216],
);
const all = index.concat(rail);
const aliases = new Map(
  Object.entries(JSON.parse(readFileSync("stop-names-sv.json"))).map(
    ([k, v]) => [k, fold(v)],
  ),
);
assert.equal(new Set(all.map((s) => s.ref ?? s.code)).size, all.length);
assert.deepEqual(
  ["train", "metro", "ferry"].map(
    (mode) => rail.filter((s) => s.mode === mode).length,
  ),
  [106, 60, 6],
);
const named = (text) => findStops(all, fold(text), 0, 0, aliases);
for (const [query, name] of [
  ["Bole", "Pasila"],
  ["Böle station", "Pasilan asema"],
  ["Glaspalatset", "Lasipalatsi"],
  ["Järnvägstorget", "Rautatientori"],
  ["Alberga station", "Leppävaaran asema"],
])
  assert.equal(named(query)[0].name, name);
for (const s of rail) {
  assert.equal(named(s.ref)[0].id, s.id);
  assert.ok(aliases.has(s.name));
  assert.ok(serviceLabel(s).includes(s.lines));
}
const kap = named("H0072");
assert.equal(kap.length, 2);
assert.equal(siblings(kap[0], all)[0], kap[1]);
assert.equal(named("H0072-1250551")[0].platform, "4");
assert.equal(named("H0099")[0].mode, "ferry");
assert.equal(named("H0017")[0].mode, "metro");
assert.ok(named("Salutorget").some((s) => s.mode === "ferry"));
console.log(
  rail.length,
  "platforms and piers, Swedish aliases and distinct shared-code tracks verified",
);

// A watched line can be missing from the printed sign. Filter before taking
// three sightings and rank a confirmed approach above closer vehicles.
for (const patch of [{ line: "99X" }, { to: "Depot" }]) {
  const [sighting] = sightings(
    stop,
    {
      ...live,
      vehicles: [{ ...exact, ...patch }],
    },
    patch.line || exact.line,
  );
  assert.equal(sighting.next, false, "same timestamp on another run");
}
const busy = {
  time: 100.6,
  online: true,
  connected: true,
  vehicles: [
    tram,
    tram,
    tram,
    { ...tram, id: 11, line: 11, x: stop.x + 12 },
    { ...tram, id: 12, line: "11", x: stop.x + 450 },
    { ...tram, id: 13, line: "11", time: 80 },
    { ...tram, id: 14, line: "11", mode: "bus" },
    { ...tram, id: 15, line: "11", x: stop.x + 1001 },
  ],
  history: (id) =>
    id === 12
      ? {
          id,
          mode: tram.mode,
          cursor: 0,
          points: [{ line: "11", time: 100, nextStop: stop.id }],
        }
      : null,
};
assert.deepEqual(
  sightings(stop, busy, "11").map((r) => [r.v.id, r.next]),
  [
    [12, true],
    [11, false],
  ],
);
assert.deepEqual(
  sightings(stop, { ...busy, online: false }, "11").map((r) => r.v.id),
  [11, 12],
);
assert.deepEqual(sightings(stop, busy, "600"), []);

// A different destination can report this same pole next. Never let it
// displace the wanted destination, even if the wanted vehicle is farther.
const branches = {
  ...busy,
  history(id) {
    const stream = busy.history(id);
    if (stream) stream.points[0].to = "Pasila";
    return stream;
  },
  vehicles: [
    ...["Pasila", "Keskusta", "Lentoasema T2", ""].map((to, i) => ({
      ...tram,
      id: i + 12,
      line: "11",
      to,
    })),
    { ...tram, id: 21, line: 11, to: "LENTOASEMA", x: stop.x + 850 },
  ],
};
assert.deepEqual(
  sightings(stop, branches, "11", "Lentoasema via Pakkala").map((r) => r.v.id),
  [21],
);
assert.equal(sightings(stop, branches, "11", "Pasila")[0].next, true);
assert.equal(sightings(stop, branches, "11", "Päsilä").length, 0);
assert.equal(sightings(stop, branches, "11", "").length, 3);

assert.deepEqual(sightings(stop, { ...live, connected: false }), []);
