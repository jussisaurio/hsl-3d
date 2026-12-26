// The picture of the lamp paths around the eye, see lamp-paths.js: which bearings it holds, and
// how many octaves of distance. The last row is `farthest` metres away, the first is the nearest
// water that the camera sees, so that nothing is painted for nobody.
export const nearest = 2, farthest = 5000;

// Is the picture that was painted for camera `a` still good for camera `b`? The sea looks it up
// around the eye it was painted for, so every path stays at its lamp and only turns too late.
// What counts is the edge: a tenth of the width is spare on each side, at least 0.04 radians on
// a phone. High above the city the paths are short and faint, and the camera flies fast. Both are the numbers of a matrix, then two of the lens.
export function stillGood(a, b) {
  const turned = 1 - (a[8] * b[8] + a[9] * b[9] + a[10] * b[10]), moved = Math.hypot(b[12] - a[12], b[13] - a[13], b[14] - a[14]);
  // 0.025 radians, high up 0.075: two pictures of the fastest turn that a key makes.
  return turned < (b[13] > 600 ? 2.8e-3 : 3e-4) && moved < Math.max(.6, .03 * b[13], .22 * (b[13] - 300)) && a[16] === b[16] && a[17] === b[17];
}

// `e` is the matrix of the camera, `p` that of its lens. Returns the middle bearing as x and z,
// then one over the width in radians and one over the octaves.
export function bearingsOf(e, p) {
  // Looking down, the top of the picture says what is ahead.
  const steep = Math.abs(e[9]) > .999, ahead = steep ? [e[4], e[6]] : [-e[8], -e[10]];
  const long = Math.hypot(...ahead) || 1, x = ahead[0] / long, z = ahead[1] / long;
  // Is the point under the eye in the picture? Then all bearings are.
  const deep = e[9], inside = deep > 0 && Math.abs(-e[1] / deep * p[0] - p[8]) < 1.1 && Math.abs(-e[5] / deep * p[5] - p[9]) < 1.1;
  let half = inside ? Math.PI : 0, near = inside ? 0 : farthest / 2;
  if (!inside) {
    const edge = [-1, 1].flatMap((a) => [-1, 1].map((b) => {
      const s = (a + p[8]) / p[0], t = (b + p[9]) / p[5];
      return [0, 1, 2].map((k) => e[k] * s + e[4 + k] * t - e[8 + k]);
    }));
    for (const [dx, , dz] of edge) half = Math.max(half, Math.abs(Math.atan2(dz * x - dx * z, dx * x + dz * z)));
    // The nearest point of the ground lies on a side of the picture, not always in a corner.
    for (const [a, b] of [[0, 1], [1, 3], [3, 2], [2, 0]]) for (let i = 0; i <= 8; i++) {
      const [dx, dy, dz] = edge[a].map((v, k) => v + (edge[b][k] - v) * i / 8);
      if (dy < 0) near = Math.min(near, .9 * Math.hypot(dx, dz) * Math.max(1, e[13]) / -dy);
    }
  }
  // From above, the paths near the point under the eye are too short to matter.
  const first = Math.max(nearest, .25 * e[13], near);
  return [x, z, 1 / (2 * Math.min(Math.PI, 1.2 * half)), 1 / Math.max(1, Math.log2(farthest / Math.min(first, farthest / 2)))];
}
