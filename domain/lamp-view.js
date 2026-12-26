// The picture of the lamp paths around the eye, see lamp-paths.js: which bearings it holds, and
// how many octaves of distance. The first row is `nearest` metres away, or a quarter of the
// height of the eye, the last `farthest`.
export const nearest = 2, farthest = 5000;

// `e` is the matrix of the camera, `p` that of its lens. Returns the middle bearing as x and z,
// then one over the width in radians and one over the octaves.
export function bearingsOf(e, p) {
  // Looking down, the top of the picture says what is ahead.
  const steep = Math.abs(e[9]) > .999, ahead = steep ? [e[4], e[6]] : [-e[8], -e[10]];
  const long = Math.hypot(...ahead) || 1, x = ahead[0] / long, z = ahead[1] / long;
  const octaves = Math.log2(farthest / Math.max(nearest, .25 * e[13]));
  let half = 0;
  // Is the point under the eye in the picture? Then all bearings are.
  const deep = e[9], u = (-e[1] / deep - p[8]) / 1, v = (-e[5] / deep - p[9]) / 1;
  if (deep > 0 && Math.abs(u * p[0]) < 1.1 && Math.abs(v * p[5]) < 1.1) half = Math.PI;
  else for (const a of [-1, 1]) for (const b of [-1, 1]) {
    const s = (a + p[8]) / p[0], t = (b + p[9]) / p[5];
    const dx = e[0] * s + e[4] * t - e[8], dz = e[2] * s + e[6] * t - e[10];
    half = Math.max(half, Math.abs(Math.atan2(dz * x - dx * z, dx * x + dz * z)));
  }
  return [x, z, 1 / (2 * Math.min(Math.PI, 1.06 * half)), 1 / Math.max(1, octaves)];
}
