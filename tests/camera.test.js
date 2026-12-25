// One of the quick checks: npm run test:contracts
import { wheelInput, trackpadZoom, twoFingerMotion } from "../application/gestures.js";
import { travelKeys, travelHint } from "../application/travel.js";
import assert from "node:assert/strict";
import {
  hiddenByBuilding,
  landmarkAim,
  orbitPitch,
  groundOffset,
} from "../domain/camera.js";
import { PerspectiveCamera, Vector3 } from "three";
assert.equal(travelHint(new Map([["KeyW","z"],["KeyA","q"],["KeyS","s"],["KeyD","d"]])), "ZQSD");
assert.equal(travelHint(new Map()), travelHint());
const input = wheelInput(true);
let timeStamp = 0;
function wheel(dx, dy, keys = {}, dt = 16, traveling = false) {
  return input({
    deltaX: dx,
    deltaY: dy,
    deltaMode: 0,
    timeStamp: (timeStamp += dt),
    ...keys,
  }, traveling);
}
assert.equal(wheel(0, 5), "pan");
assert.equal(wheel(0, 100), "pan");
assert.equal(wheel(4, 5, {}, 16, true), "look");
assert.equal(wheel(2, 1), "look", "momentum after keyup must not pan");
assert.equal(wheel(2, 1, {}, 200), "pan");
assert.equal(wheel(0, 100, {}, 200, true), "wheel");
assert.equal(wheel(0, 5, {}, 200, true), "look");
assert.equal(wheel(0, -2, { ctrlKey: true }, 16, true), "pinch");
assert.equal(wheel(4, 5, { altKey: true }), "orbit");
assert.equal(wheel(1, 2), "orbit");
assert.equal(wheel(0, 100, {}, 200), "wheel");
assert.equal(wheel(2, 1, {}, 200), "pan");
assert.equal(wheel(0, -2, { ctrlKey: true }), "pinch");
assert.equal(wheel(0, 3, { deltaMode: 1 }, 200), "wheel");
assert.equal(wheelInput(false)({ deltaY: 5, timeStamp: 0 }), "wheel");
for (const platform of [true, false]) {
  const swipe = wheelInput(platform);
  for (const [timeStamp, deltaX, expected] of [[0, 0, "wheel"], [8, 24, "look"], [250, -20, "look"]]) {
    assert.equal(swipe({timeStamp, deltaMode: 0, deltaX, deltaY: 100}, true), expected);
  }
  assert.equal(swipe({timeStamp: 270, deltaMode: 0, deltaX: 4, ctrlKey: true}, true), "pinch");
}
const camera = new PerspectiveCamera(45, 1440 / 900, 1, 8000);
for (const yaw of [-2.38, 0, 1.3])
  for (const el of [0.55, 0.95, 1.57]) {
    const [x, z] = groundOffset(979, 365, 1440, 900, yaw, el, 45);
    const d = 820;
    camera.position.set(
      d * Math.cos(el) * Math.sin(yaw),
      d * Math.sin(el),
      d * Math.cos(el) * Math.cos(yaw),
    );
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    const p = new Vector3(d * x, 0, d * z).project(camera);
    assert.ok(
      Math.abs((1 + p.x) * 720 - 979) < 1e-6 &&
        Math.abs((1 - p.y) * 450 - 365) < 1e-6,
    );
  }
console.log("Trackpad classification and pointer anchoring passed");
const point = (clientX, clientY) => ({ clientX, clientY });
const left = point(10, 50),
  right = point(90, 50);
const twist = twoFingerMotion(left, right, point(50, 10), point(50, 90));
assert.equal(twist.rotation, Math.PI / 2);
assert.equal(twist.scale, 1);
assert.equal(twist.startX, twist.endX);
assert.equal(twist.startY, twist.endY);
const slide = twoFingerMotion(left, right, point(14, 56), point(94, 56));
assert.equal(slide.rotation, 0);
assert.equal(slide.endY - slide.startY, 6);
assert.equal(
  twoFingerMotion(left, right, point(30, 50), point(70, 50)).scale,
  2,
);
import { chaseBearing } from "../domain/camera.js";
assert.equal(chaseBearing(0, 0.095, 36, []), 0.095);
assert.ok(chaseBearing(0, 0.095, 36, [2.5, 31, 2, 2.5, 18, 2]) < 0);
assert.ok(Math.abs(chaseBearing(0, 0, 36, [3, 31, 2, -3, 31, 2])) < 0.01);
for (const angle of [0.064, 0.076, 0.148, 0.29, 0.88])
  assert.equal(orbitPitch(angle, 0), angle);
assert.equal(orbitPitch(0.076, -1), 0.05);
assert.equal(orbitPitch(0.064, 0.015), 0.079);
const towerTarget = { x: 190.34, z: 361.61, height: 38.3 };
assert.equal(landmarkAim(towerTarget, 190, 362, 52), 38.3);
assert.equal(landmarkAim(towerTarget, 190, 362, 210), 0);
assert.equal(landmarkAim(towerTarget, 245, 362, 52), 0);
assert.ok(landmarkAim(towerTarget, 190, 362, 30) < 30);
const wall = (x) => (x > 20 && x < 28 ? 15 : -Infinity);
assert.ok(hiddenByBuilding({ x: 0, y: 3, z: 0 }, 52, 5, 0, wall));
assert.ok(!hiddenByBuilding({ x: 0, y: 43, z: 0 }, 52, 5, 0, wall));
assert.ok(!hiddenByBuilding({ x: 0, y: 3, z: 0 }, 21, 5, 0, wall));
assert.ok(
  !hiddenByBuilding({ x: 0, y: 3, z: 0 }, 52, 5, 0, (x) =>
    Math.abs(x - 22) < 0.7 ? 22 : 0,
  ),
);
const clear = () => false;
const blocked = (x, z) => z > 10 && Math.abs(x) < 4;
assert.ok(Math.abs(chaseBearing(0, 0.095, 25, [], blocked)) > 0.3);
assert.notEqual(chaseBearing(0, 0.095, 25, [2, 22, 0.09], clear), 0.095);
import { sideAim } from "../domain/camera.js";
for (const [length, width, r] of [
  [12.8, 2.55, 14.65],
  [28, 2.4, 25.35],
]) {
  for (const delta of [-2.13, -2.655, -1.545]) {
    const wide = sideAim(delta, r, 1.56, length, width);
    const envelope = length < 13 ? 3.37 : width,
      nose = length < 13 ? 0.34 : 0.65;
    const narrow = sideAim(delta, r, 390 / 844, length, envelope, nose);
    assert.ok(narrow < wide && narrow >= -length / 2);
    const eye = new PerspectiveCamera(45, 390 / 844, 1, 1000);
    eye.position.set(Math.sin(delta) * r, 2.73, Math.cos(delta) * r);
    eye.lookAt(0, 1.35, narrow);
    eye.updateMatrixWorld();
    for (const x of [-envelope / 2, envelope / 2]) {
      const corner = new Vector3(x, 1, -length / 2 - nose).project(eye);
      assert.ok(corner.x > -0.91 && corner.x < 1);
    }
  }
}

// A burst followed by a missing wheel event still moves both frames.
for (const rate of [60, 120]) {
  let distance = 100;
  const zoom = trackpadZoom((factor, x, y) => {
    assert.equal(x, 35);
    assert.equal(y, 48);
    distance *= factor;
  });
  const push = (f) => zoom.push(Math.log(f), 35, 48, distance);
  push(0.8);
  push(0.75);
  zoom.step(1000 / rate);
  const first = distance;
  assert.ok(first > 60 && first < 100);
  zoom.step(1000 / rate);
  assert.ok(distance > 60 && distance < first);
  for (let i = 0; i < 30; i++) zoom.step(1000 / rate);
  assert.ok(Math.abs(distance - 60) < 1e-8);
  push(0.5);
  push(2);
  zoom.flush();
  assert.ok(Math.abs(distance - 60) < 1e-8);
  push(0.001);
  zoom.flush();
  assert.ok(Math.abs(distance - 5.5) < 1e-8);
  push(1e6);
  zoom.flush();
  assert.ok(Math.abs(distance - 32000) < 1e-8);
}

// A reversal must consume the pending scale before crossing the target.
// Check both partial cancellation and a complete change in direction.
for (const rate of [60, 120]) {
  const dt = 1000 / rate;
  for (const reversal of [.5, 1, 1.5]) {
    let logDistance = 0;
    const zoom = trackpadZoom(factor => { logDistance += Math.log(factor); });
    zoom.push(1, 0, 0, 100);
    zoom.step(dt);
    const first = logDistance;
    const reverse = (1 - first) * reversal;
    zoom.push(-reverse, 0, 0, 100 * Math.exp(first));
    const end = 1 - reverse;
    for (let i = 0; i < 10; i++) {
      const before = logDistance;
      zoom.step(dt);
      assert(Math.abs(end - logDistance) <= Math.abs(end - before) + 1e-12);
      assert((end - before) * (end - logDistance) >= -1e-12);
    }
    assert(Math.abs(logDistance - end) < 1e-10);
  }
}

const { slideEye } = await import("../domain/camera.js");
const testFacade = (x, z) => (x >= 5 && x < 7 ? 22 : -Infinity);
const eye = { x: 0, z: 0, y: 3 };
const along = slideEye(eye, 40, 11, testFacade);
assert.ok(along.x < 3 && along.x > 2);
assert.ok(Math.abs(along.z - 11) < 1e-8);
assert.equal(slideEye({ ...eye, y: 30 }, 40, 11, testFacade), null);
assert.equal(slideEye(eye, -5, 6, testFacade), null);
assert.equal(slideEye(eye, 400, 6, testFacade), null);
const portal = slideEye(
  eye,
  8,
  0,
  () => -Infinity,
  (x) => (x >= 4 ? 6 : -Infinity),
);
assert.ok(portal.x < 4 && portal.x > 3);

const travel = travelKeys();
let dx = 0, dz = 0;
const move = (x, z) => { dx += x; dz += z; };
travel.press({code: "KeyW", key: "z"});
for (let i = 0; i < 60; i++) travel.step(1000/60, { mode: "fly", distance: 100, move });
assert(Math.abs(dz + 100) < 1e-8);
dx = dz = 0;
travel.press({code: "KeyD"});
travel.step(500, { mode: "fly", distance: 100, move });
assert(dx > 0 && dz < 0 && Math.abs(Math.hypot(dx, dz) - 5) < 1e-8);
travel.release({code: "KeyD"});
travel.press({code: "KeyS"});
travel.step(10, { mode: "fly", distance: 100, move: () => assert.fail("opposite keys") });
travel.clear();
travel.press({code: "KeyW", repeat:true});
assert(!travel.active);

const { translateGround, walkLanding } = await import("../domain/camera.js");
for(let i=-16;i<=16;i++) {
  camera.rotation.set(.13,i*Math.PI/8,0,"YXZ");
  const heading = camera.getWorldDirection(new Vector3());
  heading.y=0;
  heading.normalize();
  const point={x:0,z:0};
  translateGround(point,i*Math.PI/8,0,-1);
  assert(Math.hypot(point.x-heading.x, point.z-heading.z)<1e-8);
}
const block = (x,z)=>Math.abs(x)<4 && Math.abs(z)<4 ? 25 : -Infinity;
const landing = walkLanding(0,0,block,()=>0);
assert(landing && Math.hypot(landing.x,landing.z)===6);
assert.equal(walkLanding(landing.x,landing.z,block,()=>0),null);
assert.equal(walkLanding(0,0,()=>20,()=>0),false);

// Held input is integrated per frame, independently of OS key repeat.
for (const fps of [30, 60, 120]) {
  const keys = travelKeys();
  let angle = 0, tilt = 0, metres = 0;
  function tick(walk = true) {
    for (let i = 0; i < fps; i++)
      keys.step(1000/fps, {
        mode: walk ? "walk" : "fly", distance: 100,
        move: (x,z) => metres += Math.hypot(x,z),
        turn: (a,b) => { angle += a; tilt += b; },
      });
  }
  const down = code => keys.press({code});
  const up = code => keys.release({code});
  down("ShiftRight");
  assert(!keys.active);
  down("KeyW"); down("KeyD"); down("ArrowLeft"); down("ArrowUp");
  tick();
  assert(Math.abs(metres - 5) < 1e-8);
  assert(Math.abs(angle - .65*Math.PI) < 1e-8 && Math.abs(tilt - .4*Math.PI) < 1e-8);
  up("ShiftRight"); down("ArrowRight"); down("ArrowDown");
  const stopped = angle;
  tick();
  assert(angle === stopped && Math.abs(metres - 6.7) < 1e-8);
  up("ArrowLeft"); up("ArrowUp"); down("ShiftLeft");
  tick(false);
  assert(Math.abs(angle) < 1e-8 && Math.abs(tilt) < 1e-8 && Math.abs(metres - 306.7) < 1e-8);
  keys.clear();
  assert(!keys.active && !keys.press({code:"KeyW"}, true));
}

for(const fps of [30,60,120]){
  const keys=travelKeys();
  keys.press({code:"KeyW"});
  const fly = (distance, expected) => {
    let dz=0;
    for(let i=0;i<fps;i++) keys.step(1000/fps,{mode:"fly", distance, move:(x,z)=>{assert.equal(x,0);dz+=z;}});
    assert(Math.abs(dz+expected)<1e-6);
  };
  fly(5.5,20);
  keys.press({code:"ShiftLeft"});
  fly(5.5,60);
  fly(500,1500);
  keys.release({code:"ShiftLeft"});
  fly(500,500);
}
const fastWall=slideEye({x:0,y:8,z:0},180,0,x=>x>=74 && x<76?30:0);
assert(fastWall && fastWall.x<=72 && fastWall.x>71);
