// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { BufferAttribute, DynamicDrawUsage } from "three";
import { prefixStream } from "../gpu/stream-prefix.js";

// A card that only remembers what was destroyed. Whatever else is asked of it, it answers.
const destroyed = [], sent = [];
const anything = (own = {}) => new Proxy(() => {}, {
  get: (_, name) => name in own ? own[name] : name === "then" ? undefined : name === Symbol.toPrimitive ? () => 0 : anything(),
  apply: () => anything(), set: (_, name, value) => { own[name] = value; return true; },
});
const thing = ({ label, size }) => anything({ size, label, destroy() { destroyed.push(this.size); } });
const device = anything({
  createBuffer: thing, createTexture: thing, lost: new Promise(() => {}), features: new Set(), addEventListener() {},
  createRenderPipelineAsync: () => new Promise(() => {}), createComputePipelineAsync: () => new Promise(() => {}),
  queue: anything({ submit: () => sent.push(destroyed.length), onSubmittedWorkDone: async () => {} }),
});
const flags = new Proxy({}, { get: (_, name) => typeof name === "string" ? 1 : undefined });
Object.assign(globalThis, { GPUBufferUsage: flags, GPUTextureUsage: flags });
Object.defineProperty(globalThis, "navigator", { configurable: true, value: { userAgent: "", gpu: {
  getPreferredCanvasFormat: () => "rgba8unorm", requestAdapter: async () => ({ info: {}, features: new Set(), requestDevice: async () => device }) } } });
const { openContext } = await import("../gpu/context.js");
const gl = await openContext({ width: 8, height: 8, getContext: () => anything() });
await new Promise(setImmediate);

const filled = (size) => { const b = gl.createBuffer(); gl.bindBuffer(0x8892, b); gl.bufferData(0x8892, new Uint8Array(size), 0x88e4); return b; };
const wait = () => new Promise(setImmediate);

test("a fresh stream uploads the live prefix and can grow into its full allocation", () => {
  const target = 0x8892, data = new Uint16Array(1024);
  const attr = new BufferAttribute(data, 2);
  prefixStream(attr);
  attr.addUpdateRange(0, 40);
  const buffer = gl.createBuffer();
  gl.bindBuffer(target, buffer);
  const start = gl.counts.bytes;
  gl.bufferData(target, data, DynamicDrawUsage);
  assert.equal(buffer.gpu.size, 2048);
  assert.equal(gl.counts.bytes - start, 80);
  const allocation = buffer.gpu;
  gl.bufferSubData(target, 0, data, 0, 960);
  assert.equal(buffer.gpu, allocation);
  assert.equal(gl.counts.bytes - start, 80 + 1920);
  // Reuse, explicit views, unmarked streams and sparse edits remain ordinary writes.
  const size = () => {
    const bytes = gl.counts.bytes;
    gl.bufferData(target, data, DynamicDrawUsage);
    return gl.counts.bytes - bytes;
  };
  assert.equal(size(), 2048);
  gl.bindBuffer(target, gl.createBuffer());
  const before = gl.counts.bytes;
  gl.bufferData(target, data, DynamicDrawUsage, 10, 100);
  gl.bindBuffer(target, gl.createBuffer());
  gl.bufferData(target, data.slice(), DynamicDrawUsage);
  assert.equal(gl.counts.bytes - before, 200 + 2048);
  attr.addUpdateRange(60, 4);
  gl.bindBuffer(target, gl.createBuffer());
  assert.equal(size(), 2048);
  attr.clearUpdateRanges();
  attr.addUpdateRange(12, 4);
  gl.bindBuffer(target, gl.createBuffer());
  assert.equal(size(), 2048);
});

test("no copy selection draws all, an explicit empty selection draws none", () => {
  const copies = gl.getExtension("HSL_copies");
  assert.equal(gl.emptyCopies(), false);
  copies.next([]);
  assert.equal(gl.emptyCopies(), true);
  copies.next([0, 3]);
  assert.equal(gl.emptyCopies(), false);
  copies.next(null);
  assert.equal(gl.emptyCopies(), false);
});

test("packed vectors and matrices reuse a uniform block only until a value changes", () => {
  const p = gl.createProgram();
  p.f = new Float32Array(32).fill(-1);
  p.words = { layout: [
    { name: "poses", type: "vec4", size: 3, offset: 0, stride: 16 },
    { name: "camera", type: "mat4", size: 0, offset: 48, stride: 64 },
  ] };
  const poses = gl.getUniformLocation(p, "poses[1]"), camera = gl.getUniformLocation(p, "camera");
  const values = Float32Array.from({ length: 24 }, (_, i) => i);
  const upload = () => {
    gl.uniform4fv(poses, values.subarray(0, 8));
    gl.uniformMatrix4fv(camera, false, values.subarray(8));
  };
  p.dirty = true;
  upload();
  assert.deepEqual(p.f, Float32Array.of(-1, -1, -1, -1, ...values, -1, -1, -1, -1));
  p.dirty = false;
  upload();
  assert.equal(p.dirty, false);
  for (const i of [7, 23]) {
    values[i]++;
    upload();
    assert.equal(p.dirty, true);
    assert.equal(p.f[i + 4], values[i]);
    p.dirty = false;
  }
  gl.uniform4fv(poses, new Float32Array(24)); // excess vectors must not overwrite the camera
  assert.deepEqual(p.f.subarray(4, 12), new Float32Array(8));
  assert.deepEqual(p.f.subarray(12, 28), values.subarray(8));
});

test("what is let go leaves the card although nothing is drawn", async () => {
  const buffer = filled(4096), texture = gl.createTexture();
  gl.bindTexture(0x0de1, texture);
  gl.texStorage2D(0x0de1, 1, 0x8058, 32, 16);
  await wait();
  destroyed.length = 0;
  gl.deleteBuffer(buffer);
  gl.deleteTexture(texture);
  assert.deepEqual(destroyed, [], "not before what this task has asked for is sent");
  await wait();
  assert.deepEqual(destroyed, [4096, [32, 16, 1]]);
});
test("nothing is destroyed twice, and what is deleted later goes too", async () => {
  destroyed.length = 0;
  const one = filled(64), two = filled(128);
  gl.deleteBuffer(one);
  gl.deleteBuffer(one);
  await wait();
  gl.deleteBuffer(two);
  await wait();
  assert.deepEqual(destroyed, [64, 128]);
});
test("a command that uses it is sent before it goes", async () => {
  const buffer = filled(256);
  await wait();
  destroyed.length = sent.length = 0;
  gl.encoder();
  gl.deleteBuffer(buffer);
  await wait();
  assert.deepEqual([destroyed, sent], [[256], [0]]);
});
