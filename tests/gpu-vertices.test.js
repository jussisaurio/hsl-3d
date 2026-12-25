import test from "node:test";
import assert from "node:assert/strict";
import { widen } from "../gpu/vertices.js";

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
