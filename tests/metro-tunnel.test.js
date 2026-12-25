import { test } from "node:test";
import assert from "node:assert/strict";
import { tunnel } from "../metro-tunnel.js";

test("the rock has no cracks: strips share the place and the direction of every seam", () => {
  const { mesh } = tunnel(2), { position, shape } = mesh.geometry.attributes, seams = new Map();
  for (let i = 0; i < position.count; i++) {
    if (shape.getZ(i) !== 0) continue;
    const place = [position.getX(i), position.getY(i), position.getZ(i)].map((v) => v.toFixed(4)).join();
    const push = [shape.getX(i), shape.getY(i), shape.getW(i)].map((v) => v.toFixed(4)).join();
    assert.equal(seams.get(place) ?? push, push, "at " + place);
    seams.set(place, push);
  }
  assert(seams.size > 30);
});
