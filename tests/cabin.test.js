// One of the quick checks: npm run test:contracts
import "../tools/in-turn.js";
import { vehicleFinish, coachFinish } from "../domain/vehicle-finishes.js";
import { headFinish, faceDepthOrigin } from "../domain/head-parts.js";
import { fleetBodies } from "../domain/fleet.js";
import assert from "node:assert/strict";
import * as T from "three";
import { closeModel } from "../cabin-model.js";
import { model } from "../vehicle-model.js";
import { coaches, driverSlot } from "../domain/coach.js";

for (const near of [true, false]) {
  assert.throws(() => model("metro", near), /No 3D body/);
  assert.throws(() => model("unknown", near), /No 3D body/);
}

for (const mode of ["bus", "tram"]) {
  const bus = mode === "bus";
  const { body, glass } = closeModel(mode);
  const { length, width: w } = fleetBodies[mode];
  const layout = coaches[mode];
  const triangles = body.attributes.position.count / 3;
  assert(triangles < (bus ? 27000 : 49000));
  assert(glass.attributes.position.count / 3 < 400);
  for (const geo of [body, glass, model(mode, true), model(mode, false)]) {
    assert(geo.attributes.position.count % 3 === 0);
    for (const name of ["position", "uv", "normal", "coat"]) {
      assert.equal(geo.attributes[name].count, geo.attributes.position.count);
      assert.ok(geo.attributes[name].array.every(Number.isFinite));
    }
  }
  const closed = new T.Mesh(
    body,
    new T.MeshBasicMaterial({ side: T.DoubleSide }),
  );
  const windows = new T.Mesh(
    glass,
    new T.MeshBasicMaterial({ side: T.DoubleSide }),
  );
  // Verify that the eye line reaches the operator through the windscreen
  // on either side of the nose with and without the synthetic face sheet.
  const { coat, uv } = body.attributes;
  const seatHeads = new Map();
  for (let i = 0; i < coat.count; i++) {
    const finish = Math.floor(coat.getW(i));
    if (finish < headFinish.skin || finish > headFinish.ear) continue;
    const id = Math.floor(uv.getX(i));
    assert(id === driverSlot || (id >= 0 && id < driverSlot));
    if (!seatHeads.has(id)) seatHeads.set(id, new Set());
    seatHeads.get(id).add(finish);
    if (finish === headFinish.skin) {
      const x = uv.getX(i) - id - 0.5,
        y = uv.getY(i),
        depth = coat.getW(i) - faceDepthOrigin;
      assert(
        Math.abs(x) < 0.1 &&
          y > 1.44 &&
          y < 1.8 &&
          depth > -0.1 &&
          depth < 0.17,
      );
    }
  }
  assert(!seatHeads.has(layout.windowSeat.slot), "Player seat occupied");
  assert.deepEqual(new Set(seatHeads.keys()), new Set([driverSlot,...layout.seats.filter(s=>s.occupied).map(s=>s.slot)]));
  assert(seatHeads.size > 12 && seatHeads.has(driverSlot));
  for (const parts of seatHeads.values()) {
    for (const k of [headFinish.skin, headFinish.fallback, headFinish.hair]) assert(parts.has(k));
  }
  for (const side of [-1, 1]) {
    const ray = new T.Raycaster(
      new T.Vector3((bus ? 0.614 : 0) + side * 0.032, 2.021, -length / 2 - 1.6),
      new T.Vector3(0, 0, 1),
    );
    const hits = ray.intersectObject(closed);
    assert(ray.intersectObject(windows)[0].distance < hits[0].distance);
    assert.equal(coat.getW(hits[0].face.a), headFinish.fallback);
    const skin = hits.find((h) => coat.getW(h.face.a) !== headFinish.fallback);
    assert.equal(Math.floor(coat.getW(skin.face.a)), headFinish.skin);
    assert(Math.abs(skin.uv.x - (driverSlot+.5) + side * 0.032) < 0.003);
    assert(Math.abs(skin.uv.y - 1.665) < 0.004);
  }
  let doors = 0,
    clear = 0;
  for (const car of layout.cars) {
    for (const { z: centre, door, cab } of car.bays) {
      // Verify the visible gap between the cushion and floor. An opaque
      // solid sill used to span the full width of every section.
      if (!cab) {
        const down = new T.Raycaster(
          new T.Vector3(0, 1.8, centre),
          new T.Vector3(0, -1, 0),
        );
        const first = down.intersectObject(closed)[0];
        assert.equal(
          coat.getW(first.face.a),
          coachFinish.floor,
          mode + " obstructed aisle at " + centre + " " + first.point.y,
        );
        assert(Math.abs(first.point.y - 0.626) < 1e-5);
      }
      for (const h of [0.72, 0.93, 1.115, 1.272, 1.348]) {
        for (const s of [-1, 1]) {
          const side = new T.Raycaster(
            new T.Vector3(s * 3, h, centre),
            new T.Vector3(-s, 0, 0),
          );
          const first = side.intersectObject(closed)[0];
          assert(
            first && first.point.x * s >= w / 2 - 0.001,
            mode + " gap at " + centre + " " + h,
          );
        }
      }
      if (door) doors++;

      const ray = new T.Raycaster(
        new T.Vector3(-3, 2.184, centre + (door ? 0.23 : 0)),
        new T.Vector3(1, 0, 0),
      );
      const hit = ray.intersectObject(windows);
      assert(hit.length >= 2);
      assert(hit[0].point.x < -w / 2);
      assert(hit.at(-1).point.x > w / 2);
      const inner = ray.intersectObject(closed);
      assert(!inner.length || inner[0].point.x > -w / 2);
      if (!inner.length) clear++;
    }
  }
  assert.equal(doors, bus ? 2 : 5);
  assert(clear > 0);
  console.log(
    mode,
    triangles,
    "body triangles",
    doors,
    "door bays",
    clear,
    "clear sightlines",
  );
}

import { updateWheel } from "../simulation/wheel-motion.js";
const wheel = { angle: 0 };
const radius = coaches.bus.runningGear.radius;
const quarter = (radius * Math.PI) / 2;
const roll = (...args) => updateWheel(...args, radius);
assert.equal(roll(wheel, 0, 0, 0), 0);
assert.equal(roll(wheel, 0, -quarter, 0), -Math.PI / 2);
assert.equal(roll(wheel, 0, -quarter, 0), -Math.PI / 2);
assert.equal(roll(wheel, 1, -quarter, 0), -Math.PI / 2);
assert.equal(roll(wheel, 1, 0, 0), 0);
assert.equal(roll(wheel, 1, 80, 0), 0);
assert.ok(
  Math.abs(roll(wheel, 1 - quarter, 80, Math.PI / 2) + Math.PI / 2) <
    1e-10,
);

// Face-on sweep. The first intersection at eye height must be curved
// glass, with continuous opaque belts above and below the aperture.
for (const mode of ["bus", "tram"]) {
  const { length } = fleetBodies[mode];
  const geometry = closeModel(mode);
  const body = new T.Mesh(geometry.body, new T.MeshBasicMaterial());
  const glass = new T.Mesh(geometry.glass, new T.MeshBasicMaterial());
  for (const mesh of [body, glass]) {
    mesh.scale.x = -1;
    mesh.updateMatrixWorld();
  }
  function hit(x, y) {
    const ray = new T.Raycaster(
      new T.Vector3(x, y, -length / 2 - 2),
      new T.Vector3(0, 0, 1),
      0,
      2.4,
    );
    const first = ray.intersectObjects([body, glass])[0];
    assert.ok(first, mode + " cab gap " + x + ", " + y);
    const geo = first.object.geometry;
    return { finish: geo.attributes.coat.getW(first.face.a), ...first };
  }
  for (const x of [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9]) {
    assert.equal(hit(x, 2.469).object, glass);
    const header = hit(x, 2.76);
    assert.equal(header.finish, coachFinish.frontDisplay);
    assert.ok(header.face.normal.z < -0.6);
    assert.equal(hit(x, 0.678).object, body);
  }
  assert.ok(hit(0, 2.469).distance < hit(0.9, 2.469).distance - 0.03);
  assert.ok(hit(-0.6, 2.76).uv.x > hit(0.6, 2.76).uv.x);
  if (mode === "bus") {
    for (const s of [-1, 1]) {
      const x = s * 1.014;
      // The white running light must follow both tangent edges and arcs.
      for (let j = 0; j < 24; j++) {
        const a = (j * Math.PI) / 12;
        const dy = Math.sin(a);
        assert.equal(
          hit(
            x + 0.102 * Math.cos(a),
            0.709 + 0.102 * dy + 0.148 * Math.sign(dy),
          ).finish,
          vehicleFinish.lamp,
        );
      }
    }
  }
}

// Reconstruct the camera from the orbit the map receives. Project the eyes
// independently through a coach and hinge hierarchy, including grades.
import { cabView } from "../cab-view.js";
import { coachGrade } from "../domain/coach-grade.js";
for (const mode of ["bus", "tram"]) {
  const length = fleetBodies[mode].length;
  const bus = mode === "bus";
  for (const angle of [0, 87, 181, 359])
    for (const bend of [-0.31, 0, 0.31])
      for (const portrait of [false, true]) {
        const v = { mode, angle, hinges: [bend], x: 30, z: 50 };
        const yaw = (-angle * Math.PI) / 180;
        const ground = (x, z) => 15 + x * 0.051 - z * 0.024;
        const surface = ground(v.x, v.z);
        const { bank, slope, level } = coachGrade(
          v,
          yaw,
          length,
          ground,
          surface,
        );
        const coach = new T.Object3D();
        coach.position.y = level - surface + 0.025;
        coach.rotation.set(slope, yaw, bank, "YXZ");
        const hinge = new T.Object3D();
        hinge.position.z = -length / 6;
        hinge.rotation.y = bus ? 0 : bend;
        coach.add(hinge);
        const orbit = cabView(v, portrait, ground);
        const camera = new T.PerspectiveCamera(
          45,
          portrait ? 390 / 844 : 1.6,
          1,
          90000,
        );
        camera.position.setFromSphericalCoords(
          orbit.distance,
          Math.PI / 2 - orbit.pitch,
          orbit.yaw,
        );
        camera.lookAt(orbit.aim);
        camera.updateMatrixWorld();
        const eyes = hinge
          .localToWorld(
            new T.Vector3(
              bus ? -0.614 : 0,
              2.021,
              (bus ? -5.52 : -12.89) - hinge.position.z,
            ),
          )
          .project(camera);
        assert.ok(
          Math.abs(eyes.x) < 0.24 &&
            Math.abs(eyes.y) < 0.19 &&
            Math.abs(eyes.z) < 1,
        );
        const local = hinge.worldToLocal(camera.position.clone());
        assert.ok(
          Math.abs(
            local.z + hinge.position.z + length / 2 + (portrait ? 2.16 : 1.55),
          ) < 1e-6,
        );
      }
}

// Seated view must see the windscreen first, and the dashboard liner
// below it. Test independently of the visible screen effects.
import { gunzipSync } from "node:zlib";
import { readFileSync } from "node:fs";
import { lightVolume } from "../cab-light.js";
import { nearestStop } from "../domain/route-stops.js";
for (const mode of ["bus", "tram"]) {
  const bus = mode === "bus";
  const {body, glass: pane} = closeModel(mode);
  const mat = new T.MeshBasicMaterial({ side: T.DoubleSide });
  const meshes = [new T.Mesh(body, mat), new T.Mesh(pane, mat)];
  for (const mesh of meshes) {
    mesh.scale.x = -1;
    mesh.updateMatrixWorld();
  }
  // The passenger must see through a side pane from an unoccupied seat.
  for (const portrait of [false, true]) {
    const passenger = cabView(
      { mode, x: 0, z: 0, angle: 0 },
      portrait,
      () => 0,
      "passenger",
    );
    const origin = new T.Vector3().setFromSphericalCoords(
      passenger.distance,
      Math.PI / 2 - passenger.pitch,
      passenger.yaw,
    );
    assert(origin.x > 0 && passenger.aim.x < origin.x, "curb-side passenger looks into the car");
    const direction = passenger.aim.clone().sub(origin).normalize();
    origin.y -= 0.025;
    const ray = new T.Raycaster(origin, direction, 0, 1);
    assert.equal(ray.intersectObjects(meshes).length, 0, mode + " passenger view obstructed");
    // Protect the frame as well as the centre ray. The back of a seat belongs
    // to the car further on, and the street stays in view beside it.
    const lens = new T.PerspectiveCamera(
      portrait ? 86 : 74, portrait ? 390 / 844 : 1400 / 860, .169, 200,
    );
    lens.position.copy(origin);
    lens.lookAt(origin.clone().add(direction));
    lens.updateMatrixWorld();
    const p = new T.Vector3();
    const inFrame = (position, i) => {
      p.fromBufferAttribute(position, i);
      p.x = -p.x;
      const distance = p.distanceTo(origin);
      p.project(lens);
      return Math.max(Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)) <= 1 && distance;
    };
    const {position, coat} = body.attributes;
    let backs = 0;
    for (let i = 0; i < position.count; i++) {
      if (coat.getW(i) !== coachFinish.grip && coat.getW(i) !== coachFinish.pad) continue;
      const distance = inFrame(position, i);
      if (!distance) continue;
      assert(distance > 1.5, mode + " seat back in the foreground");
      backs++;
    }
    assert(backs > 0, mode + " shows no seats");
    const panes = pane.attributes.position;
    let street = 0;
    for (let i = 0; i < panes.count; i++) if (inFrame(panes, i) && Math.abs(panes.getX(i)) > 1) street++;
    assert(street > 20, mode + " shows no side window");
  }
  const seat = cabView(
    { mode, x: 0, z: 0, angle: 0 },
    false,
    () => 0,
    "driver",
  );
  const eye = new T.Vector3().setFromSphericalCoords(
    seat.distance,
    Math.PI / 2 - seat.pitch,
    seat.yaw,
  );
  if (bus) assert(Math.abs(eye.x + 0.614) < 1e-6, "driver on left facing north");
  eye.y -= 0.025;
  const front = new T.Raycaster(eye, new T.Vector3(0, 0, -1), 0.169, 2);
  const through = front.intersectObjects(meshes)[0];
  assert.equal(through.object.geometry === pane, true);
  for (const x of [-0.24, 0, 0.24]) {
    front.ray.direction.set(x, -0.86, -1).normalize();
    const below = front.intersectObjects(meshes)[0];
    assert.ok(
      below && below.object.geometry === body,
      mode + " road showing through the dash",
    );
  }
  for (const angle of [0, 78, 180, 302]) {
    for (const bend of [-0.3, 0, 0.3]) {
      const v = { mode, angle, hinges: [bend], x: 20, z: 200 };
      const cab = cabView(v, false, () => 0, "driver");
      const p = new T.Vector3().setFromSphericalCoords(
        cab.distance,
        Math.PI / 2 - cab.pitch,
        cab.yaw,
      );
      const direction = cab.aim.clone().sub(p);
      direction.y = 0;
      direction.normalize();
      const a = (-angle * Math.PI) / 180 + (bus ? 0 : bend);
      assert.ok(
        direction.distanceTo(new T.Vector3(-Math.sin(a), 0, -Math.cos(a))) <
          1e-6,
      );
    }
  }
  const tex = lightVolume(
    gunzipSync(readFileSync("public/" + mode + "-irradiance.bin")),
  );
  const sample = (x, y, z) => {
    const k =
      4 *
      (Math.floor((x + 1.375) * 32) +
        88 * Math.floor((y - 1.125) * 32) +
        4928 * Math.floor((z + 0.375) * 32));
    return tex.image.data.subarray(k, k + 3);
  };
  const lit = sample(bus ? 0.614 : 0, 2, 0.45),
    dark = sample(bus ? 0.614 : 0, 2, 1.31);
  for (let c = 0; c < 3; c++) assert.ok(lit[c] > dark[c] + 92);
  tex.dispose();
}
assert.throws(() => lightVolume(new Uint8Array(9)));
const vehicle = { id: "a", x: 12, z: 50 };
assert.equal(
  nearestStop(vehicle, {
    id: "a",
    stops: [
      [1, 50],
      [13, 50],
      [70, 92],
    ],
  }),
  1,
);
assert.equal(nearestStop(vehicle, { id: "b", stops: [[1, 50]] }), -1);
assert.equal(nearestStop(vehicle, null), -1);
console.log(
  "Forward cab sightlines, articulation, lighting and display data verified",
);

import { steering } from "../simulation/wheel-motion.js";
for (const sign of [-1, 1]) {
  const state = {};
  assert.equal(steering(state, sign * (Math.PI - 0.01), 0, NaN), 0);
  const yaw = sign * (-Math.PI + 0.01);
  assert(steering(state, yaw, 0.05, 0.25) * sign > 0);
  for (let i = 2; i <= 20; i++)
    steering(state, yaw + sign * 0.02 * (i - 1), i * 0.05, 0.25);
  assert(state.steer * sign > 0.08 && Math.abs(state.steer) <= 0.34);
  for (let i = 21; i <= 40; i++) steering(state, 0, i * 0.05, 0);
  assert(Math.abs(state.steer) < 0.001);
  assert.equal(steering(state, 1, 2.1, 5), 0);
  assert.equal(steering(state, 1.1, 4, 0.2), 0);
}
