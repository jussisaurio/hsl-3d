import test from "node:test";
import assert from "node:assert/strict";
import { asTwilight, followTwilight, litCompile, litKey, litSource } from "../lit-shader.js";
import { ShaderMaterial } from "three";
import { sunCrossing, inTwilight, lampsLit, setFixedLight, setSkyTime, sky, skyEpoch, daylight } from "../lighting.js";
import { dayShare, lampShare, skyPalette } from "../domain/sky-palette.js";
import { parseHelsinki } from "../domain/helsinki-day.js";

test("unlit shaders pass through untouched", () => {
  const source = "void main(){gl_FragColor=vec4(1.);}";
  assert.equal(litSource(source, "fragment"), source);
});

test("lit entry points are wrapped once and lose their uniform", () => {
  const source = "uniform bool daylight,ready;\nvoid main(){gl_FragColor=vec4(daylight?1.:0.);}";
  const settled = litSource(source, "fragment");
  assert.equal(settled.match(/uniform\s+bool\s+daylight/g).length, 1);
  assert(!settled.includes("litMain"), "a settled light pays for one pass");
  const result = litSource(source, "fragment", true);
  assert.equal(result.match(/void main\(\)/g).length, 1);
  assert(result.includes("void litMain()"));
  assert(result.includes("uniform bool ready;"));
  assert(!/uniform\s+bool\s+daylight/.test(result));
  assert.throws(() => litSource("bool a=daylight;", "fragment", true), /entry point/);
});

test("vertex programs dissolve smooth outputs but never flat ones", () => {
  const result = litSource(`uniform bool daylight;
    varying vec3 tint, glow; varying float wood;
    flat varying vec4 id;
    void main(){tint=vec3(daylight);}`, "vertex", true);
  for (const name of ["tint", "glow", "wood"]) assert(result.includes("*" + name + ";"), name);
  assert(!result.includes("*id;"));
});

test("all materials share the sky uniforms by identity", () => {
  const make = () => ({ uniforms: {}, vertexShader: "void main(){}",
    fragmentShader: "uniform bool daylight;void main(){gl_FragColor=vec4(daylight);}" });
  const a = make(), b = make();
  litCompile(a);
  litCompile(b);
  assert.equal(a.uniforms.dayMix, sky.dayMix);
  assert.equal(a.uniforms.sunRay, b.uniforms.sunRay);
});

test("fixed rigs use one pass and keep the original calibration", () => {
  setFixedLight(true);
  assert.equal(inTwilight(), false);
  assert.equal(lampsLit(), false);
  assert.deepEqual([...sky.sunLight.value], [1, 1, 1]);
  assert.deepEqual([...sky.skyLight.value], [1, 1, 1]);
  assert.deepEqual([...sky.skyParams.value], [1, 0, 1, 0]);
  setFixedLight(false);
  assert.equal(daylight.value, false);
  assert.equal(inTwilight(), false);
});

test("a crossing meets both fixed rigs without a jump", () => {
  setFixedLight(true);
  const dusk = sunCrossing(false), ray = [...sky.sunRay.value];
  dusk(0);
  sky.sunRay.value.forEach((v, i) => assert(Math.abs(v - ray[i]) < 1e-6));
  assert.deepEqual([...sky.sunLight.value], [1, 1, 1]);
  assert.equal(sky.dayMix.value, 1);
  dusk(0.87);
  assert.equal(inTwilight(), true);
  dusk(1);
  assert.equal(sky.dayMix.value, 0);
  setFixedLight(false);
  const dawn = sunCrossing(true);
  dawn(1);
  setFixedLight(true);
  sky.sunRay.value.forEach((v, i) => assert(Math.abs(v - ray[i]) < 1e-6));
});

test("twilight selects a second program and settles back", () => {
  setFixedLight(true);
  followTwilight();
  const material = new ShaderMaterial({ fragmentShader: "uniform bool daylight;void main(){gl_FragColor=vec4(daylight);}" });
  const plain = new ShaderMaterial();
  const day = litKey.call(material), other = litKey.call(plain), version = material.version;
  let warmed;
  asTwilight(() => { warmed = litKey.call(material); });
  assert.notEqual(warmed, day);
  assert.equal(litKey.call(material), day);
  setSkyTime(parseHelsinki("2026-12-23T15:45"));
  followTwilight();
  assert.equal(material.version, version + 1);
  assert.equal(litKey.call(material), warmed);
  assert.equal(litKey.call(plain), other);
  assert.equal(plain.version, 0);
  material.dispose();
  setFixedLight(false);
  followTwilight();
  assert.equal(material.version, version + 1, "a disposed material is left alone");
});

test("published vectors stay typed", () => {
  setSkyTime(parseHelsinki("2026-12-23T15:45"));
  for (const [name, { value }] of Object.entries(sky))
    assert(typeof value === "number" || value instanceof Float32Array, name);
});

test("cached scenery only expires when the sky visibly changes", () => {
  const start = parseHelsinki("2026-12-23T12:00");
  setSkyTime(start);
  const before = skyEpoch();
  assert.equal(setSkyTime(start + 1000), false);
  assert.equal(skyEpoch(), before);
  assert.equal(setSkyTime(start + 600000), true);
  setSkyTime(parseHelsinki("2026-12-23T15:45"));
  assert.equal(inTwilight(), true);
});

test("palette and lamp weights are continuous and ordered through dusk", () => {
  let last = skyPalette(-20);
  for (let e = -20; e <= 60; e += 0.05) {
    const next = skyPalette(e);
    for (const key of ["away", "glow", "zenith", "ambient", "sun"])
      next[key].forEach((v, i) => assert(Math.abs(v - last[key][i]) < 0.05, key + e));
    assert(dayShare(e) + lampShare(e) >= 1, "the scene always has a light rig");
    last = next;
  }
});
