// Textures as WebGL knows them, kept in WebGPU. Row 0 is the bottom of the picture.
import { makeVolume } from "./volume.js";

// Ground tiles arrive in the middle of a drag. Expand red/green and blue/alpha
// in pairs so even 5551 needs no division per texel. Fill the tables as bytes
// so the combined word has RGBA byte order on either endianness.
function pairs(first, second, offset) {
  const max = (1 << first) - 1, mask = (1 << second) - 1;
  const words = new Uint32Array(1 << (first + second)), bytes = new Uint8Array(words.buffer);
  for (let i = 0; i < words.length; i++) {
    bytes[4 * i + offset] = (i >> second) * 255 / max;
    bytes[4 * i + offset + 1] = (i & mask) * 255 / mask;
  }
  return words;
}
const rgba4444 = { rg: pairs(4, 4, 0), ba: pairs(4, 4, 2), shift: 8 };
const rgba5551 = { rg: pairs(5, 5, 0), ba: pairs(5, 1, 2), shift: 6 };
export function spread16(from, even) {
  const s = new Uint16Array(from.buffer, from.byteOffset, from.byteLength >> 1), to = new Uint32Array(s.length);
  const { rg, ba, shift } = even ? rgba4444 : rgba5551, mask = ba.length - 1;
  for (let i = 0; i < s.length; i++) {
    const v = s[i];
    to[i] = rg[v >> shift] | ba[v & mask];
  }
  return new Uint8Array(to.buffer);
}
const { COPY_SRC, COPY_DST, TEXTURE_BINDING, STORAGE_BINDING, RENDER_ATTACHMENT } = globalThis.GPUTextureUsage ?? {};
// WebGL's inner format: [format, channels, bytes of a channel]
const formats = {
  0x8229: ["r8unorm", 1, 1], 0x822b: ["rg8unorm", 2, 1], 0x8058: ["rgba8unorm", 4, 1], 0x8c43: ["rgba8unorm-srgb", 4, 1],
  0x8056: ["rgba8unorm", 4, 1], 0x8057: ["rgba8unorm", 4, 1], 0x8d62: ["rgba8unorm", 4, 1],
  0x8051: ["rgba8unorm", 3, 1], 0x8c41: ["rgba8unorm-srgb", 3, 1], 0x1908: ["rgba8unorm", 4, 1], 0x1907: ["rgba8unorm", 3, 1],
  0x8f94: ["r8snorm", 1, 1], 0x8f95: ["rg8snorm", 2, 1], 0x8f97: ["rgba8snorm", 4, 1],
  0x822d: ["r16float", 1, 2], 0x822f: ["rg16float", 2, 2], 0x881a: ["rgba16float", 4, 2], 0x881b: ["rgba16float", 3, 2],
  0x822e: ["r32float", 1, 4], 0x8230: ["rg32float", 2, 4], 0x8814: ["rgba32float", 4, 4], 0x8815: ["rgba32float", 3, 4],
  0x8232: ["r8uint", 1, 1], 0x8238: ["rg8uint", 2, 1], 0x8d7c: ["rgba8uint", 4, 1], 0x8d8e: ["rgba8sint", 4, 1],
  0x8234: ["r16uint", 1, 2], 0x823a: ["rg16uint", 2, 2], 0x8d76: ["rgba16uint", 4, 2], 0x8d88: ["rgba16sint", 4, 2],
  0x8236: ["r32uint", 1, 4], 0x823c: ["rg32uint", 2, 4], 0x8d70: ["rgba32uint", 4, 4], 0x8d82: ["rgba32sint", 4, 4], 0x8235: ["r32sint", 1, 4],
  0x8c3a: ["rg11b10ufloat", 1, 4], 0x8c3d: ["rgb9e5ufloat", 1, 4], 0x8059: ["rgb10a2unorm", 1, 4],
  0x81a5: ["depth16unorm", 1, 2], 0x81a6: ["depth32float", 1, 4], 0x8cac: ["depth32float", 1, 4], 0x1902: ["depth32float", 1, 4],
  0x88f0: ["depth24plus-stencil8", 1, 4], 0x84f9: ["depth24plus-stencil8", 1, 4],
};
export function formatOf(internal) {
  const f = formats[internal];
  if (!f) throw Error("Texture format 0x" + internal.toString(16));
  return { format: f[0], channels: f[1], bytes: f[2], stored: f[1] === 3 ? 4 : f[1], depth: f[0].startsWith("depth") };
}
const wrap = { 0x2901: "repeat", 0x812f: "clamp-to-edge", 0x8370: "mirror-repeat" };
export const compare = { 0x0200: "never", 0x0201: "less", 0x0202: "equal", 0x0203: "less-equal", 0x0204: "greater", 0x0205: "not-equal", 0x0206: "greater-equal", 0x0207: "always" };
const views = { 0x0de1: "2d", 0x8c1a: "2d-array", 0x806f: "3d", 0x8513: "cube" };
const littleEndian = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;
const unrenderable = /snorm|rgb9e5/;

export function makeTextures(gl) {
  const { device } = gl, samplers = new Map(), shrink = makeVolume(device, () => gl.encoder());
  let ids = 0;
  const create = () => ({ id: ++ids, params: { 0x2801: 0x2702, 0x2800: 0x2601, 0x2802: 0x2901, 0x2803: 0x2901, 0x8072: 0x2901, 0x884c: 0, 0x884d: 0x0203, 0x84fe: 1 }, sampler: null, gpu: null, used: -1 });
  function allocate(t, target, internal, w, h, d, levels, written = false) {
    levels = Math.floor(levels); // Three.js asks for 10.58
    const f = formatOf(internal), volume = target === 0x806f, usable = !unrenderable.test(f.format) && (f.format !== "rg11b10ufloat" || device.features.has("rg11b10ufloat-renderable"));
    if (t.gpu) gl.later(t.gpu);
    Object.assign(t, f, { target, internal, w, h, d: target === 0x8513 ? 6 : d, levels, id: ++ids, all: null, parts: new Map(), changed: target === 0x8c1a && !t.drawn ? new Set() : null, renderable: usable && !volume });
    // A canvas that has no size yet. WebGL makes nothing of it either.
    if (!(w && h && t.d)) { t.gpu = null; return t; }
    t.gpu = device.createTexture({ size: [w, h, t.d], dimension: volume ? "3d" : "2d", mipLevelCount: levels, format: f.format, usage: TEXTURE_BINDING | COPY_DST | COPY_SRC | (usable ? RENDER_ATTACHMENT : 0) | (written ? STORAGE_BINDING : 0) });
    return t;
  }
  const most = (w, h) => Math.floor(Math.log2(Math.max(w, h))) + 1;
  const all = (t) => t.all ??= t.gpu.createView({ dimension: views[t.target], ...(t.format.endsWith("stencil8") ? { aspect: "depth-only" } : {}) });
  // One level of one layer, to draw into.
  function part(t, level = 0, layer = 0) {
    const key = level * 4096 + layer;
    let v = t.parts.get(key);
    if (!v) t.parts.set(key, v = t.gpu.createView({ dimension: "2d", baseMipLevel: level, mipLevelCount: 1, baseArrayLayer: layer, arrayLayerCount: 1 }));
    return v;
  }
  // kind: "s" compares a depth, "p" is for formats that cannot be filtered, "f" for the rest.
  function sampler(t, kind) {
    if (t.sampler && t.samplerKind === kind) return t.sampler;
    const p = t.params, soft = kind !== "p", min = p[0x2801], linear = soft && min !== 0x2600 && min !== 0x2700 && min !== 0x2702, mips = min >= 0x2700, smooth = soft && (min === 0x2703 || min === 0x2702), mag = soft && p[0x2800] === 0x2601;
    const about = {
      addressModeU: wrap[p[0x2802]], addressModeV: wrap[p[0x2803]], addressModeW: wrap[p[0x8072]],
      minFilter: linear ? "linear" : "nearest", magFilter: mag ? "linear" : "nearest", mipmapFilter: smooth ? "linear" : "nearest", lodMaxClamp: mips ? 32 : 0,
      ...(kind === "s" ? { compare: compare[p[0x884d]] } : {}), maxAnisotropy: linear && mag && smooth ? Math.max(1, p[0x84fe]) : 1,
    };
    const key = JSON.stringify(about);
    if (!samplers.has(key)) samplers.set(key, { gpu: device.createSampler(about), id: samplers.size + 1 });
    t.samplerKind = kind;
    return t.sampler = samplers.get(key);
  }
  // ----- from memory
  const bytesOf = (data) => data instanceof Uint8Array ? data : new Uint8Array(data.buffer ?? data, data.byteOffset ?? 0, data.byteLength);
  function write(t, level, x, y, z, w, h, d, format, type, data, unpack) {
    if (!w || !h || !d) return;
    // Whole ground maps only. The copy goes before the pending city pass.
    // Mark the destination in use so a later queue write cannot overtake it.
    if (type === 0x8034 && format === 0x1908 && t.format === "rgba8unorm" && t.target === 0x0de1 &&
        !level && !x && !y && !z && w === t.w && h === t.h && d === 1 &&
        !unpack.flip && !unpack.premultiply && !unpack.row && !unpack.pixels && !unpack.rows && !unpack.images &&
        littleEndian && data instanceof Uint16Array && data.length === w * h && data.byteLength >= 65536) {
      const size = [w, h], source = device.createTexture({ size, format: "r16uint", usage: COPY_DST | TEXTURE_BINDING });
      gl.later(source);
      device.queue.writeTexture({ texture: source }, data, { bytesPerRow: w * 2 }, size);
      gl.counts.bytes += data.byteLength;
      gl.small.unpack5551(source.createView(), part(t));
      t.used = gl.epoch;
      return;
    }
    if (type === 0x8033 || type === 0x8034) return write(t, level, x, y, z, w, h, d, 0x1908, 0x1401, spread16(bytesOf(data), type === 0x8033), { ...unpack, align: 1 });
    if (type === 0x1406 && t.bytes === 2) data = halves(data);
    const unit = t.bytes, given = format === 0x1907 || format === 0x8d98 ? t.channels === 1 ? 1 : 3 : format === 0x1908 ? t.stored : t.channels, texel = given * unit;
    const from = bytesOf(data), row = Math.ceil((unpack.row || w) * texel / unpack.align) * unpack.align, image = (unpack.image || h) * row;
    const start = unpack.pixels * texel + unpack.rows * row + unpack.images * image;
    if (given === t.stored && !unpack.flip && !unpack.premultiply) {
      const need = start + image * (d - 1) + row * (h - 1) + w * texel;
      if (from.length < need) throw Error(`Too little data for ${t.format}: ${from.length} of ${need}`);
      gl.counts.bytes += need - start;
      device.queue.writeTexture({ texture: t.gpu, mipLevel: level, origin: [x, y, z] }, from.subarray(start, need), { bytesPerRow: row, rowsPerImage: unpack.image || h }, [w, h, d]);
      return;
    }
    const out = t.stored * unit, to = new Uint8Array(w * h * d * out), one = unit === 1 ? [255] : unit === 2 ? [0, 60] : [0, 0, 128, 63];
    for (let k = 0; k < d; k++) for (let j = 0; j < h; j++) {
      let a = start + k * image + (unpack.flip ? h - 1 - j : j) * row, b = (k * h + j) * w * out;
      for (let i = 0; i < w; i++, a += texel, b += out) {
        for (let c = 0; c < Math.min(texel, out); c++) to[b + c] = from[a + c];
        if (given === 3) for (let c = 0; c < unit; c++) to[b + 3 * unit + c] = one[c];
        else if (unpack.premultiply && unit === 1 && given === 4) for (let c = 0; c < 3; c++) to[b + c] = Math.round(to[b + c] * to[b + 3] / 255);
      }
    }
    gl.counts.bytes += to.length;
    device.queue.writeTexture({ texture: t.gpu, mipLevel: level, origin: [x, y, z] }, to, { bytesPerRow: w * out, rowsPerImage: h }, [w, h, d]);
  }
  const f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer);
  function halves(data) {
    const to = new Uint16Array(data.length);
    for (let i = 0; i < data.length; i++) {
      f32[0] = data[i];
      const v = u32[0], sign = v >> 16 & 0x8000, e = (v >> 23 & 255) - 112, m = v >> 13 & 1023;
      to[i] = e <= 0 ? sign : e >= 31 ? sign | 31744 : sign | e << 10 | m;
    }
    return to;
  }
  // ----- from a picture: ImageBitmap, canvas, img, video
  function draw(t, level, x, y, z, w, h, source, unpack) {
    if (typeof ImageData !== "undefined" && source instanceof ImageData) return write(t, level, x, y, z, w, h, 1, 0x1908, 0x1401, source.data, { ...unpack, row: source.width, align: 1 });
    // WebGL turns and multiplies everything but an ImageBitmap.
    const bitmap = typeof ImageBitmap !== "undefined" && source instanceof ImageBitmap;
    device.queue.copyExternalImageToTexture({ source, origin: [unpack.pixels, unpack.rows], flipY: unpack.flip && !bitmap }, { texture: t.gpu, mipLevel: level, origin: [x, y, z], premultipliedAlpha: unpack.premultiply && !bitmap }, [w, h]);
  }
  // ----- smaller levels
  // `changed`: the layers of an array written since its smaller levels were made, null for all. A new array
  // is empty, and so are its smaller levels.
  const touch = (t, layer, count = 1) => { if (t.changed) for (let i = 0; i < count; i++) t.changed.add(layer + i); };
  function mipmap(t) {
    const wanted = most(t.w, t.h);
    if (t.levels === 1 && wanted > 1) {
      const old = t.gpu, { w, h, d } = t;
      t.gpu = null;
      allocate(t, t.target, t.internal, w, h, d, wanted);
      t.changed = null; // what is copied over was written before
      gl.encoder().copyTextureToTexture({ texture: old }, { texture: t.gpu }, [w, h, t.d]);
      gl.later(old);
    }
    if (t.target === 0x806f) return shrink(t);
    if (!t.renderable) return void gl.fault("No smaller levels for " + t.format);
    // One new label among 64 took 448 passes. What was drawn into may have changed anywhere.
    const { changed } = t;
    t.changed = t.target === 0x8c1a && !t.drawn ? new Set() : null;
    for (let layer = 0; layer < t.d; layer++) if (!changed || changed.has(layer)) for (let level = 1; level < t.levels; level++) gl.small.copy({ from: part(t, level - 1, layer), to: part(t, level, layer), format: t.format, linear: true });
  }
  // Another format in the place of a finished picture. It is only read from then on.
  function swapFor(t, format) {
    const gpu = device.createTexture({ size: [t.w, t.h, t.d], mipLevelCount: t.levels, format, usage: TEXTURE_BINDING | COPY_DST });
    gl.later(t.gpu);
    Object.assign(t, { gpu, format, id: ++ids, all: null, parts: new Map(), changed: null, renderable: false });
    return gpu;
  }
  return { create, swapFor, allocate, all, part, sampler, write, draw, mipmap, touch, most };
}
