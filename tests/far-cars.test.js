// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { trafficRoutes } from "../tools/traffic-files.js";
import { laneGroups, makeCars, pieceBeyond, samplePose } from "../simulation/traffic-routes.js";
import { createTrafficSolver } from "../simulation/traffic-motion.js";

const radius = 930, reach = radius + 30, dt = 1 / 60;
const run = (cars, steps, at, each) => {
  const advance = createTrafficSolver(), shown = [];
  for (let i = 0; i < steps; i++) {
    const [x, z] = at(i);
    each?.(i, advance(cars, { x, z, radius, dt, vehicles: [], now: i * dt }, shown), x, z);
  }
};

test("a piece of lane counts as beyond reach only if no car on it can be in reach", () => {
  const cars = makeCars(trafficRoutes(), false), x = 185, z = 515;
  let beyond = 0;
  for (const { pieces, from, until } of laneGroups(cars)) for (const c of cars.slice(from, until)) {
    const near = samplePose(c, x, z, reach ** 2);
    if (!pieceBeyond(pieces, c.t, x, z, reach)) continue;
    beyond++;
    assert.equal(near, false);
  }
  assert.ok(beyond > 500, beyond + " cars");
});

test("nobody jumps in view while the map is dragged", () => {
  const cars = makeCars(trafficRoutes(), false), before = new Map();
  // To and fro, faster than a finger drags the map.
  run(cars, 900, (i) => [185 + 500 * Math.sin(i / 60), 515], (i, shown, x, z) => {
    for (const c of shown) {
      assert.ok(Math.hypot(c.x - x, c.z - z) <= reach + 0.01);
      const last = before.get(c.id);
      if (last?.i === i - 1) assert.ok(Math.hypot(c.x - last.x, c.z - last.z) < 1, "car " + c.id);
      before.set(c.id, { i, x: c.x, z: c.z });
    }
  });
});

test("far cars drive as far as with every step, in a tenth of the steps", () => {
  const cars = makeCars(trafficRoutes(), false), start = cars.map((c) => c.t), every = makeCars(trafficRoutes(), false);
  let waited = 0, drove = 0;
  run(cars, 600, () => [185, 515], () => { for (const c of cars) if (c.late > 0) waited++; else if (c.late === 0 && c.t !== start[c.id]) drove++; });
  // Nobody near, nobody to brake for: only the speed of the lane counts.
  const pose = { ...every[0] };
  let far = 0;
  for (const c of cars) {
    if (c.late <= 0 || c.t < start[c.id]) continue;
    Object.assign(pose, { samples: c.samples, t: start[c.id] });
    let speed = every[c.id].speed;
    for (let i = 0; i < 600; i++) { pose.t += speed * dt; samplePose(pose, 1e6, 1e6, 1); speed = pose.desired; }
    if (pose.t >= c.length) continue;
    far++;
    assert.ok(Math.abs(pose.t - c.t - c.late * speed) < 6, `car ${c.id}: ${pose.t - c.t} m`);
  }
  assert.ok(far > 300, far + " cars");
  assert.ok(drove < waited / 8, `${drove} of ${waited}`);
});
