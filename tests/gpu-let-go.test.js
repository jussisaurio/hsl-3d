// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";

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
