import assert from "node:assert/strict";
import test from "node:test";
import { partGeometry } from "../metro-way.js";
import { surveyBounds } from "../survey-bounds.js";

test("metro workers send full spheres and cluster just the visible passage indices", async () => {
  let reply;
  globalThis.self = {
    postMessage(data, transfer) {
      if (data.solid.boxes) assert.ok(transfer.includes(data.solid.boxes.buffer));
      reply = structuredClone(data, { transfer });
    },
  };
  try {
    await import("../metro-mesh.worker.js");
    for (const data of [null, "stairs"]) {
      self.onmessage({ data });
      const { solid, clear } = reply;
      const passages = partGeometry(solid);
      for (const part of [solid, clear].filter(Boolean)) {
        assert.ok(part.sphere);
        // Other station workers still use Three on the page.
        const ordinary = partGeometry({ ...part, sphere: undefined });
        assert.deepEqual(partGeometry(part).boundingSphere, ordinary.boundingSphere);
      }
      if (!data) {
        assert.ok(passages.index.count < solid.index.length);
        assert.deepEqual(solid.boxes, surveyBounds(passages.attributes.position.array, 3, passages.index.array));
      } else {
        assert.equal(solid.boxes, undefined);
      }
    }
  } finally {
    delete globalThis.self;
  }
});
