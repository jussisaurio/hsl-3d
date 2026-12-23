import { massing, turned, bays } from "./massing.js";

// Olympic Stadium, 1938, as renewed in 2020: a horseshoe of stands behind
// boards and white concrete, under one pale canopy, with the main stand on
// the west. Outlines follow the city map and the aerial photo. The survey
// lays one tilted plane over the whole ring, so the canopy here is level.
const white = [0xeceae2], concrete = [0xcfccc2, 2], boards = [0xa87b52, 16], canopy = [0xdedcd4, 14], dark = [0x3a4043], soffit = [0xb98f62, 16], glass = [0x5a676e, 13],
  seats = [0xb7ab97], aisle = [0x8f8778], track = [0xa2523c], lane = [0xd9cfc4], grass = [0x4c7a3a], light = [0x565c5e, 1];
const ring = (list) => list.split(" ").map((p) => p.split(",").map(Number));
const outer = ring("-74,-62 -68.4,-83 -62.4,-92.5 -54.5,-101 -45.5,-108 -36,-113.4 -26,-118 -9.8,-121.6 7.3,-121.6 24,-118.7 35.2,-115 50.8,-106.4 60.8,-98.5 69.3,-88.4 73,-83.2 78.8,-71.8 82.3,-60.5 83.2,-46.4 82.4,50.5 81.8,61.9 79.4,74.4 73,87.4 65,97.6 56,106.8 45.6,113.8 35.4,118.7 24.6,122.2 13.5,124 2.6,124.6 -8.6,123.9 -19.8,121.4 -29.7,118 -39.4,113.2 -47.7,107.1 -56.5,99.4 -63.6,90.8 -67.6,81.5");
const inner = ring("-48.4,-62 -43.5,-72 -37.3,-75.3 -27.2,-81.9 -15.2,-86.5 -2.5,-87.7 8.2,-86.8 18.7,-83.3 28,-78.2 32.7,-74.6 38.8,-67 42.6,-58.1 43.4,-53 43.2,54 43.2,58.1 41.4,65.9 37.6,73 34.7,77 27.8,82.9 17.3,89.1 10.3,91 2.1,92.5 -10.2,92.2 -23.5,88.8 -27.9,86.7 -35.5,81.9 -41.3,76.3 -45,69.5");
// Matching points at the same share of each curve, 1 m to 5 m apart.
const along = (list) => {
  const at = [0];
  for (let i = 1; i < list.length; i++) at.push(at[i - 1] + Math.hypot(list[i][0] - list[i - 1][0], list[i][1] - list[i - 1][1]));
  return (s) => { const d = s * at.at(-1); let i = 1; while (i < at.length - 1 && at[i] < d) i++; const k = (d - at[i - 1]) / (at[i] - at[i - 1]); return list[i - 1].map((v, j) => v + (list[i][j] - v) * k); };
};
const [out, into] = [along(outer), along(inner)];
const field = 8.5, eave = 27.6, lip = 29.2;

export function olympicStadiumModel(kit, surface) {
  const { at, detail, box, sheet, rod } = kit, { walls, cap, band, side } = massing(kit);
  const n = 128, turn = (s, k) => { const [a, b] = [out(s), into(s)]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
  // A strip round the horseshoe from [share inwards, height] to the next.
  // Rows that climb show their outer face, rows that descend the inner one.
  const strip = (rows, mat, columns = n) => { for (let j = 1; j < rows.length; j++) sheet((s, t) => {
    const [p, q] = [rows[j - 1], rows[j]], [x, z] = turn(1 - s, p[0] + (q[0] - p[0]) * t);
    return [x, p[1] + (q[1] - p[1]) * t, z];
  }, columns, 1, mat); };
  // The ground falls away round the ring; the wall simply reaches down.
  strip([[0.012, 6], [0.012, 17.4]], white);
  strip([[0, 17.4], [0, 26.6]], boards);
  strip([[-0.012, 26.6], [-0.012, eave]], white);
  strip([[-0.012, eave], [0.5, 28.9], [0.985, lip]], canopy);
  strip([[0.986, lip], [0.986, lip - 0.9]], white);
  strip([[0.985, lip - 0.9], [0.5, 27.9], [0, 26.4]], soffit);
  // Two tiers of seats with a walkway, then the wall to the track.
  strip([[0.02, 26], [0.06, 26], [0.5, 19.2], [0.5, 17.4], [0.52, 17.4], [1, 11], [1, field]], seats);
  detail(() => {
    for (let i = 0; i < 20; i++) { const t = i / 20, k = i < 10 ? 1 - 0.046 * (i + 1) : 0.48 - 0.04 * (i - 9), y = i < 10 ? 11 + 0.64 * (i + 1) : 19.4 + 0.66 * (i - 9); strip([[k, y + 0.34], [k + 0.012, y + 0.3], [k + 0.012, y - 0.2]], t < 0.5 ? seats : aisle, 96); }
    for (let i = 0; i < 40; i++) {
      const s = (i + 0.5) / 40, [a, b, c] = [turn(s, 0.98), turn(s, 0.53), turn(s, 0.05)];
      rod([a[0], 11.4, a[1]], [b[0], 17.6, b[1]], 0.34, concrete, 4);
      const e = turn(s, 0.49); rod([e[0], 19.5, e[1]], [c[0], 26, c[1]], 0.34, concrete, 4);
    }
  });
  // Slender posts carry the canopy.
  for (let i = 0; i < 44; i++) { const [x, z] = turn((i + 0.5) / 44, 0.5); rod([x, 17.4, z], [x, 28.4, z], 0.2, white, 6); }
  // Windows and gates below the boards; battens on them.
  detail(() => {
    for (let i = 0; i < 118; i++) {
      const s = (i + 0.5) / 118, [x, z] = turn(s, 0), [u, w] = turn(Math.min(1, s + 0.002), 0), yaw = Math.atan2(w - z, -(u - x));
      at(x, 0, z, yaw, () => { box(0, 15.9, -0.02, 2.6, 1.3, 0.7, glass); if (i % 3 === 0) box(0, surface(x, z) + 1.6, 0.05, 3, 3.2, 0.7, dark); box(0, 22, 0.02, 0.16, 9.2, 0.22, white); });
    }
  });
  // Ends of the horseshoe beside the main stand.
  for (const s of [0, 1]) {
    const [a, b] = [turn(s, 0), turn(s, 0.99)], ends = s ? [b, a] : [a, b];
    side(...ends.reverse(), (l) => { box(l / 2, 16.8, -0.3, l, 21.6, 0.6, white); });
  }

  // Main stand: white, glazed towards the city, dark flat roof.
  const stand = turned([[-77, -54.5], [-51, -54.5], [-51, 55], [-77, 55]]);
  walls(stand, 6, 26, white, (l, i) => {
    const [x] = stand[i], [u] = stand[(i + 1) % 4];
    if (x < -70 && u < -70) return [[13.6, 2], [17.6, 2], [21.6, 2.4]].flatMap(([v, h]) => bays(l, 3.4, [[v, h]], { w: 3, from: 2, to: l - 2, depth: 0.35, pane: glass }));
    return x > -60 && u > -60 ? null : [];
  });
  band(stand, 26, 1.2, 0.5, white);
  cap(stand, 27.1, dark);
  // The roof reaches over the seats, which step down to the track.
  box(-51.4, 26.6, 0.2, 9, 0.9, 109.4, white);
  sheet((s, t) => [-47.4 - 26 * t, 11 + 13.4 * t, 54.8 - 109.6 * s], 12, 1, seats);
  sheet((s, t) => [-47.4, field + (11 - field) * t, 54.8 - 109.6 * s], 12, 1, white);
  sheet((s, t) => [-73, 24 + 3 * t, 54.8 - 109.6 * s], 12, 1, dark);
  detail(() => { for (let i = 1; i < 20; i++) box(-47.4 - 1.3 * i, 11.2 + 0.67 * i, 0.2, 0.5, 0.42, 108.6, i % 2 ? seats : aisle); for (let i = 0; i < 11; i++) box(-60, 18.6, -50 + i * 10, 0.3, 16, 0.3, white); });
  for (const z of [-54.3, 54.9]) box(-62, 17, z, 30, 21, 0.4, white);

  // Eight lanes round the grass.
  const oval = (grow) => {
    const list = [], [r, h, cx] = [31.5 + grow, 46, -4.2];
    for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; list.push([cx + Math.cos(a) * r, h + Math.sin(a) * r]); }
    for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; list.push([cx - Math.cos(a) * r, -h - Math.sin(a) * r]); }
    return turned(list);
  };
  const court = oval(10.4);
  cap(court, field + 0.05, track, 30);
  cap(turned([[-35, -51], [27, -51], [27, 53], [-35, 53]]), field + 0.2, grass, 30);
  detail(() => { for (let k = 0; k <= 8; k += 2) { const line = oval(0.6 + k * 1.22), m = line.length; for (let i = 0; i < m; i++) { const [a, b] = [line[i], line[(i + 1) % m]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); side(a, b, () => box(l / 2, field + 0.09, 0, l, 0.03, 0.09, lane)); } } });
  // Rows of lamps along the edge of the canopy.
  for (let i = 0; i < 26; i++) { const [x, z] = turn((i + 0.5) / 26, 0.96), [u, w] = turn((i + 0.5) / 26, 0.5); at(x, 0, z, Math.atan2(x - u, z - w), () => box(0, lip + 0.4, 0, 3.4, 0.5, 0.35, light)); }
}

export function olympicStadiumLamps() {
  const lamps = [];
  for (let i = 0; i < 22; i++) { const s = (i + 0.5) / 22, [a, b] = [out(s), into(s)], k = -0.32; lamps.push([a[0] + (b[0] - a[0]) * k, 15, a[1] + (b[1] - a[1]) * k, 1.3, 17]); }
  for (let i = 0; i < 6; i++) lamps.push([-88, 14, -46 + i * 19, 1.2, 15]);
  return lamps.map((lamp) => [...lamp, 0.7]);
}
