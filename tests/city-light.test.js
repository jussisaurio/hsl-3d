import test from "node:test";
import assert from "node:assert/strict";
import { Color, Scene } from "three";

Object.defineProperty(navigator, "hardwareConcurrency", { value: 8, configurable: true });
const { dayRig, setFixedLight, setSkyTime } = await import("../lighting.js");
const { invalidateCity, solveAhead, updateCityLight } = await import("../city-light.js");
const { lightField, lightFieldGLSL, fieldLevels, fieldSize, fieldSizes } = await import("../light-field.js");
const { crownLayer } = await import("../crown-shade.js");

// The height map is drawn in sixteen plots.
const houses = 16;
let target = null, clock = 0;
const drawn = [], scene = new Scene();
performance.now = () => clock;
globalThis.requestAnimationFrame = (next) => setImmediate(next);
const canvas = new EventTarget();
const renderer = {
  domElement: canvas,
  autoClear: true, info: { programs: { includes: () => true } },
  properties: { get: () => ({ currentProgram: { isReady: () => true, getUniforms: () => ({}) } }) },
  compile() {}, getClearColor: (c) => c.copy(new Color()), getClearAlpha: () => 1, setClearColor() {},
  getRenderTarget: () => target, setRenderTarget(value) { target = value; },
  render(object, camera) { drawn.push({ object, camera, target }); },
};
const steps = (x, z, busy = false, range = 500) => {
  let used = 0;
  for (let i = 0; i < 60; i++) {
    const before = drawn.length;
    clock += 16;
    updateCityLight(renderer, scene, x, z, range, busy);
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
  assert.equal(lightField.cityFrame.value.w, 1 / fieldSize);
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
  assert.deepEqual(drawn.filter(({ object }) => object === scene).map(({ camera }) => camera.layers.mask), [1 << crownLayer], "only the crowns throw new shadows");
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

test("the field grows with the height of the view, during the zoom", () => {
  const size = () => 1 / lightField.cityFrame.value.w, hurried = Math.ceil((houses + fieldLevels + 1) / 3);
  assert.equal(steps(300, 0, true, 950), 0, "some slack before it changes");
  assert.equal(steps(300, 0, true, 1200), hurried);
  assert.equal(size(), fieldSizes[1]);
  assert.equal(steps(300, 0, false, 950), 0, "and before it changes back");
  steps(300, 0, true, 500);
  assert.equal(size(), fieldSize);
  // A zoom that goes on past the next size does not finish that one first.
  for (let i = 0; i < 4; i++) updateCityLight(renderer, scene, 300, 0, 1200, true);
  assert.equal(size(), fieldSize, "the old field stays meanwhile");
  assert.equal(steps(300, 0, true, 3000), hurried);
  assert.equal(size(), fieldSizes[2]);
  steps(300, 0, true, 500);
  assert.equal(size(), fieldSize);
});

test("the lookups declare no more than two textures", () => {
  assert.equal(lightFieldGLSL.match(/uniform sampler2D ([^;]+);/)[1].split(",").length, 2);
});

test("the pieces of the height map lie where the world has them", async () => {
  const { plotFrustum } = await import("../city-light.js");
  const { OrthographicCamera, Vector3 } = await import("three");
  const above = new OrthographicCamera(-1, 1, 1, -1, 1, 600);
  above.up.set(0, 0, -1);
  above.position.set(300, 400, 500);
  above.lookAt(300, 0, 500);
  above.updateMatrixWorld();
  // Two places well apart in both directions. Texture coordinates grow
  // eastwards and southwards from the corner of the field.
  for (const [x, z] of [[-600, -400], [1200, 1300], [350, -90]]) {
    const u = (x - 300) / fieldSize + 0.5, v = (z - 500) / fieldSize + 0.5;
    const plot = Math.floor(v * 4) * 4 + Math.floor(u * 4);
    const { column, row, ...edges } = plotFrustum(plot, fieldSize);
    Object.assign(above, edges);
    above.updateProjectionMatrix();
    const at = new Vector3(x, 10, z).project(above);
    assert(Math.abs((column + at.x * 0.5 + 0.5) / 4 - u) < 1e-9);
    assert(Math.abs((row + at.y * 0.5 + 0.5) / 4 - v) < 1e-9);
  }
});

test("a restored context solves the field again before it is used", () => {
  assert.equal(lightField.cityFrame.value.w, 1 / fieldSize);
  canvas.dispatchEvent(new Event("webglcontextrestored"));
  assert.equal(lightField.cityFrame.value.w, 0);
  clock += 1000;
  steps(300, 500);
  assert.equal(lightField.cityFrame.value.w, 1 / fieldSize);
});

test("a night can solve the day that comes next, which then costs nothing", async () => {
  setFixedLight(false);
  assert.equal(steps(300, 500), 0);
  let done = false;
  solveAhead(dayRig()).then(() => { done = true; });
  assert.equal(steps(300, 500), fieldLevels + 1, "the houses are known");
  await new Promise(setImmediate);
  assert(done);
  assert.equal(steps(300, 500), 0);
  setFixedLight(true);
  assert.equal(steps(300, 500), 0, "the light that shows is the one solved");
  setSkyTime(Date.parse("2026-12-23T10:30:00Z"));
  assert.equal(steps(300, 500), fieldLevels + 1, "any other sun is solved as before");
  setFixedLight(true);
  assert.equal(steps(300, 500), fieldLevels + 1);
});
