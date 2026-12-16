import assert from "node:assert/strict";
import { Mesh, BoxGeometry, PerspectiveCamera } from "three";
import { stageDraw } from "../stage-draw.js";

const mesh = new Mesh(new BoxGeometry()),
  camera = new PerspectiveCamera();
const reject = () => {
  throw Error("Unexpected draw hook");
};
mesh.onBeforeRender = mesh.onAfterRender = reject;
mesh.geometry.setDrawRange(3, 21);
let calls = 0,
  fail = false,
  target = null;
const renderer = {
  autoClear: true,
  getRenderTarget: () => target,
  render(object, view) {
    calls++;
    assert.equal(view, camera);
    assert.equal(object, mesh);
    assert.equal(this.autoClear, false);
    assert.equal(object.frustumCulled, false);
    object.onBeforeRender();
    assert.deepEqual(object.geometry.drawRange, { start: 0, count: 0 });
    if (fail) throw Error("Mock render error");
    object.onAfterRender();
  },
};
for (fail of [false, true]) {
  if (fail)
    assert.throws(() => stageDraw(renderer, camera, mesh), /Mock render error/);
  else stageDraw(renderer, camera, mesh);
  assert.equal(mesh.onBeforeRender, reject);
  assert.equal(mesh.onAfterRender, reject);
  assert.equal(mesh.frustumCulled, true);
  assert.equal(renderer.autoClear, true);
  assert.deepEqual(mesh.geometry.drawRange, { start: 3, count: 21 });
}
fail = false;
target = {};
stageDraw(renderer, camera, mesh, {});
assert.equal(calls, 2);
stageDraw(renderer, camera, mesh, target);
stageDraw(renderer, camera, mesh);
target = null;
mesh.add(new Mesh());
stageDraw(renderer, camera, mesh);
assert.equal(calls, 3);
console.log("Staging preserved camera, hooks, clear state and draw range");
