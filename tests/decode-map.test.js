import assert from "node:assert/strict";
import { decodeMap } from "../decode-map.js";

const { Worker, createImageBitmap } = globalThis;
let mock;
const requests = [];
globalThis.createImageBitmap = async (source, options) => ({ source, options });
globalThis.Worker = class extends EventTarget {
  constructor() {
    super();
    mock = this;
  }
  postMessage(data) {
    if (data.source === "bad clone") throw new Error("DataCloneError");
    requests.push(data);
  }
  terminate() {
    this.stopped = true;
  }
};
try {
  const options = { imageOrientation: "flipY", resizeWidth: 640 };
  const a = decodeMap("a", options),
    b = decodeMap("b");
  assert.deepEqual(requests[0].options, options);
  assert.notEqual(requests[0].id, requests[1].id);
  mock.onmessage({ data: { id: requests[1].id, image: "small" } });
  mock.onmessage({ data: { id: requests[0].id, image: "large" } });
  assert.deepEqual(await Promise.all([a, b]), ["large", "small"]);
  const failed = decodeMap("bad");
  mock.onmessage({ data: { id: requests.at(-1).id, error: "invalid image" } });
  await assert.rejects(failed, /invalid image/);
  assert.equal((await decodeMap("bad clone")).source, "bad clone");
  const c = decodeMap("c", options),
    d = decodeMap("d");
  mock.dispatchEvent(new Event("messageerror"));
  assert(mock.stopped);
  mock.onerror();
  let closed = 0;
  mock.onmessage({ data: { id: requests.at(-1).id, image: { close() { closed++; } } } });
  assert.equal(closed, 1);
  assert(mock.stopped);
  assert.deepEqual(await c, { source: "c", options });
  assert.equal((await d).source, "d");
  assert.equal((await decodeMap("e")).source, "e");
  assert.equal(requests.length, 5);
} finally {
  globalThis.Worker = Worker;
  globalThis.createImageBitmap = createImageBitmap;
}
console.log("Image request order, decode errors and worker fallback passed");

// Exercise the actual decoder and its transfer list. Only Blob handles
// cross to the worker before normals, bounds and corrected UVs are ready.
const previousSelf = globalThis.self;
let posted;
globalThis.self = {
  postMessage(data, transfer) {
    posted = { data, transfer };
  },
};
globalThis.createImageBitmap = async () => ({});
try {
  await import("../decode-map.worker.js");
  const source = new Blob([
    new Float32Array([0, 0, 0, 0.3, 0.5, 5, 0, 0, 0.3, 0.5, 0, 8, 0, 0.3, 0.5]),
  ]);
  await self.onmessage({ data: { id: 8, page: { source } } });
  const { mesh, image } = posted.data;
  assert.equal(posted.data.id, 8);
  assert.deepEqual(posted.transfer, [
    image,
    mesh.vertices.buffer,
    mesh.normals.buffer,
    mesh.boxes.buffer,
  ]);
  assert.equal(mesh.boxes.length,6);
  assert.deepEqual(mesh.center, [2.5, 4, 0]);
  assert(mesh.vertices[3] < 0);
  let closed = 0;
  globalThis.createImageBitmap = async () => ({ close() { closed++; } });
  self.postMessage = data => {
    if (data.image) throw Error("transfer failed");
    posted = data;
  };
  await self.onmessage({ data: { id: 9 } });
  assert.equal(closed, 1);
  assert.match(posted.error, /transfer failed/);
  assert.deepEqual(Array.from(mesh.normals), [0, 0, 1, 0, 0, 1, 0, 0, 1]);
} finally {
  globalThis.self = previousSelf;
  globalThis.createImageBitmap = createImageBitmap;
}
console.log("Detail geometry, lighting normals and atlas prepared off-thread");
