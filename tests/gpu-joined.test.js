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

// Safari answers it only when its graphics process has caught up. These files
// run inside a picture, which then stood still for that long.
test("Nothing is mapped in the middle of a picture", () => {
  for (const file of ["small.js", "vertices.js", "textures.js"]) {
    const text = readFileSync(new URL("../gpu/" + file, import.meta.url), "utf8");
    assert.doesNotMatch(text, /mappedAtCreation|\.getMappedRange/, file);
  }
});
