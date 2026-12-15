import { Box3, Frustum, Matrix4, Vector3 } from "three";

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

const view = new Frustum(), planes = view.planes.slice(),
  projection = new Matrix4(), inverse = new Matrix4(),
  worldMatrix = new Matrix4(), clip = new Matrix4();
let valid = false;
// Consecutive municipal sheets share a world transform. Compare the
// values, since reflections and successive frames reuse camera objects.
function prepareView(camera, world) {
  if (valid && projection.equals(camera.projectionMatrix) &&
      inverse.equals(camera.matrixWorldInverse) && worldMatrix.equals(world)) return;
  projection.copy(camera.projectionMatrix);
  inverse.copy(camera.matrixWorldInverse);
  worldMatrix.copy(world);
  clip.multiplyMatrices(projection, inverse);
  view.setFromProjectionMatrix(clip.multiply(world));
  for (const p of view.planes) {
    p.xCorner = p.normal.x > 0 ? 3 : 0;
    p.yCorner = p.normal.y > 0 ? 4 : 1;
    p.zCorner = p.normal.z > 0 ? 5 : 2;
  }
  valid = true;
}
// Test each plane's furthest corner directly in the packed worker buffer.
// Keep the same outward padding and boundary convention as Frustum.intersectsBox.
let activePlanes = 6;
function inView(boxes, i) {
  for (let j = 0; j < activePlanes; j++) {
    const p = planes[j], n = p.normal;
    if (n.x * boxes[i + p.xCorner] +
        n.y * boxes[i + p.yCorner] +
        n.z * boxes[i + p.zCorner] + p.constant < 0) {
      // Neighbouring clusters often miss the same edge. Reorder only
      // our private scratch planes, never the source triangles.
      if (j) {
        planes[j] = planes[0];
        planes[0] = p;
      }
      return false;
    }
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

// A sphere around a kilometre-wide sheet can reach behind the eye
// even when its entire ground footprint misses. Reject these before
// Three binds textures and uploads uniforms for an empty draw.
const corner = new Vector3();
function fitSheet(mesh, boxes, groups) {
  const local = new Box3(), world = new Box3(), pose = new Matrix4();
  for (let i = 0; i < groups.length; i += 3)
    local.expandByPoint(corner.fromArray(groups, i));
  for (let i = groups.length * groupSize; i < boxes.length; i += 3)
    local.expandByPoint(corner.fromArray(boxes, i));
  world.copy(local);
  mesh.intersectsFrustum = function (frustum) {
    if (!frustum.intersectsObject(this)) return false;
    if (!pose.equals(this.matrixWorld)) {
      pose.copy(this.matrixWorld);
      world.copy(local).applyMatrix4(pose);
    }
    return frustum.intersectsBox(world);
  };
  return local;
}

export function clipSurvey(mesh, boxes, before, batch = false) {
  const g = mesh.geometry;
  const groups = groupBounds(boxes);
  // Preserve clock and entrance callbacks, including on empty ranges.
  // Detail refits only permute triangles and cannot enlarge the union.
  const bounds = !before && boxes.length ? fitSheet(mesh, boxes, groups) : null;
  // The municipal sheets have a single indexed triangle pass. After
  // Three draws the first range we can issue the rest together, making
  // smaller gaps worthwhile without binding the material again.
  const coarse = 48 * 6, fine = 8 * 6;
  const capacity = 1 + Math.floor(boxes.length / (batch ? fine : coarse));
  const starts = new Int32Array(capacity), counts = new Int32Array(capacity);
  let multi;
  let previous, used;
  mesh.onBeforeRender = function (renderer, scene, camera, geometry, material, group) {
    before?.(renderer, scene, camera);
    used = 0;
    previous = g.drawRange.count;
    const count = Math.min(
      previous,
      g.index?.count ?? g.attributes.position.count,
    );
    if (!count) return;
    prepareView(camera, this.matrixWorld);
    // Keep only planes that can reject a child of this sheet.
    activePlanes = 0;
    for (let j = 0; j < 6; j++) {
      const p = view.planes[j], n = p.normal;
      if (bounds &&
          n.x * (n.x > 0 ? bounds.min.x : bounds.max.x) +
          n.y * (n.y > 0 ? bounds.min.y : bounds.max.y) +
          n.z * (n.z > 0 ? bounds.min.z : bounds.max.z) + p.constant >= 0) continue;
      planes[activePlanes++] = p;
    }
    if (!activePlanes) {
      g.setDrawRange(0, count);
      return;
    }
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
    multi = batch && g.index && !group && !material?.wireframe && !material?.transparent &&
      renderer?.extensions?.has("WEBGL_multi_draw") && renderer.extensions.get("WEBGL_multi_draw");
    const stride = multi ? fine : coarse;
    const bytes = multi ? g.index.array.BYTES_PER_ELEMENT : 1;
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
        starts[used] = start * bytes;
        counts[used++] = from - start;
      }
      start = to;
    }
    if (!used || last > start) {
      starts[used] = start * bytes;
      counts[used++] = last - start;
    }
    g.setDrawRange(starts[0] / bytes, counts[0]);
  };
  // Three has already set up the matrices, program and camera for the
  // first range. Submit the rest in source order using the same buffers
  // and pass material (including the sun's depth override).
  mesh.onAfterRender = function (renderer, scene, camera, geometry, material, group) {
    try {
      if (used < 2) return;
      if (multi) {
        // onAfterRender runs with the first draw's VAO and program bound.
        // The extension takes byte offsets, including for the 32-bit sheets.
        const gl = renderer.getContext();
        const type = g.index.array.BYTES_PER_ELEMENT === 2 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT;
        multi.multiDrawElementsWEBGL(gl.TRIANGLES, counts, 1, type, starts, 1, used - 1);
        let total = 0;
        for (let i = 1; i < used; i++) total += counts[i];
        renderer.info.update(total, gl.TRIANGLES, 1);
        return;
      }
      for (let i = 1; i < used; i++) {
        g.setDrawRange(starts[i], counts[i]);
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
