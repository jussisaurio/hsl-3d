import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { makeVertices } from "../gpu/vertices.js";

const card = {
  limits: { maxVertexBuffers: 8 },
  createShaderModule: () => ({}), createComputePipeline: () => ({}),
  createBuffer: ({ size }) => ({ size, destroy() {} }),
};
const float = 0x1406;
const stream = (size, divisor) => ({ on: true, type: float, size, stride: 0, offset: 0, normalized: false, integer: false, divisor, buffer: { gpu: {}, size: 4096, version: 1 } });
const mesh = (corners, instances) => {
  const slots = [...Array(corners).fill(0), ...Array(instances).fill(1)].map((divisor) => stream(3, divisor));
  const words = { attributes: slots.map((_, location) => ({ name: "a" + location, type: "vec3", location, columns: 1 })) };
  return { slots, ...makeVertices({ device: card }).layoutOf(slots, words, false) };
};

test("What changes with every instance is joined only when nothing else helps", () => {
  assert.equal(mesh(4, 4).joined.length, 0);
  // A bus: too many buffers, but few enough once its corners share one.
  const bus = mesh(4, 7);
  assert.equal(bus.layout.length, 8);
  assert.deepEqual(bus.joined.map((j) => j.list.map((a) => a.divisor)), [[0, 0, 0, 0]]);
  for (let i = 4; i < 11; i++) assert(bus.bind.some(({ source }) => source === bus.slots[i].buffer));
  // Ten streams fit in no other way.
  const crowded = mesh(4, 10);
  assert.equal(crowded.layout.length, 2);
  assert.equal(crowded.joined.length, 2);
});

test("The source of a joined buffer goes when nobody draws from it, and comes back", async () => {
  const gone = [], sent = [], anything = new Proxy(() => {}, { get: (_, name) => name === Symbol.toPrimitive ? () => 0 : anything, apply: () => anything });
  const device = { ...card, queue: { writeBuffer() {}, submit: () => sent.push(1) }, createCommandEncoder: () => anything, createBindGroup: () => ({}), createComputePipeline: () => ({ getBindGroupLayout: () => ({}) }), createComputePipelineAsync: async () => ({ getBindGroupLayout: () => ({}) }) };
  const gl = { device, epoch: 0, later: (b) => gone.push(b) }, { layoutOf, refresh, whole, drop } = makeVertices(gl);
  const bytes = (more) => ({ on: true, type: 0x1401, size: 3, stride: 0, offset: 0, normalized: true, divisor: 0, buffer: { gpu: { size: 300 }, size: 300, version: 1, used: -1 }, ...more });
  const drawn = bytes(), quiet = bytes(), changing = bytes(), slots = [drawn, quiet, changing];
  const { joined: [j] } = layoutOf(slots, { attributes: slots.map((_, location) => ({ name: "a" + location, type: "vec3", location, columns: 1 })) }, false);
  drawn.buffer.used = 5;
  changing.buffer.version = 2;
  refresh(j);
  refresh(j);
  assert.equal(gone.length, 0, "not at once");
  gl.epoch = 100;
  refresh(j);
  assert.equal(gone.length, 0, "not before there is a way back");
  await new Promise(setImmediate);
  gl.epoch = 200;
  refresh(j);
  assert.equal(gone.length, 1);
  assert(drawn.buffer.gpu && changing.buffer.gpu && !quiet.buffer.gpu);
  const before = sent.length;
  assert(whole(quiet.buffer).gpu && sent.length === before + 1);
  gl.epoch = 1000;
  refresh(j);
  assert(!quiet.buffer.gpu, "and goes again");
  drop(j);
  assert(quiet.buffer.gpu && gone.at(-1) === j.gpu, "the joined one does not take the last copy with it");
});

// Safari answers it only when its graphics process has caught up. These files
// run inside a picture, which then stood still for that long.
test("Nothing is mapped in the middle of a picture", () => {
  for (const file of ["small.js", "vertices.js", "textures.js"]) {
    const text = readFileSync(new URL("../gpu/" + file, import.meta.url), "utf8");
    assert.doesNotMatch(text, /mappedAtCreation|\.getMappedRange/, file);
  }
});
