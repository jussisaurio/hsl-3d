import test from "node:test";
import assert from "node:assert/strict";
import { vertexBindings, widen } from "../gpu/vertices.js";

test("queued and replayable draws keep their buffers when a later upload replaces one", () => {
  const a = {}, b = {}, c = {};
  const bind = [{ source: { gpu: a }, offset: 32 }, { source: { gpu: b }, offset: 12 }];
  const plan = { bind };
  const first = vertexBindings(plan);
  assert.equal(vertexBindings(plan), first);
  bind[1].source.gpu = c;
  const next = vertexBindings(plan);
  assert.notEqual(first, next);
  assert.equal(first[2], b);
  assert.equal(next[2], c);
  assert.equal(next[0], a);
  assert.equal(next[3], 12);
  assert.equal(vertexBindings(plan), next);
});

const formats = (arrayStride, ...attributes) => widen({ arrayStride, attributes: attributes.map(([offset, format]) => ({ offset, format })) }).attributes.map((a) => a.format);

test("a single part is read with a format that every Safari knows", () => {
  assert.deepEqual(formats(4, [0, "uint8"]), ["uint8x4"]);
  assert.deepEqual(formats(8, [0, "snorm8x2"], [4, "uint8"]), ["snorm8x2", "uint8x4"]);
  assert.deepEqual(formats(4, [2, "unorm8"]), ["unorm8x2"]);
  assert.deepEqual(formats(4, [2, "uint16"]), ["uint16"]);
  assert.deepEqual(formats(8, [0, "uint16"]), ["uint16x4"]);
});

test("nothing is read beyond the stride, and the rest stays the same object", () => {
  assert.deepEqual(formats(4, [3, "uint8"]), ["uint8"]);
  const plain = { arrayStride: 12, attributes: [{ offset: 0, format: "float32x3" }] };
  assert.equal(widen(plain), plain);
});
