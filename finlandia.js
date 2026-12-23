import { massing, turned, bays } from "./massing.js";

// Finlandia Hall, 1971 and 1975: white marble along the bay, the tilted
// auditorium roof above it and the congress wing with its hollowed west
// side. Outlines and heights follow the survey and the city map. The bands
// of windows are drawn from general knowledge of the building.
const marble = [0xf1f0ea, 2], plain = [0xeceae3], black = [0x34383a, 2], glass = [0x4a565c, 13], dark = [0x39424a, 3],
  copper = [0x5d6a65, 14], gravel = [0x8b8d89], bronze = [0x3e3a34];
const foot = 0.4;

const hall = turned([[-31.9, -76.8], [4.4, -102.6], [7.1, -99], [31.7, -116.2], [31.6, -56], [31.2, 21.6], [12.1, 21.6], [10.4, 15.5], [8.6, 15.3], [4.5, -1.1], [0.9, -0.3],
  [-1.1, -8.3], [-8.2, -6.4], [-11.7, -14.2], [-16, -13.3], [-26.8, -55.5], [-28.3, -55.6], [-32.1, -71]]);
// The west side of the congress wing curves in and out between its trees.
const wing = turned([[12.1, 21.6], [26.8, 21.6], [26.8, 81.7], [4.7, 73.9], [6.5, 68.8], [6.3, 66.6], [7.6, 64.9], [8, 62.5], [7.4, 60.5], [5.3, 58], [7.3, 54.5], [6.6, 52.5], [8.3, 51.1],
  [8.9, 49.1], [8.4, 47.5], [6.5, 45.6], [7, 44.9], [11.1, 42.7], [11.9, 40.1], [11.4, 38.4], [9.4, 36.9], [11.4, 35.3], [12, 33.3], [8.7, 21.6]]);
const aisle = turned([[26.8, 21.6], [31.2, 21.6], [31.2, 38.3], [33.8, 38.3], [33.8, 55.9], [31.9, 55.9], [31.3, 83.3], [26.8, 81.7]]);
const tower = turned([[-22.4, -72.5], [-24.8, -74.7], [13.6, -99], [21.9, -88.5], [17.8, -85], [18.7, -82.6], [22.4, -83.7], [24.5, -69.8], [19, -69.2], [18.9, -66.5], [20.7, -65.3], [19, -56.5],
  [15.2, -53.9], [-19.5, -57.1], [-19.3, -59.8]]);
const chamber = turned([[-12.7, -16.1], [-13.8, -22.9], [-10.2, -23.7], [-10, -25.5], [-3.7, -28.9], [7, -29.4], [9.6, -11], [-8.2, -6.4]]);
// The auditorium roof climbs towards the bay.
const slope = (x) => 27.7 + 0.35 * x;

export function finlandiaModel(kit) {
  const { detail, box, skin, sweep } = kit, { side, walls, cap, band } = massing(kit);
  const crown = (points, y) => { band(points, y - 0.55, 0.75, 0.16, plain); };

  // The long front to the bay: a dark, recessed street floor on pillars, a
  // band of close-set windows and quiet marble above.
  const bay = (l, tall) => {
    const holes = bays(l, 1.5, [[9.6, 3.5]], { w: 1.12, from: 2.5, to: l - 2.5, depth: 0.5, pane: glass });
    if (tall) holes.push(...bays(l, 3, [[15.1, 1]], { w: 2.3, from: 5, to: l - 5, depth: 0.35, pane: dark }));
    return holes;
  };
  walls(hall, 5.6, 18.8, marble, (l, i) => {
    const [x] = hall[i], [u] = hall[(i + 1) % hall.length];
    if (x > 31 && u > 31) return bay(l, true);
    return l > 12 && x < 20 ? bays(l, 1.5, [[11.6, 2.1]], { w: 1.1, from: 3, to: l - 3, depth: 0.4, pane: dark }) : [];
  }, { reveal: plain });
  walls(hall, foot, 5.6, black, (l) => l > 14 ? bays(l, 5.2, [[1.6, 3.1]], { w: 4.3, from: 2, to: l - 2, depth: 0.9, pane: glass }) : []);
  crown(hall, 18.8);
  cap(hall, 18.3, gravel);

  walls(tower, 18, 20, marble);
  // Walls below the tilted roof are cut to its slope.
  tower.forEach((a, i) => {
    const b = tower[(i + 1) % tower.length];
    side(a, b, (l) => {
      const [p, q] = [slope(a[0]), slope(b[0])], n = Math.max(1, Math.ceil(l / 5));
      for (let k = 0; k < n; k++) for (let j = 0; j < 4; j++) {
        const [s, t] = [k / n, (k + 1) / n], h = (r, m) => 20 + (p + (q - p) * r - 20) * m / 4;
        massing(kit).face([[l * s, h(s, j), 0], [l * t, h(t, j), 0], [l * t, h(t, j + 1), 0], [l * s, h(s, j + 1), 0]], marble);
      }
      // Broad piers of marble break the tall faces into vertical folds.
      if (l > 9) detail(() => {
        const m = Math.floor(l / 3.1);
        for (let k = 1; k < m; k++) { const u = l * k / m, top = p + (q - p) * k / m; box(u, (18.8 + top) / 2, 0.05, 0.16, top - 18.8, 0.1, plain); }
      });
    });
  });
  cap(tower, (x) => slope(x) - 0.25, copper);
  tower.forEach((a, i) => {
    const b = tower[(i + 1) % tower.length], y = (p) => slope(p[0]);
    side(a, b, (l) => {
      const pitch = Math.atan2(y(b) - y(a), l);
      if (l > 0.6) box(l / 2, (y(a) + y(b)) / 2, -0.12, Math.hypot(l, y(b) - y(a)) + 0.3, 0.7, 0.6, plain, 0, pitch);
    });
  });
  walls(chamber, 18, 20.4, marble);
  crown(chamber, 20.4);
  cap(chamber, 20, copper);
  // Plant room behind the auditorium.
  box(26.4, 20.2, -80, 7, 3, 22, marble);

  // Congress wing with a lower aisle towards the bay.
  walls(aisle, 5.2, 16.9, marble, (l, i) => {
    const [x] = aisle[i], [u] = aisle[(i + 1) % aisle.length];
    return x > 30 && u > 30 && l > 12 ? bay(l, false) : [];
  }, { reveal: plain });
  walls(aisle, foot, 5.2, black, (l) => l > 12 ? bays(l, 5.2, [[1.6, 2.9]], { w: 4.3, from: 1.5, to: l - 1.5, depth: 0.9, pane: glass }) : []);
  crown(aisle, 16.9);
  cap(aisle, 16.5, gravel);
  const high = (x) => 22.6 - 0.105 * x;
  walls(wing, foot, 19.6, marble, (l, i) => {
    const [x] = wing[i];
    return l > 20 && x < 27 && i !== 0 ? bays(l, 1.5, [[9.6, 3.2]], { w: 1.1, from: 2.5, to: l - 2.5, depth: 0.45, pane: glass }) : [];
  }, { reveal: plain });
  sweep(wing, [[0, 19.4], [0, 20.2], [0.15, 20.25], [0.15, 21], [-0.6, 21.1]], plain);
  cap(wing, (x) => high(x) - 0.9, copper);

  // The narrow windows stand between marble fins.
  detail(() => {
    side([31.45, 20], [31.55, -112], (l) => { for (let i = 0; i < 86; i++) box(3 + i * 1.5, 11.35, 0.1, 0.2, 3.9, 0.36, plain); box(l / 2, 5.7, 0.35, l - 1, 0.35, 0.9, plain); });
    side([33.8, 55.4], [33.8, 38.8], (l) => { box(l / 2, 5.4, 0.3, l, 0.35, 0.9, plain); });
    // Bay side entrance canopy.
    box(33.4, 4.9, -20, 4, 0.3, 26, bronze);
    for (let i = 0; i < 6; i++) box(35, 2.8, -31 + i * 4.4, 0.3, 4.2, 0.3, bronze);
  });
}

export function finlandiaLamps() {
  const lamps = [];
  for (let i = 0; i < 13; i++) lamps.push([46, 3, 80 - i * 16, 0.75, 17]);
  for (const [x, z] of [[-30, -45], [-24, -28], [-40, -76], [-14, -98], [12, -112], [2, 30], [0, 50], [-2, 68]]) lamps.push([x, 9, z, 0.9, 13]);
  for (const [x, z] of [[29, -92], [31, -76], [28, -60], [24, -46], [8, -42], [-8, -46]]) lamps.push([x, 20, z, 1.5, 15]);
  // White light keeps the marble white.
  return lamps.map((lamp) => [...lamp, 0.8]);
}
