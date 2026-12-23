import assert from "node:assert/strict";
import * as T from "three";
import { lawn, bladePatch } from "../meadow.js";
import { sampleTile, localHeight } from "../surface.js";

const patch = bladePatch(),
  { position, uv, blade } = patch.attributes;
assert(patch.index.count / 3 <= 648);
assert.equal(position.count, blade.count);
assert.equal(position.count, uv.count);
assert(patch.index.array.every((k) => k >= 0 && k < position.count));
assert(uv.array.every((v) => v >= 0 && v <= 1));
assert.deepEqual(bladePatch().attributes.position.array, position.array);
const relief = (x, z) => Math.sin(x * 0.15) * Math.cos(z * 0.13) * 2;
const grid = sampleTile(0, 0, relief);
const mask = new Uint8Array((768 * 768) / 8);
globalThis.document = {
  createElement() {
    return {
      getContext() {
        return {
          beginPath() {},
          moveTo() {},
          quadraticCurveTo() {},
          fill() {},
        };
      },
    };
  },
};
try {
  for (const compact of [false, true]) {
    const entry = {
      compact,
      group: new T.Group(),
      ground: {
        position: new T.Vector3(),
        material: { uniforms: { aerial: {}, base: {} } },
      },
    };
    const update = lawn(entry, mask, relief);
    const camera = { position: new T.Vector3(40, 3, 40) };
    update(camera);
    assert(!entry.blades.visible);
    mask.fill(255);
    camera.position.x = 44;
    update(camera);
    const mesh = entry.blades;
    assert(mesh.count > 0 && mesh.count <= (compact ? 113 : 253));
    const m = new T.Matrix4();
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, m);
      const [a, b, c, d] = m.elements;
      for (const [u, v] of [
        [0.25, 0.25],
        [0.8, 0.3],
        [0.85, 0.99],
        [0.65, 0.35],
      ]) {
        const y =
          u + v <= 1
            ? a + (b - a) * u + (c - a) * v
            : d + (c - d) * (1 - u) + (b - d) * (1 - v);
        assert(
          Math.abs(
            y -
              localHeight(grid, m.elements[12] + 2 * u, m.elements[14] + 2 * v),
          ) < 1e-5,
        );
      }
    }
    camera.position.y = 100;
    update(camera);
    assert.equal(mesh.visible, false);
    camera.position.y = 3;
    update(camera);
    assert(mesh.visible);
    camera.position.x = -80;
    update(camera);
    assert(!mesh.visible);
    mask.fill(0);
  }
} finally {
  delete globalThis.document;
}
console.log(
  "Verified lawn topology, terrain contact, mask and distance limits",
);
