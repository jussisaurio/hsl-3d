// One of the quick checks: npm run test:contracts
import { buildVehicle } from "../vehicle-model.js";
import { coaches, compileCoach } from "../domain/coach.js";
import { coachDesigns } from "../domain/coach-designs.js";
import { Session } from "../application/session.js";
import assert from "node:assert/strict";
import { selectCoaches, projectCoach, roadUniforms } from "../road-light.js";
const fleet = [
  "metro",
  "tram",
  "bus",
  "train",
  "bus",
  "tram",
  "ferry",
  "bus",
].map((mode, i) => ({ id: String(i), mode, x: 1216 + i, z: -5 }));
const pick = (filter, selected, range = 20) =>
  selectCoaches(
    new Session().display(fleet, filter),
    selected,
    1216,
    -5,
    range,
  ).map((v) => fleet.indexOf(v));
assert.deepEqual(pick(), [1, 2, 4]);
assert.deepEqual(pick("", fleet[7]), [7, 1, 2]);
assert.deepEqual(pick("tram"), [1, 5]);
const rider = new Session();
rider.select(fleet[7], true);
rider.track("passenger");
assert.deepEqual(
  selectCoaches(rider.display(fleet, "tram"), rider.pose, 1216, -5, 20),
  [fleet[7], fleet[1], fleet[5]],
);
assert.deepEqual(pick("train", fleet[3]), []);
assert.deepEqual(pick("bus", null, 1), [2]);
assert.deepEqual(pick("", null, 150), []);
const { coachPose: p, coachGrade: g, coachCount: n } = roadUniforms;
for (let angle = 0; angle < 360; angle += 15) {
  const yaw = (-angle * Math.PI) / 180;
  const chosen = selectCoaches(fleet, fleet[5], 1216, -5, 20);
  for (const v of chosen)
    projectCoach(v, yaw, 5, Math.atan(0.06), Math.atan(-0.02), coaches[v.mode]);
  assert.equal(n.value, 3);
  for (let i = 0; i < 3; i++) {
    const j = 4 * i;
    const c = p.value[j + 2],
      s = p.value[j + 3];
    const front = chosen[i].mode === "bus" ? 6.4 : 14;
    const x = chosen[i].x + Math.cos(yaw) - front * Math.sin(yaw) - p.value[j];
    const z =
      chosen[i].z - Math.sin(yaw) - front * Math.cos(yaw) - p.value[j + 1];
    const u = c * x - s * z,
      w = s * x + c * z;
    assert(Math.abs(u - 1) < 1e-5 && Math.abs(w + g.value[j]) < 1e-5);
    assert(
      Math.abs(
        g.value[j + 1] -
          g.value[j + 2] * w +
          g.value[j + 3] * u -
          (5 + 0.06 * front - 0.02),
      ) < 1e-5,
    );
  }
}
pick("", null, 240);
assert.equal(n.value, 0);
console.log(
  "Vehicle light selection, headings, bank, grade and release verified",
);

// A close orbit should not shrink the light budget to a few metres.
assert.deepEqual(
  selectCoaches(fleet, null, 1200, -5, 2, { x: 1180, z: -5 }).map((v) =>
    fleet.indexOf(v),
  ),
  [1, 2, 4],
);

// Two adjacent vehicles can decelerate independently. Reusing the same
// slots must clear the old lamp intensities without changing either grade.
for (const braking of [true, false]) {
  selectCoaches(fleet, null, 1216, -5, 20);
  projectCoach(fleet[1], 0, 0, 0, 0, coaches.tram, braking);
  projectCoach(fleet[2], 0, 0, 0, 0, coaches.bus, !braking);
  assert.equal(g.value[0], 14);
  assert.equal(
    roadUniforms.tailPower.value[0],
    Math.fround(braking ? 2.45 : 1),
  );
  assert.equal(
    roadUniforms.tailPower.value[1],
    Math.fround(braking ? 1 : 2.45),
  );
}

// Length is not a lighting classification. Exercise the opposite sides
// of the former 20 m cutoff, with non-standard bay and axle dimensions.
for (const [mode, patch] of [
  ["bus", { length: 22, raisedAfter: Infinity, bayCount: 10, width: 2.7 }],
  ["tram", { length: 10, sections: coachDesigns.tram.sections.slice(0, 1) }],
  ["tram", {}],
]) {
  const layout = compileCoach({ ...coachDesigns[mode], ...patch });
  const v = { mode, x: 0, z: 0 };
  selectCoaches([v], v, 0, 0, 20);
  projectCoach(v, 0, 0, 0, 0, layout, false);
  assert.equal(g.value[0], Math.fround(layout.length / 2));
  const channels = (uniform) => Array.from(uniform.value.subarray(0, 4));
  assert.deepEqual(
    channels(roadUniforms.coachShape),
    [
      layout.width / 2,
      layout.segment,
      layout.pitch * layout.design.bayCount,
      layout.pitch,
    ].map(Math.fround),
  );
  for (const [i, car] of layout.cars.entries())
    assert.equal(roadUniforms.coachAxles.value[i], Math.fround(car.axle));
  assert.equal(
    roadUniforms.coachAxles.value[3],
    Math.fround(layout.wheelHalfTrack),
  );
  const lamps = channels(roadUniforms.coachLamps);
  assert(Math.abs(lamps[0] - (mode === "bus" ? 1.014 : 0.6055)) < 1e-6);
  assert(Math.abs(lamps[1] - (mode === "bus" ? 0.832 : 1.158)) < 1e-6);
}

// Move the actual lenses. Check their vertices, the far shell and the
// street projection independently so a hardcoded model cannot pass.
for (const mode of ["bus", "tram"]) {
  const offsets = mode === "bus" ? [0.94] : [0.71, 0.53];
  const height = mode === "bus" ? 0.81 : 1.17;
  const layout = compileCoach({
    ...coachDesigns[mode],
    headlights: { offsets, height },
  });
  const v = { mode, x: 0, z: 0 };
  selectCoaches([v], v, 0, 0, 20);
  projectCoach(v, 0, 0, 0, 0, layout);
  const [spacing, projectedHeight] = roadUniforms.coachLamps.value;
  for (const near of [false, true]) {
    const { body } = buildVehicle(mode, { near, layout });
    const { position, coat } = body.attributes;
    for (const sign of [-1, 1]) {
      const points = [];
      for (let i = 0; i < position.count; i++) {
        if (
          coat.getW(i) !== 2 ||
          position.getZ(i) > -layout.length / 2 ||
          sign * position.getX(i) <= 0
        )
          continue;
        points.push([sign * position.getX(i), position.getY(i)]);
      }
      if (near) {
        for (const offset of offsets)
          assert(
            points.some(
              ([x, y]) =>
                Math.abs(x - offset) < 1e-5 && Math.abs(y - height) < 1e-5,
            ),
          );
      } else {
        for (const [axis, expected] of [spacing, projectedHeight].entries()) {
          const values = points.map((point) => point[axis]);
          assert(
            Math.abs(
              (Math.min(...values) + Math.max(...values)) / 2 - expected,
            ) < 1e-5,
          );
        }
      }
    }
    body.dispose();
  }
}
