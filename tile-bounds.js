import { surveyBounds } from "./survey-view.js";
import { drape } from "./surface.js";

// The same box-centred sphere Three would calculate at first draw. Walk
// raw buffers on the tile worker, before transferring their ownership.
export function meshSphere(points, stride) {
  if (!points?.length) return null;
  let left = Infinity,
    low = Infinity,
    back = Infinity;
  let right = -Infinity,
    high = -Infinity,
    front = -Infinity;
  for (let i = 0; i < points.length; i += stride) {
    left = Math.min(left, points[i]);
    right = Math.max(right, points[i]);
    low = Math.min(low, points[i + 1]);
    high = Math.max(high, points[i + 1]);
    back = Math.min(back, points[i + 2]);
    front = Math.max(front, points[i + 2]);
  }
  const x = (left + right) * 0.5,
    y = (low + high) * 0.5,
    z = (back + front) * 0.5;
  let radius2 = 0;
  for (let i = 0; i < points.length; i += stride) {
    radius2 = Math.max(
      radius2,
      (points[i] - x) ** 2 +
        (points[i + 1] - y) ** 2 +
        (points[i + 2] - z) ** 2,
    );
  }
  return [x, y, z, Math.sqrt(radius2)];
}
export function roadMesh(strips, grid) {
  const indices = [];
  const road = drape(strips, grid, indices);
  const index =
    road.length / 6 <= 65535
      ? new Uint16Array(indices)
      : new Uint32Array(indices);
  return { road, index, bounds: meshSphere(road, 6), boxes: surveyBounds(road, 6, index) };
}
