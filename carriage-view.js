import { Box3, Frustum, Matrix4, Vector3 } from "three";

// Consecutive fittings and seats usually occupy the same part of a car.
// Keep the original triangle order, including light chart seams.
const run = 128 * 3;
export function carriageBounds(position, index) {
  const boxes = new Float32Array(Math.ceil(index.length / run) * 6);
  const box = new Box3();
  for (let i = 0, k = 0; i < index.length; i += run, k += 6) {
    box.makeEmpty();
    const end = Math.min(index.length, i + run);
    for (let j = i; j < end; j++) {
      const v = index[j];
      box.min.min(point.fromBufferAttribute(position, v));
      box.max.max(point);
    }
    // Includes passenger motion, quantization and rail interpolation noise.
    box.expandByScalar(0.1);
    box.min.toArray(boxes, k);
    box.max.toArray(boxes, k + 3);
  }
  return boxes;
}

const point = new Vector3();
export function clipCarriage(mesh, boxes) {
  const g = mesh.geometry;
  const clip = new Matrix4(),
    local = new Matrix4(),
    view = new Frustum();
  const box = new Box3();
  const visible = new Uint8Array(boxes.length / 6);
  const capacity = 1 + Math.floor(visible.length / 2);
  const starts = new Int32Array(capacity),
    counts = new Int32Array(capacity);
  const instances = new Int32Array(capacity);
  const bytes = g.index.array.BYTES_PER_ELEMENT;
  let used, multi;
  mesh.onBeforeRender = function (
    renderer,
    scene,
    camera,
    geometry,
    material,
    group,
  ) {
    used = 0;
    if (!mesh.count || group || material.wireframe || material.transparent)
      return;
    clip
      .multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      .multiply(mesh.matrixWorld);
    visible.fill(0);
    // A range can be omitted only if every train misses the camera.
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, local);
      view.setFromProjectionMatrix(local.premultiply(clip));
      // The vertex shader linearly interpolates from the centre bogie
      // (zero shift) to the other four. Expand each plane by the maximum
      // support of those offsets, preserving their lateral/height pairing.
      const { offsets, grades } = g.attributes;
      for (const plane of view.planes) {
        let shift = 0;
        for (let j = i * 4; j < i * 4 + 4; j++)
          shift = Math.max(
            shift,
            plane.normal.x * offsets.array[j] +
              plane.normal.y * grades.array[j],
          );
        plane.constant += shift;
      }
      for (let j = 0; j < visible.length; j++) {
        if (visible[j]) continue;
        box.min.fromArray(boxes, j * 6);
        box.max.fromArray(boxes, j * 6 + 3);
        if (view.intersectsBox(box)) visible[j] = 1;
      }
    }
    multi =
      renderer.extensions.has("WEBGL_multi_draw") &&
      renderer.extensions.get("WEBGL_multi_draw");
    // Bridge short gaps rather than paying for many tiny ranges.
    const gap = multi ? 3 : 16;
    let end = 0;
    for (let j = 0; j < visible.length; j++) {
      if (!visible[j]) continue;
      if (!used || j - end >= gap) {
        starts[used] = j * run * bytes;
        instances[used++] = mesh.count;
      }
      end = j + 1;
      counts[used - 1] =
        Math.min(g.index.count, end * run) - starts[used - 1] / bytes;
    }
    g.setDrawRange(used ? starts[0] / bytes : 0, used ? counts[0] : 0);
  };
  mesh.onAfterRender = function (
    renderer,
    scene,
    camera,
    geometry,
    material,
    group,
  ) {
    try {
      if (used < 2) return;
      if (multi) {
        const gl = renderer.getContext();
        multi.multiDrawElementsInstancedWEBGL(
          gl.TRIANGLES,
          counts,
          1,
          bytes === 2 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT,
          starts,
          1,
          instances,
          1,
          used - 1,
        );
        let total = 0;
        for (let i = 1; i < used; i++) total += counts[i];
        renderer.info.update(total, gl.TRIANGLES, mesh.count);
      } else {
        for (let i = 1; i < used; i++) {
          g.setDrawRange(starts[i] / bytes, counts[i]);
          renderer.renderBufferDirect(camera, scene, g, material, mesh, group);
        }
      }
    } finally {
      g.setDrawRange(0, Infinity);
    }
  };
}
