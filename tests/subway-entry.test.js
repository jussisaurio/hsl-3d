// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import * as T from "three";
import { entryGeometry } from "../entry-geometry.js";
import { entryAt, entryLift, portals } from "../domain/station-entrances.js";
import { stationBays } from "../station-bays.js";

for (const p of portals) {
  let last = 0;
  for (let i = 300; i >= 0; i--) {
    const lift = entryLift(
      p.x + (Math.sin(p.yaw) * i) / 100,
      p.z + (Math.cos(p.yaw) * i) / 100,
    );
    assert(lift >= last && lift - last < 0.051);
    last = lift;
  }
  assert(last > 4.9);
  const {solid, glass, behind} = entryGeometry(p);
  let triangles = 0;
  for (const mesh of [solid, glass, behind]) {
    for (const name of ["position", "normal", "uv", "paint"])
      assert(mesh.attributes[name].array.every(Number.isFinite));
    triangles += mesh.attributes.position.count / 3;
  }
  assert(triangles < 3200);
  const object = new T.Mesh(solid, new T.MeshBasicMaterial());
  function down(x, d) {
    const ray = new T.Raycaster(
      new T.Vector3(x, 1.71, -d),
      new T.Vector3(0, -1, 0),
    );
    const [hit] = ray.intersectObject(object);
    assert(hit);
    return [hit.point.y, solid.attributes.paint.getW(hit.face.a)];
  }
  for (const side of [-1, 1]) {
    const lane =
      (side * (p.width / 2 - 0.42)) / 2 + (p.code === "L" ? 0.405 : 0);
    assert(down(lane, 0.5)[0] >= 0);
    for (let i = 1; i < 20; i++) {
      const [y, kind] = down(lane, 1.61 + i * 0.38);
      assert(Math.abs(y + 0.19 * i) < 0.01);
      assert.equal(
        kind,
        p.code === "L" ? (side > 0 ? 5 : 2) : side < 0 ? 5 : 6,
      );
    }
    for (const d of [1, 5, 9]) {
      const x = p.x - Math.sin(p.yaw) * d,
        z = p.z - Math.cos(p.yaw) * d;
      assert(entryAt(x, z));
      assert(
        !entryAt(
          x + side * Math.cos(p.yaw) * 4,
          z - side * Math.sin(p.yaw) * 4,
        ),
      );
    }
  }
  console.log(p.code, triangles, "triangles");
}
let count = 0;
stationBays((x, y, z, w, h, d, color, yaw) => {
  assert([x, y, z, w, h, d, ...color, yaw].every(Number.isFinite));
  assert(Math.min(w, h, d) > 0);
  count++;
});
assert(count * 12 < 6400);
console.log("Station bays", count * 12, "triangles");

import { entryDistance } from "../domain/station-entrances.js";
for (const portal of portals)
  for (const margin of [-0.5, 0, 0.32, 2])
    for (let dx = -15; dx <= 15; dx += 0.5)
      for (let dz = -15; dz <= 15; dz += 0.5) {
        const x = portal.x + dx, z = portal.z + dz;
        assert.equal(entryAt(x, z, margin), entryDistance(x, z) <= margin);
      }
