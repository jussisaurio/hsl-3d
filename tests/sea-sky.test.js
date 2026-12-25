import { test } from "node:test";
import assert from "node:assert/strict";
import { litAlone } from "../lit-shader.js";
import { cloudsMoved, toneMoved } from "../sea-sky.js";
import { seaGLSL, skyMirrorEdge } from "../sea-shader.js";

test("the painted sky keeps day and night apart also at dusk", () => {
  const material = {}, day = { value: true }, shader = {
    vertexShader: "void main(){}", uniforms: {},
    fragmentShader: "uniform bool daylight;\nvoid main(){gl_FragColor=vec4(daylight?skyLight:moonRay,1.);}",
  };
  litAlone(material, day);
  material.onBeforeCompile(shader);
  assert(!shader.fragmentShader.includes("litMain"), "one rig at a time");
  assert.equal(shader.uniforms.daylight, day);
  assert(shader.uniforms.skyLight && shader.uniforms.moonRay);
});

test("every direction above the horizon has its place inside its own half", () => {
  assert(seaGLSL.includes(`${skyMirrorEdge.toFixed(3)}/(1.+ray.y)`));
  for (let i = 0; i < 400; i++) {
    const turn = i * 2.4, y = i / 399, flat = Math.sqrt(1 - y * y), k = skyMirrorEdge / (1 + y);
    const u = 0.5 + flat * Math.cos(turn) * k, v = 0.5 + flat * Math.sin(turn) * k;
    // The other half and the edge stay a texel away.
    assert(u > 1.5 / 256 && u < 1 - 1.5 / 256 && v > 1.5 / 256 && v < 1 - 1.5 / 256);
    // What sea-sky.js paints there is the same direction.
    const a = (u - 0.5) / skyMirrorEdge, b = (v - 0.5) / skyMirrorEdge, r = a * a + b * b, up = (1 - r) / (1 + r);
    assert(Math.abs(up - y) < 1e-9 && Math.abs(a * (1 + up) - flat * Math.cos(turn)) < 1e-9);
  }
});

test("the sky of the sea is painted anew once its clouds have moved, not by the clock", () => {
  const map = {}, sky = { cloudDrift: { value: { z: 1, w: 2 } }, cloudBlend: { value: { y: 1, w: 0 } }, cloudNext: { value: map } };
  const then = { map, x: 1, z: 2, strength: 1, mist: 0 };
  assert(!cloudsMoved(sky, then));
  // The usual wind of 3.8 m/s at 1.4 km, after 200 ms and after two seconds.
  sky.cloudDrift.value.z = 1 + 0.2 * 3.8 / 1400;
  assert(!cloudsMoved(sky, then));
  sky.cloudDrift.value.z = 1 + 2 * 3.8 / 1400;
  assert(cloudsMoved(sky, then));
  sky.cloudDrift.value.z = 1;
  sky.cloudBlend.value.y = 0.9;
  assert(cloudsMoved(sky, then), "they come up");
  sky.cloudBlend.value.y = 1;
  sky.cloudNext.value = {};
  assert(cloudsMoved(sky, then), "another sky");
  const fog = Float32Array.of(.5, .5, .6, .4);
  assert(!toneMoved(fog, fog.slice()));
  assert(toneMoved(Float32Array.of(.5, .5, .6, .43), fog), "fog drifts in");
});
