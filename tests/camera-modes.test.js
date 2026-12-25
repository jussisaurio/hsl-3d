// One of the quick checks: npm run test:contracts
import { metresPerPixel, rangeForScale } from "../domain/projection.js";
import { mapInstruments } from "../presentation/map-instruments.js";
import assert from "node:assert/strict";
import test from "node:test";
import { PerspectiveCamera, Vector3 } from "three";
import {
  WalkLens,
  RideLens,
  zoomTarget,
  projectLens,
} from "../application/camera-lens.js";
import { navigationPose } from "../application/navigation-pose.js";
import { FlightCamera } from "../application/flight-camera.js";
import { Session } from "../application/session.js";
import { activeMount } from "../application/ride-view.js";
import { cabinRange } from "../domain/fleet-detail.js";

const close = (a, b) =>
  assert(Math.abs(a - b) < 1e-8, a + " differs from " + b);
function scene(roof = () => 0) {
  const camera = new PerspectiveCamera(45);
  camera.position.set(200, 4.7, 300);
  const fly = new FlightCamera({
    ground: () => 3,
    roof,
    walkRoof: () => 0,
    entrance: () => 0,
    regionalStart: 3900,
  });
  const targets = { fly, walk: new WalkLens(), ride: new RideLens(), map: {} };
  const session = new Session();
  return { camera, session, targets, fly };
}
test("walk pitch, lens and eye survive takeoff and forward follows the 3D sightline", () => {
  for (const pitch of [-0.5, 0, 0.5])
    for (const yaw of [-2.7, -1, 0, 1.3, Math.PI]) {
      const { camera, session, targets, fly } = scene();
      session.navigate("walk");
      targets.walk.turn(pitch);
      zoomTarget(session, targets).zoom(0.7);
      projectLens(camera, session, targets, null, 5.5, false);
      camera.rotation.set(pitch, yaw, 0, "YXZ");
      const direction = camera.getWorldDirection(new Vector3());
      const elevation = fly.enter(sightline(camera), 5.5, targets.walk);
      session.navigate("fly");
      assert.equal(zoomTarget(session, targets), fly);
      projectLens(camera, session, targets, null, 5.5, false);
      close(camera.fov, 47.6);
      close(camera.near, 0.12);
      const origin = camera.position.clone();
      fly.resolve(origin, yaw, elevation);
      close(origin.distanceTo(fly.eye), 0);
      fly.move(yaw, elevation, 0, -0.5, false);
      const focus = fly.resolve(origin, yaw, elevation);
      close(
        origin.clone().addScaledVector(direction, 0.5).distanceTo(fly.eye),
        0,
      );
      close(
        focus.x + Math.sin(yaw) * focus.distance * Math.cos(elevation),
        fly.eye.x,
      );
      close(
        focus.z + Math.cos(yaw) * focus.distance * Math.cos(elevation),
        fly.eye.z,
      );
    }
});
test("flight leaves a covered corridor before gaining altitude", () => {
  const { fly, camera, targets } = scene((x) => (x < 205 ? 18 : 0));
  const angle = fly.enter(sightline(camera), 5.5, targets.walk);
  fly.resolve(camera.position, 0, angle);
  assert(fly.covered);
  close(fly.eye.y, 4.7);
  fly.zoom(8);
  fly.resolve(camera.position, 0, angle);
  close(fly.eye.y, 4.8);
  fly.move(0, angle, 9, 0, false);
  fly.resolve(camera.position, 0, angle);
  assert(!fly.covered);
  fly.zoom(2);
  fly.resolve(camera.position, 0, angle);
  close(fly.eye.y, 6.6);
});
test("orbit to flight and back preserves elevation, focus and eye", () => {
  const { fly, camera } = scene();
  camera.position.set(200, 83, 300);
  camera.lookAt(200, 3, 240);
  const elevation = fly.enter(sightline(camera), 100, null);
  close(elevation, Math.atan2(80, 60));
  const focus = fly.resolve(camera.position, 0, elevation);
  close(focus.z, 240);
  const orbit = fly.orbit(3, focus.distance, focus.elevation);
  close(orbit.elevation, elevation);
  close(orbit.distance, 100);
});
test("ride projection follows active geometry across fallbacks and portrait changes", () => {
  for (const mode of ["bus", "tram", "train", "ferry"]) {
    const { camera, session, targets } = scene();
    session.select({ mode, id: "fixture" }, true);
    session.track("passenger");
    zoomTarget(session, targets).zoom(0.8);
    for (const portrait of [true, false]) {
      const outside = activeMount(session.request, cabinRange, false);
      projectLens(camera, session, targets, outside, cabinRange, portrait);
      close(camera.fov, 0.8 * (mode === "train" ? 54 : 45));
      close(camera.near, mode === "train" ? 0.169 : 1);
      assert.equal(!!outside.fixed, mode === "train" || mode === "ferry");
      const seat = activeMount(session.request, 5, true);
      assert(seat.fixed);
      projectLens(camera, session, targets, seat, 5, portrait);
      close(camera.fov, 0.8 * (portrait ? 86 : 74));
      close(camera.near, 0.169);
    }
    session.navigate("pan");
    projectLens(camera, session, targets, null, 10, false);
    close(camera.fov, 45);
    assert.equal(zoomTarget(session, targets), targets.map);
  }
});

test("map scale follows the active projection from street to regional range", () => {
  const scale = { style: {} },
    compass = { style: {} },
    tilt = {};
  const paint = mapInstruments(compass, tilt, scale);
  for (const [w, h] of [
    [320, 568],
    [1280, 720],
    [2560, 1440],
    [760, 220],
  ]) {
    for (const fov of [30.6, 45, 54, 68, 86]) {
      const camera = new PerspectiveCamera(fov, w / h);
      for (const range of [5.5, 50, 900, 32000]) {
        paint(0.75, true, range, h, fov);
        const unit = metresPerPixel(range, h, fov);
        const metres =
          Number.parseFloat(scale.textContent) *
          (scale.textContent.endsWith("km") ? 1000 : 1);
        const pixels = Number.parseInt(scale.style.width, 10);
        assert.equal(compass.style.transform, "rotate(0.75rad)");
        assert.equal(tilt.textContent, "3D");
        const projected =
          (new Vector3(metres, 0, -range).project(camera).x * w) / 2;
        assert(Math.abs(pixels - projected) <= 0.5);
        assert(pixels >= 34 && pixels <= 86);
        close(rangeForScale(unit, h, fov), range);
      }
    }
  }
});

test("ride head limits are independent of mount motion and centring restores the lens", () => {
  const lens = new RideLens();
  lens.zoom(0.1);
  assert.equal(lens.value, 0.45);
  assert(!lens.turn(0.01, 0));
  assert(lens.turn(5 * Math.PI, 3));
  const rotation = { x: 0.6, y: 1 };
  lens.orient(rotation);
  close(rotation.x, 1.52);
  close(rotation.y, 1 + 0.01 + 5 * Math.PI);
  lens.centre();
  assert.equal(lens.value, 1);
  assert.equal(lens.yaw, 0);
  assert.equal(lens.pitch, 0);
});

import { cameraRig, sightline } from "../presentation/camera-rig.js";

function orbitFixture() {
  const { camera, session, targets } = scene();
  const rig = cameraRig(camera, {
    terrain: () => 0,
    ground: () => 0,
    entrance: () => 0,
    roof: (x) => (x < 10 ? 43 : 0),
  });
  const input = {
    session,
    targets,
    x: 0,
    z: 0,
    yaw: 0,
    distance: 18,
    targetDistance: 18,
    pitch: 0.35,
    elevation: 0.35,
    width: 1200,
    height: 800,
    elapsed: 0.016,
    time: 0,
  };
  return { camera, rig, input, session, targets };
}

test("continuous roof clearance eases down but a camera cut forgets the old roof and aim", () => {
  const { rig, camera, input } = orbitFixture();
  const raised = rig.place({
    ...input,
    subject: { x: 0, z: 0, height: 25 },
  }).lift;
  assert(raised > 40);
  input.x = 1000;
  const eased = rig.place(input).lift;
  assert(eased > 0 && eased < raised);
  rig.cut();
  const after = rig.place(input);
  close(after.range, input.distance);
  close(after.lift, 0);
  close(camera.position.y, input.distance * Math.sin(input.pitch));
  const centre = new Vector3(input.x, 0, input.z).project(camera);
  close(centre.x, 0);
  close(centre.y, 0);
});

test("reselecting a reused fleet ID starts a fresh camera path", () => {
  const { rig, session, input } = orbitFixture();
  const v = { mode: "bus", line: "67", id: "bus-1", to: "A", angle: 0 };
  input.vehicle = v;
  session.select(v, true);
  session.track("follow");
  assert(rig.place(input).lift > 0);
  input.x = 1000;
  assert(rig.place(input).lift > 0);
  session.select({ ...v, to: "B" }, true);
  session.track("follow");
  close(rig.place(input).lift, 0);
});

test("portrait framing follows viewport changes and clears on a fixed mount", () => {
  const { rig, session, input, camera } = orbitFixture();
  const v = { mode: "bus", id: "bus-2", angle: 0, x: 1000, z: 0 };
  session.select(v, true);
  session.track("passenger");
  Object.assign(input, {
    x: v.x,
    vehicle: v,
    width: 390,
    height: 844,
    mount: activeMount(session.request, 18, false),
  });
  rig.place(input);
  assert(camera.view.enabled);
  const old = camera.view.offsetY;
  input.height = 610;
  input.width = 330;
  rig.place(input);
  assert(camera.view.offsetY < old);
  close(camera.view.fullHeight, input.height);
  close(camera.view.fullWidth, input.width);
  input.mount = activeMount(session.request, 18, true);
  const result = rig.place(input);
  assert(!camera.view.enabled);
  assert(result.cab);
  close(result.lift, 0);
  close(camera.fov, 86);
});

test("Walk and Fly own their eye and discard the orbit collision history", () => {
  const { rig, camera, session, targets, input } = orbitFixture();
  assert(rig.place(input).lift > 0);
  session.navigate("walk");
  input.x = 1000;
  targets.walk.turn(0.35);
  const walk = rig.place(input);
  close(walk.lift, 0);
  close(camera.position.y, 1.7);
  const eye = camera.position.clone();
  const look = camera.getWorldDirection(new Vector3());
  input.elevation = targets.fly.enter(sightline(camera), 18, targets.walk);
  session.navigate("fly");
  rig.place(input);
  close(camera.position.distanceTo(eye), 0);
  close(camera.getWorldDirection(new Vector3()).distanceTo(look), 0);
  session.navigate("pan");
  close(rig.place(input).lift, 0);
});

test("street orbit shortens at a nearby wall without lifting over it or moving its anchor", () => {
  const { camera, session, targets } = scene();
  let wall = true;
  const rig = cameraRig(camera, {
    terrain: () => 0,
    ground: () => 0,
    entrance: () => 0,
    roof: (_, z) => (wall && z >= 6 ? 43 : 0),
  });
  const input = {
    session,
    targets,
    x: 0,
    z: 0,
    yaw: 0,
    distance: 5.5,
    targetDistance: 5.5,
    pitch: 0.32,
    elevation: 0.32,
    width: 1200,
    height: 800,
    elapsed: 0.016,
    time: 0,
  };
  const first = rig.place(input);
  close(first.lift, 0);
  assert(camera.position.z < 4 && camera.position.z > 2);
  const closeZ = camera.position.z;
  for (let i = 0; i < 20; i++) {
    const next = rig.place(input);
    close(next.z, 0);
    close(camera.position.z, closeZ);
  }
  wall = false;
  rig.place(input);
  assert(camera.position.z > closeZ && camera.position.z < 5);
  for (let i = 0; i < 150; i++) rig.place(input);
  close(camera.position.z, input.distance * Math.cos(input.pitch));
});

const flat = { top: () => 0, ground: () => 0 };

test("leaving a passenger seat for Fly keeps the direction seen through the side window", () => {
  const { rig, camera, input, session, targets } = orbitFixture();
  const vehicle = { mode: "bus", id: "bus", angle: 47, x: 1000, z: 0 };
  session.select(vehicle, true);
  session.track("passenger");
  targets.ride.turn(1.25, 0.2);
  Object.assign(input, {
    x: vehicle.x,
    vehicle,
    mount: activeMount(session.request, 18, true),
  });
  const yaw = rig.place(input).yaw;
  const sight = camera.getWorldDirection(new Vector3());
  const pose = navigationPose(
    "fly",
    session,
    targets,
    sightline(camera),
    flat,
    { ...input, yaw },
  );
  session.select(null);
  session.navigate("fly");
  rig.place({ ...input, ...pose, vehicle: null, mount: null });
  close(camera.getWorldDirection(new Vector3()).distanceTo(sight), 0);
});

test("Walk lands on the visible street nearby and on the map anchor from altitude", () => {
  const { session, targets, input, camera } = orbitFixture();
  const surfaces = { ground: () => 30, top: () => 0 };
  for (const [height, near] of [
    [37, true],
    [90, false],
  ]) {
    camera.position.set(200, height, 300);
    targets.walk.turn(0.35);
    const pose = navigationPose(
      "walk",
      session,
      targets,
      sightline(camera),
      surfaces,
      { ...input, distance: 100 },
    );
    close(pose.x, near ? 200 : input.x);
    close(pose.z, near ? 300 : input.z);
    close(targets.walk.pitch, 0);
  }
});

test("Walk to Pan places the orbit anchor ahead without moving the eye", () => {
  const { session, targets, rig, camera, input } = orbitFixture();
  session.navigate("walk");
  input.x = 1000;
  input.yaw = -1.24;
  rig.place(input);
  const old = camera.position.clone();
  const pose = navigationPose(
    "pan",
    session,
    targets,
    sightline(camera),
    flat,
    input,
  );
  session.navigate("pan");
  rig.place({ ...input, ...pose, pitch: pose.elevation });
  close(old.distanceTo(camera.position), 0);
});

test("Fly to Pan uses the terrain below the focus when rejoining the orbit", () => {
  const { session, targets, input, camera } = orbitFixture();
  session.navigate("fly");
  targets.fly.eye.y = 83;
  const pose = navigationPose(
    "pan",
    session,
    targets,
    sightline(camera),
    { top: () => 3, ground: () => 10 },
    { ...input, distance: 100, elevation: -Math.acos(0.6) },
  );
  close(pose.elevation, Math.atan2(80, 60));
  close(pose.distance, 100);
});

import { createCameraInput } from "../application/camera-input.js";
import { mapPitch } from "../domain/projection.js";
import { installCameraControls } from "../presentation/camera-controls.js";

function controls(distance = 1000) {
  const { session, targets } = scene();
  const viewport = { width: 390, height: 844, fov: 51, top: 87, left: 18, shiftX: 24, shiftY: -41 };
  const orbit = {
    x: 8, z: 17, yaw: -1.3, elevation: 0.84, distance, targetDistance: distance,
    shift(dx, dz) { this.x += dx; this.z += dz; },
  };
  const work = [];
  let ship = false;
  const input = createCameraInput({
    ...targets, session, viewport, orbit,
    shipTracked: () => ship, now: () => 10,
    moveGround: (x, z) => work.push([x, z]),
    gestureWork: () => work.push("gesture"),
    zoomWork: () => work.push("zoom"),
    lookedAround: () => work.push("look"),
  });
  return { input, session, viewport, orbit, work, followShip() { ship = true; } };
}

test("pinching and twisting keep the same ground point under the moving midpoint across regional tilt and zoom limits", () => {
  for (const [distance, factor] of [[6, .3], [1800, 1.65], [3650, .45], [29000, 2]]) {
    const { input, viewport, orbit } = controls(distance);
    const { width, height, left, top, fov, shiftX, shiftY } = viewport;
    const camera = new PerspectiveCamera(fov, width / height, 1, 90000);
    camera.setViewOffset(width, height, shiftX, shiftY, width, height);
    function place() {
      const { distance, yaw, elevation, x, z } = orbit;
      const pitch = mapPitch(elevation, distance);
      const reach = distance * Math.cos(pitch);
      camera.position.set(x + reach * Math.sin(yaw), distance * Math.sin(pitch), z + reach * Math.cos(yaw));
      camera.lookAt(x, 0, z);
      camera.updateMatrixWorld();
    }
    place();
    const ray = new Vector3(.3, -.2, 0).unproject(camera).sub(camera.position);
    const point = camera.position.clone().addScaledVector(ray, -camera.position.y / ray.y);
    input.gestures.pinch(factor, left + .65 * width, top + .6 * height, 1.2,
                         left + .35 * width, top + .55 * height);
    place();
    point.project(camera);
    assert(Math.abs(point.x + .3) < 1e-6);
    assert(Math.abs(point.y + .1) < 1e-6);
    const { min, max } = input.targets.map.limits;
    close(orbit.distance, Math.min(max, Math.max(min, distance * factor)));
    close(orbit.targetDistance, orbit.distance);
  }
});

test("tracked subjects keep the centre and seat gestures stay inside the ride", () => {
  for (const mode of ["ship", "follow", "passenger"]) {
    const { session, input, orbit, followShip, work } = controls();
    if (mode === "ship") followShip();
    else {
      session.select({ id: "fixture", mode: "bus" }, true);
      session.track(mode);
    }
    input.gestures.pinch(.8, 24, 91, .2, 56, 103);
    assert.deepEqual([orbit.x, orbit.z], [8, 17]);
    if (mode === "passenger") {
      assert.deepEqual(work, ["look"]);
      close(input.targets.ride.yaw, .328);
      close(input.targets.ride.pitch, .048);
      close(input.targets.ride.value, .8);
      close(orbit.distance, 1000);
      input.centre();
      close(input.targets.ride.yaw, 0);
      close(input.targets.ride.value, 1);
    } else {
      close(orbit.distance, 800);
      assert.deepEqual(work, ["zoom"]);
    }
  }
});

test("render motion hints use net pinch per frame and retire on suspension", () => {
  const { input } = controls();
  input.gestures.pinch(1.2, 300, 410);
  assert(!input.panning(10, true));
  input.gestures.pinch(1 / 1.2, 300, 410);
  assert(input.panning(10, false));
  input.endFrame();
  assert(!input.panning(10, false));
  input.gestures.drag(300, 410, 290, 406);
  assert(input.panning(15, false));
  input.reset();
  assert(!input.panning(15, false));
});

test("mode buttons, compass and zoom release their handlers on teardown", () => {
  const buttons = new Map();
  function find(id) {
    if (!buttons.has(id)) buttons.set(id, Object.assign(new EventTarget(), {
      setAttribute(name, value) { this[name] = value; },
    }));
    return buttons.get(id);
  }
  const { input, orbit } = controls();
  const modes = [];
  const toolbar = installCameraControls(find, {
    input, steer: mode => modes.push(mode), tilt: () => modes.push("tilt"),
  });
  toolbar.render("walk");
  assert.equal(find("#mode-walk")["aria-pressed"], "true");
  assert.equal(find("#mode-fly")["aria-pressed"], "false");
  assert.equal(find("#steer").hidden, false);
  const click = name => find("#" + name).dispatchEvent(new Event("click"));
  for (const id of ["mode-walk", "steer", "mode-fly", "tilt", "north", "plus"]) click(id);
  close(orbit.yaw, 0);
  close(orbit.targetDistance, 700);
  toolbar.dispose();
  for (const id of buttons.keys()) click(id.slice(1));
  assert.deepEqual(modes, ["walk", "pan", "fly", "tilt"]);
  close(orbit.targetDistance, 700);
});
