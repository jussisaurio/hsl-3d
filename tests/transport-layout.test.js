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
      const doorPositions = layout.cars.flatMap((c) =>
        c.doors.map((door) => door.z),
      );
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

test("Sm5 door leaves, glazing and window posts stay aligned across detail levels", () => {
  for (const width of [sm5Design.doorWidth, 1.4]) {
    const layout = compileTrain({ ...sm5Design, doorWidth: width });
    const trace = (furnish) => {
      const posts = [],
        panes = [],
        steps = [],
        rails = [],
        signs = [];
      sm5({
        near: true,
        layout,
        furnish,
        box(x, y, z, w, h, d, colour) {
          if (x > 0 && colour === "#ffd964") steps.push([z, d]);
          if ((x === 1.604 && y === 2.39) || (x === 1.526 && y === 2.17))
            posts.push(z);
          if (x === 1.629 && y === 2.267) panes.push([z, d]);
          if (x === 0 && y === 2.923) signs.push(z);
        },
        part(g, x, y, z) {
          if (x === 1.618 && y === 2.144) panes.push([z, g.parameters.width]);
          if (x === 1.186 && y === 1.91) rails.push(z);
        },
      });
      return { posts, panes, steps, rails, signs };
    };
    const shell = trace(),
      inside = trace(carriage);
    assert.deepEqual(shell.posts, inside.posts);
    assert.equal(shell.steps.length, 6);
    assert.deepEqual(shell.steps, inside.steps);
    for (const [i, [z, d]] of shell.steps.entries()) {
      close(d, width - 0.06);
      for (const [leaf, sign] of [-1, 1].entries()) {
        const index = i * 2 + leaf;
        const [centre, glass] = inside.panes[index];
        close(centre, shell.panes[index][0]);
        close(centre, z + sign * (width / 4 - 0.01));
        close(glass, width / 2 - 0.235);
        close(shell.panes[index][1], glass - 0.012);
        close(inside.rails[index], z + sign * (width / 2 + 0.14));
        close(inside.signs[index], z + sign * (width / 2 + 0.203));
      }
      assert(shell.posts.every((post) => Math.abs(post - z) > width / 2));
    }
  }
});

test("the Sm5 passenger mount follows the selected saloon, side and facing", () => {
  for (const saloon of ["front", "rear"])
    for (const side of [-1, 1])
      for (const facing of [-1, 1]) {
        const layout = compileTrain({
          ...sm5Design,
          passengerView: { saloon, side, facing },
        });
        const { windowSeat: seat, views } = layout;
        assert.equal(
          Math.sign(layout.saloon.centre),
          saloon === "front" ? -1 : 1,
        );
        assert.equal(seat.facing, facing);
        assert.equal(Math.sign(seat.x), side);
        assert.equal(seat.occupied, false);
        assert(seat.window);
        const { eye, aim } = views.window;
        close(eye.x, seat.x - side * 0.215);
        close(eye.z, seat.z + facing * 0.42);
        assert((aim.x - eye.x) * side > 0);
        assert((aim.z - eye.z) * facing > 0);
        assert((views.seat.aim.z - views.seat.eye.z) * facing > 0);
        const z =
          eye.z + ((aim.z - eye.z) * (side * 1.59 - eye.x)) / (aim.x - eye.x);
        assert(
          layout.saloon.windows.some(
            ({ mid, span, posts }) =>
              Math.abs(z - mid) < span / 2 &&
              posts.every((post) => Math.abs(post - z) > 0.08),
          ),
        );
      }
  assert.throws(
    () =>
      compileTrain({
        ...sm5Design,
        passengerView: { saloon: "bogus", side: 1, facing: -1 },
      }),
    /passenger/,
  );
});

test("the train camera moves to another row when a post covers its sightline", () => {
  const alternate = compileTrain({ ...sm5Design, windowPitch: 1.2 });
  function blocked({ eye, aim }) {
    const z =
      eye.z +
      ((aim.z - eye.z) * (alternate.saloon.glassX - eye.x)) / (aim.x - eye.x);
    return alternate.saloon.windows.some((bay) =>
      bay.posts.some((post) => Math.abs(post - z) < 0.15),
    );
  }
  assert(blocked(train.views.window));
  assert(!blocked(alternate.views.window));
  assert.notEqual(alternate.windowSeat.z, train.windowSeat.z);
  assert(!alternate.windowSeat.occupied);
  assert.throws(
    () => compileTrain({ ...sm5Design, windowPitch: 0 }),
    /dimensions/,
  );
  assert.throws(
    () => compileTrain({ ...sm5Design, doorWidth: 0.48 }),
    /glazing/,
  );
});
