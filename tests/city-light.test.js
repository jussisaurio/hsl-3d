import test from "node:test";
import assert from "node:assert/strict";
import { Color, Scene } from "three";

Object.defineProperty(navigator, "hardwareConcurrency", { value: 8, configurable: true });
const { setFixedLight, setSkyTime } = await import("../lighting.js");
const { invalidateCity, updateCityLight } = await import("../city-light.js");
const { lightField, lightFieldGLSL, fieldLevels } = await import("../light-field.js");

// The height map is drawn in sixteen plots.
const houses = 16;
let target = null, clock = 0;
const drawn = [], scene = new Scene();
performance.now = () => clock;
globalThis.requestAnimationFrame = (next) => setImmediate(next);
const renderer = {
  autoClear: true, info: { programs: { includes: () => true } },
  properties: { get: () => ({ currentProgram: { isReady: () => true, getUniforms: () => ({}) } }) },
  compile() {}, getClearColor: (c) => c.copy(new Color()), getClearAlpha: () => 1, setClearColor() {},
  getRenderTarget: () => target, setRenderTarget(value) { target = value; },
  render(object, camera) { drawn.push({ object, camera, target }); },
};
const steps = (x, z, busy = false) => {
  let used = 0;
  for (let i = 0; i < 60; i++) {
    const before = drawn.length;
    clock += 16;
    updateCityLight(renderer, scene, x, z, 500, busy);
    assert.equal(target, null, "the caller's target comes back");
    if (drawn.length > before) used++;
  }
  return used;
};

test("a map at night solves nothing", () => {
  setFixedLight(false);
  assert.equal(steps(0, 0), 0);
});

test("the field appears only once every level is solved, a slice a frame", async () => {
  setFixedLight(true);
  updateCityLight(renderer, scene, 0, 0, 500, false);
  for (let i = 0; i < 40; i++) { clock += 10; await new Promise(setImmediate); }
  drawn.length = 0;
  assert.equal(lightField.cityFrame.value.w, 0);
  assert.equal(steps(0, 0), houses + fieldLevels + 1);
  assert.equal(lightField.cityFrame.value.w, 1);
  assert(lightField.cityGlow.value && lightField.cityShade.value);
  assert.equal(drawn[0].object, scene, "the city is drawn from above first");
  assert.equal(drawn[0].camera.layers.mask, 2, "only solid casters shade the city");
  assert.equal(scene.overrideMaterial, null);
  assert.equal(steps(0, 0), 0, "a settled city costs nothing");
});

test("a moved sun keeps the height map, new houses redraw it", () => {
  drawn.length = 0;
  setSkyTime(Date.parse("2026-12-23T10:30:00Z"));
  assert.equal(steps(0, 0), fieldLevels + 1);
  assert(!drawn.some(({ object }) => object === scene));
  invalidateCity();
  assert.equal(steps(0, 0, true), 0, "a zoom is not interrupted");
  assert.equal(steps(0, 0), houses + fieldLevels + 1);
});

test("the field follows the view in steps", () => {
  assert.equal(steps(90, 0), 0);
  const { x } = lightField.cityFrame.value;
  assert.equal(steps(300, 0), houses + fieldLevels + 1);
  assert.equal(lightField.cityFrame.value.x - x, 256);
});

test("the lookups declare no more than two textures", () => {
  assert.equal(lightFieldGLSL.match(/uniform sampler2D ([^;]+);/)[1].split(",").length, 2);
});
