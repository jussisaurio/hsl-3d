import { vehicleFinish, coachFinish } from "../domain/vehicle-finishes.js";
import assert from "node:assert/strict";
import * as T from "three";
import { coaches } from "../domain/coach.js";
import { rider } from "../passengers.js";
import { driverHands } from "../driver-hands.js";
import { activity, casts, commuterGroup, commuterPursuit, hairColours, skinColours } from "../domain/commuters.js";
import { commuterSheet } from "../domain/portrait-sheet.js";
import { riderVaryings } from "../rider-finish.js";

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

// Hair must cover the crown from every side: a coarse cap can let the scalp
// through between its rings. Close riders also keep to their old budget.
const centre = new T.Vector3(),
  direction = new T.Vector3(),
  weights = new T.Vector3();
for (let n = 0; n < 24; n++) {
  const meshes = [];
  let skin,
    tris = 0;
  rider(
    (g) => {
      tris += (g.index?.count ?? g.attributes.position.count) / 3;
      const mesh = new T.Mesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide }));
      meshes.push(mesh);
      if (g.attributes.portrait) skin = mesh;
    },
    0,
    0,
    0,
    1,
    n,
    { close: true },
  );
  assert(tris <= 456, "Rider triangles " + tris);
  skin.geometry.computeBoundingBox();
  skin.geometry.boundingBox.getCenter(centre).y += 0.03;
  const { position, portrait } = skin.geometry.attributes;
  const ray = new T.Raycaster();
  for (let i = 0; i < 36; i++)
    for (let j = 0; j < 10; j++) {
      direction.setFromSphericalCoords(1, 0.07 + j * 0.15, (i * Math.PI) / 18);
      ray.set(centre.clone().add(direction), direction.clone().negate());
      const hit = ray.intersectObjects(meshes)[0];
      if (hit?.object !== skin) continue;
      const corners = [hit.face.a, hit.face.b, hit.face.c];
      T.Triangle.getBarycoord(
        hit.point,
        ...corners.map((k) => new T.Vector3().fromBufferAttribute(position, k)),
        weights,
      );
      const at = (axis) =>
        corners.reduce((sum, k, q) => sum + weights.getComponent(q) * portrait.getComponent(k, axis), 0);
      const y = at(1) - 0.884;
      assert(y < 0.858 && (at(2) > -0.02 || y < 0.8), `Scalp of rider ${n} at ${y}`);
    }
}

// Everybody on the sheet is cast exactly once and has a hair and a skin colour.
// A saloon mixes every group and pursuit.
assert.deepEqual(casts.flat().sort((a, b) => a - b), commuterSheet.cast.map((_, i) => i));
for (const colours of [hairColours, skinColours]) assert.equal(colours.length, commuterSheet.cast.length);
const slots = Array.from({ length: 60 }, (_, i) => i);
assert.equal(new Set(slots.map(commuterGroup)).size, casts.length);
assert.equal(new Set(slots.map(commuterPursuit)).size, Object.keys(activity).length);
// The shader has to choose the face from the same sums that shaped the figure.
for (const [name, chosen] of [["group", commuterGroup], ["pursuit", commuterPursuit]]) {
  const [, times, plus, limits] = riderVaryings.match(
    new RegExp(`int ${name}Of\\(float slot\\)\\{\\s*float n=mod\\(slot\\*(\\d+)\\.\\+(\\d+)\\.,101\\.\\);\\s*return ([^;]+);`),
  );
  const steps = [...limits.matchAll(/step\((\d+)\.,n\)/g)].map((m) => Number(m[1]));
  for (const slot of slots)
    assert.equal(steps.filter((s) => (slot * times + +plus) % 101 >= s).length, chosen(slot));
}
