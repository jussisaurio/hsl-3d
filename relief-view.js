import { Box3, Frustum, Matrix4 } from "three";
import { reliefIndex } from "./relief-index.js";

const clip = new Matrix4(), view = new Frustum();

// Select a contiguous run of terrain rows. Test in local space for each
// camera, including reflection passes. No extra buffers or draws per row.
function trimRows(renderer, scene, camera, geometry) {
  clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  view.setFromProjectionMatrix(clip.multiply(this.matrixWorld));
  const { rows, offsets } = geometry.userData;
  let start = 0, end = rows.length;
  while (start < end && !view.intersectsBox(rows[start])) start++;
  while (end > start && !view.intersectsBox(rows[end - 1])) end--;
  geometry.setDrawRange(offsets[start], offsets[end] - offsets[start]);
}

// `lines` are the columns and rows that no triangle may cross.
export function clipRelief(geometry, heights, steps, span, lines) {
  return prepareRows(geometry, heights, steps, span, 8, true, lines);
}

export function clipGround(geometry, heights, steps, span) {
  return prepareRows(geometry, heights, steps, span, 4, false);
}

function prepareRows(geometry, heights, steps, span, stride, adaptive, lines) {
  const count = steps / stride;
  const rows = [], offsets = new Uint32Array(count + 1);
  const n = adaptive
    ? reliefIndex(geometry.index.array, heights, steps, offsets, lines)
    : geometry.index.count;
  for (let i = 0; i < count; i++) {
    const row = new Box3();
    if (!adaptive) offsets[i] = i * stride * steps * 6;
    const first = i * stride * (steps + 1);
    let low = Infinity, high = -Infinity;
    for (let j = first; j < first + (stride + 1) * (steps + 1); j++) {
      low = Math.min(low, heights[j]);
      high = Math.max(high, heights[j]);
    }
    row.min.set(0, low, span * i / count);
    row.max.set(span, high, span * (i + 1) / count);
    rows.push(row.expandByScalar(.1));
  }
  offsets[count] = n;
  geometry.userData = { rows, offsets };
  geometry.setDrawRange(0, n);
  return trimRows;
}
