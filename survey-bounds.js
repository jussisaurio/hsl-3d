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
