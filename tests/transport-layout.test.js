import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { train, sm5Design, compileTrain } from "../domain/train.js";
import { ferryLayout, ferryDesign, compileFerry } from "../domain/ferry.js";
import { deckView, roofView } from "../cab-view.js";
import { ferryPose } from "../simulation/ferry-motion.js";
import { carriage } from "../carriage.js";
import { sm5 } from "../sm5.js";
import { ferry } from "../ferry.js";

function eye({ distance, pitch, yaw }) {
  return new Vector3().setFromSphericalCoords(
    distance,
    Math.PI / 2 - pitch,
    yaw,
  );
}
function close(a, b) {
  assert(Math.abs(a - b) < 1e-6, a + " != " + b);
}
const changedTrain = compileTrain({
  ...sm5Design,
  length: 76,
  centreDoor: 0.12,
  cabDoor: 4.7,
  seatHeight: 1.32,
  banks: [
    { x: -0.75, count: 2 },
    { x: 0.95, count: 2 },
  ],
  middle: {
    ...sm5Design.middle,
    pairs: sm5Design.middle.pairs.map((t) => t + 0.08),
  },
});
for (const layout of [train, changedTrain])
  test(
    "Sm5 with " +
      layout.seats.length +
      " seats uses the same floor plan for both shells, upholstery, passengers and camera",
    () => {
      const doorPositions = layout.cars.flatMap((c) => c.doors);
      const trims = new Map(
        layout.seats.map((s) => [s, { pads: 0, handles: 0 }]),
      );
      const passengers = new Set();
      for (const open of [false, true]) {
        const actual = [];
        sm5({
          near: true,
          furnish: open ? carriage : undefined,
          layout,
          box(x, y, z, w, h, d, c) {
            if (x > 0 && c === "#ffd964") actual.push(z);
          },
          part(g, x, y, z, c, kind) {
            if (kind === 41) passengers.add(g.attributes.uv.getX(0));
            const handle = g.type === "TorusGeometry";
            if (!handle && !(kind === 33 && c === "#606073")) return;
            const place = layout.seats.find(
              (p) =>
                Math.abs(p.x + (handle ? p.handle * 0.18 : 0) - x) < 1e-6 &&
                Math.abs(p.z - (handle ? p.facing * 0.22 : 0) - z) < 1e-6,
            );
            assert(place);
            close(y, place.y + (handle ? 0.64 : -0.054));
            trims.get(place)[handle ? "handles" : "pads"]++;
          },
        });
        assert.deepEqual(actual, doorPositions);
      }
      for (const [place, trim] of trims) {
        assert.equal(trim.pads, 1);
        assert.equal(trim.handles, Number(Boolean(place.handle)));
        assert.equal(passengers.has(place.slot), place.occupied);
      }
      assert.equal(
        passengers.size,
        layout.seats.filter((s) => s.occupied).length,
      );
      assert(!layout.windowSeat.occupied);
      assert(layout.windowSeat.window && layout.windowSeat.facing < 0);
      const point = eye(
        roofView({ x: 0, z: 0, angle: 0 }, () => 0, false, "window", layout),
      );
      close(point.x, layout.windowSeat.x - 0.215);
      close(point.y, layout.windowSeat.y + 0.746 + 0.025);
      close(point.z, layout.windowSeat.z - 0.42);
    },
  );

const reverse = compileFerry({
  ...ferryDesign,
  rows: 4,
  pitch: 1.62,
  bankOffset: 2.12,
  passengerView: { direction: 1, side: 1, rowsBehind: 2 },
  passengers: 10,
});
for (const layout of [ferryLayout, reverse])
  test(
    "ferry with " +
      layout.benches.length +
      " benches places every rider on a bench and leaves the camera clear",
    () => {
      const seats = new Set(),
        riders = new Set();
      ferry({
        near: true,
        layout,
        box(x, y, z, w, h, d, c) {
          if (c !== "#35484c") return;
          const bench = layout.benches.find((b) => b.x === x && b.z === z);
          assert(bench);
          close(bench.y, y + 0.285);
          seats.add(bench);
        },
        part(g, x, y, z, c, kind) {
          if (kind !== 15) return;
          const slot = g.attributes.uv.getX(0);
          const p = layout.seats[slot];
          assert(!p.reserved);
          assert(Math.abs(z - p.z) < 0.5 && Math.abs(x - p.x) < 0.3);
          riders.add(slot);
        },
      });
      assert.equal(seats.size, layout.benches.length);
      assert.deepEqual(riders, new Set(layout.riders.map((p) => p.slot)));
      const v = { x: 22, z: 91, angle: 0 };
      const time = 3,
        surface = 1.7;
      const { level, bank, slope } = ferryPose(v, time);
      const view = deckView(v, time, surface, "bench", false, layout);
      const position = eye(view);
      position.y -= level + 0.025 - surface;
      position
        .applyAxisAngle(new Vector3(1, 0, 0), -slope)
        .applyAxisAngle(new Vector3(0, 0, 1), -bank);
      const centre = layout.seats.find(
        (s) => s.reserved && Math.abs(s.x - position.x) < 1e-6,
      );
      assert(centre);
      close(position.z, centre.z + centre.direction * 0.04);
      close(position.y, centre.y + 0.745);
      assert((view.aim.z - position.z) * centre.direction > 0);
    },
  );
test("reject obstructed services before emitting geometry", () => {
  assert.throws(() => compileTrain({ ...sm5Design, centreDoor: 1 }), /overlap/);
  assert.throws(
    () =>
      compileTrain({
        ...sm5Design,
        banks: [
          { x: -0.6, count: 3 },
          { x: 0.6, count: 2 },
        ],
      }),
    /aisle/,
  );
  assert.throws(() => compileFerry({ ...ferryDesign, pitch: 2 }), /clearance/);
  assert.throws(
    () => compileFerry({ ...ferryDesign, rows: 1 }),
    /passenger bench/,
  );
  assert.throws(
    () => compileFerry({ ...ferryDesign, passengers: 61 }),
    /passenger count/,
  );
});
