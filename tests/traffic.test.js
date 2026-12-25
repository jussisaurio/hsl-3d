// One of the quick checks: npm run test:contracts
import { trafficRoutes } from "../tools/traffic-files.js";
import { tileKey, tileSize } from "../domain/grid.js";
import { makeCars, packPath } from "../simulation/traffic-routes.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  readTransit,
  writeTransit,
  transitStride,
} from "../infrastructure/traffic-step.js";
import {
  createTrafficSolver,
  transitObstacle,
} from "../simulation/traffic-motion.js";
const advanceTraffic = createTrafficSolver();
const routes = trafficRoutes();
const cars = makeCars(routes, true);
let transferred;
globalThis.self = {
  postMessage(data, transfer) {
    transferred = structuredClone(data, { transfer });
    assert(transfer.every((buffer) => buffer.byteLength === 0));
  },
  close() {},
};
await import("../traffic.worker.js");
self.onmessage({ data: [routes] });
transferred = transferred.flat();
delete globalThis.self;
assert.deepEqual(
  transferred,
  cars.map((car) => ({ ...car, path: null })),
);
assert.equal(
  new Set(transferred.map((car) => car.samples.buffer)).size,
  routes.length,
);
console.log("Verified traffic worker transfer for", transferred.length, "cars");
const paths = new Set(cars.map((c) => c.path));
assert.ok(paths.size > 60);
for (const path of paths) {
  for (let j = 1; j < path.length; j++) {
    const a = path[j - 1],
      b = path[j];
    assert.ok((b.x - a.x) * a.dx + (b.z - a.z) * a.dz > 0, "route reversed");
  }
}
let checked = 0;
for (const [a, b] of [
  [0, 0],
  [-1, 0],
  [0, -1],
  [-1, -1],
]) {
  const key = tileKey(a, b);
  const mask = await readFile("public/city/" + key + ".mask");
  const width = Math.sqrt(mask.length);
  const cell = tileSize / width;
  for (const path of paths)
    for (const p of path) {
      const x = p.x - a * tileSize,
        z = p.z - b * tileSize;
      if (x < 0 || x >= tileSize || z < 0 || z >= tileSize) continue;
      checked++;
      assert.equal(
        mask[Math.floor(x / cell) + width * Math.floor(z / cell)],
        0,
        "car inside municipal mesh",
      );
    }
}
const initial = cars.map((c) => c.t);
for (let i = 0; i < 180; i++) {
  const current = advanceTraffic(cars, {
    x: 145,
    z: 400,
    radius: 700,
    dt: 0.1,
    vehicles: [{ x: 170, z: 443, mode: "bus", angle: 90, speed: 0 }],
  });
  assert.ok(current.length > 5);
  for (const c of current) {
    assert.ok(c.speed >= 0 && Number.isFinite(c.dx + c.dz));
    assert.ok(Math.hypot(c.x - 170, c.z - 443) > 2.5);
  }
}
// A lane that lies wholly out of reach rests. Everybody else has moved on.
const awake = new Set(cars.filter((c) => c.path.some((p) => Math.hypot(p.x - 145, p.z - 400) < 700)).map((c) => c.path));
assert.ok(awake.size > 20);
assert.ok(cars.every((c, i) => !awake.has(c.path) || Math.abs(c.t - initial[i]) > 1));
console.log(
  "Verified",
  paths.size,
  "simulated road paths and",
  checked,
  "municipal building clearance samples",
);

// A coach just across a bucket edge must be equally visible to the
// clearance pass, including negative coordinates and ring wraparound.
for (const boundary of [-3072, -48, 0, 48, 3072]) {
  const localCar = () => ({
    samples: packPath(
      [0, 2, 4, 6].map((dx) => ({
        x: boundary - 3 + dx,
        z: boundary - 0.1,
        dx: 1,
        dz: 0,
        speed: 5,
      })),
    ),
    length: 6,
    t: 2,
    speed: 5,
    alpha: 1,
    half: 2.45, body: { half: 2.45, width: 1.04 },
    waiting: 0,
    grade: 2,
    paint: 0.7,
  });
  const transit = [
    { mode: "bus", x: boundary + 0.1, z: boundary + 0.1, angle: 90, speed: 0 },
  ];
  let car = localCar();
  assert.equal(
    advanceTraffic([car], {
      x: boundary,
      z: boundary,
      radius: 150,
      dt: 0.05,
      vehicles: transit,
    }).length,
    0,
  );
  assert.ok(car.braking);
  transit[0].x += 13;
  car = localCar();
  assert.equal(
    advanceTraffic([car], {
      x: boundary,
      z: boundary,
      radius: 150,
      dt: 0.05,
      vehicles: transit,
    }).length,
    1,
  );
  assert.ok(car.braking);
  const duplicate = localCar();
  assert.equal(
    advanceTraffic([localCar(), duplicate], {
      x: boundary,
      z: boundary,
      radius: 150,
      dt: 0.05,
      vehicles: [],
    }).length,
    1,
  );
  assert.equal(duplicate.alpha, 0);
}

// A crossing pedestrian and a long wait must take priority over the
// anti-gridlock restart. After the path clears the same car moves again.
const crossingCar = () => ({
  samples: packPath(
    Array.from({ length: 61 }, (_, i) => ({
      x: i * 2,
      z: -48,
      dx: 1,
      dz: 0,
      speed: 9,
    })),
  ),
  length: 120,
  t: 28,
  speed: 9,
  alpha: 1,
  half: 2.45, body: { half: 2.45, width: 1.04 },
  waiting: 0,
  grade: 2,
  paint: 0.7,
});
const driver = crossingCar();
const pedestrian = { px: 48, pz: -51, vx: 0, vz: 1.6 };
for (let i = 0; i < 200; i++) {
  pedestrian.pz = Math.min(-48, pedestrian.pz + 0.08);
  if (pedestrian.pz === -48) pedestrian.vz = 0;
  advanceTraffic([driver], {
    x: 48,
    z: -48,
    radius: 150,
    dt: 0.05,
    vehicles: [],
    now: i * 0.05,
    people: [pedestrian],
  });
  assert.ok(driver.x < 45 && driver.shown);
}
assert.ok(driver.speed < 0.01);
for (let i = 0; i < 100; i++)
  advanceTraffic([driver], {
    x: 48,
    z: -48,
    radius: 150,
    dt: 0.05,
    vehicles: [],
    now: 10 + i * 0.05,
    people: [],
  });
assert.ok(driver.x > 55);
const late = crossingCar();
assert.equal(
  advanceTraffic([late], {
    x: 48,
    z: -48,
    radius: 150,
    dt: 0.05,
    vehicles: [],
    now: 1,
    people: [{ px: 29, pz: -48 }],
  }).length,
  0,
);

import { carMatrix } from "../car-matrix.js";
import { roadCar } from "../domain/road-car.js";
import { Object3D } from "three";
const expected = new Object3D(),
  actual = new Float64Array(32);
for (let i = 0; i < 1000; i++) {
  const yaw = i * 0.02,
    rise = Math.cos(i * 0.13),
    bank = Math.sin(i * 0.17);
  const car = { dx: Math.sin(yaw), dz: Math.cos(yaw) };
  expected.position.set(i, 5, -i);
  expected.rotation.set(
    Math.atan2(rise, roadCar.supportLength),
    yaw,
    Math.atan2(bank, roadCar.supportWidth),
    "YXZ",
  );
  expected.updateMatrix();
  carMatrix(actual, 16, expected.position, car, rise, bank);
  assert(
    expected.matrix.elements.every(
      (v, k) => Math.abs(v - actual[16 + k]) < 1e-12,
    ),
  );
}

// A caller-owned draw list survives changes in view, including jumps
// outside the simulated road network. No earlier car may stay visible.
{
  const fresh = makeCars(routes, false);
  const pooled = structuredClone(fresh);
  const list = [];
  for (let i = 0; i < 180; i++) {
    const x = i >= 60 && i < 90 ? 30000 : 145 + Math.sin(i * 0.05) * 70;
    const input = {
      x,
      z: 400,
      radius: 600,
      dt: 1 / 60,
      vehicles: [],
      now: i / 60,
    };
    const expected = advanceTraffic(fresh, input);
    const actual = advanceTraffic(pooled, input, list);
    assert.equal(actual, list);
    if (x === 30000) assert.equal(list.length, 0);
    else assert(list.length > 0);
    assert.deepEqual(
      actual.map((car) => car.t),
      expected.map((car) => car.t),
    );
  }
}

// A player steps out right at the front bumper. Keep the vehicle in view,
// then release it once the player has crossed. No list position is special.
for (const index of [0, 1, 2]) {
  const c = crossingCar();
  const walker = { px: 31, pz: -48, player: true };
  const people = [
    { px: 80, pz: 0 },
    { px: 90, pz: 0 },
  ];
  people.splice(index, 0, walker);
  advanceTraffic([c], {
    x: 48,
    z: -48,
    radius: 150,
    dt: 0,
    vehicles: [],
    now: 1,
    people: [],
  });
  walker.px = c.x + c.half + 0.9;
  for (let i = 0; i < 60; i++) {
    advanceTraffic([c], {
      x: 48,
      z: -48,
      radius: 150,
      dt: 0.05,
      vehicles: [],
      now: 1 + i * 0.05,
      people,
    });
    assert(c.shown && c.alpha > 0.95);
    assert(walker.px - c.x - c.half >= 0.81);
  }
  assert(c.speed < 0.1);
  walker.pz += 4;
  for (let i = 0; i < 70; i++)
    advanceTraffic([c], {
      x: 48,
      z: -48,
      radius: 150,
      dt: 0.05,
      vehicles: [],
      now: 4 + i * 0.05,
      people,
    });
  assert(c.x > walker.px + 3);
}

// Equal lengths must not collapse distinct service types on the worker wire.
const designs = { bus: { length: 28 }, tram: { length: 28 } };
const packet = new Float64Array(transitStride);
for (const mode of Object.keys(designs)) {
  const obstacle = {},
    predicted = {};
  transitObstacle(
    obstacle,
    { x: 10, z: 20, angle: 90, speed: 5, mode },
    designs,
  );
  assert.equal(obstacle.half, 14.5);
  writeTransit(packet, 0, obstacle);
  readTransit(packet, 0, predicted, 0.2);
  assert.deepEqual(predicted, { x: 11, z: 20, angle: 90, speed: 5, mode });
}
