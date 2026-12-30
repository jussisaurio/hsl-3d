import test from "node:test";
import assert from "node:assert/strict";
import { Color, Scene } from "three";
import { standInCard } from "./stand-in-card.js";

Object.defineProperty(navigator, "hardwareConcurrency", { value: 8, configurable: true });
const { dayRig, setFixedLight, setSkyTime } = await import("../lighting.js");
const { cityHouses, cityPrograms, invalidateCity, solveAhead, updateCityLight } = await import("../city-light.js");
const { lightField, lightFieldGLSL, fieldLevels, fieldSize, fieldSizes } = await import("../light-field.js");
const { crownLayer } = await import("../crown-shade.js");

// The height map is drawn in sixteen plots.
const houses = 16;
// Frames that sweep the shadows, two sweeps each: more under a low sun.
const summer = 4, winter = 5;
let target = null, clock = 0;
const drawn = [], scene = new Scene();
performance.now = () => clock;
globalThis.requestAnimationFrame = (next) => setImmediate(next);
const canvas = new EventTarget(), card = standInCard();
const discarded = [];
Object.assign(card, {
  DRAW_FRAMEBUFFER: 0x8ca9, DEPTH_ATTACHMENT: 0x8d00,
  invalidateFramebuffer(frame, attachments) {
    assert.equal(frame, card.DRAW_FRAMEBUFFER);
    assert.deepEqual(attachments, [card.DEPTH_ATTACHMENT]);
    discarded.push({ target, at: drawn.length });
  },
});
const renderer = {
  domElement: canvas, getContext: () => Object.assign(card, { whole: async () => {} }), initTexture() {},
  getScissorTest: () => false, setScissorTest() {}, getScissor: (area) => area, setScissor() {},
  autoClear: true, info: { programs: { includes: () => true } },
  properties: { get: () => ({ __webglTexture: { gpu: {} }, currentProgram: { isReady: () => true, getUniforms: () => ({}) } }) },
  compile() {}, getClearColor: (c) => c.copy(new Color()), getClearAlpha: () => 1, setClearColor() {},
  getRenderTarget: () => target, setRenderTarget(value) { target = value; },
  render(object, camera) { drawn.push({ object, camera, target }); },
};
const steps = (x, z, busy = false, range = 500) => {
  let used = 0;
  for (let i = 0; i < 60; i++) {
    const before = drawn.length + card.passes.length;
    clock += 16;
    updateCityLight(renderer, scene, x, z, range, busy);
    assert.equal(target, null, "the caller's target comes back");
    if (drawn.length + card.passes.length > before) used++;
  }
  return used;
};

test("a map at night solves nothing", () => {
  setFixedLight(false);
  assert.equal(steps(0, 0), 0);
});

// Programs and the kernel are built beside the picture, and need the clock.
// However busy the machine is.
const built = async () => {
  let done = false;
  cityPrograms(renderer).linked.then(() => { done = true; });
  while (!done) { clock += 10; await new Promise(setImmediate); }
};

test("the field appears only once every level is solved, a slice a frame", async () => {
  setFixedLight(true);
  updateCityLight(renderer, scene, 0, 0, 500, false);
  await built();
  drawn.length = 0;
  assert.equal(lightField.cityFrame.value.w, 0);
  assert.equal(steps(0, 0), houses + summer + fieldLevels);
  assert.equal(discarded.length, houses);
  assert(discarded.every(({ target, at }, i) => at === i + 1 && target === drawn[0].target));
  assert(drawn[0].target.depthBuffer && drawn[0].target.scissorTest);
  assert.equal(lightField.cityFrame.value.w, 1 / fieldSize);
  assert(lightField.cityGlow.value && lightField.cityShade.value);
  assert.equal(drawn[0].object, scene, "the city is drawn from above first");
  assert.equal(drawn[0].camera.layers.mask, 2, "only solid casters shade the city");
  assert.equal(scene.overrideMaterial, null);
  assert.equal(steps(0, 0), 0, "a settled city costs nothing");
});

test("what only a solution needs is let go when none has run for a while", () => {
  const gone = new Set(), targets = [...new Set(drawn.map(({ target }) => target))];
  const shown = [lightField.cityGlow.value, lightField.cityShade.value];
  for (const each of targets) each.addEventListener("dispose", () => gone.add(each));
  steps(0, 0);
  assert.equal(gone.size, 0);
  clock += 6000;
  steps(0, 0);
  // The map from above with its depth, and both maps of the sweep.
  assert.equal(gone.size, 3);
  assert([...gone].every(({ texture }) => !shown.includes(texture)));
  clock += 6000;
  gone.clear();
  steps(0, 0);
  assert.equal(gone.size, 0, "once");
});

test("a moved sun keeps the height map, new houses redraw it", () => {
  drawn.length = 0;
  setSkyTime(Date.parse("2026-12-23T10:30:00Z"));
  assert.equal(steps(0, 0), winter + fieldLevels);
  assert.deepEqual(drawn.filter(({ object }) => object === scene).map(({ camera }) => camera.layers.mask), [1 << crownLayer], "only the crowns throw new shadows");
  invalidateCity();
  assert.equal(steps(0, 0, true), 0, "a zoom is not interrupted");
  assert.equal(steps(0, 0), houses + winter + fieldLevels);
  const box = (x, z) => ({ min: { x, z }, max: { x: x + 1216, z: z + 1216 } });
  invalidateCity(box(1100, 0));
  invalidateCity(box(0, -2400));
  assert.equal(steps(0, 0), 0, "a tile outside the field changes nothing in it");
  invalidateCity(box(1000, 0));
  assert.equal(steps(0, 0), 2 + winter + fieldLevels, "one that reaches into it draws the plots that it touches");
  invalidateCity(box(0, 0));
  invalidateCity(box(-1217, -1217));
  assert.equal(steps(0, 0), 8 + winter + fieldLevels, "two tiles at once, four plots each");
  clock += 6000;
  steps(0, 0);
  invalidateCity(box(1000, 0));
  assert.equal(steps(0, 0), houses + winter + fieldLevels, "all of them once the height map was let go");
});

test("an area without numbers draws every plot and does not hang", () => {
  invalidateCity({ min: { x: NaN, z: NaN }, max: { x: NaN, z: NaN } });
  assert.equal(steps(0, 0), houses + winter + fieldLevels);
});

test("a height map left half drawn is drawn anew", () => {
  invalidateCity();
  clock += 1000;
  for (let i = 0; i < 2; i++) { clock += 16; updateCityLight(renderer, scene, 0, 0, 500, false); }
  updateCityLight(renderer, scene, 0, 0, 3000, false);
  drawn.length = 0;
  steps(0, 0);
  assert.equal(drawn.filter(({ camera }) => camera.layers.mask === 2).length, houses);
});

test("houses that arrive together are solved once, and nobody waits for the last one for ever", () => {
  const visit = (seconds, patience) => {
    let surveys = 0;
    for (let i = 0; i < seconds * 60; i++) {
      if (i % 60 === 0 && i < seconds * 60 - 60) invalidateCity();
      drawn.length = 0;
      clock += 1000 / 60;
      updateCityLight(renderer, scene, 0, 0, 500, false, undefined, patience(i / 60));
      surveys += drawn.filter(({ camera }) => camera.layers.mask === 2).length / houses;
    }
    return surveys;
  };
  assert.equal(visit(5, () => 0), 4, "one a second without patience");
  assert.equal(visit(5, (at) => at < 4 ? 6000 : 0), 1, "one at the end");
  assert.equal(visit(14, () => 6000), 2, "one every six seconds while more keep coming");
  clock += 1000;
  steps(0, 0);
});

test("the houses are known while the light is solved, but not while they are drawn", () => {
  const known = [];
  invalidateCity();
  for (let i = 0; i < 80; i++) {
    clock += 16;
    updateCityLight(renderer, scene, 0, 0, 500, false);
    known.push(!!cityHouses());
  }
  assert.equal(known.filter((k) => !k).length, houses - 1);
  assert(known.at(-1));
});

test("the field follows the view in steps", () => {
  assert.equal(steps(90, 0), 0);
  const { x } = lightField.cityFrame.value;
  assert.equal(steps(140, 0), houses + winter + fieldLevels);
  assert.equal(lightField.cityFrame.value.x - x, 256, "and stands ahead of it");
  assert.equal(steps(129, 0), 0, "turning back costs nothing at first");
});

test("a flight solves the field less than once in 200 metres, and no frame sweeps more than twice", () => {
  let solved = 0, most = 0;
  for (let x = 300; x <= 300 + 2000; x += 1) {
    drawn.length = 0;
    clock += 16;
    updateCityLight(renderer, scene, x, 0, 600, false);
    solved += drawn.some(({ camera }) => camera.layers.mask === 1 << crownLayer);
    most = Math.max(most, drawn.length);
    assert(Math.abs(lightField.cityFrame.value.x + fieldSize / 2 - x) < 128 + 40, "the view stays inside");
  }
  assert(solved <= 10, solved + " solutions");
  assert(most <= 4);
  invalidateCity();
  clock += 1000;
  steps(300, 0);
});

test("the field grows with the height of the view, during the zoom", () => {
  const size = () => 1 / lightField.cityFrame.value.w, hurried = Math.ceil((houses + winter + fieldLevels) / 3);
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

test("a night can solve the day that comes next, which then costs nothing", async () => {
  clock += 1000;
  steps(300, 500);
  setFixedLight(false);
  assert.equal(steps(300, 500), 0);
  let done = false;
  solveAhead(dayRig()).then(() => { done = true; });
  assert.equal(steps(300, 500), summer + fieldLevels, "the houses are known");
  await new Promise(setImmediate);
  assert(done);
  assert.equal(steps(300, 500), 0);
  setFixedLight(true);
  assert.equal(steps(300, 500), 0, "the light that shows is the one solved");
  setSkyTime(Date.parse("2026-12-23T10:30:00Z"));
  assert.equal(steps(300, 500), winter + fieldLevels, "any other sun is solved as before");
  setFixedLight(true);
  assert.equal(steps(300, 500), summer + fieldLevels);
});

test("the three height plots of one zoom frame share just that frame's world matrices", () => {
  const view = new Scene(), updates = [], frames = [];
  let tick;
  const watching = { ...renderer, render(object, camera) {
    if (object !== view || camera.layers.mask !== 2) return;
    if (object.matrixWorldAutoUpdate) {
      updates.push(tick);
      object.updateMatrixWorld();
    }
    frames.push(object.matrixWorld.elements[12]);
  } };
  for (tick = 1; tick <= 6; tick++) {
    view.position.x = tick;
    updateCityLight(watching, view, 300, 500, 1200, true);
    assert.equal(view.matrixWorldAutoUpdate, true);
    assert.equal(view.overrideMaterial, null);
  }
  assert.deepEqual(frames, Array.from({ length: houses }, (_, i) => 1 + Math.floor(i / 3)));
  assert.deepEqual(updates, [1, 2, 3, 4, 5, 6]);
  view.matrixWorldAutoUpdate = false;
  updateCityLight(watching, view, 300, 500, 3000, true);
  assert.equal(view.matrixWorldAutoUpdate, false);
  assert.equal(updates.length, 6);
});
