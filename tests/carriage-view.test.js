import { train } from "../domain/train.js";
import assert from "node:assert/strict";
import {
  Frustum,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  PerspectiveCamera,
  Vector3,
} from "three";
import { clipCarriage } from "../carriage-view.js";

// Check every omitted triangle in world space, independently of the local
// cluster boxes. Both train poses include curvature and grade changes.
export function checkCarriage(geometry, boxes, mode = "train") {
  const mesh = new InstancedMesh(geometry, undefined, 2);
  const index = geometry.index.array;
  const pos = geometry.attributes.position;
  const offsets = [1.8, 0.55, -0.2, -1.7, -2.6, -0.4, 0.6, 0.25];
  const grades = [-0.34, -0.25, 0.31, 0.45, 0.8, 0.21, -0.18, -0.35];
  const hinges = [0.24, -0.35, -0.15, 0.12];
  if (mode === "tram")
    geometry.setAttribute(
      "hinges",
      new InstancedBufferAttribute(Float32Array.from(hinges), 2),
    );
  if (mode === "train")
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
  const axis = new Vector3(0, Math.sin(0.83), Math.cos(0.83));
  const hub = new Vector3(0.614, 1.585, -5.907);
  const x = mode === "train" ? train.views.window.eye.x : mode === "tram" ? 0 : 0.65;
  const z = mode === "train" ? train.views.window.eye.z : mode === "tram" ? -12.6 : -5.2;
  const { coat, uv } = geometry.attributes;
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
        camera.position.set(x, 2, z);
        camera.lookAt(
          x + Math.cos((a * Math.PI) / 6),
          2.01,
          z + Math.sin((a * Math.PI) / 6),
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
            if (mode === "train") {
              const q = Math.abs(point.z) / train.segment;
              const sign = point.z < 0 ? -1 : 1;
              const k = i * 4 + (sign < 0 ? 1 : 2);
              const shift = (values) =>
                q <= 1
                  ? q * values[k]
                  : (2 - q) * values[k] + (q - 1) * values[k + sign];
              point.x += shift(offsets);
              point.y += shift(grades);
            } else {
              const kind = coat.getW(j);
              const spin = a * 1.13;
              if (kind === 14) {
                const axle = Math.sign(point.z) * 3.86;
                const y = point.y - 0.512,
                  dz = point.z - axle;
                point.y = 0.512 + y * Math.cos(spin) - dz * Math.sin(spin);
                point.z = axle + dz * Math.cos(spin) + y * Math.sin(spin);
              } else if (mode === "bus" && kind >= 26 && kind <= 28) {
                point.sub(hub).applyAxisAngle(axis, spin).add(hub);
              } else if (kind === 19 || (kind >= 22 && kind <= 25)) {
                if (Math.floor(uv.getX(j)) === 200) {
                  const cx = mode === "tram" ? 0 : 0.614;
                  const cz = mode === "tram" ? -12.89 : -5.52;
                  assert(Math.hypot(point.x - cx, point.z - cz) * 0.153 < 0.1);
                }
                point.x += 0.03 * Math.cos(spin);
                point.z += 0.03 * Math.sin(spin);
              }
              if (mode === "tram") {
                const pivot = (Math.sign(point.z) * 14) / 3;
                const dx = point.x,
                  dz = point.z - pivot;
                assert(Math.hypot(dx, dz) <= 10.1);
                const t = Math.min(
                  1,
                  Math.max(0, (Math.abs(point.z) - 4.44) / 0.45),
                );
                const angle =
                  hinges[2 * i + Number(point.z >= 0)] * t * t * (3 - 2 * t);
                point.x = Math.cos(angle) * dx + Math.sin(angle) * dz;
                point.z = pivot + Math.cos(angle) * dz - Math.sin(angle) * dx;
              }
            }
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
  console.log("Carriage omissions checked", { mode, checked, batches, direct });
  if (mode === "train") assert(checked > 1000000 && batches && direct);
  else assert(checked > 700000 && batches && direct);
}
