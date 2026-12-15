import { Frustum, Matrix4 } from "three";

// Survey triangles arrive in runs of neighbouring buildings. Retain the
// source ordering for page replacement, picking and coplanar surfaces.
export const surveyClusterIndices = 3 * 32;
const vertices = surveyClusterIndices;
export function surveyBounds(points, stride = 5, index, target) {
  // For indexed roads and station sections, follow the original draw
  // order directly without expanding the shared vertex buffer.
  const length = index ? index.length : points.length / stride;
  const boxes = target ?? new Float32Array(Math.ceil(length / vertices) * 6);
  for (let i = 0, k = 0; i < length; i += vertices) {
    let x = Infinity,
      y = Infinity,
      z = Infinity,
      X = -Infinity,
      Y = -Infinity,
      Z = -Infinity;
    for (let t = i, end = Math.min(i + vertices, length); t < end; t++) {
      const j = (index ? index[t] : t) * stride;
      x = Math.min(x, points[j]);
      X = Math.max(X, points[j]);
      y = Math.min(y, points[j + 1]);
      Y = Math.max(Y, points[j + 1]);
      z = Math.min(z, points[j + 2]);
      Z = Math.max(Z, points[j + 2]);
    }
    boxes[k++] = x - 0.1;
    boxes[k++] = y - 0.1;
    boxes[k++] = z - 0.1;
    boxes[k++] = X + 0.1;
    boxes[k++] = Y + 0.1;
    boxes[k++] = Z + 0.1;
  }
  return boxes;
}

const view = new Frustum(),
  clip = new Matrix4();
// Test each plane's furthest corner directly in the packed worker buffer.
// Keep the same outward padding and boundary convention as Frustum.intersectsBox.
function inView(boxes, i) {
  const planes = view.planes;
  for (let j = 0; j < 6; j++) {
    const p = planes[j], n = p.normal;
    if (n.x * boxes[i + (n.x > 0 ? 3 : 0)] +
        n.y * boxes[i + (n.y > 0 ? 4 : 1)] +
        n.z * boxes[i + (n.z > 0 ? 5 : 2)] + p.constant < 0) return false;
  }
  return true;
}

// A page hides source triangle ranges. Vertex IDs can repeat, so
// translate a source boundary using the retained length at each cut.
function offset(hidden, value) {
  if (!hidden?.length) return value;
  let lo = 0,
    hi = hidden.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (hidden[mid][0] < value) lo = mid + 1;
    else hi = mid;
  }
  if (!lo) return value;
  const [, end, prefix] = hidden[lo - 1];
  return prefix + Math.max(0, value - end);
}

// Adjacent runs often fail the same plane. Test their union once when
// scanning a hidden span, falling back to individual boxes at its edges.
const groupSize = 16;
const span = groupSize * 6;
function groupBounds(boxes, target) {
  const groups = target ?? new Float32Array(Math.floor(boxes.length / span) * 6);
  for (let i = 0, j = 0; j < groups.length; i += span, j += 6) {
    for (let axis = 0; axis < 3; axis++) {
      let lo = boxes[i + axis], hi = boxes[i + axis + 3];
      for (let k = i + axis + 6; k < i + span; k += 6) {
        lo = Math.min(lo, boxes[k]);
        hi = Math.max(hi, boxes[k + 3]);
      }
      groups[j + axis] = lo;
      groups[j + axis + 3] = hi;
    }
  }
  return groups;
}

function forward(boxes, groups, i, end) {
  while (i < end) {
    if (i % span === 0 && i + span <= end && !inView(groups, i / groupSize)) {
      i += span;
    } else if (inView(boxes, i)) break;
    else i += 6;
  }
  return i;
}

function backward(boxes, groups, i, start) {
  while (i > start) {
    if (i % span === 0 && i - span >= start && !inView(groups, i / groupSize - 6)) {
      i -= span;
    } else if (inView(boxes, i - 6)) break;
    else i -= 6;
  }
  return i;
}

export function clipSurvey(mesh, boxes, before) {
  const g = mesh.geometry;
  const groups = groupBounds(boxes);
  // Split only gaps of at least 1,536 triangles. Probe every 48th
  // block and expand rejected probes to both edges of the gap. A visible
  // probe lets us skip a whole span without testing every box.
  const stride = 48 * 6;
  const ranges = new Uint32Array(2 * (1 + Math.floor(boxes.length / stride)));
  let previous, used;
  mesh.onBeforeRender = function (renderer, scene, camera) {
    before?.(renderer, scene, camera);
    used = 0;
    previous = g.drawRange.count;
    const count = Math.min(
      previous,
      g.index?.count ?? g.attributes.position.count,
    );
    if (!count) return;
    clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    view.setFromProjectionMatrix(clip.multiply(this.matrixWorld));
    const first = forward(boxes, groups, 0, boxes.length);
    let end = boxes.length;
    if (first === end) {
      g.setDrawRange(0, 0);
      return;
    }
    end = backward(boxes, groups, end, first + 6);
    let start = first ? offset(g.userData.hidden, (first / 6) * vertices) : 0;
    const last =
      end === boxes.length
        ? count
        : offset(g.userData.hidden, (end / 6) * vertices);
    const hidden = g.userData.hidden;
    for (let probe = first + stride; probe < end - 6; probe += stride) {
      if (inView(boxes, probe)) continue;
      const right = forward(boxes, groups, probe + 6, end);
      const left = backward(boxes, groups, probe, first);
      probe = right;
      if (right - left < stride) continue;
      const from = offset(hidden, (left / 6) * vertices);
      const to = offset(hidden, (right / 6) * vertices);
      if (to - from < (stride / 6) * vertices) continue;
      if (from > start) {
        ranges[used++] = start;
        ranges[used++] = from - start;
      }
      start = to;
    }
    if (!used || last > start) {
      ranges[used++] = start;
      ranges[used++] = last - start;
    }
    g.setDrawRange(ranges[0], ranges[1]);
  };
  // Three has already set up the matrices, program and camera for the
  // first range. Submit the rest in source order using the same buffers
  // and pass material (including the sun's depth override).
  mesh.onAfterRender = function (renderer, scene, camera, geometry, material, group) {
    try {
      for (let i = 2; i < used; i += 2) {
        g.setDrawRange(ranges[i], ranges[i + 1]);
        renderer.renderBufferDirect(camera, scene, g, material, this, group);
      }
    } finally {
      g.setDrawRange(0, previous);
    }
  };

  // Material batching can permute the same set of triangles. Refit both
  // levels in place whenever the draw order changes, including restoration.
  return () => {
    const position = g.attributes.position;
    surveyBounds(position.data.array, position.data.stride, g.index.array, boxes);
    groupBounds(boxes, groups);
  };
}
