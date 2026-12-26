// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { BoxGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial } from "three";
import { castersOf } from "../presentation/mesh-bounds.js";

const material = new MeshBasicMaterial();
function solid(size, x, y, z) {
  const mesh = new Mesh(new BoxGeometry(size, size, size), material);
  mesh.position.set(x, y, z);
  mesh.layers.enable(1);
  return mesh;
}
test("the casters of a tile lie within one box, and nothing else counts", () => {
  const tile = new Group(), seen = solid(500, 900, 0, 0);
  seen.layers.disable(1);
  // Two clusters say more than the sphere around the whole sheet.
  const sheet = solid(2, 100, 0, 0);
  sheet.clusters = { boxes: Float32Array.of(-5, 0, -5, 5, 20, 5, 10, 0, 0, 30, 8, 4) };
  const vents = new InstancedMesh(new BoxGeometry(), material, 1);
  vents.setMatrixAt(0, new Matrix4().makeTranslation(-50, 30, 0));
  vents.layers.enable(1);
  tile.add(seen, sheet, vents, solid(4, 0, 2, 60));
  tile.updateMatrixWorld(true);
  const { min, max } = castersOf(tile);
  assert(min.x <= -50.5 && min.x > -52 && max.x === 130);
  assert(max.y >= 30.5 && max.y < 32 && max.z >= 62 && max.z < 65);
  assert.equal(castersOf(tile, castersOf(undefined)).max.x, 130);
  assert(castersOf(undefined).isEmpty());
});
