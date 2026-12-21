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
  selectCoaches(new Session().display(fleet, filter), selected, 1216, -5, range).map((v) =>
    fleet.indexOf(v),
  );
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
    projectCoach(
      v,
      yaw,
      5,
      Math.atan(0.06),
      Math.atan(-0.02),
      v.mode === "bus" ? 12.8 : 28,
    );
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
assert.deepEqual(selectCoaches(fleet,null,1200,-5,2,{x:1180,z:-5}).map(v=>fleet.indexOf(v)),[1,2,4]);

// Two adjacent vehicles can decelerate independently. Reusing the same
// slots must clear the old lamp intensities without changing either grade.
for (const braking of [true, false]) {
  selectCoaches(fleet, null, 1216, -5, 20);
  projectCoach(fleet[1], 0, 0, 0, 0, 28, braking);
  projectCoach(fleet[2], 0, 0, 0, 0, 12.8, !braking);
  assert.equal(g.value[0], 14);
  assert.equal(roadUniforms.tailPower.value[0], Math.fround(braking ? 2.45 : 1));
  assert.equal(roadUniforms.tailPower.value[1], Math.fround(braking ? 1 : 2.45));
}
