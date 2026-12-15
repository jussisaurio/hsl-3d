import assert from "node:assert/strict";
import { PerspectiveCamera, Scene, Matrix4, Vector4 } from "three";
import { temporalCity } from "./temporal.js";
import { daylight } from "./lighting.js";
const render = temporalCity();
const view = new PerspectiveCamera(45, 1.6, 0.17, 90000);
view.setViewOffset(1600, 1000, 25, -40, 1600, 1000);
const scene = new Scene();
let bound, history, previous;
const renderer = {
  domElement: new EventTarget(),
  setRenderTarget(t) {
    bound = t;
  },
  render(mesh) {
    const u = mesh.material.uniforms;
    if (bound || u.stationary.value) {
      assert.notEqual(u.previousImage.value, bound?.texture);
      history = u.valid.value;
      if (history) {
        const world = new Vector4(23, 1, -70, 1);
        const old = world.clone().applyMatrix4(previous);
        const actual = world
          .clone()
          .applyMatrix4(view.matrixWorldInverse)
          .applyMatrix4(view.projectionMatrix)
          .applyMatrix4(u.previousClip.value);
        assert(
          Math.abs(old.x - actual.x) +
            Math.abs(old.y - actual.y) +
            Math.abs(old.z - actual.z) +
            Math.abs(old.w - actual.w) <
            1e-8,
        );
      }
    }
  },
};
function frame(expected, w = 1600, fail = false) {
  view.updateMatrixWorld();
  const projection = view.projectionMatrix.clone(),
    inverse = view.projectionMatrixInverse.clone();
  function pipeline(r, s, v, idle, fx, width, height, t) {
    assert.equal(width, Math.round(w * 0.75));
    assert.equal(height, 750);
    assert.equal(t, true);
    if (fail) throw Error("aborted");
    assert(projection.equals(v.projectionMatrix));
    return { frame: {}, depths: {}, glow: {}, wide: {} };
  }
  history = null;
  const run = () => render(pipeline, renderer, scene, view, w, 1000);
  if (fail) assert.throws(run, /aborted/);
  else {
    run();
    assert.equal(history, expected);
    previous = new Matrix4().multiplyMatrices(
      projection,
      view.matrixWorldInverse,
    );
  }
  assert(view.projectionMatrix.equals(projection));
  assert(view.projectionMatrixInverse.equals(inverse));
  assert.equal(bound, null);
}
frame(false);
view.position.x += 1;
frame(true);
view.rotation.y = 0.1;
frame(true);
frame(false, 1602);
frame(false);
view.position.x += 70;
frame(false);
view.rotation.y += 0.8;
frame(false);
daylight.value = !daylight.value;
frame(false);
frame(false);
view.position.x += 1;
frame(false);
view.position.x += 1;
frame(true);
renderer.domElement.dispatchEvent(new Event("webglcontextrestored"));
frame(false);
render.reset();
frame(false);
frame(true, 1600, true);
frame(false);
