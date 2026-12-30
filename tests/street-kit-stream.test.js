import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { unpackKit } from "../domain/street-kit.js";
import { yardLooks } from "../domain/yards.js";
import { kitModels } from "../presentation/street-kit-models.js";
import { kitWriter, packKitModels } from "../presentation/street-kit-stream.js";

function streams(vertices, indices) {
  return [new Float32Array(3 * vertices), new Int8Array(4 * vertices), new Uint8Array(4 * vertices),
    new Uint16Array(2 * vertices), new Uint32Array(indices)];
}

// Reference the original placement arithmetic, including truncation and wrap
// by the destination arrays. Check bytes rather than rounded coordinates.
function compare(templates, { models, moving, up }) {
  assert.deepEqual([...models.keys()], [...templates.keys()]);
  let vertices = 1, indices = 3;
  for (const { count, corners } of templates.values()) {
    vertices += count;
    indices += corners.length;
  }
  const got = streams(vertices, indices), expected = streams(vertices, indices);
  const [p, n, q, t, index] = expected;
  const add = kitWriter(moving, up, ...got);
  for (const [yaw, tag] of [[0, 0], [1.73, 255], [-.43, -257]]) {
    let v = 1, offset = 3;
    for (const [key, { points, count, corners }] of templates) {
      const x = key / 20, y = -1.375, z = 976.25;
      const c = Math.cos(yaw), s = Math.sin(yaw);
      add(models.get(key), x, y, z, yaw, tag, v, offset);
      for (const i of corners) index[offset++] = v + i;
      for (let k = 0; k < count * 12; k += 12, v++) {
        const a = points[k], b = points[k + 2], nx = points[k + 3], nz = points[k + 5];
        p[3 * v] = x + a * c - b * s;
        p[3 * v + 1] = y + points[k + 1];
        p[3 * v + 2] = z + a * s + b * c;
        n[4 * v] = 126 * (nx * c - nz * s);
        n[4 * v + 1] = 126 * points[k + 4];
        n[4 * v + 2] = 126 * (nx * s + nz * c);
        n[4 * v + 3] = tag;
        for (let j = 0; j < 3; j++) q[4 * v + j] = Math.min(255, 255 * points[k + 6 + j]);
        q[4 * v + 3] = points[k + 9];
        t[2 * v] = 65535 * points[k + 10];
        t[2 * v + 1] = 65535 * points[k + 11];
      }
    }
    got.forEach((array, i) => assert(Buffer.from(array.buffer).equals(Buffer.from(expected[i].buffer)), "stream " + i + " yaw " + yaw));
  }
}

test("all shipped street, platform and yard models are byte-identical after worker transfer", async (t) => {
  const input = Uint8Array.from(readFileSync("public/street-kit.bin")).buffer;
  let received;
  const previous = globalThis.self;
  t.after(() => { if (previous === undefined) delete globalThis.self; else globalThis.self = previous; });
  globalThis.self = { postMessage: (data, transfer) => { received = structuredClone(data, { transfer }); } };
  await import("../street-kit.worker.js");
  self.onmessage({ data: input });
  assert.equal(input.byteLength, 0);
  const { pieces } = unpackKit(received.buffer);
  compare(kitModels([...pieces.values(), ...received.platforms.values(), yardLooks]), received);
});

test("out of range pigment, UV, vertical normal and tag still wrap like typed arrays", () => {
  const points = new Float32Array([0, 2, 1, 0, -1.73, 0, -.2, 2, .5, 510, -.4, 1.7]);
  const templates = new Map([[42, { points, corners: new Uint16Array([0, 0, 0]), count: 1 }]]);
  compare(templates, packKitModels(templates));
});
