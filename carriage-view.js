import { Box3, Frustum, Matrix4, Vector3 } from "three";

// Consecutive fittings and seats usually occupy the same part of a car.
// Keep the original triangle order, including light chart seams.
const run = 128 * 3;
export function carriageBounds(position, index, finishCodes, tram = false) {
  const boxes = new Float32Array(Math.ceil(index.length / run) * 6);
  const box = new Box3();
  for (let i = 0, k = 0; i < index.length; i += run, k += 6) {
    box.makeEmpty();
    const end = Math.min(index.length, i + run);
    for (let j = i; j < end; j++) {
      const v = index[j];
      point.fromBufferAttribute(position, v);
      const finish = finishCodes?.getW(v);
      // Bound the complete spin, including partial rotation of sleeves.
      // Other cabin animation moves vertices by less than the 10 cm pad.
      if (finish >= 64) {
        box.expandByPoint(point);
        // Include both plug and travel phases. The front pair stacks
        // aft, while the other tram doors slide apart.
        if (finish >= 192) {
          point.x -= 0.145;
          point.z += finish >= 256 ? -0.696 : 0.696;
        } else {
          point.x -= 0.235;
          point.z += 1.408;
        }
      } else if (!tram && finish === 14) {
        const axle = Math.sign(point.z) * 3.86;
        const r = Math.hypot(point.y - 0.512, point.z - axle);
        box.expandByPoint(point.set(point.x, 0.512 - r, axle - r));
        point.set(point.x, 0.512 + r, axle + r);
      } else if (!tram && finish >= 26 && finish <= 28) {
        const r = Math.sqrt(point.distanceToSquared(hub));
        box.expandByPoint(point.copy(hub).addScalar(-r));
        point.copy(hub).addScalar(r);
      }
      box.min.min(point);
      box.max.max(point);
    }
    // Includes passenger motion, quantization and rail interpolation noise.
    box.expandByScalar(0.1);
    box.min.toArray(boxes, k);
    box.max.toArray(boxes, k + 3);
  }
  return boxes;
}

const point = new Vector3(),
  hub = new Vector3(0.614, 1.585, -5.907);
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
    // A range can be omitted only if every instance misses the camera.
    let remaining = visible.length;
    for (let i = 0; remaining && i < mesh.count; i++) {
      mesh.getMatrixAt(i, local);
      view.setFromProjectionMatrix(local.premultiply(clip));
      const { offsets, grades, hinges } = g.attributes;
      if (hinges) {
        // Articulated sections rotate around pivots at ±14/3 m.
        // Arc length bounds chord length, including the joint blend.
        const displacement =
          10.1 * Math.max(Math.abs(hinges.getX(i)), Math.abs(hinges.getY(i)));
        for (const plane of view.planes) plane.constant += displacement;
      }
      // The vertex shader linearly interpolates from the centre bogie
      // (zero shift) to the other four. Expand each plane by the maximum
      // support of those offsets, preserving their lateral/height pairing.
      if (offsets)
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
        if (view.intersectsBox(box)) {
          visible[j] = 1;
          remaining--;
        }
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
