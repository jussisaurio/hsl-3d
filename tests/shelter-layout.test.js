// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import {
  shelterLayout,
  shelterDesign,
  compileShelter,
} from "../domain/shelter.js";
import { slideEye } from "../domain/camera.js";
import { createWalkSweep } from "../walk-clearance.js";

test("changing the frame and slats moves panes, collision boundaries and seats", () => {
  const design = structuredClone(shelterDesign);
  design.roof.length += 1;
  design.glass.end += 0.5;
  design.bench.length += 0.6;
  design.bench.slats++;
  const changed = compileShelter(design);
  assert.equal(
    changed.walker.halfLength,
    shelterLayout.walker.halfLength + 0.5,
  );
  assert.equal(
    changed.bench.seats[0],
    design.bench.x - design.bench.length / 4,
  );
  assert(changed.bench.seatZ > shelterLayout.bench.seatZ);
  assert.equal(changed.withBench.length, changed.barriers.length + 1);
  for (const pane of changed.glass.panes)
    assert(
      changed.barriers.some((box) => box.x === pane.x && box.z === pane.z),
    );
  design.bench.slats = 0;
  assert.throws(() => compileShelter(design), RangeError);
});

for (const angle of [0, Math.PI / 2, Math.PI / 4, -1.47]) {
  test(
    "Walk enters through the opening and stops at rotated glass and seating " +
      angle,
    () => {
      const sweep = createWalkSweep();
      const shelter = { x: 1500, z: -3000, bench: false };
      const stop = { x: 1506, z: -2999, angle, shelter };
      const c = Math.cos(angle),
        s = Math.sin(angle);
      const point = (u, v) => ({
        x: shelter.x + u * c - v * s,
        z: shelter.z + u * s + v * c,
        y: 1.7,
      });
      function move(u, v, endU, endV) {
        const start = point(u, v),
          end = point(endU, endV);
        const occupied = sweep(start, end, [], null, [], [stop]);
        const result =
          slideEye(start, end.x, end.z, () => 0, null, occupied) ?? end;
        const dx = result.x - shelter.x,
          dz = result.z - shelter.z;
        return { u: dx * c + dz * s, v: dz * c - dx * s };
      }
      const entry = move(0, -5, 0, 0);
      assert(Math.hypot(entry.u, entry.v) < 1e-8);
      assert(move(0, -5, 0, 5).v < 0.3);
      for (const side of [-1, 1]) {
        const hit = move(0, 0, side * 7, 0);
        assert(Math.abs(hit.u) < shelterLayout.glass.end);
      }
      const seat = shelterLayout.bench.seats[0];
      assert(Math.abs(move(seat, -2, seat, 0).v) < 1e-8);
      shelter.bench = true;
      assert(move(seat, -2, seat, 0).v < -0.3);
      assert(Math.abs(move(-1.25, -2, -1.25, -0.2).v + 0.2) < 1e-8);
      // A surprise camera cut into a bench must still allow an exit.
      assert(Math.abs(move(seat, 0.1, seat, -3).v + 3) < 1e-8);
      const a = point(0, 0.1),
        b = point(0, 1.1);
      shelter.bench = false;
      assert(sweep(a, b, [], null, [], [stop])(b.x, b.z, a.x, a.z));
    },
  );
}
