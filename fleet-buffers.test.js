import { carModel } from "./car-model.js";
import {person} from "./pedestrian-model.js";
import assert from "node:assert/strict";
import { InstancedBufferAttribute } from "three";
import { model, closeModel } from "./vehicle-model.js";
import { layoutCarriage } from "./carriage-atlas.js";
import { indexVehicle, unpackVehicle, uploadInstances } from "./fleet-buffers.js";

let original = 0, packed = 0;
const verify = (expected, actual) => {
  const index = actual.index.array;
  assert.equal(index.length, expected.attributes.position.count);
  assert.equal(index.BYTES_PER_ELEMENT, actual.attributes.position.count <= 65535 ? 2 : 4);
  packed += index.byteLength;
  for (const [name, { array, itemSize }] of Object.entries(expected.attributes)) {
    const source = actual.getAttribute(name);
    assert.equal(source.itemSize, itemSize);
    assert.equal(source.count, actual.attributes.position.count);
    const expanded = new Float32Array(array.length);
    for (let i = 0; i < index.length; i++)
      for (let j = 0; j < itemSize; j++)
        expanded[i * itemSize + j] = source.array[index[i] * itemSize + j];
    assert(Buffer.from(expanded.buffer).equals(Buffer.from(array.buffer)), name);
    original += array.byteLength;
    packed += source.array.byteLength;
  }
};

// Exercise the real worker message and transfer contracts in Node.
globalThis.self = {
  postMessage(message, transfer) {
    const { mode, parts, layout, opening } = structuredClone(message, { transfer });
    if (mode === "cars") {
      assert.equal(parts.length, 2);
      parts.forEach((part, i) => verify(carModel(i === 0), unpackVehicle(part)));
      return;
    }
    if (mode === "pedestrians") {
      const near = person(true), copy = unpackVehicle(parts[0]);
      assert.deepEqual(copy.index.array,near.index.array);
      for (const [name,attr] of Object.entries(near.attributes))
        assert.deepEqual(copy.getAttribute(name).array,attr.array);
      const far = person(), decoded = unpackVehicle(parts[1]).toNonIndexed();
      for (const [name,attr] of Object.entries(far.attributes))
        assert.deepEqual(decoded.getAttribute(name).array,attr.array);
      return;
    }
    const expected = parts.length === 1 ? [model(mode, !opening)] : closeModel(mode);
    if (mode === "train" && parts.length === 2)
      assert.deepEqual(layout, layoutCarriage(expected[0]));
    parts.forEach((part, i) => verify(expected[i], unpackVehicle(part)));
  },
};
await import("./cabin.worker.js");
self.onmessage({ data: "opening" });
self.onmessage({ data: "shells" });
self.onmessage({ data: ["bus", "tram", "train"] });
delete globalThis.self;
for (const mode of ["bus", "tram", "train", "ferry"]) {
  const far = model(mode, false);
  verify(far, indexVehicle(far.clone()));
}
assert(packed < original * 0.55);
console.log("Vehicle geometry bytes", { original, packed });

for (const size of [2, 4, 16]) {
  const attribute = new InstancedBufferAttribute(new Float32Array(1024 * size), size);
  uploadInstances(attribute, 1024);
  uploadInstances(attribute, 3);
  assert.equal(attribute.version, 2);
  assert.deepEqual(attribute.updateRanges, [{ start: 0, count: 3 * size }]);
}
