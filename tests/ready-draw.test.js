import test from "node:test";
import assert from "node:assert/strict";
import { BoxGeometry, ShaderMaterial } from "three";
import { drawWhenReady, keepPrograms } from "../presentation/ready-draw.js";

// The part of Three's renderer that matters here: a draw asks its program
// for the uniforms, and only the first question reaches the driver.
function fake({ hurry, minor, gentle } = {}) {
  let now = 0;
  const log = [], driver = { busy: false };
  const gl = {
    SIGNALED: 1, isContextLost: () => false, flush() {}, deleteSync() {},
    fenceSync: () => ({}), getSyncParameter: () => (driver.busy ? 0 : 1),
  };
  const renderer = {
    info: { programs: [] }, getContext: () => gl,
    properties: { get: ({ program }) => ({ currentProgram: program }) },
    render(root) {
      for (const object of root.objects) this.renderBufferDirect(null, null, object.geometry ?? null, object.material, object, null);
    },
    renderBufferDirect(camera, scene, geometry, material, object) {
      material.program.getUniforms();
      log.push(object.name);
    },
  };
  const missed = [], city = { objects: [] }, pass = { objects: [] };
  drawWhenReady(renderer, { views: [city], missed: (root) => missed.push(root), clock: () => now, hurry, minor, gentle });
  const mesh = (name, ready = true) => {
    const program = { ready, asked: 0, isReady: () => program.ready, getUniforms() {
      if (!program.uniforms) program.asked++;
      return (program.uniforms = {});
    } };
    renderer.info.programs.push(program);
    return { name, program, userData: {}, material: { program } };
  };
  const draw = (root) => {
    now += 16;
    log.length = missed.length = 0;
    renderer.render(root, null);
    return log.join();
  };
  return { renderer, driver, city, pass, mesh, draw, missed };
}

test("an object waits outside the picture until its program has linked", () => {
  const { city, mesh, draw, missed } = fake();
  const tram = mesh("tram", false);
  city.objects.push(tram);
  assert.equal(draw(city), "");
  assert.deepEqual(missed, [city]);
  assert.equal(tram.program.asked, 0);
  tram.program.ready = true;
  assert.equal(draw(city), "tram");
  assert.deepEqual(missed, []);
});

test("the renderer tells how much of the city its last picture went without", () => {
  const { renderer, city, pass, mesh, draw } = fake();
  const street = mesh("street", false);
  city.objects.push(mesh("ground"), street);
  draw(city);
  draw(city);
  assert.equal(draw(city), "ground");
  assert.equal(renderer.absent(), 1);
  draw(pass);
  assert.equal(renderer.absent(), 1);
  street.program.ready = true;
  draw(city);
  draw(city);
  assert.equal(draw(city), "ground,street");
  assert.equal(renderer.absent(), 0);
});

test("nobody asks a driver that still builds pipelines", () => {
  const { renderer, driver, city, mesh, draw } = fake();
  city.objects.push(mesh("ground"));
  draw(city);
  assert.equal(draw(city), "ground");
  driver.busy = true;
  renderer.hold();
  const tram = mesh("tram");
  city.objects.push(tram);
  assert.equal(draw(city), "ground");
  assert.equal(draw(city), "ground");
  assert.equal(tram.program.asked, 0);
  driver.busy = false;
  assert.equal(draw(city), "ground,tram");
});

test("what is on screen never vanishes for a change of light", () => {
  const { driver, renderer, city, mesh, draw } = fake();
  const wall = mesh("wall"), dusk = mesh("dusk", false);
  city.objects.push(wall);
  assert.equal(draw(city) || draw(city), "wall");
  driver.busy = true;
  renderer.hold();
  wall.material.program = dusk.program;
  assert.equal(draw(city), "wall");
});

test("passes and vital objects draw at once", () => {
  const { city, pass, mesh, draw } = fake();
  pass.objects.push(mesh("finish", false));
  assert.equal(draw(pass), "finish");
  const stored = mesh("stored", false);
  stored.userData.vital = true;
  city.objects.push(stored);
  assert.equal(draw(city), "stored");
});

test("programs start one at a time until the driver proves quick", () => {
  const { driver, renderer, city, mesh, draw } = fake();
  for (let i = 0; i < 7; i++) city.objects.push(mesh(String(i), false));
  draw(city);
  for (const { program } of city.objects) program.ready = true;
  assert.equal(draw(city), "0");
  // The first one holds the driver up for a few frames.
  driver.busy = true;
  renderer.hold();
  assert.equal(draw(city), "0");
  assert.equal(draw(city), "0");
  driver.busy = false;
  assert.equal(draw(city), "0,1");
  assert.equal(draw(city), "0,1,2,3");
  assert.equal(draw(city), "0,1,2,3,4,5,6");
});

test("behind the title even a pass leaves out what has not linked", () => {
  let hidden = true;
  const { pass, mesh, draw, missed } = fake({ hurry: () => hidden });
  const depth = mesh("depth", false);
  pass.objects.push(depth);
  assert.equal(draw(pass), "");
  assert.equal(depth.program.asked, 0);
  assert.deepEqual(missed, [pass]);
  // In view the shadow map cannot do without it.
  hidden = false;
  assert.equal(draw(pass), "depth");
});

test("what waits for its turn is left out of the city, but never out of a pass", () => {
  let early = true;
  const { city, pass, mesh, draw } = fake({ minor: ({ name }) => early && name === "tram" });
  city.objects.push(mesh("house"), mesh("tram"));
  pass.objects.push(mesh("tram"));
  draw(city);
  assert.equal(draw(city), "house");
  assert.equal(city.objects[1].program.asked, 0);
  assert.equal(draw(pass), "tram");
  early = false;
  draw(city);
  assert.equal(draw(city), "house,tram");
});

test("one linked program does not bring all its vertex layouts into one frame", () => {
  const { city, mesh, draw } = fake();
  const layout = (stride) => ({ attributes: { position: { itemSize: 3, normalized: false, array: new Float32Array(3), stride } } });
  const first = mesh("body");
  first.geometry = layout(1);
  city.objects.push(first);
  draw(city);
  assert.equal(draw(city), "body");
  for (let i = 2; i < 6; i++) city.objects.push({ ...first, name: "part" + i, geometry: layout(i) });
  const count = () => draw(city).split(",").length;
  assert.deepEqual([count(), count(), count()], [3, 5, 5]);
});

test("a shadow pass does not wait for a kind of object that is new to its material", () => {
  const { driver, renderer, city, mesh, draw, missed } = fake();
  const wall = mesh("wall"), cars = mesh("cars", false);
  city.objects.push(wall);
  draw(city);
  assert.equal(draw(city), "wall");
  city.objects.push({ ...cars, isInstancedMesh: true });
  driver.busy = true;
  renderer.hold();
  assert.equal(draw(city), "wall");
  assert.equal(cars.program.asked, 0);
  assert.deepEqual(missed, [city]);
});

test("a phone takes one new program for each picture, and none under a finger", () => {
  let finger = false;
  const { city, mesh, draw } = fake({ gentle: () => finger });
  for (let i = 0; i < 6; i++) city.objects.push(mesh(String(i)));
  let shown = 0;
  while (shown < 4) {
    const now = draw(city).split(",").filter(Boolean).length;
    assert(now <= shown + 1, `${now} after ${shown}`);
    shown = now;
  }
  finger = true;
  for (let i = 0; i < 80; i++) assert.equal(draw(city), "0,1,2,3");
  // A hole in the city does not wait for the end of a long drag.
  for (let i = 0; i < 40; i++) draw(city);
  assert.equal(draw(city), "0,1,2,3,4");
  finger = false;
  draw(city);
  assert.equal(draw(city), "0,1,2,3,4,5");
});

test("the last material of a program leaves the program behind", (t) => {
  const { dispose } = ShaderMaterial.prototype, own = new Map();
  t.after(() => { ShaderMaterial.prototype.dispose = dispose; });
  keepPrograms({ properties: own });
  const walls = { usedTimes: 2 };
  let freed = 0;
  const material = () => {
    const one = new ShaderMaterial({ uniforms: { table: { value: {} } } });
    own.set(one, { programs: new Map([["walls", walls]]) });
    // As Three does it, and as a module that frees a texture with its material.
    one.addEventListener("dispose", () => { own.get(one).programs?.forEach((program) => program.usedTimes--); own.delete(one); });
    one.addEventListener("dispose", () => freed++);
    return one;
  };
  const first = material(), last = material();
  first.dispose();
  assert.equal(walls.usedTimes, 1);
  last.dispose();
  assert.equal(walls.usedTimes, 1);
  assert.equal(freed, 2);
  assert.deepEqual(last.uniforms, {});
});

test("a tile of known kinds appears whole, whatever materials it brings", () => {
  const { renderer, city, mesh, draw } = fake(), geometry = new BoxGeometry();
  const wall = (name, program) => {
    const object = mesh(name);
    renderer.info.programs.pop();
    return Object.assign(object, { geometry, material: { program: program ?? object.program } });
  };
  const first = mesh("first");
  first.program.id = "walls of the test";
  first.geometry = geometry;
  city.objects.push(first);
  draw(city);
  assert.equal(draw(city), "first");
  for (let i = 0; i < 9; i++) city.objects.push(wall("wall " + i, first.program));
  assert.equal(draw(city).split(",").length, 10);
  // Only what the renderer knows may be hidden behind houses.
  assert.ok(city.objects.every((object) => renderer.knows(object)));
});
