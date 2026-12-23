// Oodi, the central library: a glazed hall under a rolling white roof, set
// on a long body of spruce boards that lifts off the ground towards the
// square. -x faces the square, +x the railway. The plan and the waves of
// the roof follow the survey.
const spruce = [0xd3a167, 16], glass = [0x6d7a80, 13], white = [0xeef0ee], soffit = [0xe4e2dc], deck = [0xa98a66], pale = [0xe9e2d4],
  paving = [0xb9b2a8, 2], frame = [0x55524d], steel = [0x9aa0a2, 1];
const west = -15.2, east = 16.6, north = -53.8, ground = 2.9;
const south = (x) => 70.9 + (east - x) * 0.66;
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Survey heights along each long eave and across the middle, joined softly.
const wave = (marks) => (x) => {
  let i = 0;
  while (i < marks.length - 2 && x > marks[i + 1][0]) i++;
  const [[a, p], [b, q]] = [marks[i], marks[i + 1]];
  return p + (q - p) * smooth(a, b, x);
};
const westEave = wave([[-54, 24.9], [-47, 24.6], [-28, 25.9], [-3, 23.7], [30, 25.9], [64, 23.7], [88, 26.1]]);
const eastEave = wave([[-54, 24.3], [-40, 23.8], [2, 23.8], [16, 25.9], [31, 23.9], [40, 24.1], [48, 24.5], [60, 23.9], [72, 26], [90, 26]]);
export const roofHeight = (x, z) => {
  const t = (x - west) / (east - west), crest = 25.75 + 0.12 * Math.sin(z / 9);
  return t < 0.42 ? westEave(z) + (crest - westEave(z)) * smooth(0, 0.42, t) : crest + (eastEave(z) - crest) * smooth(0.42, 1, t);
};

// Walk round the plan with softened corners: position, outward normal.
function outline(inset, radius) {
  const corners = [[west, north], [west, south(west)], [east, south(east)], [east, north]], points = [];
  for (let i = 0; i < 4; i++) {
    const [p, q, r] = [corners[(i + 3) % 4], corners[i], corners[(i + 1) % 4]];
    const unit = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    const a = unit(p, q), b = unit(q, r), half = Math.acos(a[0] * b[0] + a[1] * b[1]) / 2, reach = radius * Math.tan(half);
    // Outside is to the right of the walk, seen from above with +z down.
    for (let k = 0; k <= 6; k++) {
      const s = k / 6, u = (1 - s) ** 2, v = 2 * s * (1 - s), w = s * s;
      const n = [-(a[1] * (1 - s) + b[1] * s), a[0] * (1 - s) + b[0] * s], l = Math.hypot(...n);
      points.push([u * (q[0] - a[0] * reach) + v * q[0] + w * (q[0] + b[0] * reach), u * (q[1] - a[1] * reach) + v * q[1] + w * (q[1] + b[1] * reach), n[0] / l, n[1] / l]);
    }
  }
  const lengths = [0];
  points.push(points[0]);
  for (let i = 1; i < points.length; i++) lengths.push(lengths[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  return (s) => {
    const d = s * lengths.at(-1);
    let i = 0;
    while (i < points.length - 2 && lengths[i + 1] < d) i++;
    const t = (d - lengths[i]) / (lengths[i + 1] - lengths[i] || 1), m = points[i].map((v, k) => v + (points[i + 1][k] - v) * t), l = Math.hypot(m[2], m[3]);
    const depth = typeof inset === "function" ? inset(m[2] / l, m[1]) : inset;
    return [m[0] - m[2] / l * depth, m[1] - m[3] / l * depth, m[2] / l, m[3] / l];
  };
}
// The top floor sags: low above the entrance, climbing towards both ends.
const sag = (z) => smooth(-54, 24, z) * (1 - smooth(36, 90, z));
const lip = (z) => 18.4 - 3.9 * sag(z), floor = (z) => lip(z) - 1;
// How far the boards lift: high over the entrance, a low slot by the tracks.
const lift = (nx, z) => smooth(0.75, 1, -nx) * smooth(-48, -4, z) * (1 - smooth(38, 86, z));
const slot = (nx, z) => smooth(0.75, 1, nx) * smooth(-50, -40, z) * (1 - smooth(56, 68, z));
// The balcony grows from nothing at the ends to a prow fourteen metres out,
// and the ground floor withdraws below it. Both follow the city map.
const prow = (z) => {
  const a = (z + 58) / 91, b = (92 - z) / 56, h = Math.max(0, 0.22 - Math.abs(a - b)) / 0.22;
  return Math.max(0, Math.min(a, b) - h * h * 0.055);
};
const jut = (nx, z) => 14.4 * smooth(0.75, 1, -nx) * prow(z);
const recess = (nx, z) => 6.9 * smooth(0.75, 1, -nx) * smooth(-44, 8, z) * (1 - smooth(48, 90, z)) + 1.3 * slot(nx, z);
const underside = (nx, z) => ground - 0.4 + 6 * lift(nx, z) + 4.3 * slot(nx, z);

export function oodiModel({ detail, box, lathe, sheet, rod }) {
  const body = outline(0, 3.4), balcony = (nx) => 0.5 + 3.4 * smooth(0.6, 1, -nx);
  // The boarded belly, one curve from the parapet to the underside.
  sheet((s, t) => {
    const [x, z, nx, nz] = body(1 - s), up = lift(nx, z), y = underside(nx, z), a = (1 - t) ** 2, b = 2 * t * (1 - t), c = t * t;
    const out = a * jut(nx, z) + b * (0.78 * jut(nx, z) + up) - c * recess(nx, z);
    return [x + nx * out, a * lip(z) + b * ((lip(z) + y) / 2 * (1 - up) + (y + 0.4) * up) + c * y, z + nz * out];
  }, 132, 9, spruce);
  const inner = outline((nx, z) => 0.4 - jut(nx, z), 3), edge = outline((nx, z) => -jut(nx, z), 3.4);
  sheet((s, t) => { const [x, z] = edge(1 - s), [u, w] = inner(1 - s); return [u + (x - u) * t, lip(z), w + (z - w) * t]; }, 100, 1, pale);
  sheet((s, t) => { const [x, z] = inner(1 - s); return [x, floor(z) - 0.1 + 1.1 * t, z]; }, 100, 1, deck);
  // Ground floor glazing stands behind the lifted edge.
  const shop = outline((nx, z) => recess(nx, z) + 0.25, 3.4);
  sheet((s, t) => { const [x, z, nx] = shop(s); return [x, ground - 0.6 + (Math.max(underside(nx, z), ground - 0.5) + 0.7 - ground) * t, z]; }, 110, 2, glass);
  sheet((s, t) => { const z = north + 0.5 + (south(west) - 4.5 - north) * s, x = west + 0.5 - jut(-1, z); return [x + (jut(-1, z) + 5) * t, floor(z), z]; }, 40, 3, deck);
  // The reading hall under the roof.
  const hall = outline(balcony, 2.4);
  sheet((s, t) => { const [x, z] = hall(s); return [x, floor(z) + (roofHeight(x, z) - 0.75 - floor(z)) * t, z]; }, 120, 3, glass);
  const over = 0.45, along = (x, t, o = 0) => north - o + (south(x) - north + 2 * o) * t;
  const roof = (s, t) => { const x = west - over + (east - west + 2 * over) * t, z = along(x, s, over); return [x, roofHeight(x, z), z]; };
  sheet(roof, 64, 12, white);
  sheet((s, t) => { const [x, y, z] = roof(s, 1 - t); return [x, y - 0.8, z]; }, 36, 8, soffit);
  // A rounded white edge.
  const edges = [[(k) => roof(k, 0), -1, 0], [(k) => roof(1, k), 0.55, 0.835], [(k) => roof(1 - k, 1), 1, 0], [(k) => roof(0, 1 - k), 0, -1]];
  for (const [line, nx, nz] of edges) sheet((s, t) => {
    const [x, y, z] = line(s), a = t * Math.PI, out = 0.3 * Math.sin(a);
    return [x + nx * out, y - 0.4 - 0.4 * Math.cos(a), z + nz * out];
  }, nx * nz || !nx ? 14 : 72, 5, white);
  // Round skylights scattered along the roof.
  for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) {
    const x = -7.8 + j * 7.4 + 1.9 * Math.sin(i * 2.4 + j), z = north + 8 + i * 11.4 + (j % 2) * 4 + 2.2 * Math.sin(i * 1.7 + j * 2.1), r = 1.2 + 0.3 * Math.sin(i * 3.1 + j * 1.3);
    if (z > south(x) - 5) continue;
    const y = roofHeight(x, z) - 0.15;
    lathe(x, z, [[r + 0.3, y], [r + 0.22, y + 0.5], [r, y + 0.55]], white, 10);
    lathe(x, z, [[r, y + 0.5], [r * 0.72, y + 0.72], [r * 0.38, y + 0.84], [0.01, y + 0.88]], glass, 10);
  }
  // Long low windows between the boards of the middle floor, by the tracks.
  for (const [a, b, y, h] of [[-38, -21, 9.6, 1.7], [-14, 2, 11.2, 1.5], [6, 30, 9.4, 1.9], [35, 47, 11, 1.6]]) {
    box(east + 0.02, y, (a + b) / 2, 0.2, h + 0.3, b - a + 0.3, frame);
    sheet((s, t) => [east + 0.14, y - h / 2 + h * t, b + (a - b) * s], 4, 1, glass);
  }
  for (const [x, y, w, h] of [[-6, 10.4, 7, 1.8], [6, 7, 9, 3]]) {
    box(x, y, north - 0.02, w + 0.3, h + 0.3, 0.2, frame);
    sheet((s, t) => [x + w / 2 - w * s, y - h / 2 + h * t, north - 0.14], 3, 1, glass);
  }
  box(-2, ground - 0.35, 10, 27, 0.5, 118, paving);
  detail(() => {
    // Rail on the balcony, seats on the deck and posts in the hall.
    const rim = outline((nx, z) => 0.2 - jut(nx, z), 3.2);
    for (let i = 0; i < 90; i++) {
      const [x, z, nx] = rim(i / 90), [u, w] = rim((i + 1) / 90);
      if (nx > -0.8) continue;
      rod([x, lip(z) + 0.4, z], [u, lip(w) + 0.4, w], 0.035, steel, 5);
      rod([x, lip(z), z], [x, lip(z) + 0.4, z], 0.03, steel, 5);
    }
    for (let z = -38; z < 80; z += 9) box(west + 1.6 - 0.8 * jut(-1, z), floor(z) + 0.25, z, 0.9, 0.5, 3.6, spruce);
  });
}

export function oodiLamps() {
  const lamps = [];
  for (let z = -26; z < 72; z += 8) lamps.push([-12, 3.6, z, 0.75, 8], [-20 - 5 * prow(z), 3.6, z, 0.55, 10]);
  for (let z = -44; z < 78; z += 12) lamps.push([-14, lip(z) + 1.2, z, 0.5, 5], [19.5, 3.4, z * 0.9, 0.75, 8]);
  for (const x of [-8, 2, 11]) lamps.push([x, 3.4, north - 3, 0.75, 8], [x, 3.4, south(x) + 3, 0.75, 8]);
  return lamps;
}
