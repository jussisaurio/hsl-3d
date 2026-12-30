import test from "node:test";
import assert from "node:assert/strict";
import { Box3, Group, Vector3 } from "three";
import { roofLayout } from "../presentation/roof-layout.js";
import { disposeRoofs, mountRoofs, prepareRoofTexture } from "../roofs.js";

function tile(x) {
  const box = new Box3(new Vector3(1, 2, 3), new Vector3(8, 9, 10));
  const kit = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 5, 6, 7, 0]);
  const roofLayoutData = roofLayout([{ kit, min: box.min.toArray(), max: box.max.toArray() }]);
  const entry = { x, y: 0, group: new Group(), city: [{ geometry: { boundingBox: box } }], roofLayout: roofLayoutData };
  mountRoofs(entry);
  return entry;
}

test("roof previews upload one nearby live table at a time without making roofs visible", () => {
  const far = tile(2), west = tile(-1), home = tile(0), gone = tile(0), drawn = tile(0);
  const texture = entry => entry.fittings.mesh.material.uniforms.kit.value;
  const sent = [], entries = [far, drawn, west, gone, home];
  texture(drawn).onUpdate(texture(drawn));
  let target = {};
  const renderer = {
    getRenderTarget: () => target,
    initTexture(map) { sent.push(map); map.onUpdate(map); },
  };
  const prepare = () => prepareRoofTexture(entries.values(), renderer, { x: 185, z: 515 });
  prepare();
  assert.equal(sent.length, 0);
  target = null;
  prepare();
  assert.deepEqual(sent, [texture(west)]);
  assert.equal(texture(west).source.dataReady, false);
  assert.equal(west.fittings.mesh.visible, false);
  disposeRoofs(gone);
  prepare();
  prepare();
  assert.deepEqual(sent, [texture(west), texture(home)]);
  assert.equal(texture(far).source.dataReady, true);
  for (const entry of entries) disposeRoofs(entry);
});
