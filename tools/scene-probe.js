// Runs in the page, before any other module of the app. It notes which file
// creates each object and follows the sizes passed to WebGL. See scene-cost.js.
import * as T from "three";

Error.stackTraceLimit = 40;
const here = new URL(import.meta.url).pathname;
const sources = new WeakMap();
const caller = () => {
  const files = [];
  for (const [, path] of new Error().stack.matchAll(/https?:\/\/[^/]+(\/[^\s?:)]+\.js)/g))
    if (path !== here && !path.includes("/deps/") && !path.includes("/node_modules/") && !files.includes(path)) files.push(path.slice(1));
  return files;
};
// Every drawable constructor calls this.
for (const type of [T.Mesh, T.InstancedMesh, T.Line, T.Points]) {
  const update = type.prototype.updateMorphTargets;
  type.prototype.updateMorphTargets = function () {
    if (!sources.has(this)) sources.set(this, caller());
    return update.call(this);
  };
}

const gl = WebGL2RenderingContext.prototype;
const pixel = new Map([
  ["R8", 1], ["RG8", 2], ["RGB8", 4], ["RGBA8", 4], ["SRGB8_ALPHA8", 4], ["SRGB8", 4], ["R16F", 2], ["RG16F", 4], ["RGBA16F", 8],
  ["R32F", 4], ["RG32F", 8], ["RGBA32F", 16], ["R11F_G11F_B10F", 4], ["RGB10_A2", 4], ["DEPTH_COMPONENT16", 2],
  ["DEPTH_COMPONENT24", 4], ["DEPTH_COMPONENT32F", 4], ["DEPTH24_STENCIL8", 4], ["R8UI", 1], ["R16UI", 2], ["RG16UI", 4],
  ["RGBA16UI", 8], ["R32UI", 4], ["RG32UI", 8], ["RGBA32UI", 16], ["RGBA8UI", 4], ["R32I", 4], ["RGBA8_SNORM", 4], ["RG8_SNORM", 2], ["RGB9_E5", 4],
  ["RGBA", 4], ["RED", 1], ["RG", 2],
].map(([name, size]) => [gl[name], size]));
export const sizes = new Map();
let unit = 0;
const bound = new Map(), buffers = new Map();
let renderbuffer;
const wrap = (name, before) => {
  const call = gl[name];
  gl[name] = function (...a) { before.apply(this, a); return call.apply(this, a); };
};
const cube = (target) => target >= gl.TEXTURE_CUBE_MAP_POSITIVE_X && target <= gl.TEXTURE_CUBE_MAP_NEGATIVE_Z ? gl.TEXTURE_CUBE_MAP : target;
const texture = (target) => bound.get(unit + ":" + cube(target));
wrap("activeTexture", (u) => { unit = u; });
wrap("bindTexture", (target, item) => bound.set(unit + ":" + target, item));
wrap("bindRenderbuffer", (_, item) => { renderbuffer = item; });
wrap("bindBuffer", (target, item) => buffers.set(target, item));
function levels(target, count, format, w, h, d = 1) {
  let sum = 0;
  for (let i = 0; i < count; i++) sum += Math.max(1, w >> i) * Math.max(1, h >> i) * (target === gl.TEXTURE_3D ? Math.max(1, d >> i) : d);
  return sum * (pixel.get(format) ?? 4) * (target === gl.TEXTURE_CUBE_MAP ? 6 : 1);
}
wrap("texStorage2D", (target, count, format, w, h) => sizes.set(texture(target), levels(target, count, format, w, h)));
wrap("texStorage3D", (target, count, format, w, h, d) => sizes.set(texture(target), levels(target, count, format, w, h, d)));
wrap("texImage2D", (target, level, format, ...rest) => {
  const [w, h] = rest.length > 3 ? rest : [rest[2].width, rest[2].height], item = texture(target);
  sizes.set(item, (level ? sizes.get(item) ?? 0 : 0) + levels(target, 1, format, w, h));
});
wrap("renderbufferStorageMultisample", (_, samples, format, w, h) => sizes.set(renderbuffer, Math.max(1, samples) * levels(0, 1, format, w, h)));
wrap("renderbufferStorage", (_, format, w, h) => sizes.set(renderbuffer, levels(0, 1, format, w, h)));
wrap("bufferData", (target, data) => sizes.set(buffers.get(target), typeof data === "number" ? data : data?.byteLength ?? 0));
for (const name of ["deleteTexture", "deleteRenderbuffer", "deleteBuffer"]) wrap(name, (item) => sizes.delete(item));

// Uploads while the view is steady, and how much of them repeats the last.
let uploads, last;
function hash(view) {
  let h = 2166136261;
  const n = view.byteLength >> 2, words = new Uint32Array(view.buffer.slice(view.byteOffset, view.byteOffset + n * 4));
  for (let i = 0; i < n; i++) h = Math.imul(h ^ words[i], 16777619);
  return h;
}
function upload(key, array, start = 0, count) {
  if (!uploads || !ArrayBuffer.isView(array)) return;
  const size = array.BYTES_PER_ELEMENT ?? 1, length = (count || array.length - start) * size;
  const now = hash(new Uint8Array(array.buffer, array.byteOffset + start * size, length)), slots = last.get(array) ?? new Map();
  last.set(array, slots);
  const same = slots.get(start + ":" + length) === now, item = uploads.get(array) ?? { bytes: 0, same: 0, times: 0, label: key };
  slots.set(start + ":" + length, now);
  item.bytes += length; item.times++;
  if (same) item.same += length;
  uploads.set(array, item);
}
wrap("bufferSubData", (target, _, array, start, count) => upload(target === gl.UNIFORM_BUFFER ? "uniforms" : "buffer", array, start, count));
wrap("texSubImage2D", (...a) => upload("texture", a[8], a[9] ?? 0));
wrap("texSubImage3D", (...a) => upload("texture", a[10], a[11] ?? 0));

const frame = () => new Promise(requestAnimationFrame);
// A turn of a hair keeps the scene from resting on its cached picture.
let side = 1;
export function stir() {
  side = -side;
  document.querySelector("#overlay").dispatchEvent(new WheelEvent("wheel", { altKey: true, deltaX: side, bubbles: true, cancelable: true }));
}
const textures = (material, found = new Set()) => {
  const look = (v) => {
    if (v?.isTexture) found.add(v);
    else if (v?.isWebGLRenderTarget) { found.add(v.texture); if (v.depthTexture) found.add(v.depthTexture); }
    else if (Array.isArray(v)) v.slice(0, 16).forEach(look);
  };
  for (const { value } of Object.values(material.uniforms ?? {})) look(value);
  for (const key of ["map", "alphaMap"]) look(material[key]);
  return found;
};

export async function measure({ renderer, scene, camera, sun, frames = 24 }) {
  const context = renderer.getContext(), rows = new Map(), drawn = new Set(), used = new Set();
  const row = (object) => {
    let r = rows.get(object);
    if (!r) rows.set(object, r = { files: sources.get(object) ?? [], name: object.name, calls: 0, main: 0, unseen: 0, sunCalls: 0, shadow: 0, mirror: 0, mirrorCalls: 0, post: 0, postCalls: 0, ms: 0, empty: 0 });
    return r;
  };
  let pass = "main", passes = {}, queries, timed = false, latest;
  // A sheet cut into pieces sends the first with three and the rest by itself,
  // right after that. Those belong to the same object.
  const several = context.getExtension("WEBGL_multi_draw"), pieces = several?.multiDrawElementsWEBGL;
  if (several) several.multiDrawElementsWEBGL = function (topology, counts, from, type, starts, first, n) {
    if (timed || !latest) return pieces.call(this, topology, counts, from, type, starts, first, n);
    let triangles = 0, query;
    for (let i = 0; i < n; i++) triangles += counts[from + i] / 3;
    if (queries && pass === "main") context.beginQuery(context.ANY_SAMPLES_PASSED, query = context.createQuery());
    pieces.call(this, topology, counts, from, type, starts, first, n);
    if (query) { context.endQuery(context.ANY_SAMPLES_PASSED); queries.push([query, latest, triangles]); }
    latest[pass === "main" ? "main" : pass === "shadow" ? "shadow" : pass === "mirror" ? "mirror" : "post"] += triangles;
  };
  const render = renderer.render, draw = renderer.renderBufferDirect;
  const kind = (root, lens) => {
    if (lens.layers.mask === 2) return "shadow";
    if (lens.isOrthographicCamera) return "post";
    if (root !== scene && root.parent !== scene) return "post";
    const target = renderer.getRenderTarget();
    if (lens.layers.mask !== camera.layers.mask || (target && target.width < 700 && innerWidth > 700)) return "mirror";
    if (lens !== camera && target && target.width === target.height) return "mirror";
    return "main";
  };
  renderer.render = function (root, lens) {
    const previous = pass;
    pass = kind(root, lens);
    passes[pass] = (passes[pass] ?? 0) + 1;
    try { return render.call(this, root, lens); } finally { pass = previous; }
  };
  renderer.renderBufferDirect = function (lens, root, geometry, material, object, group) {
    const r = latest = row(object), before = renderer.info.render.triangles;
    let query;
    if (queries && pass === "main") context.beginQuery(context.ANY_SAMPLES_PASSED, query = context.createQuery());
    const start = timed ? performance.now() : 0;
    draw.call(this, lens, root, geometry, material, object, group);
    if (timed) r.ms += performance.now() - start;
    if (query) context.endQuery(context.ANY_SAMPLES_PASSED);
    const triangles = renderer.info.render.triangles - before;
    drawn.add(object);
    used.add(renderer.properties.get(material).currentProgram?.id);
    if (timed) return;
    if (pass === "main") { r.calls++; r.main += triangles; if (!triangles && object.isMesh) r.empty++; }
    else if (pass === "shadow") { r.sunCalls++; r.shadow += triangles; }
    else if (pass === "mirror") { r.mirrorCalls++; r.mirror += triangles; }
    else { r.postCalls++; r.post += triangles; }
    if (query) queries.push([query, r, triangles]);
  };
  const reset = () => { for (const r of rows.values()) for (const key in r) if (typeof r[key] === "number") r[key] = 0; passes = {}; };
  // One whole frame, with the sun's view redrawn and the main pass queried.
  // The WebGPU adapter reports draws but has no WebGL occlusion queries.
  const occlusion = typeof context.createQuery === "function";
  let whole;
  for (let i = 0; i < 12; i++) {
    stir(); await frame(); reset(); queries = occlusion ? [] : null; sun?.(); await frame();
    const total = [...rows.values()].reduce((sum, r) => sum + r.main, 0);
    if (!whole || total > whole.total) {
      whole?.queries.forEach(([q]) => context.deleteQuery(q));
      whole = { total, queries: queries ?? [], passes, rows: new Map([...rows].map(([k, v]) => [k, { ...v }])), map: rows };
    } else queries?.forEach(([q]) => context.deleteQuery(q));
    queries = null;
  }
  queries = null;
  await frame(); await frame(); await frame();
  for (const [query, r, triangles] of whole.queries) {
    if (!context.getQueryParameter(query, context.QUERY_RESULT)) {
      const object = [...rows].find(([, value]) => value === r)[0];
      whole.rows.get(object).unseen += triangles;
      whole.rows.get(object).hidden = (whole.rows.get(object).hidden ?? 0) + 1;
    }
    context.deleteQuery(query);
  }
  // The sun and the mirrors are not redrawn in every frame.
  for (let i = 0; i < 10; i++) { reset(); stir(); await frame(); for (const [o, r] of rows) {
    const kept = whole.rows.get(o) ?? { ...r }; whole.rows.set(o, kept);
    for (const key of ["shadow", "sunCalls", "mirror", "mirrorCalls"]) kept[key] = Math.max(kept[key], r[key]);
  } }
  reset(); timed = true;
  for (let i = 0; i < frames; i++) { stir(); await frame(); }
  timed = false;
  for (const [o, r] of rows) (whole.rows.get(o) ?? {}).ms = r.ms / frames;
  renderer.render = render; renderer.renderBufferDirect = draw;
  if (several) several.multiDrawElementsWEBGL = pieces;

  uploads = new Map(); last = new Map();
  stir(); await frame();
  uploads.clear();
  for (let i = 0; i < frames; i++) { stir(); await frame(); }
  const sent = uploads; uploads = undefined;

  // Memory belongs to whatever refers to it. Several owners share it.
  const owners = new Map(), arrays = new Map(), claimed = new Set();
  const own = (item, object) => { if (!item) return; let set = owners.get(item); if (!set) owners.set(item, set = new Set()); set.add(object); };
  const roots = new Set([scene, ...drawn]);
  const visit = (object) => {
    const { geometry, material } = object;
    for (const a of [...Object.values(geometry?.attributes ?? {}), geometry?.index, object.instanceMatrix, object.instanceColor].filter(Boolean)) {
      const data = a.data ?? a;
      own(data.array, object); arrays.set(data.array, data.array?.byteLength ?? 0);
    }
    for (const m of [material].flat().filter(Boolean)) for (const t of textures(m)) {
      const held = renderer.properties.get(t).__webglTexture;
      if (held) own(held, object);
      if (t.image?.data) own(t.image.data, object);
    }
  };
  for (const root of roots) root.traverse(visit);
  const objects = [], index = new Map(), ref = (o) => {
    if (!index.has(o)) { index.set(o, objects.length); objects.push({ files: sources.get(o) ?? [], name: o.name, ...(whole.rows.get(o) ?? {}), culled: o.frustumCulled, instances: o.count }); }
    return index.get(o);
  };
  for (const o of whole.rows.keys()) ref(o);
  const memory = [];
  for (const [item, set] of owners) {
    const size = arrays.has(item) ? arrays.get(item) : sizes.get(item);
    if (size && !claimed.has(item)) memory.push({ kind: arrays.has(item) ? "buffer" : "texture", size, owners: [...set].slice(0, 40).map(ref) });
    claimed.add(item);
  }
  const total = { texture: 0, buffer: 0, target: 0 };
  for (const [item, size] of sizes) total[item instanceof WebGLTexture ? "texture" : item instanceof WebGLBuffer ? "buffer" : "target"] += size;
  const programs = renderer.info.programs, idle = [];
  const names = new Map();
  scene.traverse((o) => { for (const m of [o.material].flat().filter(Boolean)) { const p = renderer.properties.get(m).currentProgram; if (p) names.set(p.id, sources.get(o)?.[0]); } });
  for (const p of programs) if (!used.has(p.id)) idle.push(names.get(p.id) ?? "?");
  return { objects, memory, total, occlusion, passes: whole.passes, programs: { count: programs.length, idle },
    uploads: [...sent].map(([array, u]) => ({ ...u, bytes: u.bytes / frames, same: u.same / frames, times: u.times / frames, owners: [...(owners.get(array) ?? [])].slice(0, 8).map(ref) })) };
}
// Give the CPU and allocation profiles a known number of frames.
export async function run(frames) {
  const start = performance.now();
  for (let i = 0; i < frames; i++) { stir(); await frame(); }
  return performance.now() - start;
}
globalThis.__cost = { measure, run };
globalThis.__sources = sources;
