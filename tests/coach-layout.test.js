import { coachDesigns } from "../domain/coach-designs.js";
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { coaches, compileCoach } from "../domain/coach.js";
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
      const trim = new Map(layout.seats.map((s) => [s, [0, 0]]));
      for (let i = 0; i < position.count; i++) {
        const finish = coat.getW(i);
        if (finish !== 31 && finish !== 32) continue;
        const seat = layout.seats.find(
          (s) =>
            Math.abs(s.x - position.getX(i)) < 0.22 &&
            Math.abs(s.z - 0.253 * s.facing - position.getZ(i)) < 0.06,
        );
        assert(seat, "unowned trim vertex");
        trim.get(seat)[finish - 31]++;
      }
      const reference = trim.get(layout.windowSeat);
      assert(reference.every((n) => n > 0));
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
      assert.equal(first?.object.geometry, glass);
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
    if (coat.getW(i) !== 14) continue;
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
