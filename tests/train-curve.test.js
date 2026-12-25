// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { boardingOptions } from "../domain/boarding.js";
import { train } from "../domain/train.js";

const vehicle = {
  id: "Z",
  mode: "train",
  x: 100,
  z: 160,
  angle: 0,
  speed: 0,
  time: 80,
  railOffsets: [1, 0, 2, 6],
};
test("boarding at a curved rear carriage follows the rendered side", () => {
  function from(x) {
    return boardingOptions(
      [vehicle],
      80,
      vehicle.x + x,
      vehicle.z + train.length / 2,
      [],
      () => null,
    );
  }
  assert.equal(from(11).length, 1);
  assert.equal(from(-6).length, 0);
});

import { trainChase, roofView } from "../cab-view.js";
import { compileTrain, sm5Design } from "../domain/train.js";
import { railShift, railGrades, nearestRailPoint } from "../domain/rail-profile.js";
import { railShader } from "../rail-shader.js";
import { vehicleClearance } from "../domain/vehicle-footprint.js";

const close = (actual, expected) =>
  assert(Math.abs(actual - expected) < 1e-7, actual + " vs " + expected);
const reordered = compileTrain({
  ...sm5Design,
  length: 76,
  chaseInset: 7,
  railOrder: ["rearJoint", "tail", "nose", "frontJoint"],
});
for (const layout of [train, reordered])
  test(
    "curved carriage mounts and grade samples follow the " +
      layout.length +
      " m layout",
    () => {
      const { rail } = layout;
      const { nose, frontJoint, rearJoint, tail } = rail.lanes;
      const offsets = [];
      offsets[nose] = 1;
      offsets[frontJoint] = -2;
      offsets[rearJoint] = 2;
      offsets[tail] = 6;
      for (const fraction of [-1, -0.75, -0.25, 0, 0.25, 0.75, 1]) {
        const z = fraction * layout.length / 2;
        const x = railShift(rail, offsets, z);
        const point = nearestRailPoint(rail, offsets, x, z, {});
        close(point.x, x);
        close(point.z, z);
      }
      const beyond = nearestRailPoint(rail, offsets, 12, layout.length, {});
      close(beyond.z, layout.length / 2);
      close(beyond.x, offsets[tail]);
      const ground = (x, z) => 3 + x * 0.02 - z * 0.03;
      const shader = railShader(rail);
      assert(
        shader.includes(
          layout === train ? "values.yx:values.zw" : "values.wz:values.xy",
        ),
      );
      const segment = layout.length / 4;
      for (const angle of [0, 37, 90, 183, 300]) {
        const v = { ...vehicle, angle, railOffsets: offsets };
        const yaw = (-angle * Math.PI) / 180,
          c = Math.cos(yaw),
          s = Math.sin(yaw);
        const grades = railGrades(rail, v, ground, ground(v.x, v.z), s, c, []);
        const z = layout.chaseZ,
          x = 2 + (4 * (z - segment)) / segment;
        const target = trainChase(v, layout);
        close(target.x, v.x + x * c + z * s);
        close(target.z, v.z + z * c - x * s);
        close(
          railShift(rail, grades, z),
          ground(target.x, target.z) - ground(v.x, v.z),
        );
        if (layout === train)
          close(vehicleClearance(v, target.x, target.z), 0);
        const pose = roofView(v, ground, false, "driver", layout);
        const depth = -layout.length / 2 - 18;
        const lateral = 1 + (3 * 18) / segment;
        close(pose.aim.x, lateral * c + depth * s);
        close(pose.aim.z, depth * c - lateral * s);
        close(
          pose.aim.y,
          ground(v.x + pose.aim.x, v.z + pose.aim.z) - ground(v.x, v.z) + 1.325,
        );
      }
    },
  );
test("invalid sample packing and chase mounts are rejected at compilation", () => {
  assert.throws(
    () =>
      compileTrain({
        ...sm5Design,
        railOrder: ["nose", "frontJoint", "tail", "tail"],
      }),
    /profile/,
  );
  assert.throws(
    () => compileTrain({ ...sm5Design, chaseInset: 40 }),
    /dimensions/,
  );
});
