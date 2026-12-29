import { Box3, DoubleSide, Frustum, Matrix4, Vector3 } from "three";

import { outside, planesIn } from "./domain/hatch.js";
import { surveyBounds, surveyClusterIndices as vertices } from "./survey-bounds.js";
export { surveyClusterIndices, surveyBounds } from "./survey-bounds.js";

const planes = [], projection = new Matrix4(), inverse = new Matrix4(),
  cameraClip = new Matrix4(), clip = new Matrix4();
// The same tile appears in separate groups of draws (walls, roofs, trees).
// Bound the cache and keep no references to cameras or streamed objects.
const views = Array.from({ length: 8 }, () => ({ world: new Matrix4(), view: new Frustum() }));
let view, usedViews = 0, replaceView = 0;
// What houses hide from the eye, one number for each cluster, only while the
// main picture is drawn. See presentation/behind-houses.js.
export const veil = { table: null, camera: null, planes: null };
// `planes` then holds what one sees through a hole in the floor above, see domain/hatch.js.
let covered = null, cover = 0, hatch = null;
// How far from the eye each cluster still shows, for meshes with thin parts.
let reaches = null;
const eye = new Vector3(), pose = new Matrix4();
// Squared distances to the nearest point and farthest corner of a packed
// cluster box. Keep these scalar: the view can visit thousands per frame.
export function nearestSquared(boxes, i, eye) {
  const x = Math.max(boxes[i] - eye.x, eye.x - boxes[i + 3], 0), y = Math.max(boxes[i + 1] - eye.y, eye.y - boxes[i + 4], 0), z = Math.max(boxes[i + 2] - eye.z, eye.z - boxes[i + 5], 0);
  return x * x + y * y + z * z;
}
export function farthestSquared(boxes, i, eye) {
  const x = Math.max(eye.x - boxes[i], boxes[i + 3] - eye.x);
  const y = Math.max(eye.y - boxes[i + 1], boxes[i + 4] - eye.y);
  const z = Math.max(eye.z - boxes[i + 2], boxes[i + 5] - eye.z);
  return x * x + y * y + z * z;
}
const away = (boxes, i, reach) => nearestSquared(boxes, i, eye) > reach * reach;
const open = (boxes, i) => !(covered && covered[cover + i / 6]) && !(hatch && outside(hatch, boxes, i)) && inView(boxes, i) && !(reaches && away(boxes, i, reaches[i / 6]));
// Compare matrix values: both the eye and the tiles can move in place.
function prepareView(camera, world) {
  if (!usedViews || !projection.equals(camera.projectionMatrix) ||
      !inverse.equals(camera.matrixWorldInverse)) {
    projection.copy(camera.projectionMatrix);
    inverse.copy(camera.matrixWorldInverse);
    cameraClip.multiplyMatrices(projection, inverse);
    usedViews = replaceView = 0;
  }
  for (let i = 0; i < usedViews; i++) {
    if (views[i].world.equals(world)) {
      view = views[i].view;
      return;
    }
  }
  const next = views[replaceView];
  replaceView = (replaceView + 1) % views.length;
  if (usedViews < views.length) usedViews++;
  next.world.copy(world);
  view = next.view.setFromProjectionMatrix(clip.multiplyMatrices(cameraClip, world));
  for (const p of view.planes) {
    p.xCorner = p.normal.x > 0 ? 3 : 0;
    p.yCorner = p.normal.y > 0 ? 4 : 1;
    p.zCorner = p.normal.z > 0 ? 5 : 2;
  }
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
    } else if (open(boxes, i)) break;
    else i += 6;
  }
  return i;
}

function backward(boxes, groups, i, start) {
  while (i > start) {
    if (i % span === 0 && i - span >= start && !inView(groups, i / groupSize - 6)) {
      i -= span;
    } else if (open(boxes, i - 6)) break;
    else i -= 6;
  }
  return i;
}

// For indexed meshes that choose their ranges themselves: of each range that is added only
// the clusters of `mesh.clusters` that the camera needs, with short gaps, as above.
export function openRanges(mesh) {
  const g = mesh.geometry;
  let starts = new Int32Array(64), counts = new Int32Array(64), used = 0, boxes;
  return {
    begin(camera) {
      ({ boxes } = mesh.clusters);
      prepareView(camera, mesh.matrixWorld);
      activePlanes = 6;
      for (let j = 0; j < 6; j++) planes[j] = view.planes[j];
      coverOf(mesh, boxes);
      reaches = null;
      used = 0;
    },
    add(from, count) {
      for (let at = from, last = from + count; at < last;) {
        const c = Math.floor(at / vertices), end = Math.min(last, (c + 1) * vertices);
        if (open(boxes, 6 * c)) {
          const gap = used ? at - starts[used - 1] - counts[used - 1] : -1;
          // Between two ranges lies what was not chosen.
          if (gap === 0 || gap > 0 && gap <= 3 * vertices && starts[used - 1] >= from) counts[used - 1] = end - starts[used - 1];
          else {
            if (used === starts.length) {
              const [a, b] = [starts, counts];
              (starts = new Int32Array(2 * used)).set(a);
              (counts = new Int32Array(2 * used)).set(b);
            }
            starts[used] = at;
            counts[used++] = end - at;
          }
        }
        at = end;
      }
    },
    // Three draws the first one, and the others follow in one call.
    first() { g.setDrawRange(used ? starts[0] : 0, used ? counts[0] : 0); },
    rest(renderer) {
      if (used < 2 || renderer.missed) return;
      const gl = renderer.getContext(), bytes = g.index.array.BYTES_PER_ELEMENT;
      let total = 0;
      for (let i = 1; i < used; i++) { starts[i] *= bytes; total += counts[i]; }
      renderer.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(gl.TRIANGLES, counts, 1, bytes === 2 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT, starts, 1, used - 1);
      renderer.info.update(total, gl.TRIANGLES, 1);
    },
  };
}
// For meshes that choose their pieces themselves, as many as `mesh.clusters` has.
export const veiled = (mesh, i) => {
  if (!(mesh.veilAt >= 0)) return false;
  return !!veil.table && veil.table[mesh.veilAt + i] === 1 || !!veil.planes && outside(planesIn(veil.planes, mesh.matrixWorld.elements), mesh.clusters.boxes, 6 * i);
};
function coverOf(mesh, boxes) {
  covered = veil.table && mesh.veilAt >= 0 && mesh.veilAt + boxes.length / 6 <= veil.table.length ? veil.table : null;
  cover = mesh.veilAt;
  hatch = veil.planes && mesh.veilAt >= 0 ? planesIn(veil.planes, mesh.matrixWorld.elements) : null;
  return covered || hatch;
}
// Whether houses leave anything of it in view. Saves the draw of nothing.
function anyLeft(mesh, boxes, groups) {
  if (!coverOf(mesh, boxes)) return true;
  reaches = null;
  prepareView(veil.camera, mesh.matrixWorld);
  activePlanes = 6;
  for (let j = 0; j < 6; j++) planes[j] = view.planes[j];
  return forward(boxes, groups, 0, boxes.length) < boxes.length;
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
    return frustum.intersectsBox(world) && (!(veil.table || veil.planes) || anyLeft(this, boxes, groups));
  };
  return local;
}

export function clipSurvey(mesh, boxes, before, batch = false) {
  const g = mesh.geometry;
  const groups = groupBounds(boxes);
  mesh.clusters = { boxes, refits: 0 };
  // Preserve clock and entrance callbacks, including on empty ranges.
  // Detail refits only permute triangles and cannot enlarge the union.
  const bounds = !before && boxes.length ? fitSheet(mesh, boxes, groups) : null;
  // The municipal sheets have a single indexed triangle pass. After
  // Three draws the first range we can issue the rest together, making
  // smaller gaps worthwhile without binding the material again.
  // Multi-draw can omit gaps as short as three clusters (96 triangles).
  // Keep the larger threshold for paths that require a full draw per gap.
  const coarse = 48 * 6, fine = 3 * 6;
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
    // The sun sees all of it, for its map stays when the eye comes nearer.
    reaches = camera.isPerspectiveCamera && this.reaches || null;
    if (reaches) eye.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(pose.copy(this.matrixWorld).invert());
    const choosy = coverOf(this, boxes) || activePlanes || reaches;
    if (!choosy && !hidden?.length) {
      g.setDrawRange(0, count);
      return;
    }
    const first = choosy ? forward(boxes, groups, 0, boxes.length) : 0;
    if (first === boxes.length) {
      g.setDrawRange(0, 0);
      return;
    }
    const end = choosy ? backward(boxes, groups, boxes.length, first + 6) : boxes.length;
    let start = (first / 6) * vertices;
    const last = Math.min(count, (end / 6) * vertices);
    cut = 0;
    if (hidden?.length && capacity + hidden.length > starts.length) {
      const size = capacity + Math.max(8, hidden.length * 2);
      starts = new Int32Array(size);
      counts = new Int32Array(size);
    }
    // Three draws a transparent material with two sides twice before it calls back.
    const twice = material?.transparent && material.side === DoubleSide && !material.forceSinglePass;
    multi = batch && g.index && !group && !material?.wireframe && !twice &&
      renderer.extensions.get("WEBGL_multi_draw");
    // At aerial heights the broad footprint makes the extra probes
    // expensive. Ride cameras also benefit from fewer ranges.
    const wide = camera.userData.riding || camera.position.y >= 500;
    const stride = multi ? (wide ? 14 * 6 : fine) : coarse;
    bytes = multi ? g.index.array.BYTES_PER_ELEMENT : 1;
    for (let probe = first + stride; probe < end - 6 && choosy; probe += stride) {
      if (open(boxes, probe)) continue;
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
      if (used < 2 || renderer.missed) return;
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
    surveyBounds(position.array, 3, g.index.array, boxes);
    groupBounds(boxes, groups);
    mesh.clusters.refits++;
  };
}

// The same for a mesh of many copies that stand still: `each` neighbours in its list
// share a box in `mesh.clusters`, and only those in the view are drawn. Whoever writes
// the list again also gives the boxes again, with boxCopies or `fit`. `each` may also list
// where the groups begin, and the end of the last one. `reach`: how far from the eye the
// shader still draws them. `pick`: a question (group, eye) that says which groups to draw,
// or how many copies from the start of one; it may stand in the place of `reach`.
// `shared`: another mesh draws the rest of the same list. Lists that follow the eye are not
// known to behind-houses.js (frustumCulled is false), so each of their boxes is asked for.
const behind = (boxes, i, { elements: m }) => veil.hides((boxes[i] + boxes[i + 3]) / 2 + m[12], (boxes[i + 2] + boxes[i + 5]) / 2 + m[14],
  boxes[i + 1] + m[13], boxes[i + 4] + m[13], (boxes[i + 3] - boxes[i]) / 2, (boxes[i + 5] - boxes[i + 2]) / 2);
export function clipCopies(mesh, each, before, reach = Infinity, shared = false, pick = typeof reach === "function" ? reach : null) {
  const list = [], starts = typeof each === "number" ? null : each;
  let copies, groups;
  mesh.clusters = { boxes: new Float32Array(0), refits: 0 };
  mesh.onBeforeRender = function (renderer, scene, camera) {
    before?.(renderer, scene, camera);
    copies = renderer.getContext().getExtension("HSL_copies");
    const { boxes } = this.clusters, g = this.geometry;
    // Points are drawn from one of several lists, each of whole groups.
    const start = this.isPoints ? g.drawRange.start : 0;
    const count = start + (this.isPoints ? Math.min(g.drawRange.count, g.attributes.position.count - start) : this.isInstancedMesh ? this.count : g.instanceCount);
    // Without a box for each of them all are drawn.
    if (!copies || !(g.index ?? g.attributes.position) || (starts ? starts[boxes.length / 6] : boxes.length / 6 * each) < count) return;
    prepareView(camera, this.matrixWorld);
    activePlanes = 6;
    for (let j = 0; j < 6; j++) planes[j] = view.planes[j];
    coverOf(this, boxes);
    reaches = null;
    list.length = 0;
    const near = reach < Infinity, ask = veil.hides && (!this.frustumCulled || this.userData.goesBelow);
    if (pick || near) eye.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(pose.copy(this.matrixWorld).invert());
    // Short gaps are drawn along, for a draw more costs time as well.
    const spare = shared ? 0 : Math.floor(200 / (this.isPoints ? 2 : (g.index ?? g.attributes.position).count / 3));
    for (let i = starts ? 0 : start / each * 6; i < boxes.length; i += 6) {
      const first = starts ? starts[i / 6] : i / 6 * each;
      if (first >= count) break;
      // Sixteen at once, where neighbours in the list stand together.
      if (i % span === 0 && i + span <= boxes.length && (near && away(groups, i / groupSize, reach) || !inView(groups, i / groupSize))) {
        i += span - 6;
        continue;
      }
      let n = starts ? starts[i / 6 + 1] - first : each;
      if (pick) {
        const take = pick(i / 6, eye);
        n = starts ? Math.min(n, take) : take ? n : 0;
      }
      if (!n || near && away(boxes, i, reach) || !open(boxes, i) || ask && behind(boxes, i, this.matrixWorld)) continue;
      const last = list.length - 2;
      if (last >= 0 && first - list[last] - list[last + 1] <= spare) list[last + 1] = first + n - list[last];
      else list.push(first, n);
    }
    copies.next(list);
  };
  // A draw that waited for its program has left the list behind.
  mesh.onAfterRender = () => copies?.next(null);
  return (boxes) => {
    mesh.clusters = { boxes, refits: mesh.clusters.refits + 1 };
    groups = groupBounds(boxes);
  };
}
// Boxes for an InstancedMesh whose shader puts the copies where their matrices say.
const whole = new Box3(), copy = new Box3(), group = new Box3(), at = new Matrix4();
export function boxCopies(mesh, each, slack = 0.1) {
  const { geometry, count } = mesh, boxes = new Float32Array(Math.ceil(count / each) * 6);
  if (!geometry.boundingBox) geometry.computeBoundingBox();
  whole.copy(geometry.boundingBox);
  for (let first = 0, i = 0; first < count; first += each, i += 6) {
    group.makeEmpty();
    for (let k = first; k < Math.min(count, first + each); k++) {
      mesh.getMatrixAt(k, at);
      group.union(copy.copy(whole).applyMatrix4(at));
    }
    group.expandByScalar(slack);
    group.min.toArray(boxes, i);
    group.max.toArray(boxes, i + 3);
  }
  return boxes;
}
