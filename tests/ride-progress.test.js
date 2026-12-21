import { measureRoute } from "../domain/route-stops.js";
import { progressTracker } from "../simulation/route-progress.js";
import { decodeStops } from "../street-stop-codec.js";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { connectingLines, connectingPoles } from "../ride-connections.js";
import { stopGrid } from "../stop-grid.js";

const project = ([lat, lon, name]) => [
  ((lon / 360) * 16384 + 8192 - 9327) * 1216,
  (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) - 4742) *
    1216,
  name,
];
let count = 0,
  ignored = 0,
  intervals = 0;
for (const file of readdirSync("public/routes")) {
  for (const p of JSON.parse(readFileSync("public/routes/" + file))) {
    const path = { line: p.line.map(project), stops: p.stops.map(project) };
    const shape = measureRoute(path);
    if (p.stops.length < 2) {
      assert(!shape);
      ignored++;
      continue;
    }
    assert(shape, file);
    count++;
    for (let i = 1; i < shape.marks.length; i++) {
      assert(shape.marks[i] > shape.marks[i - 1], file);
      intervals++;
    }
  }
}
assert(count > 1000);
console.log(
  count,
  "ordered patterns,",
  intervals,
  "intervals,",
  ignored,
  "without a stop sequence",
);

// A nearby return leg can't swallow a stop from the outbound leg.
const route = {
  id: "test",
  line: [
    [0, 0],
    [0, 0],
    [100, 0],
    [100, 5],
    [0, 5],
  ],
  stops: [
    [0, 0, "Start"],
    [25, 4, "Out"],
    [80, 0, "Later"],
    [25, 5, "Back"],
    [0, 5, "End"],
  ],
};
assert.deepEqual([...measureRoute(route).marks], [0, 25, 80, 180, 205]);
const current = progressTracker(),
  bus = {
    id: "test",
    mode: "bus",
    line: "1",
    x: 26,
    z: 0,
    angle: 90,
    speed: 5,
    time: 1,
  };
assert.equal(current(bus, 1, route).next, 2);
assert.equal(current({ ...bus, x: 20 }, 2, route).next, 2);
assert.equal(current(bus, 12, route), undefined);
assert.equal(current({ ...bus, id: "different" }, 1, route), undefined);
assert.equal(current({ ...bus, x: 500 }, 1, route), undefined);
assert.equal(current({ ...bus, z: 5, angle: 270, x: 23 }, 1, route).next, 4);
assert.equal(current({ ...bus, z: 5, angle: 270, x: 0 }, 1, route), undefined);
const train = { ...bus, mode: "train", x: 4 };
const rail = {
  ...route,
  stops: [
    [0, 0, "Helsinki"],
    [50, 0, "Pasila"],
    [100, 0, "Lentoasema"],
    [50, 5, "Pasila"],
    [0, 5, "Helsinki"],
  ],
};
assert.equal(current({ ...train, to: "Lentoasema" }, 1, rail).next, 1);
assert.equal(current({ ...train, to: "Helsinki" }, 1, rail).next, 4);
const rows = decodeStops([
  [2, 0, 0, 1, "a", "Start", "1 2 4"],
  [2, 0, 0, 0, "b", "Start", "1 84 14 84"],
  [1000, 0, 0, 0, "c", "Start", "7"],
]);
assert.deepEqual(connectingLines(route.stops[0], rows, bus), {
  tram: ["1", "2", "4"],
  bus: ["14", "84"],
});
const loads = [];
const grid = stopGrid(
  async (path) => {
    loads.push(path);
    return [];
  },
  () => {},
);
grid.nearby(0, 0);
assert.equal(loads.length, 0);
grid.nearby(0, 0, 100, true);
grid.nearby(0, 0, 100, true);
assert.deepEqual(loads, ["/stops/0_0.pack"]);

const depart = progressTracker();
assert.equal(
  depart({ ...bus, x: 12, speed: 0 }, 1, route, { stop: "Out" }).next,
  2,
);
assert.equal(depart({ ...bus, x: 14 }, 2, route).next, 2);
assert.equal(depart({ ...bus, x: 14 }, 1, route).next, 1);

import { reminderStatus } from "../application/stop-reminder.js";
const end = current(
  { ...train, x: 0, z: 5, to: "Helsinki" },
  2,
  rail,
  null,
  true,
);
assert.equal(end.next, rail.stops.length);
const home = { stops: rail.stops, index: 4 };
assert.equal(reminderStatus(home, end, { stop: "Helsinki Central" }), "Here");
assert.equal(reminderStatus(home, end), "Nearby");
assert.equal(reminderStatus(home, null), "Signal lost");
assert.equal(
  reminderStatus(home, { ...end, stops: route.stops }),
  "Route changed",
);
const loop = {
  stops: rail.stops,
  marks: [0, 500, 2000, 3500, 4000],
  distance: 500,
  next: 2,
};
const returnTrip = { index: 3, stops: rail.stops };
assert.equal(reminderStatus(returnTrip, loop, { stop: "Pasila" }), "2 stops");
loop.next = 3;
loop.distance = 3200;
assert.equal(reminderStatus(returnTrip, loop), "Next stop");
loop.distance = 3380;
assert.equal(reminderStatus(returnTrip, loop), "Approaching");
loop.distance = 3480;
assert.equal(reminderStatus(returnTrip, loop, { stop: "Pasila" }), "Here");
loop.next = 4;
loop.distance = 3600;
assert.equal(reminderStatus(returnTrip, loop), "Passed");

import { connections } from "../ride-connections.js";

{
  const poles = connectingPoles(route.stops[0], rows);
  assert.deepEqual(poles, rows.slice(0, 2));
  const service = (id, x, line = "14", mode = "bus", time = 100) => ({
    id,
    x,
    z: 0,
    line,
    mode,
    time,
    to: "Centre",
  });
  const current = service("own", 2, "1");
  const ids = new Map([
    ["a", 1001],
    ["b", 1002],
  ]);
  const snapshot = {
    v: current,
    time: 100.9,
    online: true,
    vehicles: [
      current,
      service("same-line", 10, "1"),
      service("other-mode", 21, "1", "tram"),
      service("near", 6),
      service("duplicate", 8),
      service("old", 3, "84", "bus", 90),
      service("future", 3, "84", "bus", 101),
      service("wrong", 3, "7"),
      service("report", 701, "12"),
      service("far", 1010, "84"),
      service("inexact", 600, "84"),
      service("out", 600, "4", "tram"),
    ],
    history(id) {
      const vehicle = snapshot.vehicles.find((v) => v.id === id);
      return {
        id,
        mode: vehicle.mode,
        cursor: 0,
        points: [
          { ...vehicle, nextStop: { report: 1002, far: 1002, out: 1002 }[id] },
          { ...vehicle, time: 101, nextStop: 1002 },
        ],
      };
    },
  };
  const picks = connections(poles, snapshot, ids);
  assert.deepEqual(
    picks.map((r) => r.v.id),
    ["report", "near", "other-mode"],
  );
  assert.equal(picks[0].exact, true);
  assert.equal(picks[0].code, "b");
  assert.equal(picks[1].distance, 4);
  assert(!picks[1].exact);
  snapshot.online = false;
  snapshot.history = () => assert.fail("Replay never consults live history");
  assert.deepEqual(
    connections(poles, snapshot, ids).map((r) => r.v.id),
    ["near", "other-mode"],
  );
  snapshot.time = 112;
  assert.deepEqual(connections(poles, snapshot, ids), []);
}
