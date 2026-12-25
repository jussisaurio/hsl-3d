import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PerspectiveCamera, Scene, Matrix4, Vector4, AdditiveBlending, CustomBlending, NormalBlending, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial } from "three";
import { temporalCity, markMoving } from "../temporal.js";
import { daylight } from "../lighting.js";
import { invalidateAerial } from "../aerial-cache.js";
import { roadUniforms } from "../road-light.js";
import { calm, ownMotion, litCompile, detailScale } from "../lit-shader.js";
import { waveTime } from "../sky-uniforms.js";

const scene = new Scene();
function fixture() {
  const canvas = Object.assign(new EventTarget(), { width: 2880, height: 1800 });
  const view = new PerspectiveCamera(45, 1.6, 0.17, 90000);
  view.setViewOffset(1440, 900, 25, -40, 1440, 900);
  const render = temporalCity();
  const log = { passes: [], shifts: [], drawings: [] };
  let bound = null, breakAt;
  const renderer = {
    domElement: canvas,
    setRenderTarget(target) { bound = target; },
    render(mesh) {
      const { uniforms: u } = mesh.material;
      const pass = bound === null ? "present" : bound.textures.length > 1 ? "survey" : "collect";
      if (pass === breakAt) throw Error("aborted");
      if (pass === "collect") {
        assert.equal(bound.width, canvas.width);
        assert.notEqual(u.past.value, bound.texture, "read from the image it writes");
        log.collected = { valid: u.valid.value, still: u.still.value, doubt: u.doubt.value, ripe: u.ripe.value, complete: u.complete.value, toPast: u.toPast.value.clone() };
        log.written = bound.texture;
      }
      if (pass === "present" && log.written) assert.equal(u.past.value, log.written, "showed an old image");
      log.passes.push(pass);
    },
  };
  const { projectionMatrix: projection, projectionMatrixInverse: inverse } = view;
  function pipeline(_, __, lens, idle, effects, w, h, room, maxAge) {
    log.part = room.part;
    log.cache = idle ? maxAge : "none";
    const p = lens.projectionMatrix.elements, clean = log.projection.elements;
    const shift = [(clean[8] - p[8]) * w / 2, (clean[9] - p[9]) * h / 2];
    log.shifts.push(shift);
    log.drawings.push([w, h]);
    // Moving things take back exactly this shift and are marked.
    assert(Math.abs(ownMotion.value.x - 2 * shift[0] / w) < 1e-9);
    assert(Math.abs(ownMotion.value.y - 2 * shift[1] / h) < 1e-9);
    assert.equal(ownMotion.value.z, 0);
    if (breakAt === "pipeline") throw Error("aborted");
    return { frame: {}, depths: {}, glow: {}, wide: {}, sourceScale: { value: { x: 1, y: 1 } } };
  }
  function draw(options = {}, stop) {
    view.updateMatrixWorld();
    log.projection = projection.clone();
    const before = inverse.clone();
    breakAt = stop;
    log.passes = [];
    log.collected = log.written = undefined;
    const run = () => render(pipeline, renderer, scene, view, { width: 1766, height: 1104, held: 0, ...options });
    if (stop) assert.throws(run, /aborted/); else run();
    assert(projection.equals(log.projection));
    assert(inverse.equals(before));
    assert.deepEqual(ownMotion.value.toArray(), [0, 0, 1]);
    assert.equal(bound, null);
    return log.collected;
  }
  return { canvas, view, render, log, draw };
}

test("every drawing is shifted by less than half a pixel, evenly to all sides", () => {
  const { draw, log } = fixture();
  for (let i = 0; i < 32; i++) draw();
  const unique = new Set(log.shifts.map(String));
  assert.equal(unique.size, 32);
  for (const axis of [0, 1]) {
    assert(log.shifts.every((s) => Math.abs(s[axis]) <= 0.5));
    assert(Math.abs(log.shifts.reduce((sum, s) => sum + s[axis], 0) / 32) < 0.03);
  }
});

test("the collected image follows the camera and is dropped when it cannot", () => {
  const { draw, view, canvas, render } = fixture();
  assert.equal(draw().valid, false);
  const old = new Matrix4().multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse);
  view.position.x += 1;
  view.rotation.y += 0.05;
  const seen = draw();
  assert.deepEqual([seen.valid, seen.still], [true, false]);
  const world = new Vector4(23, 1, -70, 1);
  const eye = world.clone().applyMatrix4(view.matrixWorldInverse).applyMatrix4(seen.toPast);
  const expected = world.clone().applyMatrix4(old);
  assert(eye.sub(expected).length() < 1e-6);
  assert.deepEqual([draw().valid, draw().still], [true, true]);

  view.position.x += 70;
  assert.equal(draw().valid, false);
  view.rotation.y += 0.8;
  assert.equal(draw().valid, false);
  assert.equal(draw().valid, true);
  canvas.width += 2;
  assert.equal(draw().valid, false);
  assert.equal(draw().valid, true);
  canvas.dispatchEvent(new Event("webglcontextrestored"));
  assert.equal(draw().valid, false);
  render.reset();
  assert.equal(draw().valid, false);
});

test("an interrupted drawing leaves nothing behind", () => {
  const { draw } = fixture();
  for (const stop of ["pipeline", "survey", "collect", "present"]) {
    draw();
    assert.equal(draw().valid, true);
    draw({}, stop);
    assert.equal(draw().valid, false, stop);
  }
});

test("a new light is taken over quickly", () => {
  const { draw } = fixture();
  draw();
  assert.equal(draw().doubt, 1);
  daylight.value = !daylight.value;
  assert(draw().doubt < 0.5);
  assert.equal(draw().doubt, 1);
  daylight.value = !daylight.value;
});

test("a view at rest is the average of its drawings until the scenery changes", () => {
  const { draw, view } = fixture();
  draw();
  const first = draw().ripe;
  for (let i = 1; i < 12; i++) assert.equal(draw().ripe, first + i);
  for (let i = 0; i < 90; i++) draw();
  assert.equal(draw().ripe, 64);
  // Otherwise a cached view would show half loaded scenery for many seconds.
  invalidateAerial();
  const changed = draw();
  assert(changed.doubt < 0.5 && changed.ripe < first);
  assert.equal(draw().doubt, 1);
  assert(draw().ripe > first);
  view.position.x += 1;
  assert(draw().ripe < first);
});

test("only a complete image keeps the street under what stands on it", () => {
  // Before that it may hold the light of a street whose houses have no shadows yet.
  const { draw } = fixture();
  for (let i = 0; i < 30; i++) assert.equal(draw().complete, false);
  for (let i = 0; i < 20; i++) draw();
  assert.equal(draw().complete, true);
  invalidateAerial();
  for (let i = 0; i < 30; i++) assert.equal(draw().complete, false);
  for (let i = 0; i < 20; i++) draw();
  assert.equal(draw().complete, true);
});

test("the wind in the trees dies down with the view and goes on without a jump", () => {
  const { draw, view } = fixture();
  const blown = () => waveTime.value - calm.value.x;
  const step = (turn) => {
    const before = blown();
    waveTime.value += 1 / 60;
    if (turn) view.rotateY(0.001);
    draw();
    assert.equal(calm.value.y, 0, "nothing is collected between drawings");
    return blown() - before;
  };
  for (let i = 0; i < 5; i++) assert(Math.abs(step(true) - 1 / 60) < 1e-9);
  for (let i = 0; i < 30; i++) step();
  assert(Math.abs(step()) < 1e-9, "twigs would smear in the average");
  step(true);
  assert(Math.abs(step(true) - 1 / 60) < 1e-9);
  waveTime.value = 0;
});

test("cached scenery keeps its shift and is collected once, what moves over it is always new", () => {
  const { draw, log } = fixture();
  const cached = { idle: 1, maxAge: 1e6, held: 9 };
  for (let i = 0; i < 60; i++) draw(cached);
  assert.deepEqual(log.passes, ["survey", "present"]);
  const [a, b] = log.shifts.slice(-2);
  assert.deepEqual(a, b);
  draw({ ...cached, maxAge: -1 });
  assert.deepEqual(log.passes, ["survey", "collect", "present"]);
  // New scenery is collected without pauses until the image is complete.
  invalidateAerial();
  for (let i = 0; i < 40; i++) {
    draw(cached);
    assert.deepEqual(log.passes, ["survey", "collect", "present"]);
  }
  // One more fills the cache.
  for (let i = 0; i < 4; i++) draw(cached);
  assert.deepEqual(log.passes, ["survey", "present"]);
});

test("a tram that moves its shadow through a kept street has it drawn every time", () => {
  const { draw, log, render } = fixture(), { coachCount, coachPose, coachGrade } = roadUniforms;
  const rest = { idle: 1, maxAge: 1e6, held: 9 }, clock = performance.now.bind(performance);
  let ahead = 0;
  performance.now = () => clock() + ahead;
  const later = (ms) => { ahead += ms; };
  for (let i = 0; i < 42; i++) { draw(rest); assert.equal(log.cache, "none", "the image is not complete"); }
  draw(rest);
  assert.equal(log.cache, 0, "the cache is filled");
  draw(rest);
  assert.equal(log.cache, Infinity, "and used, however old");
  assert.equal(render.kept, true);
  coachCount.value = 1;
  coachGrade.value[0] = 14;
  coachPose.value[2] = 1;
  draw(rest);
  assert.equal(log.cache, "none", "a tram has come, right in front");
  assert.equal(render.kept, false, "this one tells how fast the card is");
  assert.deepEqual(log.passes, ["survey", "collect", "present"]);
  coachPose.value[0] += 0.1;
  draw(rest);
  assert.equal(log.cache, "none", "and moves");
  // What the cache still holds is the street before the tram.
  later(600);
  draw(rest);
  assert.equal(log.cache, 0, "it stands, and the street is drawn into the cache anew");
  draw(rest);
  assert.equal(log.cache, Infinity);
  assert.equal(log.part, null);
  assert.deepEqual(log.passes, ["survey", "present"]);
  // Further away only its own part of the picture is drawn and collected.
  coachPose.value[1] = -300;
  draw(rest);
  later(600);
  draw(rest);
  if (log.cache === 0) draw(rest);
  const [shift] = log.shifts.slice(-1);
  coachPose.value[0] += 0.1;
  draw(rest);
  assert.equal(log.cache, Infinity);
  assert(log.part && (log.part[2] - log.part[0]) * (log.part[3] - log.part[1]) < 0.4);
  assert.deepEqual(log.passes, ["survey", "collect", "present"]);
  assert.deepEqual(log.shifts.at(-1), shift, "the rest was drawn with this shift");
  draw(rest);
  assert(log.part, "it stands again, and the image forgets where it was");
  later(600);
  draw(rest);
  assert.equal(log.part, null);
  // One that moves all the time does not keep the cache from being filled.
  invalidateAerial();
  const caches = [];
  for (let i = 0; i < 50; i++) { coachPose.value[0] += 0.1; draw(rest); caches.push([log.cache, !!log.part].join()); }
  assert.deepEqual([...new Set(caches)], ["none,false", "0,false", "Infinity,true"]);
  performance.now = clock;
  coachCount.value = 0;
});
test("moving things are marked where they are opaque, by blending where they are not", () => {
  const shader = (material) => {
    const s = { vertexShader: "void main(){gl_Position=vec4(1.);}", fragmentShader: "void main(){gl_FragColor=vec4(1.);}",
      uniforms: {}, defines: material.defines };
    litCompile.call(material, s);
    return s;
  };
  const solid = shader(new ShaderMaterial({ defines: { MOVES: 1 } }));
  assert.match(solid.vertexShader, /gl_Position\.xy-=ownMotion\.xy/);
  assert.match(solid.fragmentShader, /gl_FragColor\.a\*=ownMotion\.z/);
  assert.equal(solid.uniforms.ownMotion, ownMotion);
  assert.notEqual(solid.uniforms.detailScale, detailScale);
  assert.doesNotMatch(shader(new ShaderMaterial()).vertexShader, /ownMotion/);

  const glass = new ShaderMaterial({ defines: { MOVES: 1 }, transparent: true });
  const beam = new ShaderMaterial({ defines: { MOVES: 1 }, transparent: true, blending: AdditiveBlending });
  const leaves = new ShaderMaterial({ alphaToCoverage: true });
  const still = new ShaderMaterial({ transparent: true });
  const all = [glass, beam, leaves, still], before = all.map((m) => ({ ...m }));
  for (const material of all) assert.doesNotMatch(shader(material).fragmentShader, /ownMotion/);
  // Lamp light on the road is added without any cover, and still has to be seen.
  const lamp = new ShaderMaterial({ defines: { MOVES: 1 }, transparent: true, blending: CustomBlending,
    blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor });
  assert.match(shader(lamp).fragmentShader, /1\.-ownMotion\.z\)\*\.07/);
  lamp.dispose();
  markMoving(true);
  assert(glass.blending === CustomBlending && beam.blending === CustomBlending && leaves.blending === CustomBlending);
  assert.equal(still.blending, NormalBlending);
  markMoving(false);
  all.forEach((m, i) => {
    for (const key of ["blending", "blendSrc", "blendDst", "blendSrcAlpha", "blendDstAlpha"]) assert.equal(m[key], before[i][key]);
    m.dispose();
  });
});

test("an umbrella is marked although it has a plain material", async () => {
  const { umbrellas } = await import("../umbrellas.mjs");
  const { material } = umbrellas(true, () => 0).mesh;
  const shader = { vertexShader: "void main() {gl_Position=vec4(1.);}", fragmentShader: "void main() {gl_FragColor=vec4(1.);}",
    uniforms: {}, defines: material.defines };
  material.onBeforeCompile(shader);
  assert.match(shader.vertexShader, /gl_Position\.xy-=ownMotion\.xy/);
  assert.match(shader.fragmentShader, /gl_FragColor\.a\*=ownMotion\.z/);
});

test("the shadow and the light of whatever moves are marked as well", async () => {
  const { ground } = await import("../car-paint.js");
  assert.equal(ground.defines.MOVES, 1);
  for (const file of ["../vehicles.js", "../crowd-paint.js"]) {
    const source = await readFile(new URL(file, import.meta.url), "utf8");
    for (const block of source.split("new T.ShaderMaterial({").slice(1))
      assert.match(block.slice(0, 200), /MOVES: ?1|paintDefines|defines/, file + block.slice(0, 80));
  }
});
