import assert from "node:assert/strict";
import * as T from "three";
import { daylight } from "../lighting.js";
import {
  updateVehicleEnvironment,
  vehicleEnvironment as env,
} from "../vehicle-reflections.js";

Object.defineProperty(navigator, "hardwareConcurrency", {
  value: 4,
  configurable: true,
});
const faces = [];
const scene = new T.Scene();
const sky = (scene.background = new T.Color(0xa6cbea));
let target = null;
const renderer = {
  coordinateSystem: T.WebGLCoordinateSystem,
  getRenderTarget: () => target,
  getClearAlpha: () => 1,
  getClearColor: (out) => out.set(0x123456),
  setClearColor() {},
  setRenderTarget(texture, face) {
    target = texture;
    if (texture) {
      assert.equal(texture.width, 96);
      faces.push(face);
    }
  },
  render(s, camera) {
    assert.equal(s.background, null);
    assert.equal(camera.layers.mask, 2);
    assert.equal(camera.far, 105);
  },
};
function frame(time, quality = 0.77, cab = true, x = 0) {
  updateVehicleEnvironment(renderer, scene, x, 0, 12, quality, time, true, cab);
  assert.equal(scene.background, sky);
  assert.equal(target, null);
  return env.probeWeight.value;
}
assert.equal(frame(0, 0.77, false), 0);
assert.deepEqual(faces, []);
for (let i = 0; i < 6; i++) assert.equal(frame(i * 16.67), 0);
assert.equal(frame(100), 1);
assert.deepEqual(faces, [0, 4, 1, 5]);
assert.equal(frame(200), 1);
assert.equal(faces.length, 4);
assert.equal(frame(250, 0.64), 0);
assert.equal(faces.length, 4);
for (let i = 0; i < 4; i++) assert.equal(frame(300 + i * 35), Number(i === 3));
assert.equal(frame(500, 0.77, true, 80), 0);
assert.equal(frame(535, 0.77, true, 80), 0);
daylight.value = !daylight.value;
for (let i = 0; i < 4; i++)
  assert.equal(frame(600 + i * 35, 0.77, true, 80), Number(i === 3));
assert.deepEqual(faces.slice(-6), [0, 4, 0, 4, 1, 5]);
assert.equal(frame(710, 0.77, false), 0);
console.log(
  "Compact reflection budget, camera cuts and lighting changes verified",
);
faces.length = 0;
for (let frameNumber = 0; frameNumber < 180; frameNumber++)
  frame(1000 + (frameNumber * 1000) / 60, 0.77, true, 80);
assert.deepEqual(faces, [0, 4, 1, 5, 0, 4, 1, 5, 0, 4, 1, 5]);
frame(4010, 0.77, true, 80.5);
assert.equal(faces.length, 13);
