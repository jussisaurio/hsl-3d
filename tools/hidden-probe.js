// Runs in the page of tools/hidden-work.js. Finds out which triangles of the
// city image end up in a pixel, and draws the same image without chosen parts.
import { systemOf } from "./scene-systems.js";

// Older versions hide nothing.
let hiding = () => {};
import("/presentation/behind-houses.js").then((m) => { hiding = m.hideBehindHouses; }, () => {});

const gl = WebGL2RenderingContext.prototype, chunk = 64 * 3;
const native = Object.fromEntries(["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced", "clear", "invalidateFramebuffer", "depthFunc"].map((name) => [name, gl[name]]));
let mode = null, inMain = false, object, sources, context, multi, many, based, visits = new Map(), seen = new Map(), skip = null, queries = [], tally = null, only = null;
const sizeOf = (type) => type === gl.UNSIGNED_SHORT ? 2 : type === gl.UNSIGNED_BYTE ? 1 : 4;
const system = (o) => systemOf(sources.get(o) ?? [], o?.name);
// Every draw of the main pass, in the order it comes: one name for each.
function key() {
  const n = visits.get(object) ?? 0;
  visits.set(object, n + 1);
  return object.id + "/" + n;
}
const ask = (list, from, count, draw) => {
  const query = context.createQuery();
  context.beginQuery(gl.ANY_SAMPLES_PASSED, query);
  draw();
  context.endQuery(gl.ANY_SAMPLES_PASSED);
  queries.push([query, list, from, count]);
};
// One draw of `parts`: pieces of [first index, count], for instances [number, 1].
function draw(self, kind, topology, count, type, offset, instances) {
  const all = () => kind === "e" ? native.drawElements.call(self, topology, count, type, offset)
    : kind === "a" ? native.drawArrays.call(self, topology, offset, count)
    : kind === "ei" ? native.drawElementsInstanced.call(self, topology, count, type, offset, instances)
    : native.drawArraysInstanced.call(self, topology, offset, count, instances);
  if (!inMain) {
    if (tally) { const r = tally.other[inPass] ??= {}, s = system(object); r[s] = (r[s] ?? 0) + (topology === gl.TRIANGLES ? count / 3 * (instances ?? 1) : 0); }
    return mode?.pass && mode.pass === inPass && (mode.pass !== "post" || system(object) !== "post") ? undefined : all();
  }
  const name = key(), of = system(object);
  if (mode?.no?.(of, object)) return;
  if (mode?.name === "ask") {
    const list = [];
    seen.set(name, { list, of, object, kind, count, instances, triangles: topology === gl.TRIANGLES ? count / 3 * (instances ?? 1) : 0 });
    if (kind === "ei" && based) for (let i = 0; i < instances; i++) ask(list, i, 1, () => based.drawElementsInstancedBaseVertexBaseInstanceWEBGL(topology, count, type, offset, 1, 0, i));
    else if (kind === "ai" && based) for (let i = 0; i < instances; i++) ask(list, i, 1, () => based.drawArraysInstancedBaseInstanceWEBGL(topology, offset, count, 1, i));
    else if (topology === gl.TRIANGLES && kind === "e") for (let i = 0; i < count; i += chunk) ask(list, i, Math.min(chunk, count - i), () => native.drawElements.call(self, topology, Math.min(chunk, count - i), type, offset + i * sizeOf(type)));
    else if (topology === gl.TRIANGLES && kind === "a") for (let i = 0; i < count; i += chunk) ask(list, i, Math.min(chunk, count - i), () => native.drawArrays.call(self, topology, offset + i, Math.min(chunk, count - i)));
    else ask(list, 0, count, all);
    return;
  }
  const known = seen.get(name);
  if (mode?.whole && known && !known.shown) return;
  if (mode?.pieces && known?.shown !== undefined && known.shown < 1) {
    if (!known.shown) return;
    const { starts, counts } = known;
    if (kind === "e") return multi.multiDrawElementsWEBGL(topology, counts, 0, type, starts.map((s) => offset + s * sizeOf(type)), 0, counts.length);
    if (kind === "a") return multi.multiDrawArraysWEBGL(topology, starts.map((s) => offset + s), 0, counts, 0, counts.length);
    const n = counts.length, zero = new Int32Array(n);
    if (kind === "ei") return many.multiDrawElementsInstancedBaseVertexBaseInstanceWEBGL(topology, zero.map(() => count), 0, type, zero.map(() => offset), 0, counts, 0, zero, 0, new Uint32Array(starts), 0, n);
    return many.multiDrawArraysInstancedBaseInstanceWEBGL(topology, zero.map(() => offset), 0, zero.map(() => count), 0, counts, 0, new Uint32Array(starts), 0, n);
  }
  all();
}
let inPass = "";
function hook(LAB, origins) {
  sources = origins;
  const { renderer, scene, camera } = LAB;
  context = renderer.getContext();
  multi = context.getExtension("WEBGL_multi_draw");
  many = context.getExtension("WEBGL_multi_draw_instanced_base_vertex_base_instance");
  based = many && context.getExtension("WEBGL_draw_instanced_base_vertex_base_instance");
  if (!based) console.log("no base instance extension");
  gl.drawElements = function (a, b, c, d) { draw(this, "e", a, b, c, d); };
  gl.drawArrays = function (a, b, c) { draw(this, "a", a, c, 0, b); };
  gl.drawElementsInstanced = function (a, b, c, d, e) { if (e) draw(this, "ei", a, b, c, d, e); };
  gl.drawArraysInstanced = function (a, b, c, d) { if (d) draw(this, "ai", a, c, 0, b, d); };
  // survey-view.js sends the rest of a sheet as pieces of its own.
  const pieces = multi.multiDrawElementsWEBGL;
  multi.multiDrawElementsWEBGL = function (topology, counts, c0, type, starts, s0, n) {
    if (hook.busy || !(inMain || mode?.pass || tally)) return pieces.call(this, topology, counts, c0, type, starts, s0, n);
    if (inMain && !mode) return pieces.call(this, topology, counts, c0, type, starts, s0, n);
    if (inMain && (mode.pieces || mode.whole)) {
      // Join what is left of all pieces into one call again.
      const a = [], b = [];
      for (let i = 0; i < n; i++) {
        const known = seen.get(key());
        if (mode.whole || !known) { if (!known || known.shown) { a.push(starts[s0 + i]); b.push(counts[c0 + i]); } continue; }
        for (let k = 0; k < known.starts.length; k++) { a.push(starts[s0 + i] + known.starts[k] * sizeOf(type)); b.push(known.counts[k]); }
      }
      if (a.length) pieces.call(this, topology, new Int32Array(b), 0, type, new Int32Array(a), 0, a.length);
      return;
    }
    if (inMain && mode.name !== "ask") { if (!mode.no?.(system(object), object)) pieces.call(this, topology, counts, c0, type, starts, s0, n); return; }
    for (let i = 0; i < n; i++) draw(context, "e", topology, counts[c0 + i], type, starts[s0 + i]);
  };
  const raw = multi.multiDrawElementsWEBGL;
  // Our own calls go past that.
  multi = { multiDrawElementsWEBGL: (...a) => { hook.busy = true; try { raw.apply(LAB.multi, a); } finally { hook.busy = false; } }, multiDrawArraysWEBGL: (...a) => LAB.multi.multiDrawArraysWEBGL(...a) };
  LAB.multi = context.getExtension("WEBGL_multi_draw");
  let held = false;
  gl.clear = function (bits) { if (!held) native.clear.call(this, bits); };
  gl.invalidateFramebuffer = function (...a) { if (!mode?.twice) native.invalidateFramebuffer.apply(this, a); };
  const render = renderer.render, direct = renderer.renderBufferDirect;
  const kind = (root, lens) => {
    if (lens.layers.mask === 2) return "shadow";
    if (lens.isOrthographicCamera || !lens.isPerspectiveCamera) return "post";
    const target = renderer.getRenderTarget();
    if (target?.samples > 0 && (root === scene || root.parent === scene)) return "main";
    return "mirror";
  };
  renderer.render = function (root, lens) {
    const before = inPass, was = inMain;
    inPass = kind(root, lens);
    inMain = inPass === "main";
    try {
      if (inMain) {
        visits.clear();
        if (mode?.empty) { const see = root.visible; root.visible = false; try { return render.call(this, root, lens); } finally { root.visible = see; } }
        if (mode?.tiny) { context.enable(gl.SCISSOR_TEST); context.scissor(0, 0, 1, 1); }
        if (mode?.twice) {
          const now = mode;
          mode = { twice: true };
          render.call(this, root, lens);
          mode = now;
          visits.clear();
          held = true;
          try { return render.call(this, root, lens); } finally { held = false; }
        }
        return render.call(this, root, lens);
      }
      return render.call(this, root, lens);
    } finally { inPass = before; inMain = was; }
  };
  renderer.renderBufferDirect = function (lens, root, geometry, material, item, group) {
    object = item;
    if (mode?.discard && inMain) context.enable(gl.RASTERIZER_DISCARD);
    try { return direct.call(this, lens, root, geometry, material, item, group); }
    finally { if (mode?.discard && inMain) context.disable(gl.RASTERIZER_DISCARD); }
  };
}
const frame = () => new Promise((done) => setTimeout(done, 30));
// Which pieces reach a pixel. Forgets nothing: call once for each view.
async function look(LAB) {
  LAB.work();
  seen.clear(); queries = [];
  mode = { twice: true, name: "ask" };
  LAB.work();
  mode = null;
  context.flush();
  for (let i = 0; i < 6; i++) await frame();
  for (const [query, list, from, count] of queries) {
    list.push([from, count, context.getQueryParameter(query, gl.QUERY_RESULT)]);
    context.deleteQuery(query);
  }
  const systems = {}, objects = new Map();
  for (const known of seen.values()) {
    const { list, of, object: o, triangles } = known;
    let shown = 0, all = 0;
    known.starts = []; known.counts = [];
    for (const [from, count, yes] of list) {
      all += count;
      if (!yes) continue;
      shown += count;
      const last = known.starts.length - 1;
      if (last >= 0 && known.starts[last] + known.counts[last] === from) known.counts[last] += count;
      else { known.starts.push(from); known.counts.push(count); }
    }
    known.counts = new Int32Array(known.counts);
    known.starts = new Int32Array(known.starts);
    known.shown = all ? shown / all : 1;
    const label = (sources.get(o) ?? ["?"])[0] + (o.name ? ` "${o.name}"` : "");
    for (const [map, name] of [[systems, of]]) {
      const r = map[name] ??= { draws: 0, k: 0, hidden: 0, whole: 0 };
      r.draws++; r.k += triangles / 1e3; r.hidden += triangles * (1 - known.shown) / 1e3; if (!known.shown) r.whole += triangles / 1e3;
    }
    const r = objects.get(label) ?? { label, of, draws: 0, k: 0, hidden: 0, instances: 0 };
    r.draws++; r.k += triangles / 1e3; r.hidden += triangles * (1 - known.shown) / 1e3; r.instances += known.instances ?? 0;
    objects.set(label, r);
  }
  return { systems, objects: [...objects.values()].sort((a, b) => b.k - a.k).slice(0, 40) };
}
async function time(LAB, next, kind = next?.frame ? "frame" : "draw") {
  hiding(!next?.unhidden);
  mode = next && { ...next, no: next.none ? () => true : next.drop ? (of) => next.drop.includes(of) : next.keep ? (of) => !next.keep.includes(of) : undefined };
  try { return await LAB.time40(kind); } finally { mode = null; hiding(true); }
}
// Triangles of the other passes during some frames of the running app.
function others(LAB, frames) {
  tally = { other: {} };
  for (let i = 0; i < frames; i++) LAB.tick();
  const { other } = tally;
  tally = null;
  for (const pass of Object.values(other)) for (const s in pass) pass[s] = Math.round(pass[s] / frames);
  return other;
}
globalThis.__hidden = { hook, look, time, others };
