import assert from "node:assert/strict";
import {
  Frustum,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  PerspectiveCamera,
  Vector3,
} from "three";
import { clipCarriage } from "./carriage-view.js";

// Check every omitted triangle in world space, independently of the local
// cluster boxes. Both train poses include curvature and grade changes.
export function checkCarriage(geometry, boxes) {
  const mesh = new InstancedMesh(geometry, undefined, 2);
  const index = geometry.index.array;
  const pos = geometry.attributes.position;
  const offsets = [1.8, 0.55, -0.2, -1.7, -2.6, -0.4, 0.6, 0.25];
  const grades = [-0.34, -0.25, 0.31, 0.45, 0.8, 0.21, -0.18, -0.35];
  for (const [name, data] of Object.entries({ offsets, grades }))
    geometry.setAttribute(
      name,
      new InstancedBufferAttribute(Float32Array.from(data), 4),
    );
  const transforms = [
    new Matrix4(),
    new Matrix4().makeRotationY(Math.PI - 0.05).setPosition(5, 0.2, 1),
  ];
  transforms.forEach((m, i) => mesh.setMatrixAt(i, m));
  clipCarriage(mesh, boxes);
  const point = new Vector3();
  const camera = new PerspectiveCamera(65, 1.6, 0.1, 200);
  const frustum = new Frustum();
  const drawn = new Uint8Array(index.length / 3);
  let checked = 0,
    batches = 0,
    direct = 0,
    last;
  function submit(start, count) {
    assert(start >= last && start + count <= index.length);
    assert.equal((start % 3) + (count % 3), 0);
    drawn.fill(1, start / 3, (start + count) / 3);
    last = start + count;
  }
  const renderer = {
    extensions: {
      has: () => false,
      get: () => ({
        multiDrawElementsInstancedWEBGL(
          mode,
          counts,
          c,
          type,
          starts,
          s,
          instances,
          t,
          n,
        ) {
          batches++;
          for (let j = 0; j < n; j++) {
            assert.equal(instances[t + j], mesh.count);
            submit(starts[s + j] / index.BYTES_PER_ELEMENT, counts[c + j]);
          }
        },
      }),
    },
    getContext: () => ({}),
    info: { update() {} },
    renderBufferDirect() {
      direct++;
      submit(geometry.drawRange.start, geometry.drawRange.count);
    },
  };
  for (const multi of [false, true])
    for (const count of [1, 2]) {
      mesh.count = count;
      renderer.extensions.has = () => multi;
      for (let a = 0; a < 12; a++) {
        camera.position.set(1, 2, -4.65);
        camera.lookAt(
          1 + Math.cos((a * Math.PI) / 6),
          2.01,
          -4.65 + Math.sin((a * Math.PI) / 6),
        );
        camera.updateMatrixWorld();
        frustum.setFromProjectionMatrix(
          new Matrix4().multiplyMatrices(
            camera.projectionMatrix,
            camera.matrixWorldInverse,
          ),
        );
        drawn.fill(0);
        last = 0;
        const args = [renderer, null, camera, geometry, mesh.material, null];
        mesh.onBeforeRender(...args);
        submit(geometry.drawRange.start, geometry.drawRange.count);
        mesh.onAfterRender(...args);
        assert.equal(geometry.drawRange.count, Infinity);
        for (let i = 0; i < count; i++) {
          const mask = new Uint8Array(pos.count);
          for (let j = 0; j < pos.count; j++) {
            point.fromBufferAttribute(pos, j);
            const q = Math.abs(point.z) / 18.8;
            const sign = point.z < 0 ? -1 : 1;
            const k = i * 4 + (sign < 0 ? 1 : 2);
            const shift = (values) =>
              q <= 1
                ? q * values[k]
                : (2 - q) * values[k] + (q - 1) * values[k + sign];
            point.x += shift(offsets);
            point.y += shift(grades);
            point.applyMatrix4(transforms[i]);
            for (let p = 0; p < 6; p++)
              if (frustum.planes[p].distanceToPoint(point) < -0.025)
                mask[j] |= 1 << p;
          }
          for (let j = 0; j < index.length; j += 3)
            if (!drawn[j / 3]) {
              assert(
                mask[index[j]] & mask[index[j + 1]] & mask[index[j + 2]],
                "Clipped visible carriage",
              );
              checked++;
            }
        }
      }
    }
  console.log("Carriage omissions checked", { checked, batches, direct });
  assert(checked > 1000000 && batches && direct);
}
