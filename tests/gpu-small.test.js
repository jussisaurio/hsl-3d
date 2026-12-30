import test from "node:test";
import assert from "node:assert/strict";
import { makeSmall } from "../gpu/small.js";
import { makeVolume } from "../gpu/volume.js";
import { makeTextures, spread16 } from "../gpu/textures.js";

// A new pipeline waits for those of the workers in Safari, and every picture with it.
test("The copies of every visit are asked for at the start, before a picture needs one", () => {
  const asked = [], thing = () => ({}), made = (recipe) => { asked.push(recipe); return { getBindGroupLayout: thing }; };
  const pass = { setPipeline() {}, setBindGroup() {}, setViewport() {}, draw() {}, end() {} };
  const device = { createSampler: thing, createShaderModule: thing, createBindGroupLayout: thing, createPipelineLayout: thing, createBindGroup: thing, createRenderPipeline: made };
  const encoder = () => ({ beginRenderPass: () => pass });
  const small = makeSmall(device, encoder), smaller = makeVolume(device, encoder), start = asked.length;
  assert(start > 0);
  small.copy({ from: {}, to: {}, format: navigator.gpu?.getPreferredCanvasFormat() ?? "bgra8unorm", flip: true });
  for (const format of ["rgba8unorm", "rgba8unorm-srgb", "r8unorm", "rg8unorm"]) small.copy({ from: {}, to: {}, format, linear: true });
  small.unpack5551({}, {});
  small.depth({ from: {}, to: {}, format: "depth32float", samples: 4 });
  smaller({ gpu: { createView: thing }, format: "rg8unorm", d: 4, levels: 2 });
  assert.equal(asked.length, start);
  small.copy({ from: {}, to: {}, format: "r16float" });
  assert.equal(asked.length, start + 1);
});

test("16-bit colours become the same four bytes as before, for every value", async () => {
  const all = new Uint16Array(65536).map((_, i) => i), bytes = new Uint8Array(all.buffer);
  const even = spread16(bytes, true), five = spread16(bytes, false);
  for (let v = 0; v < 65536; v++) {
    const four = [12, 8, 4, 0].map((k) => (v >> k & 15) * 17), other = [11, 6, 1].map((k) => Math.trunc((v >> k & 31) * 255 / 31)).concat((v & 1) * 255);
    for (let c = 0; c < 4; c++) if (even[4 * v + c] !== four[c] || five[4 * v + c] !== other[c]) assert.fail("value " + v);
  }
});

test("a packed ground map uploads just the requested view as RGBA bytes", () => {
  const thing = () => ({}), writes = [];
  const device = { createSampler: thing, createShaderModule: thing, createRenderPipeline: thing, createTexture: thing, queue: { writeTexture: (...args) => writes.push(args) } };
  const counts = { bytes: 0 }, textures = makeTextures({ device, counts }), t = textures.create();
  textures.allocate(t, 0x0de1, 0x8057, 3, 1, 1, 1);
  const pixels = new Uint16Array([0xffff, 0xf801, 0x07c0, 0x003f, 0xffff]);
  textures.write(t, 0, 0, 0, 0, 3, 1, 1, 0x1908, 0x8034, pixels.subarray(1, 4), { align: 1, pixels: 0, rows: 0, images: 0 });
  assert.equal(counts.bytes, 12);
  assert.deepEqual(writes, [[
    { texture: t.gpu, mipLevel: 0, origin: [0, 0, 0] },
    new Uint8Array([255, 0, 0, 255, 0, 255, 0, 0, 0, 0, 255, 255]),
    { bytesPerRow: 12, rowsPerImage: 1 }, [3, 1, 1],
  ]]);
});

test("only the layers of an array that were written get new smaller levels", () => {
  const copies = [], thing = () => ({}), device = { features: new Set(), createSampler: thing, createShaderModule: thing, createBindGroupLayout: thing, createPipelineLayout: thing, createComputePipeline: () => ({ getBindGroupLayout: thing }), createRenderPipeline: () => ({ getBindGroupLayout: thing }), createTexture: () => ({ createView: (v) => v }), queue: { writeTexture() {} } };
  const gl = { device, encoder: () => ({}), later() {}, counts: { bytes: 0 }, small: { copy: ({ to }) => copies.push(to.baseArrayLayer) } };
  const textures = makeTextures(gl), made = () => { textures.mipmap(t); return [...new Set(copies.splice(0))]; }, t = textures.create();
  textures.allocate(t, 0x8c1a, 0x8058, 8, 8, 5, 4);
  assert.deepEqual(made(), [], "new storage is empty on every level");
  textures.touch(t, 0, 5);
  assert.deepEqual(made(), [0, 1, 2, 3, 4]);
  assert.deepEqual(made(), []);
  textures.touch(t, 1);
  textures.touch(t, 3, 2);
  assert.deepEqual(made(), [1, 3, 4]);
  // A target may have been drawn into anywhere.
  t.drawn = true; t.changed = null;
  made();
  assert.deepEqual(made(), [0, 1, 2, 3, 4]);
  t.drawn = false;
  textures.allocate(t, 0x8c1a, 0x8058, 8, 8, 2, 4);
  textures.touch(t, 1);
  assert.deepEqual(made(), [1]);
  // Made again with more levels, everything written before needs them.
  textures.allocate(t, 0x8c1a, 0x8058, 8, 8, 2, 1);
  textures.touch(t, 1);
  gl.encoder = () => ({ copyTextureToTexture() {} });
  assert.deepEqual(made(), [0, 1]);
});

test("a whole 5551 map sends one packed view, with a temporary source until submission", () => {
  const thing = () => ({}), writes = [], later = [], copies = [];
  const device = {
    createSampler: thing, createShaderModule: thing, createRenderPipeline: thing,
    createTexture: (spec) => ({ ...spec, createView() { return this; } }),
    queue: { writeTexture: (...args) => writes.push(args) },
  };
  const gl = { device, epoch: 4, later: (source) => later.push(source), counts: { bytes: 0 },
    small: { unpack5551: (from, to) => copies.push([from, to]) } };
  const textures = makeTextures(gl), t = textures.create(), side = 256;
  textures.allocate(t, 0x0de1, 0x8057, side, side, 1, 1);
  const pixels = new Uint16Array(side * side + 1).subarray(1);
  const put = (w, data, flip = false) => textures.write(t, 0, 0, 0, 0, w, side, 1, 0x1908, 0x8034, data,
    { align: 1, pixels: 0, rows: 0, images: 0, flip });
  put(side, pixels);
  const [source] = later;
  assert.equal(source.format, "r16uint");
  assert.deepEqual(copies, [[source, t.gpu]]);
  assert.equal(gl.counts.bytes, pixels.byteLength);
  assert.equal(t.used, gl.epoch);
  assert.equal(writes[0][1], pixels);
  assert.deepEqual(writes, [[{ texture: source }, pixels, { bytesPerRow: side * 2 }, [side, side]]]);
  // Neither a partial picture nor a transformed upload may clear the destination.
  put(side / 2, pixels.subarray(0, pixels.length / 2));
  put(side, pixels, true);
  assert.equal(copies.length, 1);
  assert.equal(writes.length, 3);
  assert.equal(writes[1][0].texture, t.gpu);
  assert.equal(writes[2][0].texture, t.gpu);
});
