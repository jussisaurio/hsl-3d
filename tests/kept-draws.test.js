import assert from "node:assert/strict";
import test from "node:test";
import { BufferAttribute, BufferGeometry, Color, Group, LOD, Mesh, PerspectiveCamera, ShaderMaterial, Texture } from "three";
import { keptDraws } from "../presentation/kept-draws.js";
import { veil } from "../survey-view.js";

// A renderer that writes the numbers of a material as Three does, and a card that notes what
// it is given. Layout: `sway` one number, `tint` three, `mine` one, then a picture.
function city() {
  const sway = { value: 1 }, tint = { value: new Color(0.1, 0.2, 0.3) }, image = { value: new Texture() }, mine = { value: 0 };
  const card = { picture: { gpu: {} } }, seen = [];
  const program = { data: new Float32Array(8) };
  program.raw = new Uint8Array(program.data.buffer);
  const setter = (id, at, of) => ({ id, addr: { at, step: of, of, most: 1 }, setValue(_, v) { program.data.set(v.toArray ? v.toArray() : [v], at); } });
  const uniformsList = [setter("sway", 0, 1), setter("tint", 1, 3), setter("mine", 4, 1), { id: "image", addr: { sampler: "image" }, setValue() {} }];
  const root = new Group(), material = new ShaderMaterial(), uniforms = { sway, tint, mine, image };
  const geometry = () => new BufferGeometry().setAttribute("position", new BufferAttribute(new Float32Array(9), 3));
  const meshes = [1, 2].map((own) => { const m = new Mesh(geometry(), material); m.own = own; root.add(m); return m; });
  let full = 0;
  const gl = {
    skipped: 0, tape: null,
    replay(tape) {
      for (const [o, gpu] of tape.held) if (o.gpu !== gpu) return false;
      seen.push(...tape.map(({ raw }) => [...new Float32Array(raw.slice().buffer)].slice(0, 5)));
      return true;
    },
  };
  const renderer = {
    getContext: () => gl,
    properties: { get: () => ({ uniforms, uniformsList }) },
    renderBufferDirect(camera, scene, g, m, object) {
      for (const u of uniformsList) u.setValue(gl, uniforms[u.id].value);
      const raw = program.raw.slice(), d = { pipeline: 1, group: 1, index: null, instances: 1, buffers: [g], ranges: [0, 3], some: null };
      if (gl.tape) { gl.tape.held ??= new Map([[card.picture, card.picture.gpu]]); gl.tape.push({ d, p: program, raw }); }
      seen.push([...program.data].slice(0, 5));
    },
    render(what, camera) {
      if (what !== root) return what.onBeforeRender();
      full++;
      for (const m of root.children) if (m.visible) { mine.value = m.own; this.renderBufferDirect(camera, root, m.geometry, material, m, null); }
    },
  };
  const kept = keptDraws(renderer, root, new ShaderMaterial(), gl);
  const eye = new PerspectiveCamera();
  // What one picture shows, and whether Three had to draw it.
  const draw = (same = true) => { const before = full; seen.length = 0; kept.draw(eye, same); return { rows: seen.map((r) => r.map((v) => +v.toFixed(3))), three: full > before }; };
  return { draw, sway, tint, image, mine, root, meshes, material, card, gl, renderer, geometry };
}
const rested = () => { const c = city(); c.draw(false); c.draw(); return c; };

test("a city that rests is drawn from the list, with the numbers of now", () => {
  const c = rested();
  c.sway.value = 5;
  c.tint.value.set(0.5, 0.6, 0.7);
  const { rows, three } = c.draw();
  assert.equal(three, false);
  assert.deepEqual(rows, [[5, 0.5, 0.6, 0.7, 1], [5, 0.5, 0.6, 0.7, 2]]);
});

test("a number that every object sets for itself stays with its object", () => {
  const c = rested();
  c.mine.value = 9; // somebody else drew with it meanwhile
  assert.deepEqual(c.draw().rows.map((r) => r[4]), [1, 2]);
});

const changes = {
  "another eye, size, light or scenery": (c) => c.draw(false),
  "a thing that is hidden": (c) => { c.meshes[0].visible = false; },
  "a thing that comes": (c) => { c.root.add(Object.assign(new Mesh(c.geometry(), c.material), { own: 3 })); },
  "a thing that moves": (c) => { c.meshes[1].position.x = 1; },
  "another shape": (c) => { c.meshes[1].geometry = c.geometry(); },
  "another range": (c) => { c.meshes[1].geometry.setDrawRange(0, 1); },
  "new corners": (c) => { c.meshes[1].geometry.attributes.position.needsUpdate = true; },
  "another material": (c) => { c.meshes[1].material = new ShaderMaterial(); },
  "a new program": (c) => { c.material.needsUpdate = true; },
  "a picture with new content": (c) => { c.image.value.needsUpdate = true; },
  "another picture": (c) => { c.image.value = new Texture(); },
  "a picture that was replaced on the card": (c) => { c.card.picture.gpu = {}; },
};
for (const [name, change] of Object.entries(changes)) test("Three draws the city again after " + name, () => {
  const c = rested();
  assert.equal(c.draw().three, false);
  change(c);
  assert.equal(c.draw().three, true);
});

test("Three draws the city again after an answer about what houses hide", () => {
  const c = rested();
  try {
    veil.table = new Uint8Array(1);
    assert.equal(c.draw().three, true);
  } finally { veil.table = null; }
});

test("a list from which a draw was missing is not kept", () => {
  const c = city(), { renderBufferDirect } = c.renderer;
  c.renderer.renderBufferDirect = function (...a) { c.gl.skipped++; renderBufferDirect.apply(this, a); };
  c.draw(false); c.draw();
  assert.equal(c.draw().three, true);
});

test("where something always changes, lists are made more and more seldom", () => {
  const c = rested();
  let lists = 0, tape = null;
  Object.defineProperty(c.gl, "tape", { get: () => tape, set(v) { tape = v; if (v) lists++; } });
  for (let i = 0; i < 400; i++) { c.meshes[0].position.x++; assert.equal(c.draw().three, true); }
  assert(lists < 12, lists + " lists");
});

test("a mirror that leaves another level of detail behind does not end the list", () => {
  const c = city(), lod = new LOD(), far = new PerspectiveCamera();
  lod.addLevel(new Group(), 0).addLevel(new Group(), 50);
  far.position.z = 100;
  far.updateMatrixWorld();
  c.root.add(lod);
  c.renderer.render = ((render) => function (what, camera) { if (what === c.root) lod.update(camera); return render.call(this, what, camera); })(c.renderer.render);
  c.renderer.renderBufferDirect = ((draw) => function (a, b, g, m, object) { if (object !== lod) draw.apply(this, arguments); })(c.renderer.renderBufferDirect);
  c.draw(false); c.draw();
  lod.update(far);
  assert.equal(lod.children[0].visible, false);
  assert.equal(c.draw().three, false);
});

test("a hook that chose another range for another camera does not end the list", () => {
  const c = city();
  c.meshes[1].onBeforeRender = () => {};
  c.draw(false); c.draw();
  c.meshes[1].geometry.setDrawRange(3, 6);
  assert.equal(c.draw().three, false);
});
