// What an eye below a floor sees through a hole in it. `corners` is the edge of the hole,
// a convex outline in one height, `slack` metres wider than it is. The answer is a list of
// planes [a, b, c, d]: whatever lies wholly on the negative side of one of them is hidden.
export function through([x, y, z], corners, slack = 0.3) {
  const middle = [0, 2].map((i) => corners.reduce((sum, p) => sum + p[i], 0) / corners.length), up = corners[0][1] - y;
  if (up < 0.05) return null;
  const edge = corners.map((p) => { const a = p[0] - middle[0], b = p[2] - middle[1], long = Math.hypot(a, b); return [p[0] + a / long * 1.5 * slack - x, p[2] + b / long * 1.5 * slack - z]; });
  return edge.map((a, i) => {
    const b = edge[(i + 1) % edge.length];
    // Through the eye and two corners, looking to the middle of the hole.
    let n = [up * (b[1] - a[1]), a[1] * b[0] - a[0] * b[1], up * (a[0] - b[0])];
    if (n[0] * (middle[0] - x) + n[1] * up + n[2] * (middle[1] - z) < 0) n = n.map((v) => -v);
    const long = Math.hypot(...n);
    n = n.map((v) => v / long);
    return [...n, -(n[0] * x + n[1] * y + n[2] * z)];
  });
}
// Whether a box [west, low, north, east, high, south] is outside of what one sees.
export function outside(planes, box, o = 0) {
  for (const [a, b, c, d] of planes) if (a * box[o + (a > 0 ? 3 : 0)] + b * box[o + (b > 0 ? 4 : 1)] + c * box[o + (c > 0 ? 5 : 2)] + d < 0) return true;
  return false;
}
// The same planes in the metres of something that stands at `m`, a matrix by columns.
export const planesIn = (planes, m) => planes.map(([a, b, c, d]) => [0, 1, 2, 3].map((k) => a * m[4 * k] + b * m[4 * k + 1] + c * m[4 * k + 2] + d * m[4 * k + 3]));
