import assert from "node:assert/strict";
import { castCoach, castLimit, castUniforms, clearCasts } from "../coach-shade.js";
import { selectCoaches, coachShare } from "../road-light.js";
import { coaches } from "../domain/coach.js";
import { hingeLane } from "../domain/rail-profile.js";

const { castCount: count, castPose: { value: pose }, castBody: { value: body }, castRoof: { value: roof } } = castUniforms;
// Both ends of a box on its centre line, in the street plane.
const ends = (i) => [-1, 1].map((e) => [
  pose[4 * i] + pose[4 * i + 3] * body[4 * i + 1] * e,
  pose[4 * i + 1] + pose[4 * i + 2] * body[4 * i + 1] * e,
]);
const near = (a, b, slack = 0.01) => assert(Math.hypot(a[0] - b[0], a[1] - b[1]) < slack, `${a} is not ${b}`);
const tram = { x: 100, z: -40, yaw: 0.7, level: 12, slope: 0, layout: coaches.tram, strength: 1 };

// A straight tram is one unbroken row of sections as long as the tram.
clearCasts();
castCoach(tram);
assert.equal(count.value, coaches.tram.rail ? 3 : 1);
near(ends(0)[1], ends(1)[0]);
near(ends(1)[1], ends(2)[0]);
const [front] = ends(0), rear = ends(2)[1];
assert(Math.abs(Math.hypot(front[0] - rear[0], front[1] - rear[1]) - coaches.tram.length) < 0.01);

// In a bend the sections still meet at the joints, and only the ends turn.
const hinges = [];
hinges[hingeLane.front] = 0.3;
hinges[hingeLane.rear] = -0.2;
clearCasts();
castCoach({ ...tram, hinges });
near(ends(0)[1], ends(1)[0]);
near(ends(1)[1], ends(2)[0]);
near([pose[4], pose[5]], [100, -40]);
// The nose is where the camera of the driver has it, see cab-view.js.
const { pivot } = coaches.tram.rail.front, reach = -coaches.tram.length / 2 - pivot;
const side = Math.sin(0.3) * reach, along = pivot + Math.cos(0.3) * reach;
near(ends(0)[0], [100 + Math.cos(0.7) * side + Math.sin(0.7) * along, -40 - Math.sin(0.7) * side + Math.cos(0.7) * along]);

// The road under every section follows the grade of the tram.
clearCasts();
castCoach({ ...tram, slope: Math.atan(0.05) });
assert(Math.abs(body[2] - body[10] - 0.05 * (coaches.tram.length - coaches.tram.length / 3)) < 0.6);

assert(castUniforms.castTop.value > 12 + 3 && castUniforms.castTop.value < 12 + 5);
clearCasts();
assert(castUniforms.castTop.value < -1000);

// A bus is one box. What throws nothing takes no place.
clearCasts();
castCoach({ ...tram, layout: coaches.bus });
castCoach({ ...tram, strength: 0 });
assert.equal(count.value, 1);
assert(roof[1] > coaches.bus.length / 2);
for (let i = 0; i < castLimit + 2; i++) castCoach(tram);
assert(count.value <= castLimit * 3);

// A shadow has faded before its coach leaves the list, however it leaves.
const row = (...at) => at.map((x, i) => ({ id: String(i), mode: "bus", x, z: 0 }));
const eye = { x: 0, z: 0 };
const share = (fleet, i) => { selectCoaches(fleet, undefined, 0, 0, 30, eye); return coachShare(fleet[i]); };
assert.equal(share(row(10), 0), 1);
assert(share(row(74.9), 0) < 0.01);
assert(share(row(5, 6, 20, 20.05), 2) < 0.01);
assert.equal(share(row(5, 6, 20, 40), 2), 1);
assert.equal(share(row(5, 6, 20, 30), 3), 0);
clearCasts();
