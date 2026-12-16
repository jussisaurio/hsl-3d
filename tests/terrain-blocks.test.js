import {
  Mesh,
  PerspectiveCamera,
  Frustum,
  Matrix4,
  Box3,
  Vector3,
} from "three";
import assert from "node:assert/strict";
import { terrainMesh } from "../terrain-mesh.js";
import { clipGround } from "../relief-view.js";
import { localTerrain, clipTerrain } from "../terrain-blocks.js";
import { sampleTile } from "../surface.js";
import { loadTerrain, heightAt } from "../terrain.js";
import { readFileSync } from "node:fs";
globalThis.fetch = async () => new Response(readFileSync("public/terrain.bin"));
await loadTerrain();
const src = terrainMesh(1216, 76),
  layout = localTerrain();
const triangles = (g) => {
  const a = g.index.array;
  const out = [];
  for (let i = 0; i < a.length; i += 3)
    out.push(a[i] * 1e8 + a[i + 1] * 1e4 + a[i + 2]);
  return out.sort((a, b) => a - b);
};
assert.deepEqual(triangles(src), triangles(layout));
const tiles = [];
for (let x = -2; x <= 2; x++)
  for (let y = -2; y <= 2; y++) {
    const h = sampleTile(x, y, heightAt);
    const old = new Mesh(src.clone()),
      next = new Mesh(localTerrain());
    for (const m of [old, next]) {
      m.position.set(1216 * x, 0, 1216 * y);
      m.updateMatrixWorld();
      h.forEach((v, i) => m.geometry.attributes.position.setY(i, v));
      m.geometry.computeBoundingSphere();
    }
    old.onBeforeRender = clipGround(old.geometry, h, 76, 1216);
    clipTerrain(next, h);
    tiles.push([old, next]);
  }
const frustum = new Frustum(),
  bounds = new Box3(),
  point = new Vector3();
for (const d of [1370, 500, 40]) {
  let count = 0,
    total = 0,
    calls = 0,
    checked = 0, skipped = 0;
  for (let a = 0; a < 24; a++) {
    const camera = new PerspectiveCamera(
      45,
      a % 2 ? 1.65 : 390 / 844,
      1,
      90000,
    );
    camera.position.set(
      185 + d * Math.cos(0.55) * Math.cos(a),
      5 + d * Math.sin(0.55),
      515 + d * Math.cos(0.55) * Math.sin(a),
    );
    camera.lookAt(185, 5, 515);
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(
      new Matrix4().multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse,
      ),
    );
    for (const [old, m] of tiles) {
      if (!frustum.intersectsObject(m)) continue;
      const g = m.geometry,
        p = g.attributes.position,
        indices = g.index.array;
      const visible = new Uint8Array(indices.length / 3);
      old.onBeforeRender(null, null, camera, old.geometry);
      total += old.geometry.drawRange.count / 3;
      m.onBeforeRender(null, null, camera);
      function record() {
        const { start, count: n } = g.drawRange;
        visible.fill(1, start / 3, (start + n) / 3);
        count += n / 3;
      }
      record();
      m.onAfterRender(
        {
          renderBufferDirect() {
            calls++;
            record();
          },
        },
        null,
        camera,
      );
      if (!m.intersectsFrustum(frustum)) {
        assert(!visible.some(Boolean), "Rejected nonempty terrain");
        skipped++;
      }
      assert.equal(g.drawRange.count, Infinity);
      for (let i = 0; i < visible.length; i++)
        if (!visible[i]) {
          bounds.makeEmpty();
          for (let j = 0; j < 3; j++)
            bounds.expandByPoint(
              point.fromBufferAttribute(p, indices[i * 3 + j]).add(m.position),
            );
          if (frustum.intersectsBox(bounds))
            assert.fail("Missed terrain at " + [a, d, i]);
          checked++;
        }
    }
  }
  assert(count < total * (d === 1370 ? 0.8 : d === 500 ? 0.5 : 0.1));
  assert(calls <= 5 * 24);
  console.log({
    d,
    old: total / 24,
    new: count / 24,
    extraDraws: calls / 24,
    checked, skipped,
  });
}

for (const [, m] of tiles) {
  const g = m.geometry;
  assert.equal(g.index, layout.index);
  assert.equal(g.attributes.uv, layout.attributes.uv);
  assert.notEqual(g.attributes.position, layout.attributes.position);
  let disposed = false;
  g.addEventListener("dispose", () => {
    disposed = true;
    assert.equal(g.index, null);
    assert.equal(g.attributes.uv, undefined);
    assert(g.attributes.position);
  });
  g.dispose();
  assert(disposed);
}
assert.deepEqual(triangles(src), triangles(localTerrain()));
