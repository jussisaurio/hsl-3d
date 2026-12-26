// While the eye rests, the city is drawn anew only because leaves, waves and the shade of
// clouds move. Those are a few numbers that all materials share. The draws are the same
// ones in the same order, so they are kept together with their numbers, and Three neither
// walks through the scene nor looks at a single material.
//
// The list is made anew when any of this is different, see `refresh`:
//   eye, size, light, scenery       whoever calls says so (`same`)
//   what houses hide                the worker's answer, or what one sees through a hatch
//   an object                       shown or not, children, place, shape, range, copies, material
//   its data                        version of an attribute, version or name of a picture
//   the card                        a buffer or a picture was replaced, or a draw was left out
// A plain number of a material is written into the kept draws, whichever it is. What follows
// the clock in the hook of a mesh does so in `userData.tick`, which is called here as well.
import { BufferGeometry, Matrix3, Matrix4, Mesh } from "three";
import { veil } from "../survey-view.js";

// Where something changes all the time, making lists is wasted: after a list that was of
// no use, so many pictures go by without one, then twice as many.
const fewest = 8, most = 256, used = 4;

// A uniform's value as something that can be compared later.
const numbersOf = (v) => v.elements ?? (ArrayBuffer.isView(v) ? v : null);
function copyOf(v) {
  if (v === null || typeof v !== "object") return v;
  if (v.isTexture) return { texture: v, version: v.version };
  const list = numbersOf(v);
  if (list) return list.slice();
  if (Array.isArray(v)) return v.map(copyOf);
  if (v.toArray) return v.toArray([]);
  return Object.fromEntries(Object.entries(v).map(([key, part]) => [key, copyOf(part)]));
}
const spare = [];
function sameValue(was, v) {
  if (v === null || typeof v !== "object") return Object.is(was, v);
  if (was === null || typeof was !== "object") return false;
  if (v.isTexture) return was.texture === v && was.version === v.version;
  let list = numbersOf(v);
  if (!list && !Array.isArray(v) && v.toArray) { spare.length = 0; list = v.toArray(spare); }
  if (list) return sameList(was, list);
  if (Array.isArray(v)) return was.length === v.length && v.every((part, i) => sameValue(was[i], part));
  for (const key in v) if (!sameValue(was[key], v[key])) return false;
  return true;
}
function sameList(a, b) {
  if (a === b) return true;
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

// Everything that decides whether and how one object is drawn, as a flat list.
function stateOf(o, to) {
  to.length = 0;
  to.push(o.visible, o.children.length);
  if (!o.visible) return to;
  if (o.matrixAutoUpdate) { const { position: p, quaternion: q, scale: s } = o; to.push(p.x, p.y, p.z, q.x, q.y, q.z, q.w, s.x, s.y, s.z); }
  const { geometry: g, material: m } = o;
  if (!g) return to;
  // Whoever has a hook chooses its range in there, for each camera anew.
  if (!Object.hasOwn(o, "onBeforeRender")) to.push(g.drawRange.start, g.drawRange.count);
  // Its place in the answer decides which of its clusters are hidden.
  to.push(g, o.veilAt, g.instanceCount, o.count, g.index?.version, o.instanceMatrix?.version, o.instanceColor?.version);
  for (const name in g.attributes) { const a = g.attributes[name]; to.push(a, (a.data ?? a).version); }
  if (Array.isArray(m)) for (const one of m) to.push(one, one.version, one.visible, one.opacity);
  else to.push(m, m.version, m.visible, m.opacity);
  return to;
}
function watch(root) {
  const nodes = [];
  (function visit(o) {
    nodes.push([o, stateOf(o, [])]);
    if (o.visible) for (const child of o.children) visit(child);
  })(root);
  return nodes;
}

const spanOf = ({ at, step, of, most, three }) => [4 * at, 4 * (at + step * (most - 1) + (three ? 11 : of))];
// Draws with Three and notes every draw. Null if the list cannot stand for it.
function listen(renderer, gl, root, draw) {
  const tape = [], kinds = new Map(), { skipped } = gl;
  const own = Object.hasOwn(renderer, "renderBufferDirect"), { renderBufferDirect } = renderer;
  renderer.renderBufferDirect = function (camera, scene, geometry, material, object, group) {
    const from = tape.length;
    renderBufferDirect.call(renderer, camera, scene, geometry, material, object, group);
    const { uniforms, uniformsList, currentProgram } = renderer.properties.get(material);
    for (let i = from; i < tape.length; i++) Object.assign(tape[i], { uniforms, uniformsList, object, program: currentProgram });
  };
  gl.tape = tape;
  try { draw(); }
  finally {
    gl.tape = null;
    if (own) renderer.renderBufferDirect = renderBufferDirect; else delete renderer.renderBufferDirect;
  }
  if (!tape.length || tape.mixed || gl.skipped !== skipped) return null;
  for (let i = 0; i < tape.length; i++) {
    const entry = tape[i], before = tape[i - 1];
    // The other ranges of a mesh follow it directly, past Three.
    if (!entry.uniformsList && before?.p === entry.p) Object.assign(entry, { uniforms: before.uniforms, uniformsList: before.uniformsList, object: before.object, program: before.program });
    if (!entry.uniformsList) return null;
    if (!kinds.has(entry.uniformsList)) kinds.set(entry.uniformsList, { uniforms: entry.uniforms, p: entry.p, entries: [] });
    kinds.get(entry.uniformsList).entries.push(entry);
  }
  const shared = new Map();
  for (const [list, { uniforms, p, entries }] of kinds) for (const setter of list) {
    const uniform = uniforms[setter.id];
    if (!uniform) continue;
    let one = shared.get(uniform);
    if (!one) shared.set(uniform, one = { uniform, was: copyOf(uniform.value), uses: [], own: false });
    if (setter.seq || setter.addr.sampler) { one.uses.push(null); continue; }
    // Set anew for each object, just before its draw. Then it belongs to the object.
    const [from, to] = spanOf(setter.addr), first = entries[0].raw;
    for (const { raw } of entries) for (let i = from; i < to; i++) if (raw[i] !== first[i]) one.own = true;
    one.uses.push({ setter, p, entries, from, to });
  }
  const nodes = watch(root), ticking = nodes.map(([o]) => o).filter((o) => o.userData.tick)
    .map((object) => ({ object, at: object.matrixWorld.clone(), entries: tape.filter((entry) => entry.object === object) }));
  return Object.assign(tape, { shared: [...shared.values()].filter((one) => !one.own), nodes, ticking, table: veil.table, planes: veil.planes });
}

// Where an object stands, in the numbers of its draws.
const view = new Matrix4(), turned = new Matrix3();
function place({ object, p, program, raw }, gl, camera) {
  const { map } = program.getUniforms();
  view.multiplyMatrices(camera.matrixWorldInverse, object.matrixWorld);
  for (const [name, value] of [["modelViewMatrix", view], ["normalMatrix", turned.getNormalMatrix(view)], ["modelMatrix", object.matrixWorld]]) if (map[name]) {
    map[name].setValue(gl, value);
    const [from, to] = spanOf(map[name].addr);
    raw.set(p.raw.subarray(from, to), from);
  }
}

const now = [];
// A picture or a buffer that is another one on the card, or none.
const gone = ({ held }) => { for (const [o, gpu] of held ?? []) if (o.gpu !== gpu) return "card"; };
// Writes the numbers that changed into the kept draws. Says what it is that they cannot
// show, or nothing if they can be drawn.
export function refresh(tape, gl, camera) {
  if (tape.table !== veil.table || tape.planes !== veil.planes) return "hidden";
  for (const [object, state] of tape.nodes) {
    // A mirror or a shadow left it as its own camera needs it. Three asks again as well.
    if (object.isLOD && object.autoUpdate) object.update(camera);
    if (!sameList(state, stateOf(object, now))) return "object";
  }
  for (const one of tape.ticking) {
    one.object.userData.tick();
    if (one.at.equals(one.object.matrixWorld)) continue;
    one.at.copy(one.object.matrixWorld);
    for (const entry of one.entries) place(entry, gl, camera);
  }
  for (const one of tape.shared) {
    const { value } = one.uniform;
    if (sameValue(one.was, value)) continue;
    if (one.uses.includes(null)) return "picture";
    one.was = copyOf(value);
    for (const { setter, p, entries, from, to } of one.uses) {
      setter.setValue(gl, value);
      const part = p.raw.subarray(from, to);
      for (const { raw } of entries) raw.set(part, from);
    }
  }
}

const numberAt = ({ program }, k) => program?.getUniforms().seq.find(({ addr }) => { if (!addr || addr.sampler) return false; const [from, to] = spanOf(addr); return k >= from && k < to; })?.id;
// For the tests and for tools/kept-check.js: what differs between two lists.
export function unlike(a, b) {
  if (a.length !== b.length) return [`${a.length} draws, now ${b.length}`];
  const found = new Set();
  a.forEach(({ d, raw }, i) => {
    const o = b[i];
    for (const key of ["pipeline", "group", "index", "instances"]) if (d[key] !== o.d[key]) found.add(key);
    for (const key of ["buffers", "ranges", "some"]) if (!sameList(d[key], o.d[key])) found.add(key);
    for (let k = 0; k < raw.length; k++) if (raw[k] !== o.raw[k]) found.add(o.uniformsList.find(({ addr }) => { if (!addr || addr.sampler) return false; const [from, to] = spanOf(addr); return k >= from && k < to; })?.id ?? `${numberAt(o, k)} of ${o.object?.name || o.object?.parent?.name || "an object"}`);
  });
  return [...found];
}

// `material` is one that draws into the same target anyway. Its mesh is empty: Three opens
// and ends the pass for it, and the kept draws go in between.
export function keptDraws(renderer, root, material, gl = renderer.getContext()) {
  let tape = null, uses = 0, rest = 0, pause = fewest, drawn = false;
  const empty = new Mesh(new BufferGeometry(), material);
  empty.geometry.setDrawRange(0, -1);
  empty.frustumCulled = false;
  empty.onBeforeRender = () => { drawn = gl.replay(tape); };
  return {
    // `same`: eye, size, light and scenery are as in the last call.
    draw(camera, same) {
      const full = () => renderer.render(root, camera);
      if (!gl.replay) return full();
      if (!same) { tape = null; rest = 0; pause = fewest; return full(); }
      if (rest > 0) { rest--; return full(); }
      if (tape) {
        const why = gone(tape) ?? refresh(tape, gl, camera);
        if (!why && !gl.checkKept) {
          drawn = false;
          renderer.render(empty, camera);
          if (drawn) { uses++; return; }
        }
        if (!why && gl.checkKept) {
          const other = listen(renderer, gl, root, full);
          return gl.checkKept(other ? unlike(tape, other) : ["no list"], tape);
        }
        gl.checkKept?.([], null, why);
        // Making a list costs more than a plain drawing. It has to be used a few times.
        if (uses < used) { rest = pause; pause = Math.min(most, 2 * pause); } else pause = fewest;
        tape = null;
        if (rest) return full();
      }
      tape = listen(renderer, gl, root, full);
      uses = 0;
    },
  };
}
