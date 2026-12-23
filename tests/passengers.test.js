import { vehicleFinish, coachFinish } from "../domain/vehicle-finishes.js";
import assert from "node:assert/strict";
import * as T from "three";
import { coaches } from "../domain/coach.js";
import { rider } from "../passengers.js";
import { driverHands } from "../driver-hands.js";

function inspect(index, facing, driver) {
  const bounds = new T.Box3();
  let tris = 0;
  const palette = [];
  rider(
    (g, x, y, z, color, finish) => {
      for (const attr of ["position", "normal", "uv"]) {
        const a = g.attributes[attr];
        assert.equal(a.count, g.attributes.position.count);
        assert(a.array.every(Number.isFinite));
      }
      assert.equal(finish, vehicleFinish.matte);
      tris += (g.index?.count ?? g.attributes.position.count) / 3;
      g.computeBoundingBox();
      bounds.union(g.boundingBox.translate(new T.Vector3(x, y, z)));
      palette.push(color);
    },
    0,
    0,
    0,
    facing,
    index,
    { operator: driver ? coaches.bus.driver : undefined },
  );
  assert(tris <= 500);
  assert(bounds.max.x <= 0.23 && bounds.min.x >= -0.23);
  assert(bounds.min.y <= 0 && bounds.max.y > 0.87 && bounds.max.y < 1);
  assert(facing === 1 ? bounds.min.z > -0.185 : bounds.max.z < 0.185);
  if (driver) assert(facing === 1 ? bounds.max.z > 0.4 : bounds.min.z < -0.4);
  return { bounds, palette };
}

const variations = new Set();
for (let i = 0; i < 64; i++) {
  const a = inspect(i, 1, false),
    b = inspect(i, -1, false);
  assert.deepEqual(a.palette, b.palette);
  assert(Math.abs(a.bounds.max.z + b.bounds.min.z) < 1e-6);
  variations.add(a.palette.join());
}
assert(variations.size > 48);
assert.deepEqual(inspect(1, -1, true), inspect(1, -1, true));
console.log("Passenger poses and driver orientation verified");

for (const tram of [false, true]) {
  const operator = coaches[tram ? "tram" : "bus"].driver;
  const hands = [[], []];
  rider(
    (g, x, y, z, color, finish) => {
      if (finish !== coachFinish.hand) return;
      const p = g.attributes.position;
      assert(p.array.every(Number.isFinite));
      assert(g.attributes.normal.array.every(Number.isFinite));
      g.computeBoundingBox();
      const box = g.boundingBox;
      assert(box.min.x * box.max.x > 0 && box.max.z < -0.2);
      hands[Number(box.min.x > 0)].push(box);
      const tri = new T.Triangle();
      const count = g.index?.count ?? p.count;
      for (let i = 0; i < count; i += 3) {
        const index = (j) => (g.index ? g.index.getX(i + j) : i + j);
        tri.setFromAttributeAndIndices(p, index(0), index(1), index(2));
        assert(tri.getArea() > 1e-10);
      }
    },
    0,
    operator.y,
    0,
    -1,
    operator.seed,
    { operator, close: true, hands: driverHands },
  );
  for (const [palm, ...fingers] of hands) {
    assert.equal(fingers.length, 5);
    for (const digit of fingers) assert(palm.intersectsBox(digit));
  }
}
