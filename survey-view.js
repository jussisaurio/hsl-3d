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

// Each detail page replaces specific triangle ranges from the base atlases.
// Keep the sheet immutable and subtract these holes at draw submission.
export function setSurveyCuts(city, active, dirty) {
  for (let i = 0; i < city.length; i++) {
    if (dirty && !dirty.has(i)) continue;
    const hidden = city[i].geometry.userData.hidden ??= [];
    hidden.length = 0;
    for (const page of active.keys()) {
      for (const range of page.ranges)
        if (range[0] === i) hidden.push(range);
    }
    hidden.sort((a, b) => a[1] - b[1]);
  }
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
  // Multi-draw can omit gaps as short as two clusters (64 triangles).
  // Keep the larger threshold for paths that require a full draw per gap.
  const coarse = 48 * 6, fine = 2 * 6;
  // Disjoint gaps always have at least one visible cluster between them.
  const capacity = 1 + Math.floor(boxes.length / ((batch ? fine : coarse) + 6));
  // Four resident pages can cut a sheet in up to nine places in the
  // current survey. Reserve those slots before the first street frame.
  const reserve = capacity + (batch ? 9 : 0);
  let starts = new Int32Array(reserve), counts = new Int32Array(reserve);
  let multi, previous, used, hidden, cut, bytes;
  // Both lists are sorted in source order. Each replacement can split at
  // most one additional draw, even when it straddles several culled runs.
  function emit(start, end) {
    while (hidden && cut < hidden.length) {
      const range = hidden[cut];
      const left = range[1], right = left + range[2];
      if (left >= end) break;
      if (left > start) {
        starts[used] = start * bytes;
        counts[used++] = left - start;
      }
      if (right >= end) return;
      start = Math.max(start, right);
      cut++;
    }
    if (end > start) {
      starts[used] = start * bytes;
      counts[used++] = end - start;
    }
  }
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
    hidden = g.userData.hidden;
    if (!activePlanes && !hidden?.length) {
      g.setDrawRange(0, count);
      return;
    }
    const first = activePlanes ? forward(boxes, groups, 0, boxes.length) : 0;
    if (first === boxes.length) {
      g.setDrawRange(0, 0);
      return;
    }
    const end = activePlanes ? backward(boxes, groups, boxes.length, first + 6) : boxes.length;
    let start = (first / 6) * vertices;
    const last = Math.min(count, (end / 6) * vertices);
    cut = 0;
    if (hidden?.length && capacity + hidden.length > starts.length) {
      const size = capacity + Math.max(8, hidden.length * 2);
      starts = new Int32Array(size);
      counts = new Int32Array(size);
    }
    multi = batch && g.index && !group && !material?.wireframe && !material?.transparent &&
      renderer?.extensions?.has("WEBGL_multi_draw") && renderer.extensions.get("WEBGL_multi_draw");
    // At aerial heights the broad footprint makes the extra probes
    // expensive. Ride cameras also benefit from fewer ranges.
    const wide = camera.userData.riding || camera.position.y >= 500;
    const stride = multi ? (wide ? 8 * 6 : fine) : coarse;
    bytes = multi ? g.index.array.BYTES_PER_ELEMENT : 1;
    for (let probe = first + stride; probe < end - 6 && activePlanes; probe += stride) {
      if (inView(boxes, probe)) continue;
      const right = forward(boxes, groups, probe + 6, end);
      const left = backward(boxes, groups, probe, first);
      probe = right;
      if (right - left < stride) continue;
      emit(start, Math.min(last, (left / 6) * vertices));
      start = (right / 6) * vertices;
    }
    emit(start, last);
    g.setDrawRange(used ? starts[0] / bytes : 0, used ? counts[0] : 0);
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
