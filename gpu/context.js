// A WebGL2 context that draws with WebGPU. See interface.js for the plan.
import { openAhead } from "./ahead.js";
import { initialBytes } from "./stream-prefix.js";
import { backlog } from "./backlog.js";
import { compare, formatOf, makeTextures } from "./textures.js";
import { bytesOf, makeVertices, vertexBindings, widen } from "./vertices.js";
import { makeSmall } from "./small.js";
import { makeClock } from "./clock.js";
import { lasting } from "./ranges.js";
import { openCard, NoWebGPU } from "./card.js";
import { wordsNow, wordsThere, wordsFor, wordsAt, shippedRecipes, lateRecipes } from "./words.js";
import { keyOf } from "./word-table.js";

export { NoWebGPU };
const constants = {}, names = globalThis.WebGL2RenderingContext ?? {};
for (const name in names) if (typeof names[name] === "number") constants[name] = names[name];
const factor = { 0: "zero", 1: "one", 0x0300: "src", 0x0301: "one-minus-src", 0x0302: "src-alpha", 0x0303: "one-minus-src-alpha", 0x0304: "dst-alpha", 0x0305: "one-minus-dst-alpha", 0x0306: "dst", 0x0307: "one-minus-dst", 0x0308: "src-alpha-saturated", 0x8001: "constant", 0x8002: "one-minus-constant" };
const operation = { 0x8006: "add", 0x800a: "subtract", 0x800b: "reverse-subtract", 0x8007: "min", 0x8008: "max" };
const topology = { 0: "triangle-strip", 1: "line-list", 3: "line-strip", 4: "triangle-list", 5: "triangle-strip" };
const types = { float: 0x1406, vec2: 0x8b50, vec3: 0x8b51, vec4: 0x8b52, int: 0x1404, ivec2: 0x8b53, ivec3: 0x8b54, ivec4: 0x8b55, uint: 0x1405, uvec2: 0x8dc6, uvec3: 0x8dc7, uvec4: 0x8dc8, bool: 0x8b56, bvec2: 0x8b57, mat2: 0x8b5a, mat3: 0x8b5b, mat4: 0x8b5c, sampler2D: 0x8b5e, sampler3D: 0x8b5f, samplerCube: 0x8b60, sampler2DShadow: 0x8b62, sampler2DArray: 0x8dc1, sampler2DArrayShadow: 0x8dc4, isampler2D: 0x8dca, usampler2D: 0x8dd2 };
const numbers = { float: 1, int: 1, uint: 1, bool: 1, vec2: 2, ivec2: 2, uvec2: 2, bvec2: 2, vec3: 3, ivec3: 3, uvec3: 3, vec4: 4, ivec4: 4, uvec4: 4, mat2: 4, mat3: 9, mat4: 16 };
const samplerTarget = (type) => /Cube/.test(type) ? 0x8513 : /Array/.test(type) ? 0x8c1a : /3D/.test(type) ? 0x806f : 0x0de1;
const viewDimension = { 0x0de1: "2d", 0x8c1a: "2d-array", 0x806f: "3d", 0x8513: "cube" };
const texels = { r8unorm: 1, rg8unorm: 2, rgba8unorm: 4, "rgba8unorm-srgb": 4, r16float: 2, rg16float: 4, rgba16float: 8, r32float: 4, rg32float: 8, rgba32float: 16, depth32float: 4, depth16unorm: 2, rg11b10ufloat: 4 };
const bytesIn = (format) => { const [, bits, n] = format.match(/(\d+)(?:x(\d))?$/); return bits / 8 * (n ?? 1); };
// Safari up to WebKit 625 builds a pipeline to its end in the one queue that our pictures wait
// in too, "Async" or not (Device::createRenderPipelineAsync in WebKit's release branches).
// Several at once are then only several without a picture in between.
const oneLane = globalThis.HSL_ONE_LANE ?? (/AppleWebKit/.test(globalThis.navigator?.userAgent) && !/Chrom/.test(navigator.userAgent));
const lanes = globalThis.HSL_AHEAD ?? (oneLane ? 2 : 0); // workers that build ahead, see ahead.js
const atOnce = globalThis.HSL_AT_ONCE ?? (oneLane ? 1 : 3); // pipelines that are built at the same time
const wish = ["float32-filterable", "rg11b10ufloat-renderable", "timestamp-query", "texture-compression-astc", "texture-compression-bc"], chunk = 1 << 18;

export async function openContext(canvas, { alpha = false } = {}) {
  const card = await openCard({ wish }), surface = canvas.getContext("webgpu");
  if (!surface) throw new NoWebGPU("The canvas has another context");
  const gl = Object.assign(Object.create(constants), { canvas });
  Object.defineProperties(gl, { drawingBufferWidth: { get: () => canvas.width }, drawingBufferHeight: { get: () => canvas.height } });
  // Every pipeline that a tour of the city needed is asked for now, beside all else.
  const start = (card) => { build(gl, surface, card, alpha); prepareFirst(gl, shippedRecipes(), lateRecipes()); };
  gl.adopt = (device) => {
    const { calm, quiet } = gl;
    start({ adapter: card.adapter, device });
    // A replacement card after the opening gets no second title handoff.
    if (calm) gl.opening.then(() => {
      if (gl.device === device) gl.leaveOpening(quiet);
    });
  };
  start(card);
  globalThis.HSL_GL = gl; // for the tools
  return gl;
}

// All are asked for at once. The title waits for `opening`: what the first minute draws.
// Those of dusk follow whenever somebody needs the first of them.
export function prepareFirst(gl, list, late) {
  const some = (wanted) => list.then((recipes) => gl.prepare(recipes.filter(({ group }) => !group === wanted), !wanted)).catch((error) => gl.fault("Preparing: " + error.message));
  gl.opening = some(true);
  gl.prepared = Promise.all([gl.opening, some(false)]);
  late?.then((recipes) => gl.prepare(recipes, true)).catch((error) => gl.fault("Preparing dusk: " + error.message));
}

// Gives gl all its methods, for one device. Again with the next one when it was lost.
function build(gl, surface, { adapter, device }, alpha) {
  const { canvas } = gl, canvasFormat = navigator.gpu.getPreferredCanvasFormat();
  surface.configure({ device, format: canvasFormat, alphaMode: alpha ? "premultiplied" : "opaque" });
  const faults = [], counts = { passes: 0, draws: 0, triangles: 0, pipelines: 0, calls: 0, uploads: 0, bytes: 0, translated: 0, submits: 0, groups: 0 };
  let encoder = null, garbage = [], scheduled = false, waiting = 0, drawn = false, lost = false, whole = [], news = true;
  const settle = () => { if (!--waiting) { const w = whole; whole = []; for (const done of w) done(); } };
  Object.assign(gl, {
    device, card: adapter.info, faults, counts, epoch: 0,
    missing: 0, // draws left out in the last picture, or in this one so far
    skipped: 0, // the same since the start
    patient: false, // see `known`
    unready: Error("This program has no words yet"),
    built: [], // for the report, each pipeline: when it was begun, how many ms, whether a picture missed it
    fault(text) { if (faults.length < 200) faults.push(text); if (faults.length < 20) console.error("WebGPU: " + text); },
    // Goes at the end of this task, also when nothing is drawn: under the flat map, in a
    // hidden tab. It used to stay on the card until the next picture.
    later: (o) => { garbage.push(o); schedule(); },
    whole: () => waiting ? new Promise((done) => whole.push(done)) : Promise.resolve(),
    lost: device.lost.then((why) => { lost = true; return why; }),
  });
  Object.defineProperty(gl, "waiting", { configurable: true, get: () => waiting });
  device.addEventListener("uncapturederror", ({ error }) => gl.fault(error.message));

  const command = () => { schedule(); return encoder ??= device.createCommandEncoder(); };
  gl.encoder = () => { end(); return command(); };
  const clock = makeClock(device);
  gl.clock = clock.run; gl.cardTime = clock.read; gl.cardTimes = clock.take;
  // For the tour of ?report=parts: draws: 2 leaves out every second one, uploads: true every
  // write into a buffer that is there already.
  gl.without = {};
  // Only WebKit checks index ranges on the card. Off until a phone has shown a gain in the tour.
  gl.lasting = false; gl.checksRanges = oneLane;
  const small = gl.small = makeSmall(device, command), textures = makeTextures(gl), vertices = makeVertices(gl);
  const line = backlog();
  gl.behind = line.behind;
  function schedule() { if (!scheduled) { scheduled = true; queueMicrotask(finish); } }
  // The end of the task: what was drawn goes to the screen.
  function finish() {
    if (lost) return;
    scheduled = true;
    end();
    const shown = drawn && screen.gpu;
    if (shown) { small.copy({ from: textures.all(screen), to: surface.getCurrentTexture().createView(), format: canvasFormat, flip: true }); drawn = false; }
    submit();
    if (shown) line.sent(device.queue.onSubmittedWorkDone());
    scheduled = false; news = true;
  }
  function submit() {
    end();
    for (let i = 0; i <= ring; i++) if (chunks[i]?.at) { counts.bytes += chunks[i].at; device.queue.writeBuffer(chunks[i].gpu, 0, chunks[i].bytes, 0, chunks[i].at); chunks[i].at = 0; }
    ring = 0;
    if (encoder) { device.queue.submit([encoder.finish()]); clock.sent(); encoder = null; counts.submits++; }
    gl.epoch++;
    for (const o of garbage) o.destroy();
    garbage = [];
  }
  gl.submit = submit;
  gl.flush = gl.finish = finish;

  // ---------- uniforms: every draw has its own piece of one long buffer ----------
  const chunks = [];
  let ring = 0;
  function room(size) {
    const need = Math.ceil(size / 256) * 256;
    if (chunks[ring] && chunks[ring].at + need > chunk) ring++;
    const c = chunks[ring] ??= { gpu: device.createBuffer({ size: chunk, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }), bytes: new Uint8Array(chunk), at: 0, id: ring }, at = c.at;
    c.at += need;
    return { c, at };
  }

  // ---------- buffers ----------
  const { VERTEX, INDEX, STORAGE, COPY_DST, COPY_SRC, MAP_READ } = GPUBufferUsage, bound = {};
  const newBuffer = (size) => device.createBuffer({ size: Math.max(4, Math.ceil(size / 4) * 4), usage: VERTEX | INDEX | STORAGE | COPY_DST | COPY_SRC });
  const bufferAt = (target) => target === 0x8893 ? state.vao.index : bound[target];
  const bytes = (data, from, size) => new Uint8Array(data.buffer ?? data, (data.byteOffset ?? 0) + from, size);
  function put(gpu, at, from) {
    counts.uploads++;
    const even = from.length & ~3;
    counts.bytes += from.length;
    if (even) device.queue.writeBuffer(gpu, at, from, 0, even);
    if (even < from.length) { const last = new Uint8Array(4); last.set(from.subarray(even)); device.queue.writeBuffer(gpu, at + even, last); }
  }
  gl.createBuffer = () => ({ gpu: null, size: 0, version: 0, used: -1 });
  gl.bindBuffer = (target, b) => { if (target === 0x8893) state.vao.index = b; else bound[target] = b; };
  gl.bindBufferBase = gl.bindBufferRange = (target, _, b) => { bound[target] = b; };
  gl.deleteBuffer = (b) => { if (b?.gpu || b?.kept) { if (b.gpu) gl.later(b.gpu); vertices.forget(b); b.gpu = null; b.version++; } };
  gl.isBuffer = (b) => !!(b?.gpu || b?.kept);
  gl.bufferData = (target, data, usage, from = 0, length = 0) => {
    const b = bufferAt(target), unit = data.BYTES_PER_ELEMENT ?? 1, size = typeof data === "number" ? data : length ? length * unit : data.byteLength - from * unit;
    if (target === 0x88eb) { b.size = size; return; }
    const written = !b.gpu && usage === 0x88e8 && !from && !length && ArrayBuffer.isView(data)
      ? initialBytes(data) : size;
    vertices.forget(b);
    if (!b.gpu || b.size !== size || b.used === gl.epoch) { if (b.gpu) gl.later(b.gpu); b.gpu = newBuffer(size); b.size = size; b.used = -1; }
    b.version++;
    if (typeof data !== "number" && written) put(b.gpu, 0, bytes(data, from * unit, written));
  };
  gl.bufferSubData = (target, at, data, from = 0, length = 0) => {
    const b = bufferAt(target), unit = data.BYTES_PER_ELEMENT ?? 1;
    let begin = from * unit, size = length ? length * unit : data.byteLength - begin;
    if (!size || gl.without.uploads && b.version > 1) return;
    // Whole words only. The neighbours stand in the same array.
    const before = at & 3, after = -(at + size) & 3;
    if (before) { if (begin < before) return gl.fault("A write that starts inside a word"); begin -= before; at -= before; size += before; }
    if (after && at + size < b.size) { if (begin + size + after > data.byteLength) return gl.fault("A write that ends inside a word"); size += after; }
    if (b.used === gl.epoch) submit(); // earlier draws still show the old numbers
    vertices.whole(b).version++;
    put(b.gpu, at, bytes(data, begin, size));
  };
  gl.getBufferSubData = (target, at, to) => {
    const { read } = bufferAt(target);
    if (!read) throw Error("Nothing has been read into this buffer yet");
    bytes(to, 0, to.byteLength).set(read.subarray(at, at + to.byteLength));
  };

  // ---------- vertex arrays ----------
  const newVao = () => ({ slots: [], index: null, version: 0, plans: new Map() }), plainVao = newVao();
  const slot = (i) => { const v = state.vao; v.version++; return v.slots[i] ??= { on: false, value: [0, 0, 0, 1], divisor: 0 }; };
  const value = (i, x, y, z, w) => { const v = state.vao.slots[i]?.value ?? [0, 0, 0, 1]; if (v[0] !== x || v[1] !== y || v[2] !== z || v[3] !== w) slot(i).value = [x, y, z, w]; };
  gl.createVertexArray = newVao;
  gl.bindVertexArray = (v) => { state.vao = v ?? plainVao; };
  gl.deleteVertexArray = (v) => { if (v) { for (const p of v.plans.values()) p.joined.forEach(vertices.drop); v.plans.clear(); } };
  gl.enableVertexAttribArray = (i) => { if (!state.vao.slots[i]?.on) slot(i).on = true; };
  gl.disableVertexAttribArray = (i) => { if (state.vao.slots[i]?.on) slot(i).on = false; };
  gl.vertexAttribDivisor = (i, n) => { if ((state.vao.slots[i]?.divisor ?? 0) !== n) slot(i).divisor = n; };
  const point = (i, size, type, normalized, stride, offset, integer) => {
    const a = state.vao.slots[i], buffer = bound[0x8892];
    if (a && a.buffer === buffer && a.size === size && a.type === type && a.normalized === normalized && a.stride === stride && a.offset === offset && a.integer === integer) return;
    Object.assign(slot(i), { size, type, normalized, stride, offset, integer, buffer });
  };
  gl.vertexAttribPointer = (i, size, type, normalized, stride, offset) => point(i, size, type, !!normalized, stride, offset, false);
  gl.vertexAttribIPointer = (i, size, type, stride, offset) => point(i, size, type, false, stride, offset, true);
  gl.vertexAttrib1fv = (i, v) => value(i, v[0], 0, 0, 1);
  gl.vertexAttrib2fv = (i, v) => value(i, v[0], v[1], 0, 1);
  gl.vertexAttrib3fv = (i, v) => value(i, v[0], v[1], v[2], 1);
  gl.vertexAttrib4fv = (i, v) => value(i, v[0], v[1], v[2], v[3]);
  gl.vertexAttrib4f = value;

  // ---------- textures ----------
  const units = Array.from({ length: 64 }, () => ({}));
  const unpack = { flip: false, premultiply: false, align: 4, row: 0, image: 0, pixels: 0, rows: 0, images: 0 };
  const unpackNames = { 0x9240: "flip", 0x9241: "premultiply", 0x0cf5: "align", 0x0cf2: "row", 0x806e: "image", 0x0cf4: "pixels", 0x0cf3: "rows", 0x806d: "images" };
  let unit = 0;
  const isFace = (target) => target >= 0x8515 && target <= 0x851a, kindOf = (target) => isFace(target) ? 0x8513 : target, here = (target) => units[unit][kindOf(target)], faceOf = (target) => isFace(target) ? target - 0x8515 : 0;
  const before = (t) => { counts.uploads++; if (t.used === gl.epoch) submit(); }; // earlier draws still show the old picture
  const pictureSize = (s) => [s.videoWidth ?? s.displayWidth ?? s.naturalWidth ?? s.width, s.videoHeight ?? s.displayHeight ?? s.naturalHeight ?? s.height];
  gl.createTexture = textures.create;
  gl.deleteTexture = (t) => { if (t?.gpu) { gl.later(t.gpu); t.gpu = null; } };
  gl.isTexture = (t) => !!t?.gpu;
  gl.activeTexture = (n) => { unit = n - 0x84c0; };
  gl.bindTexture = (target, t) => { units[unit][target] = t; };
  gl.texParameteri = gl.texParameterf = (target, name, v) => { const t = here(target); if (t && t.params[name] !== v) { t.params[name] = v; t.sampler = null; } };
  gl.getTexParameter = (target, name) => here(target)?.params[name];
  gl.pixelStorei = (name, v) => { const key = unpackNames[name]; if (key) unpack[key] = typeof unpack[key] === "boolean" ? !!v : v; };
  gl.texStorage2D = (target, levels, format, w, h) => { textures.allocate(here(target), target, format, w, h, 1, levels); };
  gl.texStorage3D = (target, levels, format, w, h, d) => { textures.allocate(here(target), target, format, w, h, d, levels); };
  function fill(t, level, x, y, z, w, h, d, format, type, data, from) {
    if (!data || !t.gpu) return;
    before(t); textures.touch(t, z, d);
    if (ArrayBuffer.isView(data)) textures.write(t, level, x, y, z, w, h, d, format, type, from ? data.subarray(from) : data, unpack); else textures.draw(t, level, x, y, z, w, h, data, unpack);
  }
  gl.texImage2D = (target, level, internal, ...a) => {
    const t = here(target), source = a.length < 5 ? a[2] : null, [w, h] = source ? pictureSize(source) : a, shift = 2 ** level;
    if (!t.gpu || t.internal !== internal || level === 0 && (t.w !== w || t.h !== h)) textures.allocate(t, kindOf(target), internal, w * shift, h * shift, 1, level ? textures.most(w * shift, h * shift) : 1);
    else if (level >= t.levels) return gl.fault("A level more than the texture has");
    if (source) fill(t, level, 0, 0, faceOf(target), w, h, 1, a[0], a[1], source); else fill(t, level, 0, 0, faceOf(target), w, h, 1, a[3], a[4], a[5]);
  };
  gl.texImage3D = (target, level, internal, w, h, d, border, format, type, data) => {
    const t = here(target);
    if (!t.gpu || t.internal !== internal || t.w !== w || t.h !== h || t.d !== d) textures.allocate(t, target, internal, w, h, d, 1);
    fill(t, level, 0, 0, 0, w, h, d, format, type, data);
  };
  gl.texSubImage2D = (target, level, x, y, ...a) => {
    if (a.length === 3) { const [w, h] = pictureSize(a[2]); fill(here(target), level, x, y, faceOf(target), w, h, 1, a[0], a[1], a[2]); } else fill(here(target), level, x, y, faceOf(target), a[0], a[1], 1, a[2], a[3], a[4], a[5]);
  };
  gl.texSubImage3D = (target, level, x, y, z, w, h, d, format, type, data, from) => fill(here(target), level, x, y, z, w, h, d, format, type, data, from);
  gl.generateMipmap = (target) => { const t = here(target); if (!t.gpu) return; end(); textures.mipmap(t); t.used = gl.epoch; };
  function copyTo(target, level, x, y, z, sx, sy, w, h) {
    const t = here(target), from = imageOf(state.read, 0x8ce0);
    end(); t.used = from.object.used = gl.epoch; textures.touch(t, z);
    command().copyTextureToTexture({ texture: from.texture, mipLevel: from.level, origin: [sx, sy, from.layer] }, { texture: t.gpu, mipLevel: level, origin: [x, y, z] }, [w, h]);
  }
  gl.copyTexSubImage2D = (target, level, x, y, sx, sy, w, h) => copyTo(target, level, x, y, faceOf(target), sx, sy, w, h);
  gl.copyTexSubImage3D = copyTo;
  // For gpu/compute.js: a texture that a compute pass writes and every shader reads, a
  // view of any texture for one pass, and numbers for one pass from the long buffer.
  gl.workTexture = (internal, w, h, d = 1, target = 0x0de1) => {
    const t = textures.create();
    Object.assign(t.params, { 0x2801: 0x2601, 0x2802: 0x812f, 0x2803: 0x812f, 0x8072: 0x812f });
    return textures.allocate(t, target, internal, w, h, d, 1, true);
  };
  gl.swapFor = (t, format) => { end(); return textures.swapFor(t, format); };
  gl.viewOf = (t) => { t.used = gl.epoch; return textures.all(t); };
  gl.numbers = (values) => {
    const { c, at } = room(values.byteLength);
    c.bytes.set(bytes(values, 0, values.byteLength), at);
    schedule();
    return { buffer: c.gpu, offset: at, size: values.byteLength };
  };
  // Shown where a texture is bound that has no picture yet.
  const blanks = new Map();
  function blank(type) {
    if (blanks.has(type)) return blanks.get(type);
    const t = textures.create(), target = samplerTarget(type), layers = target === 0x8513 ? 6 : 1;
    textures.allocate(t, target, type.endsWith("Shadow") ? 0x81a6 : type[0] === "u" ? 0x8d7c : type[0] === "i" ? 0x8d8e : 0x8058, 1, 1, layers, 1);
    if (!type.endsWith("Shadow")) device.queue.writeTexture({ texture: t.gpu }, new Uint8Array(4 * layers).map((_, i) => i % 4 === 3 ? 255 : 0), { bytesPerRow: 4, rowsPerImage: 1 }, [1, 1, layers]);
    blanks.set(type, t);
    return t;
  }

  // ---------- targets ----------
  const screen = textures.create(), screenDepth = textures.create();
  // The canvas gets a depth with the first draw that tests one. The last pass of the
  // picture does not, and would clear and store 20 MB for nothing each time.
  let deep = false;
  let renderbuffer = null;
  gl.createRenderbuffer = () => ({ gpu: null, live: false, used: -1 });
  gl.bindRenderbuffer = (_, r) => { renderbuffer = r; };
  gl.deleteRenderbuffer = (r) => { if (r?.gpu) { gl.later(r.gpu); r.gpu = null; } };
  // Four samples that are joined at the end of their pass never need memory on a card that
  // draws in tiles. They begin like that where the browser knows of it.
  const brief = GPUTextureUsage.TRANSIENT_ATTACHMENT;
  function furnish(r, passing) {
    const { format, samples, w, h } = r.image, { RENDER_ATTACHMENT, TEXTURE_BINDING, COPY_SRC, COPY_DST } = GPUTextureUsage;
    r.passing = !!passing;
    r.gpu = device.createTexture({ size: [w, h], format, sampleCount: samples, usage: RENDER_ATTACHMENT | (passing || TEXTURE_BINDING | (samples > 1 ? 0 : COPY_SRC | COPY_DST)) });
    Object.assign(r.image, { texture: r.gpu, view: r.gpu.createView() });
  }
  // What has to outlast its pass, or is read, gets memory after all and keeps it. A pass is
  // sent as a whole when it ends, so nothing has been drawn into it yet.
  function settled(image) {
    const r = image.object, { gpu } = r;
    if (!r.passing) return image;
    if (gpu) gl.later(gpu);
    furnish(r, false);
    // Deleted before its last pass was sent, as with every change of the picture's size.
    if (!gpu) { gl.later(r.gpu); r.gpu = null; }
    return image;
  }
  gl.renderbufferStorageMultisample = (_, samples, internal, w, h) => {
    const r = renderbuffer, { format } = formatOf(internal);
    if (r.gpu) gl.later(r.gpu);
    r.samples = samples > 1 ? 4 : 1; r.live = false;
    r.image = { object: r, format, samples: r.samples, w, h, level: 0, layer: 0 };
    furnish(r, r.samples > 1 && brief);
  };
  gl.renderbufferStorage = (target, internal, w, h) => gl.renderbufferStorageMultisample(target, 0, internal, w, h);
  gl.createFramebuffer = () => ({ parts: new Map(), version: 0, draws: [0x8ce0], reading: 0x8ce0 });
  gl.deleteFramebuffer = () => {};
  gl.bindFramebuffer = (target, f) => { if (target !== 0x8ca8) state.draw = f; if (target !== 0x8ca9) state.read = f; };
  const attach = (target, place, part) => { const f = target === 0x8ca8 ? state.read : state.draw; if (part?.t && f === state.draw) { part.t.drawn = true; part.t.changed = null; } if (part) f.parts.set(place, part); else f.parts.delete(place); f.version++; };
  gl.framebufferTexture2D = (target, place, face, t, level) => attach(target, place, t && { t, level, layer: faceOf(face) });
  gl.framebufferTextureLayer = (target, place, t, level, layer) => attach(target, place, t && { t, level, layer });
  gl.framebufferRenderbuffer = (target, place, _, r) => attach(target, place, r && { r });
  gl.checkFramebufferStatus = () => 0x8cd5;
  gl.drawBuffers = (list) => { if (state.draw) { state.draw.draws = [...list]; state.draw.version++; } };
  gl.readBuffer = (place) => { if (state.read) state.read.reading = place; };
  function imageOf(f, place) {
    if (!f) {
      if (place === 0x8d00) {
        if (!deep) return null;
        const { w, h } = imageOf(null, 0x8ce0), t = screenDepth;
        if (!t.gpu || t.w !== w || t.h !== h) { textures.allocate(t, 0x0de1, 0x81a6, w, h, 1, 1); t.image = { object: t, texture: t.gpu, view: textures.part(t), format: t.format, samples: 1, w, h, level: 0, layer: 0 }; }
        return t.image;
      }
      if (place !== 0x8ce0) return null;
      if (!screen.gpu || screen.w !== canvas.width || screen.h !== canvas.height) { textures.allocate(screen, 0x0de1, 0x8058, Math.max(1, canvas.width), Math.max(1, canvas.height), 1, 1); screen.image = { object: screen, texture: screen.gpu, view: textures.part(screen), format: screen.format, samples: 1, w: screen.w, h: screen.h, level: 0, layer: 0 }; }
      return screen.image;
    }
    const p = f.parts.get(place);
    if (!p) return null;
    if (p.r) return p.r.gpu ? p.r.image : null;
    const { t, level, layer } = p;
    if (!t.gpu) return null;
    if (p.image?.texture !== t.gpu) p.image = { object: t, texture: t.gpu, view: textures.part(t, level, layer), format: t.format, samples: 1, w: Math.max(1, t.w >> level), h: Math.max(1, t.h >> level), level, layer };
    return p.image;
  }
  const depthOf = (f) => imageOf(f, 0x8d00) ?? imageOf(f, 0x821a);

  // ---------- passes: a list of draws, given to the card when the target changes ----------
  let pass = null;
  const targetNames = new Map(), dynamic = new Uint32Array(1);
  function open() {
    const f = state.draw;
    if (pass && pass.f === f && !pass.closed && (f ? pass.version === f.version : pass.colours[0].image === imageOf(null, 0x8ce0))) return pass;
    end(); schedule();
    const colours = f ? f.draws.map((p) => p ? imageOf(f, p) : null) : [imageOf(null, 0x8ce0)], depth = depthOf(f), first = colours.find(Boolean) ?? depth;
    if (!first) return null;
    const formats = colours.map((c) => c?.format), name = formats.join() + "|" + depth?.format + "|" + first.samples, part = (image) => image && { image, clear: null, resolve: null, discard: false };
    if (!targetNames.has(name)) targetNames.set(name, targetNames.size + 1);
    pass = { f, version: f?.version, closed: false, w: first.w, h: first.h, samples: first.samples, target: targetNames.get(name), draws: [], colours: colours.map(part), depth: part(depth), formats, depthFormat: depth?.format };
    for (const c of [...pass.colours, pass.depth]) if (c) c.image.object.used = gl.epoch;
    if (!f) drawn = true;
    if (news) { news = false; gl.missing = 0; }
    return pass;
  }
  function end() {
    if (!pass) return;
    const p = pass, all = [...p.colours, p.depth].filter(Boolean);
    pass = null;
    if (!p.draws.length && !all.some((c) => c.clear !== null || c.resolve)) return;
    counts.passes++;
    gl.passed?.(p);
    // Four samples are over once their colour was joined. Three never says so for the depth, and
    // a card with tiles would write all of it out. Only the pass that reads it needs it.
    if (p.closed && p.samples > 1 && p.depth && !p.depth.resolve) p.depth.discard = true;
    for (const c of all) if (c === p.depth ? !c.discard || c.resolve : !c.discard && !c.resolve) settled(c.image);
    const load = (c) => c.clear !== null || c.image.object.live === false ? "clear" : "load";
    // ?report draws the city twice to see whether the card then takes twice as long.
    for (let times = p.again ?? 1; times > 0; times--) {
    const e = command().beginRenderPass({
      ...clock.times(p),
      colorAttachments: p.colours.map((c) => c && { view: c.image.view, loadOp: load(c), clearValue: c.clear ?? [0, 0, 0, 0], storeOp: c.discard || c.resolve ? "discard" : "store", ...(c.resolve ? { resolveTarget: c.resolve.view } : {}) }),
      ...(p.depth ? { depthStencilAttachment: { view: p.depth.image.view, depthLoadOp: load(p.depth), depthClearValue: p.depth.clear ?? 1, depthStoreOp: p.depth.discard && !p.depth.resolve ? "discard" : "store", ...(p.depthFormat.endsWith("stencil8") ? { stencilLoadOp: "clear", stencilStoreOp: "discard" } : {}) } } : {}),
    });
    let pipeline, group, offset, index, view, cut = null;
    const buffers = [], places = [];
    for (const d of p.draws) {
      if (d.view !== view) { view = d.view; e.setViewport(view[0], view[1], view[2], view[3], 0, 1); }
      if (d.cut !== cut) { cut = d.cut; if (cut) e.setScissorRect(cut[0], cut[1], cut[2], cut[3]); else e.setScissorRect(0, 0, p.w, p.h); }
      if (d.pipeline !== pipeline) e.setPipeline(pipeline = d.pipeline);
      if (d.group !== group || d.offset !== offset) { group = d.group; dynamic[0] = offset = d.offset; e.setBindGroup(0, group, dynamic, 0, 1); }
      if (d.blend) e.setBlendConstant(d.blend);
      for (let i = 0; i < d.buffers.length; i += 2) if (buffers[i] !== d.buffers[i] || places[i] !== d.buffers[i + 1]) { buffers[i] = d.buffers[i]; places[i] = d.buffers[i + 1]; e.setVertexBuffer(i >> 1, buffers[i], places[i]); }
      const { ranges } = d;
      if (d.index) {
        if (d.index !== index) e.setIndexBuffer(index = d.index, d.wide);
        if (d.some) for (let i = 0; i < d.some.length; i += 2) { counts.calls++; e.drawIndexed(ranges[1], d.some[i + 1], ranges[0], 0, d.some[i]); }
        else for (let i = 0; i < ranges.length; i += 2) if (ranges[i + 1]) { counts.calls++; e.drawIndexed(ranges[i + 1], d.instances, ranges[i]); }
      } else for (let i = 0; i < ranges.length; i += 2) if (ranges[i + 1]) { counts.calls++; if (d.points) e.draw(4, ranges[i + 1], 0, ranges[i]); else e.draw(ranges[i + 1], d.instances, ranges[i]); }
    }
    e.end();
    }
    // Nobody needs the four samples again after they were joined.
    for (const c of all) c.image.object.live = !c.discard && !c.resolve;
    if (p.depth?.resolve) small.depth({ from: p.depth.image.view, to: p.depth.resolve.view, format: p.depth.resolve.format, samples: p.samples });
  }
  gl.clear = (mask) => {
    const p = open();
    if (!p) return;
    const colour = !!(mask & 0x4000) && p.colours.some(Boolean) && state.mask > 0, depth = !!(mask & 0x0100) && !!p.depth && state.write, box = cutNow(p);
    if (!colour && !depth || box && (!box[2] || !box[3])) return;
    if (!box && !p.draws.length && (!colour || state.mask === 15)) {
      if (colour) for (const c of p.colours) if (c) c.clear = [...state.clearColour];
      if (depth) p.depth.clear = state.clearDepth;
      return;
    }
    const { c, at } = room(32), f = new Float32Array(c.bytes.buffer, at, 8);
    f.set(state.clearColour); f[4] = state.clearDepth;
    c.wipe ??= device.createBindGroup({ layout: small.wipeLayout, entries: [{ binding: 0, resource: { buffer: c.gpu, size: 32 } }] });
    p.draws.push({ pipeline: small.wipe({ formats: p.formats, depthFormat: p.depthFormat, samples: p.samples, mask: state.mask, colour, depth }), group: c.wipe, offset: at, view: [0, 0, p.w, p.h], cut: box, buffers: [], ranges: [0, 3], instances: 1 });
  };
  gl.clearBufferfv = (what, _, v) => { const { clearColour, clearDepth } = state; if (what === 0x1801) state.clearDepth = v[0]; else state.clearColour = [...v]; gl.clear(what === 0x1801 ? 0x0100 : 0x4000); Object.assign(state, { clearColour, clearDepth }); };
  gl.clearBufferiv = gl.clearBufferuiv = (what, i, v) => gl.clearBufferfv(what, i, v);
  const same = (a, b) => a && b && a.texture === b.texture && a.level === b.level && a.layer === b.layer;
  gl.invalidateFramebuffer = (target, list) => {
    const f = target === 0x8ca8 ? state.read : state.draw;
    for (const place of list) {
      const image = place === 0x8d00 || place === 0x821a ? depthOf(f) : imageOf(f, place);
      if (!image) continue;
      const c = pass && [...pass.colours, pass.depth].find((c) => c && same(c.image, image));
      if (c) c.discard = true; else if (image.object.samples) image.object.live = false;
    }
  };
  gl.blitFramebuffer = (sx, sy, sx1, sy1, dx, dy, dx1, dy1, mask, filter) => {
    if (mask & 0x4000) part(imageOf(state.read, state.read?.reading ?? 0x8ce0), imageOf(state.draw, 0x8ce0), false);
    if (mask & 0x0100) part(depthOf(state.read), depthOf(state.draw), true);
    function part(from, to, depth) {
      if (!from || !to) return;
      const w = sx1 - sx, h = sy1 - sy, exact = w === dx1 - dx && h === dy1 - dy, all = exact && !sx && !sy && !dx && !dy && from.w === w && from.h === h && to.w === w && to.h === h;
      const mine = pass && (depth ? [pass.depth] : pass.colours).find((c) => c && same(c.image, from));
      if (!state.draw) drawn = true;
      if (mine && !mine.resolve && all && from.samples > 1 && (depth || from.format === to.format)) { mine.resolve = to; pass.closed = true; to.object.used = gl.epoch; return; }
      end(); schedule(); settled(from);
      from.object.used = to.object.used = gl.epoch;
      if (depth) { if (all && from.samples === 1 && from.format === to.format) command().copyTextureToTexture({ texture: from.texture }, { texture: to.texture }, [w, h]); else small.depth({ from: from.view, to: to.view, format: to.format, samples: from.samples }); return; }
      if (from.samples > 1) {
        if (!all || from.format !== to.format) return gl.fault("A resolve of a part");
        return void command().beginRenderPass({ colorAttachments: [{ view: from.view, resolveTarget: to.view, loadOp: "load", storeOp: "store" }] }).end();
      }
      if (exact && from.format === to.format) return void command().copyTextureToTexture({ texture: from.texture, mipLevel: from.level, origin: [sx, sy, from.layer] }, { texture: to.texture, mipLevel: to.level, origin: [dx, dy, to.layer] }, [w, h]);
      small.copy({ from: from.view, to: to.view, format: to.format, linear: filter === 0x2601, part: [dx, dy, dx1 - dx, dy1 - dy], source: [sx / from.w, sy / from.h, w / from.w, h / from.h] });
    }
  };

  // ---------- state ----------
  const numbered = (list) => Object.assign(list, { id: 0 });
  const state = {
    program: null, vao: plainVao, draw: null, read: null, view: [0, 0, canvas.width, canvas.height], scissor: [0, 0, canvas.width, canvas.height], cutting: false,
    clearColour: [0, 0, 0, 0], clearDepth: 1, constant: [0, 0, 0, 0], id: -1,
    mask: 15, cull: false, face: 0x0405, front: 0x0901, testing: false, func: 0x0201, write: true, blending: false, factors: numbered([1, 0, 1, 0]), equations: numbered([0x8006, 0x8006]), coverage: false, offsetting: false, offset: numbered([0, 0]),
  };
  // The state of a draw as one number. Lists that change seldom get a number of their own.
  const lists = new Map(), stateIds = new Map(), change = (key, v) => { if (state[key] !== v) { state[key] = v; state.id = -1; } };
  function changeList(key, list) {
    const old = state[key];
    if (list.every((v, i) => v === old[i])) return;
    const name = list.join();
    if (!lists.has(name)) lists.set(name, Object.assign(list, { id: lists.size + 1 }));
    state[key] = lists.get(name); state.id = -1;
  }
  // ?report=parts leaves out the backs of everything solid.
  let solid = false;
  const culled = (s) => s.cull || solid && s.testing && !s.blending && !s.coverage;
  gl.leaveBacks = (on) => { solid = on; state.id = -1; };
  function stateNow() {
    const s = state;
    if (s.id >= 0) return s.id;
    const how = (((culled(s) ? s.face - 0x0403 : 0) * 2 + (s.front & 1)) * 9 + (s.testing ? s.func - 0x01ff : 0)) * 4 + (s.testing && s.write ? 2 : 0) + (s.coverage ? 1 : 0);
    const all = ((s.blending ? s.factors.id * 64 + s.equations.id : 0) * 1024 + (s.offsetting ? s.offset.id : 0)) * 8192 + how * 16 + s.mask;
    if (!stateIds.has(all)) stateIds.set(all, stateIds.size);
    return s.id = stateIds.get(all);
  }
  const caps = { 0x0b44: "cull", 0x0b71: "testing", 0x0be2: "blending", 0x809e: "coverage", 0x8037: "offsetting" };
  const turn = (cap, on) => { if (cap === 0x0c11) state.cutting = on; else if (caps[cap]) change(caps[cap], on); };
  gl.enable = (cap) => turn(cap, true);
  gl.disable = (cap) => turn(cap, false);
  gl.isEnabled = (cap) => cap === 0x0c11 ? state.cutting : !!state[caps[cap]];
  gl.cullFace = (v) => change("face", v);
  gl.frontFace = (v) => change("front", v);
  gl.depthFunc = (v) => change("func", v);
  gl.depthMask = (v) => change("write", !!v);
  gl.colorMask = (r, g, b, a) => change("mask", (r ? 1 : 0) | (g ? 2 : 0) | (b ? 4 : 0) | (a ? 8 : 0));
  gl.blendFuncSeparate = (...f) => changeList("factors", f);
  gl.blendFunc = (s, d) => gl.blendFuncSeparate(s, d, s, d);
  gl.blendEquationSeparate = (...e) => changeList("equations", e);
  gl.blendEquation = (e) => gl.blendEquationSeparate(e, e);
  gl.polygonOffset = (...o) => changeList("offset", o);
  gl.blendColor = (...c) => { state.constant = c; };
  gl.clearColor = (...c) => { state.clearColour = c; };
  gl.clearDepth = (d) => { state.clearDepth = d; };
  gl.viewport = (x, y, w, h) => { const v = state.view; if (v[0] !== x || v[1] !== y || v[2] !== w || v[3] !== h) state.view = [x, y, w, h]; };
  gl.scissor = (x, y, w, h) => { const v = state.scissor; if (v[0] !== x || v[1] !== y || v[2] !== w || v[3] !== h) state.scissor = [x, y, w, h]; };
  for (const name of ["clearStencil", "stencilFunc", "stencilFuncSeparate", "stencilMask", "stencilMaskSeparate", "stencilOp", "stencilOpSeparate", "lineWidth", "hint", "depthRange", "sampleCoverage", "uniformBlockBinding", "bindSampler", "deleteSampler"]) gl[name] = () => {};
  let cutFrom, cutFor, cutMade;
  function cutNow(p) {
    if (!state.cutting) return null;
    if (cutFrom === state.scissor && cutFor === p) return cutMade;
    const [x, y, w, h] = cutFrom = state.scissor, x0 = Math.min(p.w, Math.max(0, x)), y0 = Math.min(p.h, Math.max(0, y)), x1 = Math.max(x0, Math.min(p.w, x + w)), y1 = Math.max(y0, Math.min(p.h, y + h));
    cutFor = p;
    return cutMade = x0 || y0 || x1 < p.w || y1 < p.h ? [x0, y0, x1 - x0, y1 - y0] : null;
  }

  // ---------- programs ----------
  let programs = 0;
  gl.createShader = (type) => ({ type, source: "" });
  gl.shaderSource = (s, text) => { s.source = text; };
  gl.getShaderSource = (s) => s.source;
  gl.compileShader = gl.deleteShader = gl.detachShader = gl.bindAttribLocation = gl.validateProgram = () => {};
  gl.getShaderParameter = (s, name) => name === 0x8b4f ? s.type : true;
  gl.getShaderInfoLog = () => "";
  gl.createProgram = () => ({ id: ++programs, shaders: [], variants: new Map(), log: "" });
  gl.attachShader = (p, s) => { p.shaders.push(s); };
  gl.getAttachedShaders = (p) => p.shaders;
  gl.linkProgram = (p) => {
    p.vertex = p.shaders.find((s) => s.type === 0x8b31).source; p.fragment = p.shaders.find((s) => s.type === 0x8b30).source;
    waiting++;
    wordsFor(p.vertex, p.fragment).then((words) => { if (!p.words) ready(p, words); }, (error) => wrong(p, error)).finally(settle);
  };
  const nameOf = (p) => p.fragment?.match(/#define SHADER_NAME (.*)/)?.[1] ?? "a program without a name";
  function wrong(p, error) { if (!p.failed) { p.failed = true; p.log = String(error.message ?? error); gl.fault(`Translating ${nameOf(p)}: ${p.log}`); } }
  function ready(p, words) {
    p.words = words;
    p.data = new ArrayBuffer(words.size + 16); p.f = new Float32Array(p.data); p.i = new Int32Array(p.data); p.raw = new Uint8Array(p.data);
    p.stamp = -1; p.dirty = true; p.at = 0; p.c = null; p.length = 0;
    p.units = words.slots.map(() => 0);
    p.samplers = new Map();
    for (const { uniform, name, type, index } of words.slots) { const s = p.samplers.get(uniform) ?? { type, size: 0 }; if (name !== uniform) s.size = Math.max(s.size, index + 1); p.samplers.set(uniform, s); }
  }
  // Translating takes up to half a second on a phone, so while the city is drawn the page
  // never does it. A draw that comes before its words is given up (`unready`, caught in
  // whole-picture.js) and counts as a gap. Three.js asks for the uniforms before it changes
  // any state, so nothing is left half done. What draws without Three.js still waits.
  const left = () => { gl.missing++; gl.skipped++; };
  function known(p) {
    if (p.words || p.failed) return p.words;
    // Once is enough: linkProgram brings them as soon as they are there.
    const there = p.sought ? null : wordsThere(p.vertex, p.fragment);
    p.sought = true;
    if (there) { ready(p, there); return p.words; }
    if (gl.patient) { left(); throw gl.unready; }
    return now(p);
  }
  function now(p) { counts.translated++; try { ready(p, wordsNow(p.vertex, p.fragment)); } catch (error) { wrong(p, error); } return p.words; }
  gl.deleteProgram = (p) => { if (p) { p.variants.clear(); p.deleted = true; } };
  gl.isProgram = (p) => !!p && !p.deleted;
  gl.useProgram = (p) => { state.program = p; };
  gl.getProgramInfoLog = (p) => p.log;
  gl.getProgramParameter = (p, name) => {
    if (name === 0x91b1) return !!p.words || !!p.failed;
    if (name === 0x8b80) return true;
    const words = known(p);
    if (name === 0x8b82) return !p.failed;
    if (name === 0x8b86) return words ? words.layout.length + p.samplers.size : 0;
    if (name === 0x8b89) return words ? words.attributes.length : 0;
    return name === 0x8b85 ? 2 : 0;
  };
  gl.getActiveUniform = (p, i) => { const { layout } = known(p), [name, u] = i < layout.length ? [layout[i].name, layout[i]] : [...p.samplers][i - layout.length]; return { name: name + (u.size ? "[0]" : ""), type: types[u.type], size: u.size || 1 }; };
  gl.getActiveAttrib = (p, i) => { const a = known(p).attributes[i]; return { name: a.name, type: types[a.type], size: 1 }; };
  gl.getAttribLocation = (p, name) => known(p)?.attributes.find((a) => a.name === name)?.location ?? -1;
  gl.getUniformBlockIndex = () => 0xffffffff;
  gl.getUniformLocation = (p, name) => {
    const [, base, digits] = name.match(/^(.*?)(?:\[(\d+)\])?$/), n = +(digits ?? 0), words = known(p), u = words?.layout.find((u) => u.name === base);
    if (u) return { p, at: (u.offset + n * u.stride) / 4, step: u.stride / 4, of: numbers[u.type], most: (u.size || 1) - n, to: /^(float|vec|mat)/.test(u.type) ? p.f : p.i, bool: u.type[0] === "b", three: u.type === "mat3" };
    return words && p.samplers.has(base) ? { p, sampler: base, n } : null;
  };
  function set(l, v) {
    if (!l) return;
    const { p, to, of } = l;
    if (l.sampler) { p.words.slots.forEach((s, i) => { if (s.uniform === l.sampler && s.index >= l.n && s.index - l.n < v.length) p.units[i] = v[s.index - l.n]; }); return; }
    // Three sends the coach shadows (three arrays of nine vec4s) on every
    // material. They and the camera matrices already have the card's layout.
    // Once any value changes the next draw needs a new block anyway.
    if (of >= 4 && l.step === of && v.length === l.most * of && to === p.f && v instanceof Float32Array) {
      if (!p.dirty) {
        for (let i = 0; i < v.length; i++) if (v[i] !== to[l.at + i]) { p.dirty = true; break; }
      }
      to.set(v, l.at);
      return;
    }
    let a = l.at, b = 0;
    for (let k = Math.min(l.most, Math.ceil(v.length / of)); k > 0; k--, a += l.step) for (let c = 0; c < of; c++, b++) {
      const place = l.three ? a + c + (c / 3 | 0) : a + c, old = to[place];
      to[place] = l.bool ? v[b] ? 1 : 0 : v[b];
      if (to[place] !== old) p.dirty = true;
    }
  }
  const one = [0], two = [0, 0], three = [0, 0, 0], four = [0, 0, 0, 0];
  for (const kind of ["f", "i", "ui"]) {
    gl["uniform1" + kind] = (l, x) => { one[0] = x; set(l, one); };
    gl["uniform2" + kind] = (l, x, y) => { two[0] = x; two[1] = y; set(l, two); };
    gl["uniform3" + kind] = (l, x, y, z) => { three[0] = x; three[1] = y; three[2] = z; set(l, three); };
    gl["uniform4" + kind] = (l, x, y, z, w) => { four[0] = x; four[1] = y; four[2] = z; four[3] = w; set(l, four); };
    for (const n of [1, 2, 3, 4]) gl[`uniform${n}${kind}v`] = set;
  }
  for (const n of [2, 3, 4]) gl[`uniformMatrix${n}fv`] = (l, _, v) => set(l, v);

  // ---------- draws ----------
  const filterable = device.features.has("float32-filterable");
  const kindFor = (s, t) => s.type.endsWith("Shadow") ? "s" : t.depth ? "p" : t.format.endsWith("32float") ? filterable ? "l" : "p" : t.format.endsWith("uint") ? "u" : t.format.endsWith("sint") ? "i" : "f";
  const sampleType = { s: "depth", u: "uint", i: "sint", p: "unfilterable-float", f: "float", l: "float" };
  // Everything about pipelines depends on texts and states alone, never on objects of the
  // scene. So a tour of the city can write all of them down (`recipes`), and a visit can
  // ask for them at once (`prepare`), before Three.js has a single material.
  const kits = new Map();
  function kitOf(key, ints, words) {
    // Two GLSL texts that say the same get the same words from the table, and so one pipeline.
    if (!kits.has(words)) kits.set(words, { key, ints, words, v: null, f: null, targets: words.slots.map((s) => samplerTarget(s.type)), layouts: new Map(), made: new Map() });
    return kits.get(words);
  }
  // `kinds` has a letter for each texture, see kindFor. A recipe says "l" where another
  // card may have no filter for 32 bits, and `prepare` turns it into "p" there.
  function layoutFor(kit, kinds) {
    let l = kit.layouts.get(kinds);
    if (l) return l;
    const { slots, size } = kit.words;
    const entries = [{ binding: 0, visibility: 3, buffer: { hasDynamicOffset: true, minBindingSize: size } }, ...slots.flatMap((s, i) => [
      { binding: s.texture, visibility: s.stages, texture: { viewDimension: viewDimension[kit.targets[i]], sampleType: sampleType[kinds[i]] } },
      { binding: s.sampler, visibility: s.stages, sampler: { type: kinds[i] === "s" ? "comparison" : kinds[i] === "f" || kinds[i] === "l" ? "filtering" : "non-filtering" } }])];
    const bindings = device.createBindGroupLayout({ entries });
    kit.layouts.set(kinds, l = { kinds, entries, bindings, pipeline: device.createPipelineLayout({ bindGroupLayouts: [bindings] }), id: kit.layouts.size + 1 });
    return l;
  }
  const forCard = ({ vertex, ...rest }) => ({ ...rest, vertex: { ...vertex, buffers: vertex.buffers?.map(widen) } });
  function pipelineFor(kit, kinds, recipe, listed = false, later = false) {
    const name = kinds + JSON.stringify(recipe);
    let made = kit.made.get(name);
    if (made) {
      // Aliases share a pipeline. The first draw or opening recipe promotes it
      // even when all other work has stopped waiting for a quiet moment.
      if (made.later && !later) { made.later = false; queueMicrotask(buildNext); }
      return made;
    }
    counts.pipelines++;
    kit.made.set(name, made = { gpu: null, failed: false, wanted: false, seen: 0, skips: 0, known: !ahead, asked: false, listed, later, at: performance.now(), missed: 0, there: 0, key: kit.key, ints: kit.ints, kinds, recipe, kit });
    made.done = new Promise((done) => { made.finish = done; });
    queue.push(made);
    queueMicrotask(buildNext); // the draw says first that it waits
    return made;
  }
  // A few at a time, first what the newest picture misses. macOS compiles all in one line,
  // and Chrome stands in it too when it draws the page: with 100 of ours ahead, the screen
  // stood still for 12 s. Once somebody looks (`calm`), what no draw has asked for comes one
  // by one, with a pause after each as long as it took.
  const queue = [];
  let building = 0, resting = false, learning = 0;
  const ahead = lanes ? openAhead({ lanes, wish }) : null;
  gl.learn = (job) => ahead ? ahead.build(job) : Promise.resolve();
  device.lost.then(() => ahead?.close());
  // Do not fill the last opening lanes with optional builds. They can still
  // block presentation on the GPU long after the title lifts.
  const mayStart = (made) => made.seen > 0 || (gl.calm ? gl.quiet() : !made.later);
  let asleep = false;
  function lookAgain() {
    if (lost || asleep || !gl.calm || !queue.length) return;
    asleep = true;
    setTimeout(() => { asleep = false; buildNext(); }, 500);
  }
  gl.quiet = () => true;
  // `waiting` is everything that is still to be built, also what no worker has yet.
  gl.ahead = () => ahead && { ...ahead.state(), waiting: queue.length };
  // One more than there are workers, so that none waits for us. Later one at a time.
  function learnNext() {
    while (ahead && (gl.calm ? learning < 1 : learning <= lanes)) {
      let best = null;
      for (const made of queue) if (!made.asked && mayStart(made) && (!best || made.seen > best.seen)) best = made;
      if (!best) return;
      const { kit, kinds, recipe } = best;
      best.asked = true; learning++;
      ahead.build({ vertex: kit.words.vertex, fragment: kit.words.fragment, bindings: layoutFor(kit, kinds).entries, recipe: forCard(recipe) }).then(() => { best.known = true; learning--; learnNext(); buildNext(); });
    }
  }
  gl.calm = false;
  gl.leaveOpening = (quiet) => {
    if (quiet) gl.quiet = quiet;
    gl.calm = true;
    buildNext();
  };
  function next() {
    if (oneLane && resting) return -1; // whole pictures between any two
    let best = -1;
    for (let i = 0; i < queue.length; i++) if (queue[i].known && queue[i].seen > (best < 0 ? 0 : queue[best].seen)) best = i;
    if (best >= 0) return best;
    return gl.calm && (building || resting) ? -1 : queue.findIndex((made) => made.known && mayStart(made));
  }
  function buildNext() {
    if (lost) return;
    learnNext();
    lookAgain();
    for (let at; building < atOnce && (at = next()) >= 0;) {
      const [made] = queue.splice(at, 1), { kit, kinds, seen } = made, { vertex, fragment, ...rest } = forCard(made.recipe), start = performance.now();
      building++;
      // Not before its turn: Safari reads the whole text in the queue of the pictures.
      kit.v ??= device.createShaderModule({ code: kit.words.vertex }); kit.f ??= device.createShaderModule({ code: kit.words.fragment });
      device.createRenderPipelineAsync({ ...rest, layout: layoutFor(kit, kinds).pipeline, vertex: { ...vertex, module: kit.v }, fragment: { ...fragment, module: kit.f } })
        .then((gpu) => { made.gpu = gpu; made.there = performance.now(); }, (error) => { made.failed = true; if (!lost) gl.fault(`Pipeline for ${kit.key}: ${error.message}`); })
        .finally(() => {
          const took = performance.now() - start;
          building--; made.finish();
          // Safari holds 0.9 MB for each parsed text, and next to nothing for the pipeline itself.
          if (!queue.some((other) => other.kit === kit)) kit.v = kit.f = null;
          gl.built.push([Math.round(start), Math.round(took), seen > 0, kit.key]);
          if (gl.calm && (oneLane || !seen)) { resting = true; setTimeout(() => { resting = false; buildNext(); }, seen ? Math.max(34, took) : Math.max(oneLane ? 100 : 50, took * (oneLane ? 2 : 1))); }
          buildNext();
        });
    }
  }
  // What was left out, for the tools: how many draws each pipeline missed, whether the table
  // had it (`listed`), and when it was asked for, first missed and there.
  gl.gaps = () => [...kits.values()].flatMap((kit) => [...kit.made.values()].filter((m) => m.skips).map(({ key, skips, program, recipe, listed, at, missed, there }) => ({ key, skips, listed, at, missed, there, name: nameOf(program), body: program.fragment.slice(program.fragment.lastIndexOf("void main")).replace(/\s+/g, " ").slice(0, 160), blend: !!recipe.fragment.targets[0]?.blend, targets: recipe.fragment.targets.map((t) => t?.format).join(), depth: recipe.depthStencil?.format, samples: recipe.multisample.count })));
  gl.recipes = () => [...kits.values()].flatMap((kit) => [...kit.made.values()].filter((m) => m.wanted && m.gpu).map(({ key, ints, kinds, recipe }) => ({ key, ints, kinds, recipe })));
  // In the order of the list. Resolves when all are there; `waiting` does not count them until a draw needs one.
  gl.prepare = async (recipes, later = false) => {
    await Promise.all(recipes.map(async ({ key, ints, kinds, recipe }) => { const words = await wordsAt(key, ints); if (words) await pipelineFor(kitOf(key, ints, words), filterable ? kinds : kinds.replaceAll("l", "p"), recipe, true, later).done; }));
  };
  // One program with one way of reading its attributes. Bytes that count need another word in the shader.
  function variant(p, ints, points) {
    const name = ints.join() + (points ? "|points" : "");
    let v = p.variants.get(name);
    if (v) return v;
    let words = p.words;
    if (ints.length || points) {
      words = p.asked ? null : wordsThere(p.vertex, p.fragment, { ints, points });
      if (!words && !gl.patient) { counts.translated++; words = wordsNow(p.vertex, p.fragment, { ints, points }); }
    }
    if (!words) {
      // The same program for points has words of its own.
      if (!p.asked) { p.asked = true; waiting++; wordsFor(p.vertex, p.fragment, { ints, points }).catch((error) => wrong(p, error)).finally(() => { p.asked = false; settle(); }); }
      return null;
    }
    const kit = kitOf(keyOf(p.vertex, p.fragment, points), ints, words);
    v = { words, kit, raw: p.raw.subarray(0, words.size), targets: kit.targets, pipelines: new Map(), groups: new Map(), last: [], group: null, chunk: null, port: points ? words.layout.find((u) => u.name === "viewport").offset / 4 : -1 };
    p.variants.set(name, v);
    return v;
  }
  function planOf(p, vao, points) {
    let plan = vao.plans.get(p);
    if (plan?.version === vao.version && plan.points === points && plan.joined.every((j) => j.list.every((a, i) => a.buffer.size === j.sizes[i]))) return plan;
    const v = variant(p, vertices.countedIn(vao.slots, p.words), points);
    if (!v) return null;
    if (plan) plan.joined.forEach(vertices.drop);
    plan = Object.assign(vertices.layoutOf(vao.slots, v.words, points), { version: vao.version, points, v });
    for (const j of plan.joined) j.sizes = j.list.map((a) => a.buffer.size);
    plan.last = plan.layout.map(widen).map((g) => Math.max(...g.attributes.map((a) => a.offset + bytesIn(a.format))));
    vao.plans.set(p, plan);
    return plan;
  }
  function describe(v, plan, mode, target, wide) {
    const s = state, strip = mode === 5 || mode === 3, offset = s.offsetting && mode >= 4;
    const mix = (i, j, k) => { const op = operation[s.equations[k]], least = op === "min" || op === "max"; return { srcFactor: least ? "one" : factor[s.factors[i]], dstFactor: least ? "one" : factor[s.factors[j]], operation: op }; };
    const blend = s.blending ? { color: mix(0, 1, 0), alpha: mix(2, 3, 1) } : null;
    return {
      vertex: { buffers: plan.layout },
      fragment: { targets: target.formats.map((format, i) => format ? { format, ...(blend && !/32float|int$/.test(format) ? { blend } : {}), writeMask: v.words.outputs.includes(i) ? s.mask : 0 } : null) },
      // The picture stands on its head, so the front turns with it.
      primitive: { topology: topology[mode], ...(strip && wide ? { stripIndexFormat: wide } : {}), frontFace: s.front === 0x0901 ? "cw" : "ccw", cullMode: !culled(s) || mode === 1 || mode === 3 ? "none" : s.face === 0x0404 ? "front" : "back" },
      ...(target.depthFormat ? { depthStencil: { format: target.depthFormat, depthCompare: s.testing ? compare[s.func] : "always", depthWriteEnabled: s.testing && s.write, ...(offset ? { depthBias: Math.round(s.offset[1]), depthBiasSlopeScale: s.offset[0] } : {}) } } : {}),
      multisample: { count: target.samples, alphaToCoverageEnabled: s.coverage && target.samples > 1 },
    };
  }
  // Colours where the shader compares depths would cost the whole picture. WebGL only
  // reads something undefined there.
  function textureFor(p, v, i) {
    const { type } = v.words.slots[i], bound = units[p.units[i]][v.targets[i]];
    return bound?.gpu && (bound.depth || !type.endsWith("Shadow")) ? bound : blank(type);
  }
  function groupOf(p, v, list) {
    // Nearly every draw asks, so no text is put together: a number finds the few that may
    // be the same, and their lists decide.
    let key = p.c.id;
    for (let i = 0; i < list.length; i++) key = Math.imul(key ^ (list[i].id ?? list[i]), 0x9e3779b1);
    const alike = v.groups.get(key);
    if (alike) for (const g of alike) if (g.chunk === p.c && list.every((x, i) => x === g.list[i])) return g;
    const { slots, size } = v.words, entries = [{ binding: 0, resource: { buffer: p.c.gpu, size } }];
    let kinds = "";
    slots.forEach((s, i) => {
      const t = textureFor(p, v, i), kind = kindFor(s, t);
      kinds += kind;
      entries.push({ binding: s.texture, resource: textures.all(t) }, { binding: s.sampler, resource: textures.sampler(t, kind === "u" || kind === "i" ? "p" : kind).gpu });
    });
    const l = layoutFor(v.kit, kinds);
    if (v.groups.size > 400) v.groups.clear();
    counts.groups++;
    const g = { gpu: device.createBindGroup({ layout: l.bindings, entries }), l, chunk: p.c, list: [...list] };
    if (alike) alike.push(g); else v.groups.set(key, [g]);
    return g;
  }
  let chosen = null;
  // clipCopies clears the selection in onAfterRender even when Three
  // doesn't issue a draw. An empty selection differs from no selection.
  gl.emptyCopies = () => chosen?.length === 0;
  function draw(mode, ranges, instances, type) {
    const wanted = chosen;
    chosen = null;
    const p = state.program, { vao } = state;
    if (!p || instances < 1 || !known(p)) return;
    const points = mode === 0, plan = planOf(p, vao, points);
    if (!plan) return left();
    const { v, bind } = plan;
    // A submit may come out of these, so before the pass is opened.
    for (const j of plan.joined) vertices.refresh(j);
    let target = open();
    if (!target) return;
    if (!state.draw && !deep && state.testing) {
      deep = true;
      end();
      target = open();
      target.depth.clear = 1;
    }
    const [, , vw, vh] = state.view, cut = cutNow(target);
    // A draw into nothing only asks for the pipeline.
    const nothing = vw <= 0 || vh <= 0 || cut && (!cut[2] || !cut[3]);
    // Textures.
    const { slots, size } = v.words, list = v.last;
    let fresh = !v.group;
    for (let i = 0; i < slots.length; i++) {
      const t = textureFor(p, v, i);
      t.used = gl.epoch;
      if (list[i * 2] !== t.id || !t.sampler || list[i * 2 + 1] !== t.sampler) {
        const kind = kindFor(slots[i], t);
        textures.sampler(t, kind === "u" || kind === "i" ? "p" : kind);
        if (list[i * 2] !== t.id || list[i * 2 + 1] !== t.sampler) { list[i * 2] = t.id; list[i * 2 + 1] = t.sampler; fresh = true; }
      }
    }
    // Uniforms.
    if (points && (p.f[v.port] !== vw || p.f[v.port + 1] !== vh)) { p.f[v.port] = vw; p.f[v.port + 1] = vh; p.dirty = true; }
    if (p.dirty || p.stamp !== gl.epoch || p.length < size) { const { c, at } = room(size); c.bytes.set(v.raw, at); p.c = c; p.at = at; p.length = size; p.dirty = false; p.stamp = gl.epoch; }
    if (fresh || v.chunk !== p.c) { v.group = groupOf(p, v, list); v.chunk = p.c; }
    const { group } = v, wide = type && (bytesOf(type) === 4 ? "uint32" : "uint16");
    // The pipeline, or nothing until it is there.
    const key = (((stateNow() * 8 + mode) * 4096 + plan.key) * 256 + target.target) * 16 + group.l.id;
    let pipeline = v.pipelines.get(key);
    if (!pipeline) {
      v.pipelines.set(key, pipeline = pipelineFor(v.kit, group.l.kinds, describe(v, plan, mode, target, wide)));
      pipeline.wanted = true; pipeline.seen = gl.epoch + 1;
      if (!pipeline.gpu && !pipeline.failed) { waiting++; pipeline.done.finally(settle); }
    }
    if (nothing) return;
    if (!pipeline.gpu) { if (!pipeline.failed) { pipeline.seen = gl.epoch + 1; pipeline.skips++; pipeline.missed ||= performance.now(); pipeline.program ??= p; gl.missing++; gl.skipped++; } return; }
    let copies = instances, corners = Infinity;
    for (let i = 0; i < bind.length; i++) {
      const { source, offset } = bind[i], { arrayStride, stepMode } = plan.layout[i];
      if (!source.gpu && !vertices.whole(source).gpu) return;
      source.used = gl.epoch;
      if (!arrayStride) continue;
      // One draw past the end of a buffer would lose the whole picture.
      const fit = Math.floor((source.gpu.size - offset - plan.last[i]) / arrayStride) + 1;
      if (stepMode === "vertex" || points) corners = Math.min(corners, fit); else copies = Math.min(copies, fit);
    }
    if (copies < 1) return;
    let some = null;
    if (wanted && points) {
      // Points have no copies: the list picks among the points themselves.
      const [first, count] = ranges, end = Math.min(first + count, corners);
      ranges = [];
      for (let i = 0; i < wanted.length; i += 2) { const from = Math.max(first, wanted[i]), n = Math.min(end, wanted[i] + wanted[i + 1]) - from; if (n > 0) ranges.push(from, n); }
      if (!ranges.length) return;
    } else if (wanted && type) {
      some = [];
      let sum = 0;
      for (let i = 0; i < wanted.length; i += 2) { const n = Math.min(wanted[i + 1], copies - wanted[i]); if (n > 0) some.push(wanted[i], n), sum += n; }
      if (!(copies = sum)) return;
    }
    let index = null, most = corners;
    if (type) {
      const b = vao.index, unit = bytesOf(type);
      if (!vertices.whole(b)?.gpu) return;
      b.used = gl.epoch; index = b.gpu; most = Math.floor(index.size / unit);
      for (let i = 0; i < ranges.length; i += 2) ranges[i] /= unit;
    }
    for (let i = 0; i < ranges.length; i += 2) { if (ranges[i] + ranges[i + 1] > most) ranges[i + 1] = Math.max(0, most - ranges[i]); counts.triangles += points ? 2 * ranges[i + 1] : ranges[i + 1] / 3 * copies; }
    counts.draws++;
    if (gl.without.draws && counts.draws % gl.without.draws === 0) return;
    if (type && mode === 4 && gl.lasting && !some) ranges = lasting(ranges);
    const made = { pipeline: pipeline.gpu, group: group.gpu, offset: p.at, view: state.view, cut, buffers: vertexBindings(plan), index, wide, ranges, instances: copies, some, points, blend: state.blending && state.factors.some((f) => f > 0x8000) ? state.constant : null };
    target.draws.push(made);
    if (gl.tape) note(gl.tape, made, p, size, plan, vao, type);
  }
  // A pass whose draws are the same again need not be asked for one by one. While `gl.tape`
  // is a list, every draw is noted there with its numbers, for presentation/kept-draws.js.
  gl.tape = null;
  function note(tape, d, p, size, plan, vao, type) {
    if (!tape.held) Object.assign(tape, { held: new Map(), chunk: p.c, bytes: 0, target: state.draw });
    if (tape.chunk !== p.c || tape.target !== state.draw) tape.mixed = true;
    const hold = (o) => tape.held.set(o, o.gpu);
    for (let i = 0; i < plan.v.words.slots.length; i++) hold(textureFor(p, plan.v, i));
    for (const { source } of plan.bind) hold(source);
    if (type) hold(vao.index);
    tape.bytes += Math.ceil(size / 256) * 256;
    tape.push({ d, p, raw: p.raw.slice(0, size) });
  }
  // Puts them into the pass that is open now. False, and nothing is drawn, if one of their
  // pictures or buffers is not there any more.
  gl.replay = (tape) => {
    for (const [o, gpu] of tape.held) if (o.gpu !== gpu) return false;
    const target = open(), c = chunks[ring];
    if (!target || c !== tape.chunk || c.at + tape.bytes > chunk) return false;
    for (const o of tape.held.keys()) o.used = gl.epoch;
    for (const { d, raw } of tape) {
      d.offset = room(raw.length).at;
      c.bytes.set(raw, d.offset);
      target.draws.push(d);
    }
    counts.draws += tape.length;
    return true;
  };
  gl.drawArrays = (mode, first, count) => draw(mode, [first, count], 1);
  gl.drawArraysInstanced = (mode, first, count, instances) => draw(mode, [first, count], instances);
  gl.drawElements = (mode, count, type, offset) => draw(mode, [offset, count], 1, type);
  gl.drawElementsInstanced = (mode, count, type, offset, instances) => draw(mode, [offset, count], instances, type);
  const pairs = (firsts, a, sizes, b, n) => { const r = []; for (let i = 0; i < n; i++) if (sizes[b + i]) r.push(firsts[a + i], sizes[b + i]); return r; };

  // ---------- questions ----------
  const extensions = {
    EXT_color_buffer_float: {}, EXT_color_buffer_half_float: {}, ...(filterable ? { OES_texture_float_linear: {} } : {}), KHR_parallel_shader_compile: { COMPLETION_STATUS_KHR: 0x91b1 },
    EXT_texture_filter_anisotropic: { TEXTURE_MAX_ANISOTROPY_EXT: 0x84fe, MAX_TEXTURE_MAX_ANISOTROPY_EXT: 0x84ff }, WEBGL_debug_renderer_info: { UNMASKED_VENDOR_WEBGL: 0x9245, UNMASKED_RENDERER_WEBGL: 0x9246 },
    WEBGL_multi_draw: {
      multiDrawElementsWEBGL: (mode, sizes, a, type, offsets, b, n) => { const r = pairs(offsets, b, sizes, a, n); if (r.length) draw(mode, r, 1, type); },
      multiDrawArraysWEBGL: (mode, firsts, a, sizes, b, n) => { const r = pairs(firsts, a, sizes, b, n); if (r.length) draw(mode, r, 1); },
      multiDrawElementsInstancedWEBGL: (mode, sizes, a, type, offsets, b, instances, c, n) => { for (let i = 0; i < n; i++) if (sizes[a + i]) draw(mode, [offsets[b + i], sizes[a + i]], instances[c + i], type); },
    },
    // The next draw of copies or points takes only these: first, how many, first, how many. WebGL has no such thing.
    HSL_copies: { next: (list) => { chosen = list; } },
    WEBGL_lose_context: { loseContext: () => { gl.ended = true; device.destroy(); }, restoreContext() {} },
  };
  gl.getExtension = (name) => extensions[name] ?? null;
  gl.getSupportedExtensions = () => Object.keys(extensions);
  gl.getContextAttributes = () => ({ alpha, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: "default" });
  gl.isContextLost = () => lost;
  gl.getError = () => 0;
  gl.getShaderPrecisionFormat = () => ({ rangeMin: 127, rangeMax: 127, precision: 23 });
  const { limits } = device, { info } = adapter, card = [info.vendor, info.architecture, info.device, info.description].filter(Boolean).join(" ");
  const answers = {
    0x1f02: "WebGL 2.0 (WebGPU)", 0x8b8c: "WebGL GLSL ES 3.00", 0x1f00: info.vendor, 0x1f01: card, 0x9245: info.vendor, 0x9246: card, 0x8872: limits.maxSampledTexturesPerShaderStage, 0x8b4c: limits.maxSampledTexturesPerShaderStage, 0x8b4d: 32,
    0x0d33: limits.maxTextureDimension2D, 0x851c: limits.maxTextureDimension2D, 0x84e8: limits.maxTextureDimension2D, 0x8073: limits.maxTextureDimension3D, 0x88ff: limits.maxTextureArrayLayers, 0x8869: limits.maxVertexAttributes,
    0x8dfb: 4096, 0x8dfc: 30, 0x8dfd: 4096, 0x8d57: 4, 0x84ff: 16, 0x80a9: 0, 0x8824: 8, 0x8cdf: 8, 0x8b9a: 0x1401, 0x8b9b: 0x1908, 0x8a30: 65536,
  };
  gl.getParameter = (name) => {
    if (unpackNames[name]) return unpack[unpackNames[name]];
    if (name === 0x0ba2) return new Int32Array(state.view);
    if (name === 0x0c10) return new Int32Array(state.scissor);
    if (name === 0x0c22) return new Float32Array(state.clearColour);
    if (name === 0x8ca6) return state.draw;
    if (name === 0x8caa) return state.read;
    if (name === 0x8b8d) return state.program;
    return answers[name] ?? null;
  };

  // ---------- reading back ----------
  const reads = new Set();
  gl.readPixels = (x, y, w, h, format, type, to) => {
    const b = bound[0x88eb];
    if (typeof to !== "number" || !b) throw Error("WebGPU cannot wait for pixels. Read into a PIXEL_PACK_BUFFER, or use context.read().");
    const work = pixelsOf(imageOf(state.read, state.read?.reading ?? 0x8ce0), x, y, w, h).then((r) => { b.read = r; }, (error) => gl.fault("Reading: " + error.message)).finally(() => reads.delete(work));
    reads.add(work);
  };
  async function pixelsOf(image, x, y, w, h) {
    const texel = texels[image.format], row = Math.ceil(w * texel / 256) * 256, b = device.createBuffer({ size: row * h, usage: MAP_READ | COPY_DST });
    end();
    command().copyTextureToBuffer({ texture: image.texture, mipLevel: image.level, origin: [x, y, image.layer] }, { buffer: b, bytesPerRow: row }, [w, h]);
    submit();
    await b.mapAsync(GPUMapMode.READ);
    const from = new Uint8Array(b.getMappedRange()), to = new Uint8Array(w * h * texel);
    for (let j = 0; j < h; j++) to.set(from.subarray(j * row, j * row + w * texel), j * w * texel);
    b.destroy();
    return to;
  }
  // For the tools: a framebuffer, a texture, or nothing for the screen. Row 0 is the bottom.
  gl.read = async (from = null) => {
    const image = from?.params ? { texture: from.gpu, format: from.format, w: from.w, h: from.h, level: 0, layer: 0 } : imageOf(from, 0x8ce0);
    return { width: image.w, height: image.h, format: image.format, pixels: await pixelsOf(image, 0, 0, image.w, image.h) };
  };
  gl.fenceSync = () => {
    submit();
    const s = { done: false };
    Promise.all([device.queue.onSubmittedWorkDone(), ...reads]).then(() => { s.done = true; });
    return s;
  };
  gl.getSyncParameter = (s, name) => name === 0x9114 ? s.done ? 0x9119 : 0x9118 : 0;
  gl.clientWaitSync = (s) => s.done ? 0x911a : 0x911b;
  gl.deleteSync = gl.waitSync = () => {};
}
