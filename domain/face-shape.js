// The shape of a head in millimetres, +Z ahead. pedestrian-head.js builds the
// mesh from it and bake-face.js the relief that shades each pixel of the same
// face, so a socket that is seen is also a socket that is lit.

// Height, half-width, back, depth of the widest point, front and how square
// the front is: above one it runs to a point like a chin, below it is flat.
// The sizes are means of published surveys of adults, in between those of men
// and women: 152 wide above the ears, 140 over the cheekbones, 106 at the
// corners of the jaw, 230 from the chin to the crown.
const sections = [
  [1450, 50, -57, -4, 48, 1],
  [1530, 47, -56, -6, 45, 1],
  [1549, 47.5, -59, -5, 56, 1.15],
  [1558, 48.5, -62, -2, 90, 1.6],
  [1567, 50, -65, 2, 107, 1.5],
  [1580, 53, -69, 5, 112, 1.28],
  [1592, 56, -73, 7, 112.5, 1.14],
  [1604, 59.5, -76, 8, 113.5, 1.05],
  [1616, 63, -79, 8, 114, 0.98],
  [1628, 66.5, -82, 8, 113.5, 0.94],
  [1640, 69, -84, 6, 112.5, 0.92],
  [1652, 70.5, -86, 4, 112, 0.9],
  [1664, 71.5, -87, 1, 112, 0.88],
  [1676, 73, -88, -2, 114.5, 0.88],
  [1688, 74.5, -88, -5, 117.5, 0.88],
  [1704, 76, -88, -8, 118, 0.9],
  [1722, 76, -86, -10, 113, 0.94],
  [1742, 72, -79, -9, 101, 1],
  [1760, 61.5, -66, -6, 83, 1],
  [1776, 45, -45, 0, 60, 1],
  [1786, 27, -21, 5, 38, 1],
  [1790, 1, 9, 10, 11, 1],
];
// Ridge of the nose: height, how far it stands out and how wide it is.
const nose = [
  [1610, 0, 11], [1618, 0.6, 12], [1622, 4, 12.5], [1626, 14, 13], [1631, 21.5, 12.6], [1637, 23.5, 11.4],
  [1644, 20.5, 9.8], [1653, 15.5, 8.8], [1663, 10, 8.4], [1673, 5.5, 8.6], [1683, 3, 11], [1696, 0, 13],
];
// Soft mounds and hollows: sideways and height, their spread, how deep. Each
// stands on both sides of the face.
const mounds = [
  [23, 1684, 17, 7, 4.2], [48, 1681, 12, 8, 3.2], // brow
  [30, 1667, 13.5, 9.5, -9.5], [16.5, 1668, 6, 8, -4.5], // eye socket
  [32, 1664.5, 11, 6.6, 6.2], [32, 1672.5, 13, 3, 1.6], // eyeball and its lid
  [31, 1653, 13, 3, -0.9], // under the lid
  [12.5, 1631, 5, 5.5, 6.5], [19.5, 1632, 3, 7, -2], // wing of the nose
  [50, 1646, 15, 10, 4.6], [31, 1638, 12, 11, 2.2], // cheekbone, cheek
  [47, 1613, 12, 14, -3.4], [25, 1615, 4, 9, -1.7], [31, 1601, 5, 9, -1.8], // hollow and fold
  [0, 1604, 25, 15, 4], [5, 1609, 7, 4, 2.6], [0, 1613, 3, 6, -1.4], // mouth, upper lip, philtrum
  [0, 1598.5, 14, 4.2, 3.4], [0, 1603.6, 24, 1.7, -3.2], [25, 1603, 4, 4, -2], // lower lip, line, corners
  [0, 1588, 18, 4.5, -3.6], [0, 1574, 17, 8, 5], [13, 1571, 9, 8, 1.6], // below the lip, chin
  [49, 1588, 8, 11, 2], // corner of the jaw
  [66, 1694, 12, 17, -3.6], [27, 1718, 18, 14, 1.8], // temple, forehead
];

// A smooth curve through rows of numbers, so no height shows as a band.
function between(rows, y) {
  const last = rows.length - 1;
  if (y <= rows[0][0]) return rows[0].slice(1);
  if (y >= rows[last][0]) return rows[last].slice(1);
  const i = rows.findIndex((row) => row[0] > y), a = rows[i - 1], b = rows[i];
  const before = rows[Math.max(0, i - 2)], after = rows[Math.min(last, i + 1)];
  const step = b[0] - a[0], t = (y - a[0]) / step, u = t * t, w = u * t;
  return a.slice(1).map((from, k) => {
    const to = b[k + 1], rise = (to - from) / step;
    // Limit the slopes, so that the curve never swings past a row.
    const slope = (p, q) => {
      const other = (q[k + 1] - p[k + 1]) / (q[0] - p[0] || 1);
      return rise * other <= 0 ? 0 : Math.sign(rise) * Math.min(Math.abs((rise + other) / 2), 3 * Math.min(Math.abs(rise), Math.abs(other)));
    };
    const m = (i > 1 ? slope(before, a) : rise) * step, n = (i < last ? slope(b, after) : rise) * step;
    return (2 * w - 3 * u + 1) * from + (w - 2 * u + t) * m + (3 * u - 2 * w) * to + (w - u) * n;
  });
}

export function features(x, y) {
  const side = Math.abs(x), [out, wide] = between(nose, y);
  let sum = out * Math.exp(-((side / wide) ** 2));
  for (const [u, v, a, b, height] of mounds)
    if (Math.abs(y - v) < 3.2 * b) {
      const pair = Math.exp(-(((side - u) / a) ** 2)) + (u ? Math.exp(-(((side + u) / a) ** 2)) : 0);
      sum += height * pair * Math.exp(-(((y - v) / b) ** 2));
    }
  return sum;
}
// A point of the head by height and by angle around it, zero straight ahead.
export function around(y, angle) {
  const [w, back, mid, front, square] = between(sections, y);
  const x = Math.sin(angle) * w, c = Math.cos(angle);
  if (c <= 0) return [x, y, mid + (mid - back) * c];
  return [x, y, mid + (front - mid) * c ** square + features(x, y) * Math.min(1, c * 2.2)];
}
// How far ahead the face reaches at a place seen from the front.
export function ahead(x, y) {
  const w = between(sections, y)[0];
  return around(y, Math.asin(Math.max(-1, Math.min(1, x / w))))[2];
}
export function normalAt(y, angle) {
  const d = 0.004, h = 0.6, top = Math.min(1789.5, y + h);
  const a = around(y, angle + d), b = around(y, angle - d), c = around(top, angle), e = around(top - 2 * h, angle);
  const u = a.map((v, i) => v - b[i]), v = c.map((q, i) => q - e[i]);
  const n = [v[1] * u[2] - v[2] * u[1], v[2] * u[0] - v[0] * u[2], v[0] * u[1] - v[1] * u[0]];
  const size = -Math.hypot(...n) || 1;
  return n.map((q) => q / size);
}

// The outer ear: rings from behind the rim, over the fold and into the bowl.
// Each point is [x, y, z] on the visitor's right, the last column how much
// light the ring gets.
export function ear(count = 15) {
  const rings = [[0.84, -6, 0.6], [1, 1.2, 0.7], [0.86, 2.6, 0.95], [0.4, -2.8, 0.72]];
  return rings.map(([size, lift, open]) => Array.from({ length: count }, (_, i) => {
    const a = (2 * Math.PI * i) / count, back = 0.5 - 0.5 * Math.cos(a), up = Math.sin(a);
    // Broad above, a narrow lobe below, and leaning back a little.
    const y = 1655 + size * 30.5 * up, z = -5 + size * Math.cos(a) * (up < 0 ? 17.5 - 7.5 * up * up : 17.5 + 1.7 * up) - (y - 1655) * 0.2;
    return [around(y, Math.PI / 2)[0] + 1 + lift * (0.35 + 0.65 * back) + 10 * back * size, y, z, open];
  }));
}

// The relief covers half a face, seen from the front: the normal across and
// up, how open the place is, and how far ahead it lies.
export const reliefMap = { width: 96, height: 160, across: 80, low: 1540, high: 1745, near: 60, far: 145 };
