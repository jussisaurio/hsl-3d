import assert from "node:assert/strict";
import { PerspectiveCamera, Vector4 } from "three";
import { daylight, sky } from "../lighting.js";
import { castCoach, clearCasts } from "../coach-shade.js";
import { coaches } from "../domain/coach.js";
import { projectCoach, selectCoaches, coachShare } from "../road-light.js";
import { forgetGround, groundStirs, keepGround } from "../presentation/kept-view.js";

// The street of a view at rest is kept while its light stays the same. The
// ground draws the shadow and the lamps of the nearest trams and buses.
const camera = new PerspectiveCamera(45, 1.6, 0.5, 9000);
camera.position.set(0, 12, 30);
camera.lookAt(0, 0, 0);
camera.updateMatrixWorld();
function trams(...list) {
  const vehicles = list.map((v, i) => ({ id: i, mode: "tram", yaw: 0, ...v }));
  const near = selectCoaches(vehicles, undefined, 0, 0, 40);
  clearCasts();
  for (const v of near) {
    projectCoach(v, v.yaw, 0, 0, 0, coaches.tram, v.braking);
    castCoach({ ...v, level: 0, slope: 0, layout: coaches.tram, strength: coachShare(v) });
  }
}
const after = (first, then) => { trams(...first); keepGround(); trams(...then); forgetGround(); return !!groundStirs(camera, 0); };
const here = { x: 0, z: 0 };
assert.equal(after([], []), false);
assert.equal(after([here], [here]), false, "a tram that waits");
assert.equal(after([here], [{ x: 0.001, z: 0 }]), false, "less than anybody can see");
assert.equal(after([here], [{ x: 0.05, z: 0 }]), true, "a tram that starts");
assert.equal(after([here], [{ ...here, yaw: 0.01 }]), true, "a turn");
assert.equal(after([here], [{ ...here, braking: true }]), true, "brake lamps");
assert.equal(after([], [here]), true, "one that comes");
assert.equal(after([here], []), true, "one that leaves");
// Behind the eye, further away than its shadow and its lamps reach.
const behind = { x: 0, z: 154.3 };
camera.position.set(0, 2, 80);
camera.lookAt(0, 2, 0);
camera.updateMatrixWorld();
const nearby = (v) => { const near = selectCoaches([{ mode: "tram", ...v }], undefined, 0, 80, 40); clearCasts(); for (const c of near) projectCoach(c, 0, 0, 0, 0, coaches.tram); };
nearby(behind);
keepGround();
nearby({ x: 0, z: 154.6 });
forgetGround();
assert.equal(groundStirs(camera, 0), null, "nothing of it is in the picture");
// The part of the picture holds every place on the ground that a tram can
// change, also when half of it stands behind the eye.
const high = sky.sunRay.value.slice(), low = [0.99, 0.1, 0.1];
for (const light of ["clear", "dark cloud", "night"]) for (const [z, yaw] of [[0, 0], [60, 0.4], [78, 1.2], [-30, 2.5]]) {
  const dusk = light === "night", lit = light !== "clear";
  daylight.value = !dusk;
  sky.weatherAir.value[0] = light === "dark cloud" ? 1 : 0;
  sky.sunRay.value.set(light === "dark cloud" ? low : high);
  const v = { x: 3, z, yaw };
  selectCoaches([], undefined, 0, 80, 40);
  keepGround();
  selectCoaches([{ mode: "tram", ...v }], undefined, 0, 80, 40);
  projectCoach(v, yaw, 0, 0, 0, coaches.tram);
  forgetGround();
  const place = groundStirs(camera, 0), half = coaches.tram.length / 2;
  for (let along = -half - (dusk ? 22 : 0); along <= half + (dusk ? 8 : 0); along += 1) for (const side of lit ? [-7, 7] : [-1.2, 1.2]) for (const y of lit ? [0] : [0, 3.2]) {
    const drop = dusk ? 0 : y / sky.sunRay.value[1];
    const at = new Vector4(v.x + Math.cos(yaw) * side + Math.sin(yaw) * along - sky.sunRay.value[0] * drop, 0, z - Math.sin(yaw) * side + Math.cos(yaw) * along - sky.sunRay.value[2] * drop, 1);
    at.applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
    if (at.w < 0.5 || Math.abs(at.x) > at.w || Math.abs(at.y) > at.w) continue;
    const [px, py] = [at.x, at.y].map((c) => c / at.w / 2 + 0.5);
    assert(place && px >= place[0] && px <= place[2] && py >= place[1] && py <= place[3], `${[light, z, along, side, px, py, place]}`);
  }
}
sky.weatherAir.value[0] = 0;
sky.sunRay.value.set(high);
// Where the shadow was, the image is still renewed for half a second.
daylight.value = true;
const ahead = (x) => { selectCoaches([], undefined, 0, 80, 40); projectCoach({ x, z: 40 }, 1.57, 0, 0, 0, coaches.tram); };
ahead(-3);
keepGround();
forgetGround();
ahead(-2);
const first = groundStirs(camera, 1000);
keepGround();
ahead(4);
const later = groundStirs(camera, 1300);
keepGround();
assert(later[0] <= first[0] && later[2] > first[2], "both the shadow and where it was");
assert.deepEqual(groundStirs(camera, 1400), later);
const last = groundStirs(camera, 1600);
assert(last[0] > first[0] && last[2] === later[2]);
assert.equal(groundStirs(camera, 1900), null);
console.log("A resting street is drawn anew while a tram moves its shadow or its lamps in the picture");
