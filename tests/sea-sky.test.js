import { test } from "node:test";
import assert from "node:assert/strict";
import { litAlone } from "../lit-shader.js";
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
