import test from "node:test";
import assert from "node:assert/strict";
import { BoxGeometry } from "three";
import { layoutOf } from "../presentation/pipelines.js";
import { buildBeside, drawWhatIsThere, wholePicture } from "../presentation/whole-picture.js";

function city({ minor } = {}) {
  const context = { skipped: 0, waiting: 0, whole: async () => {} }, built = new Set(), again = [], drawn = [], woken = [], scene = { things: [] }, map = { things: [] };
  const renderer = {
    render(root) { for (const thing of root.things) renderer.renderBufferDirect(null, root, thing.geometry, thing.material, thing); },
    renderBufferDirect(camera, root, geometry, material, object) {
      if (built.has(material.kind)) return void drawn.push(object);
      context.skipped++;
    },
  };
  let now = 0;
  drawWhatIsThere(renderer, { context, layoutOf, views: [scene], missed: (root) => again.push(root), wake: () => woken.push(1), minor, clock: () => now });
  const thing = (kind) => ({ geometry: new BoxGeometry(), material: { kind }, userData: {} });
  return { woken, context, built, again, drawn, scene, map, renderer, thing, pass: (ms) => { now += ms; } };
}

test("A gap is counted, asks for another picture, and closes once the pipeline is there", () => {
  const { renderer, scene, built, again, drawn, thing } = city();
  const house = thing("wall"), tram = thing("tram");
  scene.things = [house, tram];
  built.add("wall");
  renderer.render(scene);
  assert.equal(renderer.absent(), 1);
  assert(renderer.missed && renderer.knows(house) && !renderer.knows(tram));
  assert.deepEqual(again, [scene]);
  built.add("tram");
  renderer.render(scene);
  assert.equal(renderer.absent(), 0);
  assert(!renderer.missed && renderer.knows(tram));
  assert.equal(again.length, 1);
  assert.equal(drawn.length, 3);
});

test("empty survey draws still prepare new layouts and explicit uploads", () => {
  const { renderer, context, scene, built, drawn, thing } = city();
  const wall = thing("wall"), trees = thing("trees");
  scene.things = [wall, trees];
  built.add("wall");
  built.add("trees");
  wall.geometry.setDrawRange(0, 0);
  renderer.render(scene);
  assert.equal(drawn.length, 2);
  context.emptyCopies = () => true;
  renderer.render(scene);
  assert.equal(drawn.length, 2);
  assert.equal(renderer.missed, false);
  assert.equal(renderer.absent(), 0);
  renderer.ahead = true;
  renderer.render(scene);
  assert.equal(drawn.length, 4);
  renderer.ahead = false;
  context.emptyCopies = () => false;
  renderer.render(scene);
  assert.equal(drawn.length, 5);
  assert.equal(drawn.at(-1), trees);
  wall.geometry.setDrawRange(0, 3);
  renderer.render(scene);
  assert.equal(drawn.length, 7);
});

test("A pass with a gap is drawn again, but is no gap of the city", () => {
  const { renderer, map, again, thing } = city();
  map.things = [thing("depth")];
  renderer.render(map);
  assert.equal(renderer.absent(), 0);
  assert.deepEqual(again, [map]);
});

test("A draw ahead leaves no gap in any picture, so none is drawn again for it", () => {
  const { renderer, again, woken, thing } = city(), one = { things: [thing("lamp")] };
  renderer.ahead = true;
  renderer.render(one);
  assert.deepEqual([again.length, woken.length], [0, 1]);
});

test("What is minor asks for nothing and leaves no gap", () => {
  const { renderer, scene, context, thing } = city({ minor: () => true });
  scene.things = [thing("lamp")];
  renderer.render(scene);
  assert.equal(context.skipped, 0);
  assert.equal(renderer.absent(), 0);
  assert(renderer.missed);
});

test("An old gap of a view nobody draws any more does not count", () => {
  const { renderer, scene, thing, pass } = city();
  scene.things = [thing("wall")];
  renderer.render(scene);
  pass(6000);
  assert.equal(renderer.absent(), 0);
});

test("The title waits for the city and two whole pictures in a row", () => {
  let here = false, gap = 0;
  const context = { missing: 0 };
  const lift = wholePicture({ absent: () => gap, getContext: () => context }, { arrived: () => here });
  assert(!lift() && !lift());
  here = true;
  assert(!lift());
  gap = 1;
  assert(!lift());
  gap = 0;
  context.missing = 1;
  assert(!lift(), "a pass has a gap");
  context.missing = 0;
  assert(!lift());
  assert(lift());
});

test("The rest is built beside the page, after the view and a few at a time", () => {
  const context = { waiting: 0 }, todo = [1, 2, 3, 4, 5, 6, 7, 8];
  let gap = 1, now = 0;
  const step = buildBeside({ absent: () => gap }, { context, clock: () => now, next: () => { if (!todo.length) return false; todo.pop(); context.waiting++; now += .1; return true; } });
  step();
  assert.equal(todo.length, 8, "the view goes first");
  gap = 0;
  step();
  assert.equal(todo.length, 5);
  for (let i = 0; i < 2; i++) { context.waiting = 0; step(); }
  assert.equal(todo.length, 0);
  context.waiting = 0;
  assert(step());
});

test("A draw that passes by the renderer still brings another picture, but not for ever", async () => {
  const { renderer, scene, context, woken } = city(), rest = () => new Promise((done) => setTimeout(done));
  renderer.render(scene);
  await rest();
  assert.equal(woken.length, 0);
  let there;
  context.whole = () => new Promise((done) => { there = done; });
  context.waiting = 1;
  renderer.render(scene);
  context.skipped++;
  await rest();
  assert.equal(woken.length, 0, "its pipeline is not there yet");
  there();
  await rest();
  assert.equal(woken.length, 1);
  context.waiting = 0;
  context.whole = async () => {};
  for (let i = 0; i < 20; i++) { renderer.render(scene); context.skipped++; await rest(); }
  assert.equal(woken.length, 4);
  renderer.render(scene);
  await rest();
  renderer.render(scene);
  context.skipped++;
  await rest();
  assert.equal(woken.length, 5, "a whole picture in between starts anew");
});

test("A shader that is still being translated is a gap and no fault, and any other error comes through", () => {
  const { context, scene, again, thing } = city(), lamp = thing("lamp");
  context.unready = Error("not yet");
  let thrown = context.unready, patient;
  const inner = { render() {}, renderBufferDirect() { patient = context.patient; context.skipped++; throw thrown; } };
  drawWhatIsThere(inner, { context, layoutOf, views: [scene], missed: (root) => again.push(root) });
  inner.renderBufferDirect(null, scene, lamp.geometry, lamp.material, lamp);
  assert(patient && !context.patient && inner.missed);
  thrown = Error("broken");
  assert.throws(() => inner.renderBufferDirect(null, scene, lamp.geometry, lamp.material, lamp), /broken/);
  assert(!context.patient);
});
