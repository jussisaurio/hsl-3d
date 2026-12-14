import { Box3, Frustum, Matrix4 } from "three";

// Survey triangles arrive in runs of neighbouring buildings. Retain the
// source ordering for page replacement, picking and coplanar surfaces.
const vertices = 3 * 128;
export function surveyBounds(points) {
  const block = vertices * 5;
  const boxes = new Float32Array(Math.ceil(points.length / block) * 6);
  for (let i = 0, k = 0; i < points.length; i += block) {
    let x = Infinity,
      y = Infinity,
      z = Infinity,
      X = -Infinity,
      Y = -Infinity,
      Z = -Infinity;
    for (let j = i, end = Math.min(i + block, points.length); j < end; j += 5) {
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
  clip = new Matrix4(),
  box = new Box3();
function inView(boxes, i) {
  box.min.fromArray(boxes, i);
  box.max.fromArray(boxes, i + 3);
  return view.intersectsBox(box);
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

export function clipSurvey(mesh, boxes) {
  const g = mesh.geometry;
  let previous;
  mesh.onBeforeRender = function (renderer, scene, camera) {
    previous = g.drawRange.count;
    const count = Math.min(
      previous,
      g.index?.count ?? g.attributes.position.count,
    );
    if (!count) return;
    clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    view.setFromProjectionMatrix(clip.multiply(this.matrixWorld));
    let first = 0,
      end = boxes.length;
    while (first < end && !inView(boxes, first)) first += 6;
    if (first === end) {
      g.setDrawRange(0, 0);
      return;
    }
    while (end > first + 6 && !inView(boxes, end - 6)) end -= 6;
    const start = first ? offset(g.userData.hidden, (first / 6) * vertices) : 0;
    const last =
      end === boxes.length
        ? count
        : offset(g.userData.hidden, (end / 6) * vertices);
    g.setDrawRange(start, last - start);
  };
  // Each camera (including mirrors and the sun) has a different range.
  mesh.onAfterRender = function () {
    g.setDrawRange(0, previous);
  };
}
