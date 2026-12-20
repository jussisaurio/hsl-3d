import assert from "node:assert/strict";
import { createWalkSweep } from "../walk-clearance.js";
import { slideEye } from "../domain/camera.js";
const walkObstacles = createWalkSweep();
const train = { mode: "train", x: 0, z: 0, angle: 0 };
function move(start, end, vehicle, filter = "") {
  const eye = { x: start[0], z: start[1], y: 1.7 },
    target = { x: end[0], z: end[1] };
  const obstacles = walkObstacles(eye, target, [vehicle], filter);
  return slideEye(eye, ...end, () => 0, null, obstacles) ?? target;
}
for (const sign of [-1, 1]) {
  const hit = move([sign * 5, 12], [-sign * 5, 12], train);
  assert(sign * hit.x >= 1.92 && sign * hit.x < 2.68);
  assert(move([5, sign * 4], [4, -sign * 12], train).z === -sign * 12);
  const bus = { ...train, mode: "bus", angle: 90 };
  assert(sign * move([1, sign * 6], [1, -sign * 6], bus).z >= 1.59);
}
assert.equal(move([-5, 0], [6, 0], train, "tram").x, 6);
assert.equal(move([0, 0], [6, 0], train).x, 6);
assert.equal(move([0, 0], [6, 0], { ...train, x: 3, mode: "metro" }).x, 6);
const bend = { ...train, railOffsets: [4, 2, -2, -4] };
assert(move([9, -37], [1, -37], bend).x > 5);
assert(move([-9, 37], [0, 37], bend).x < -5);
const tram = { ...train, mode: "tram", hinges: [0.32, -0.22] };
assert(move([-8, -12], [2, -12], tram).x < -3);
console.log(
  "Vehicle clearance, filtered modes, recovery, curved trains and trams passed",
);

import { pasilaPiers, supports, west, north } from "../pasila.js";
pasilaPiers(Object.values(supports).flat(), (u, v) => {
  const x = u + west,
    z = v + north;
  const blocked = walkObstacles(
    { x: x - 2, z },
    { x: x + 2, z },
    [],
    "",
  );
  assert.ok(blocked(x, z));
  assert.ok(!blocked(x + 1, z));
});

// A road vehicle can be at any heading, even when a transit filter is set.
for (const angle of [0, Math.PI / 2, 1.7, -2.1]) {
  const car = {
    x: 0,
    z: 0,
    dx: Math.sin(angle),
    dz: Math.cos(angle),
    half: 2.45,
    alpha: 1,
  };
  const check = walkObstacles(
    { x: 4, z: 4 },
    { x: 0, z: 0 },
    [],
    "train",
    [car],
  );
  assert(check(car.dx * 3, car.dz * 3));
  assert(!check(car.dx * 3.5, car.dz * 3.5));
  assert(check(-car.dz * 1.6, car.dx * 1.6));
  assert(!check(-car.dz * 2, car.dx * 2));
  assert.equal(
    walkObstacles({ x: 0, z: 0 }, { x: 5, z: 5 }, [], "", [car]),
    null,
  );
}

const otherWalker = createWalkSweep();
const across = walkObstacles({x: -5, z: 0}, {x: 5, z: 0}, [train]);
const far = otherWalker({x: 100, z: 0}, {x: 110, z: 0}, [{ ...train, x: 105 }]);
assert(across(0, 0) && !far(0, 0));
assert(far(105, 0) && !across(105, 0));

// A longer vehicle can reach into the sweep well beyond its centre.
const longCar = { x: 10, z: 0, dx: 1, dz: 0, half: 10, alpha: 1 };
const blocked = walkObstacles({x: -2, z: 0}, {x: 0, z: 0}, [], "", [longCar]);
assert(blocked(0,0));
