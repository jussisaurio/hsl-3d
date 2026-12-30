import test from "node:test";
import assert from "node:assert/strict";
import { traceStation } from "../tools/station-probe.js";
import { packBytes, unpackBytes } from "../infrastructure/packet-bytes.js";

function fixture() {
  class Worker extends EventTarget {
    postMessage(data, transfer) { this.sent = [data, transfer]; }
    reply(data) { this.dispatchEvent(new MessageEvent("message", { data })); }
  }
  class GPUQueue {
    writeBuffer(...args) {
      if (!args[0]) throw Error("Rejected write");
      this.last = args;
    }
  }
  const host = { Worker, GPUQueue };
  traceStation(host);
  return { worker: new Worker(), queue: new GPUQueue(), trace: host.__stationTrace };
}

const station = { key: "9327-4742", generation: 3 };

test("only the final station reply starts staging on both cold and cached visits", () => {
  const packet = { parts: Array.from({ length: 8 }, () => ({ vertices: new Float32Array(9) })) };
  for (const { parts } of [packet, unpackBytes(packBytes(packet)).packet]) {
    const { worker, queue, trace } = fixture();
    const grid = new ArrayBuffer(16);
    worker.postMessage(station, [grid]);
    assert.deepEqual(worker.sent, [station, [grid]]);
    worker.reply({ ...station, openingProgress: true });
    worker.reply({ ...station, openingDownloaded: true });
    worker.reply({ ...station, generation: 2, parts });
    worker.reply({ ...station, key: "9327-4743", parts });
    assert.deepEqual(trace.map(([kind]) => kind), ["dispatch"]);
    worker.reply({ ...station, parts });
    for (const { vertices } of parts) {
      // gpu/context.js sends a byte view of the worker's position attribute.
      const args = [{}, 0, new Uint8Array(vertices.buffer), 0, vertices.byteLength];
      queue.writeBuffer(...args);
      assert.deepEqual(queue.last, args);
    }
    assert.deepEqual(trace.map(([kind, , i]) => [kind, i]), [
      ["dispatch", undefined], ["prepared", 8],
      ...parts.map((_, i) => ["upload", i]),
    ]);
  }
});

test("station writes must match the full range and preserve duplicates and order", () => {
  const { worker, queue, trace } = fixture();
  const a = new Float32Array(12).subarray(3), b = new Float32Array(9);
  worker.postMessage(station);
  worker.reply({ ...station, parts: [{ vertices: a }, { vertices: b }] });
  queue.writeBuffer({}, 0, a.slice());
  queue.writeBuffer({}, 0, a.buffer, 0, a.byteLength);
  queue.writeBuffer({}, 0, a, 0, 3);
  assert.throws(() => queue.writeBuffer(null, 0, b), /Rejected write/);
  assert.equal(trace.length, 2);
  queue.writeBuffer({}, 0, b);
  queue.writeBuffer({}, 0, a.buffer, a.byteOffset, a.byteLength);
  queue.writeBuffer({}, 0, new Float32Array(a.buffer), 3, 9);
  assert.deepEqual(trace.slice(2).map(([, , i]) => i), [1, 0, 0]);
});
