// One of the quick checks: npm run test:contracts
import { vehicleFinish, coachFinish } from "../domain/vehicle-finishes.js";
import { coachDesigns } from "../domain/coach-designs.js";
import test from "node:test";
import { cabinLens } from "../domain/projection.js";
import assert from "node:assert/strict";
import * as T from "three";
import { coaches, compileCoach, seatAhead } from "../domain/coach.js";
import { train } from "../domain/train.js";
import { ferryLayout } from "../domain/ferry.js";
import { closeModel } from "../cabin-model.js";
import { cabView } from "../cab-view.js";
import { leafMotion } from "../domain/coach-doors.js";

// The first passenger bay becomes a doorway. Move the rear door, change
// spacing and turn a seating bank around without touching the renderer.
const variant = compileCoach({
  ...coachDesigns.bus,
  length: 13.1,
  sections: [{ doors: [0, 1, 6], reverse: [4], axleInset: 2.54 }],
});
for (const [name, layout] of Object.entries({ ...coaches, variant })) {
  const mode = name === "variant" ? "bus" : name;
  test(
    name + " renders a pad and handrail at every occupied or empty seat",
    () => {
      const { body, glass } = closeModel(mode, layout);
      assert.equal(
        new Set(layout.seats.map((s) => s.slot)).size,
        layout.seats.length,
      );
      assert.equal(layout.windowSeat.occupied, false);
      const { position, coat } = body.attributes;
      const trim = new Map(layout.seats.map((s) => [s, { grip: 0, pad: 0 }]));
      for (let i = 0; i < position.count; i++) {
        const finish = coat.getW(i);
        if (finish !== coachFinish.grip && finish !== coachFinish.pad) continue;
        const seat = layout.seats.find(
          (s) =>
            Math.abs(s.x - position.getX(i)) < 0.22 &&
            Math.abs(s.z - 0.253 * s.facing - position.getZ(i)) < 0.06,
        );
        assert(seat, "unowned trim vertex");
        trim.get(seat)[finish === coachFinish.grip ? "grip" : "pad"]++;
      }
      const reference = trim.get(layout.windowSeat);
      assert(reference.grip > 0 && reference.pad > 0);
      for (const counts of trim.values()) assert.deepEqual(counts, reference);
      const { distance, pitch, yaw, aim } = cabView(
        { mode, x: 0, z: 0, angle: 0 },
        false,
        () => 0,
        "passenger",
        layout,
      );
      const eye = new T.Vector3().setFromSphericalCoords(
        distance,
        Math.PI / 2 - pitch,
        yaw,
      );
      eye.y -= 0.025;
      assert(Math.abs(eye.z - layout.windowSeat.z) < 0.06);
      const meshes = [body, glass].map((geometry) => {
        const mesh = new T.Mesh(
          geometry,
          new T.MeshBasicMaterial({ side: T.DoubleSide }),
        );
        mesh.scale.x = -1;
        mesh.updateMatrixWorld();
        return mesh;
      });
      const first = new T.Raycaster(
        eye,
        aim.sub(eye).normalize(),
        0,
        1,
      ).intersectObjects(meshes)[0];
      assert.equal(first, undefined, "something stands right before the visitor");
      const glassCoat = glass.attributes.coat;
      const centres = new Set();
      for (let i = 0; i < glassCoat.count; i += 6) {
        if (!leafMotion(glassCoat.getW(i), layout)) continue;
        const z = glass.attributes.position.getZ(i);
        const door = layout.doors.find(
          (d) => Math.abs(d - z) < layout.pitch / 2,
        );
        assert.notEqual(door, undefined);
        centres.add(door);
      }
      assert.equal(centres.size, layout.doors.length);
    },
  );
}

test("changing door locations moves the camera to a new available window", () => {
  assert.notEqual(variant.windowSeat.slot, coaches.bus.windowSeat.slot);
  assert(variant.seats.some((s) => s.facing > 0));
  assert(
    variant.seats.every((s) =>
      variant.doors.every(
        (z) => s.x > 0 || Math.abs(s.z - z) > variant.pitch / 2,
      ),
    ),
  );
});
test("reject invalid plans before constructing geometry", () => {
  for (const doors of [[0, 0], [-1], [9], [0, 1, 2, 3, 4, 5, 6, 7, 8]]) {
    assert.throws(() =>
      compileCoach({
        ...coachDesigns.bus,
        sections: [{ doors, axleInset: 2 }],
      }),
    );
  }
});

import { createWheelMotion } from "../simulation/wheel-motion.js";
import { carriageBounds } from "../carriage-view.js";
import { indexVehicle } from "../fleet-buffers.js";

test("a replacement tyre drives the mesh, rotation, arch and clipping envelope", () => {
  const runningGear = {
    ...coachDesigns.bus.runningGear,
    radius: 0.478,
    height: 0.46,
  };
  const bus = compileCoach({ ...coachDesigns.bus, runningGear, length: 13.6 });
  const motion = createWheelMotion({ bus });
  const v = { mode: "bus", id: "a-123", angle: 0, x: 0, z: 0 };
  motion.sample([v], 0, true);
  v.z = (-runningGear.radius * Math.PI) / 2;
  motion.sample([v], 0.1, true);
  assert(Math.abs(motion.value(v).angle + Math.PI / 2) < 1e-10);
  const { body } = closeModel("bus", bus);
  const geo = indexVehicle(body);
  const { position, coat } = geo.attributes;
  const idx = geo.index.array;
  const boxes = carriageBounds(position, idx, coat, bus);
  let largest = 0;
  for (let j = 0; j < idx.length; j++) {
    const i = idx[j];
    if (coat.getW(i) !== coachFinish.wheel) continue;
    const axle = Math.sign(position.getZ(i)) * bus.rearAxle;
    const r = Math.hypot(
      position.getY(i) - runningGear.height,
      position.getZ(i) - axle,
    );
    largest = Math.max(largest, r);
    const k = Math.floor(j / 384) * 6;
    assert(
      boxes[k + 1] <= runningGear.height - r &&
        boxes[k + 4] >= runningGear.height + r,
    );
    assert(boxes[k + 2] <= axle - r && boxes[k + 5] >= axle + r);
  }
  assert(Math.abs(largest - runningGear.radius) < 1e-5);
});

test("reject invalid physical and operator data before building meshes", () => {
  const { runningGear, operator } = coachDesigns.bus;
  for (const change of [
    { runningGear: { ...runningGear, radius: 0 } },
    { runningGear: { ...runningGear, inner: runningGear.outer } },
    { operator: { ...operator, columnPitch: undefined } },
    { operator: { ...operator, control: "unknown" } },
  ])
    assert.throws(
      () => compileCoach({ ...coachDesigns.bus, ...change }),
      /running gear/,
    );
});

test("reject invalid lamp clusters and missing bogie contact dimensions", () => {
  const design = coachDesigns.tram;
  for (const headlights of [
    { offsets: [], height: 1 },
    { offsets: [design.width], height: 1 },
    { offsets: [0.6], height: NaN },
  ]) assert.throws(() => compileCoach({ ...design, headlights }), /lamps/);
  const runningGear = { ...design.runningGear, wheelInset: undefined };
  assert.throws(() => compileCoach({ ...design, runningGear }), /running gear/);
  assert(coaches.bus.hasTyres);
  assert(!coaches.tram.hasTyres);
});

test("named mounts follow changed operator and windscreen positions", () => {
  const layout = compileCoach({
    ...coachDesigns.bus,
    length: 14.2,
    driverX: 0.51,
    windscreen: { eyeX: 0.27, aimX: 0.35, aimInset: 1.13 },
  });
  const v = { mode: "bus", x: 0, z: 0, angle: 0 };
  for (const portrait of [false, true]) {
    for (const view of ["driver", "windscreen"]) {
      const pose = cabView(v, portrait, () => 0, view, layout);
      const eye = new T.Vector3().setFromSphericalCoords(
        pose.distance,
        Math.PI / 2 - pose.pitch,
        pose.yaw,
      );
      assert(Math.abs(eye.x + (view === "driver" ? 0.51 : 0.27)) < 1e-8);
      assert(Math.abs(pose.aim.x + (view === "driver" ? 0.51 : 0.35)) < 1e-8);
      if (view === "windscreen")
        assert(Math.abs(eye.z + 7.1 + (portrait ? 2.16 : 1.55)) < 1e-8);
    }
  }
  assert.throws(
    () => cabView(v, false, () => 0, "missing", layout),
    /Unknown camera mount/,
  );
});

test("the tram passenger sightline rotates with its own section, including backwards seats", () => {
  const hinges = [0.23, -0.31];
  for (const [section, bend] of [
    ["front", hinges[0]],
    ["middle", 0],
    ["rear", hinges[1]],
  ]) {
    for (const side of [-1, 1])
      for (const facing of [-1, 1]) {
        const layout = compileCoach({
          ...coachDesigns.tram,
          passengerView: { section, side, facing },
        });
        const seat = layout.windowSeat;
        assert.equal(seat.facing, facing);
        assert.equal(Math.sign(seat.x), side);
        assert(!seat.occupied);
        const car = layout.cars.find((c) => c.section === section);
        assert(car && Math.abs(seat.z - car.centre) < layout.depth / 2);
        const { body, glass } = closeModel("tram", layout);
        const meshes = [body, glass].map((geometry) => {
          const mesh = new T.Mesh(
            geometry,
            new T.MeshBasicMaterial({ side: T.DoubleSide }),
          );
          mesh.scale.x = -1;
          mesh.updateMatrixWorld();
          return mesh;
        });
        const mount = layout.views.passenger;
        for (const aim of [mount.aim, mount.portrait.aim]) {
          const ray = new T.Raycaster(
            new T.Vector3().copy(mount.eye),
            new T.Vector3().subVectors(aim, mount.eye).normalize(),
            0,
            1,
          );
          assert.equal(ray.intersectObjects(meshes).length, 0);
        }
        assert((mount.aim.x - mount.eye.x) * side > 0, "looks into the car");
        assert((mount.aim.z - mount.eye.z) * facing > 0);
        const pivot = car.centre / 2;
        for (const portrait of [false, true]) {
          const pose = cabView(
            { mode: "tram", angle: 0, x: 0, z: 0, hinges },
            portrait,
            () => 0,
            "passenger",
            layout,
          );
          const eye = new T.Vector3().setFromSphericalCoords(
            pose.distance,
            Math.PI / 2 - pose.pitch,
            pose.yaw,
          );
          for (const [point, actual] of [
            [mount.eye, eye],
            [portrait ? mount.portrait.aim : mount.aim, pose.aim],
          ]) {
            const expected = new T.Vector3(
              point.x,
              0,
              point.z - pivot,
            ).applyAxisAngle(new T.Vector3(0, 1, 0), bend);
            assert(Math.abs(actual.x - expected.x) < 1e-7);
            assert(Math.abs(actual.z - expected.z - pivot) < 1e-7);
          }
        }
      }
  }
});

test("accessible vestibules replace the opposite seats and keep the floor clear", () => {
  for (const [mode, layout] of Object.entries(coaches)) {
    const bays = layout.cars.flatMap((car) =>
      car.bays.filter((b) => b.accessible),
    );
    assert(bays.length);
    const { body } = closeModel(mode, layout);
    const mesh = new T.Mesh(
      body,
      new T.MeshBasicMaterial({ side: T.DoubleSide }),
    );
    for (const bay of bays) {
      assert(bay.door && !bay.cab);
      assert(bay.rows.every((row) => Object.keys(row.banks).length === 0));
      for (const dz of [-0.45, 0, 0.45]) {
        for (const y of [0.75, 1.12, 1.55]) {
          const ray = new T.Raycaster(
            new T.Vector3(-0.25, y, bay.z + dz),
            new T.Vector3(1, 0, 0),
            0,
            layout.width / 2 - 0.05,
          );
          assert.equal(
            ray.intersectObject(mesh).length,
            0,
            mode + " blocked access at " + bay.z,
          );
        }
      }
    }
  }
});

test("clear bays keep all other seat identities stable and reject invalid placements", () => {
  const design = coachDesigns.bus;
  const [section] = design.sections;
  const change = (patch) =>
    compileCoach({ ...design, sections: [{ ...section, ...patch }] });
  const full = change({ accessible: [] });
  const seats = new Map(full.seats.map((p) => [p.slot, p]));
  const layout = coaches.bus;
  assert.equal(full.seats.length - layout.seats.length, 4);
  // Who sits there may differ: the visitor's own row stays empty.
  for (const { occupied, ...seat } of layout.seats) {
    const { occupied: _, ...same } = seats.get(seat.slot);
    assert.deepEqual(same, seat);
  }
  for (const patch of [
    { accessible: [0] },
    { accessible: [4] },
    { accessible: [5, 5] },
    { doors: [0, 7], accessible: [7] },
    { poles: [-1] },
  ])
    assert.throws(() => change(patch), /placement|level floor/);
  assert.throws(
    () =>
      compileCoach({
        ...design,
        passengerView: { ...design.passengerView, section: "rear" },
      }),
    /section/,
  );
});

import { coachDefines } from "../presentation/coach-shader.js";
test("cab light coordinates come from the same layout as the operator", () => {
  for (const design of Object.values(coachDesigns)) {
    const layout = compileCoach({
      ...design,
      length: design.length + 0.6,
      driverX: 0.42,
    });
    const defines = coachDefines(layout);
    assert(Math.abs(+defines.CAB_NOSE - layout.nose) < 1e-6);
    assert(Math.abs(+defines.DRIVER_Z - layout.driver.z) < 1e-6);
    assert(defines.DRIVER_PIVOT.startsWith("vec2(0.4200000,"));
  }
});

import { model } from "../vehicle-model.js";
import { headFinish } from "../domain/head-parts.js";
import { finishStride } from "../domain/coach-doors.js";

test("coach materials occupy distinct slots below the first door motion band", () => {
  const ids = [vehicleFinish, coachFinish, headFinish].flatMap(Object.values);
  assert.equal(new Set(ids).size, ids.length);
  assert(ids.every((id) => Number.isInteger(id) && id > 0 && id < finishStride));
});

test("distant coaches use brake lamps only at the two rear light mounts", () => {
  for (const [mode, layout] of Object.entries(coaches)) {
    const { position, coat } = model(mode, false).attributes;
    const sides = new Set();
    for (let i = 0; i < position.count; i++) {
      if (coat.getW(i) !== vehicleFinish.brakeLamp) continue;
      assert(position.getZ(i) > layout.length / 2 - 0.01);
      assert(Math.abs(position.getY(i) - layout.lamps.rear.height) < 0.1);
      sides.add(Math.sign(position.getX(i)));
    }
    assert.deepEqual(sides, new Set([-1, 1]));
  }
});

test("nobody sits close ahead of the visitor in any kind of vehicle", () => {
  for (const [name, { seats, windowSeat }] of Object.entries({ ...coaches, variant, train })) {
    const ahead = seatAhead(seats, windowSeat);
    assert(ahead && ahead !== windowSeat, name);
    assert(!ahead.occupied || Math.abs(ahead.z - windowSeat.z) > 1.4, name);
    assert(seats.some((s) => s.occupied), name);
  }
  // On the ferry nobody sits between the bench of the camera and the bow.
  const { eye, aim } = ferryLayout.views.bench;
  for (const { x, z } of ferryLayout.company)
    assert((z - eye.z) * (aim.z - eye.z) < 0 || Math.abs(x - eye.x) > 1.4 || Math.abs(z - eye.z) > 2.9, `${x}, ${z}`);
});

test("the first view on board shows open floor, the aisle and other passengers", () => {
  for (const [mode, layout] of Object.entries(coaches))
    for (const [aspect, portrait] of [[16 / 9, false], [390 / 844, true]]) {
      const { eye, aim } = { ...layout.views.passenger, ...(portrait && layout.views.passenger.portrait), eye: layout.views.passenger.eye };
      const camera = new T.PerspectiveCamera(portrait ? cabinLens.portrait : cabinLens.fov, aspect, 0.1, 50);
      camera.position.copy(eye);
      camera.lookAt(aim.x, aim.y, aim.z);
      camera.updateMatrixWorld();
      // Seats are laid out unmirrored, the camera is not.
      const at = (x, y, z) => new T.Vector3(-x, y, z).project(camera);
      const inside = ({ x, y, z }) => Math.abs(x) < 1 && Math.abs(y) < 1 && z < 1;
      const own = layout.windowSeat;
      const near = layout.seats.filter((s) => s !== own && (s.z - own.z) * own.facing > -0.1 && Math.hypot(s.x - own.x, s.z - own.z) < 1.4);
      assert(near.every((s) => !s.occupied && Math.abs(s.z - own.z) < 0.1), mode + ": a seat back or a head fills the foreground");
      const heads = layout.seats.filter((s) => s.occupied && Math.abs(s.z - own.z) < 7 && inside(at(s.x, s.y + 0.7, s.z)));
      assert(heads.length >= 3, `${mode}: ${heads.length} passengers in sight`);
      assert(inside(at(0, layout.entrance.floor, own.z + own.facing * 3)), mode + ": no aisle in sight");
    }
});
