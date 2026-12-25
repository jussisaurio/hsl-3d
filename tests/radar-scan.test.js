// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { scan, trail, direction } from "../radar-scan.js";
const origin = { x: 100, z: 200 };
const dot = {
  id: "a",
  line: "12",
  to: "B",
  mode: "tram",
  time: 50,
  x: 100,
  z: 180,
  speed: 5,
};
test("radar takes a stable nearest-first snapshot and ignores stale or future reports", () => {
  const v = { ...dot };
  const dots = scan(
    {
      vehicles: [
        { ...dot, id: "b", x: 400, z: 600, time: 40 },
        v,
        { ...dot, time: 39 },
        { ...dot, time: 51 },
        { ...dot, x: 601 },
      ],
      time: 50,
    },
    origin,
    500,
  );
  v.z = 250;
  assert.deepEqual(
    dots.map((d) => [d.id, d.dx, d.dz, d.distance]),
    [
      ["a", 0, -20, 20],
      ["b", 300, 400, 500],
    ],
  );
});
test("trails never peek into the replay or connect trips, jumps or stale reports", () => {
  const [v] = scan({ vehicles: [dot], time: 50 }, origin, 500);
  const points = [20, 30, 40, 49, 51].map((time) => ({
    ...dot,
    time,
    z: 230 - time,
  }));
  const read = () => trail({ points }, 50, v, origin).map((p) => p.time);
  assert.deepEqual(read(), [49, 40, 30]);
  points[2].line = "13";
  assert.deepEqual(read(), [49]);
  points[2].line = "12";
  points[2].x += 1000;
  assert.deepEqual(read(), [49]);
});

test("north up bearings and mode isolation", () => {
  assert.equal(direction({ dx: 0, dz: -10 }), "N");
  assert.equal(direction({ dx: 10, dz: 10 }), "SE");
  assert.equal(direction({ dx: -10, dz: 0 }), "W");
  assert.equal(direction({ dx: 1, dz: 1 }), "");
  assert.deepEqual(scan({ vehicles: [dot], time: 50 }, origin, 500, "bus"), []);
});
