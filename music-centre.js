import { massing, turned, bays } from "./massing.js";

// Helsinki Music Centre, 2011: a block clad in pre-patinated copper over a
// glazed foyer towards the bay. Outlines and heights from the survey.
const patina = [0x9cbdac, 14], deep = [0x6d8f80, 14], glass = [0x7f9c94, 13], clear = [0x6d7a80, 13], frame = [0x4c5a57],
  roof = [0x7e8a83], pale = [0xb3aca3], panel = [0x262c38, 1], stone = [0x8d9088, 2];
const base = 1.5, low = 16.6, top = 24.4;
const upper = turned([[26.3, 28.8], [-21.7, 29.5], [-35.8, 0.6], [-37.6, -7.5], [-39.9, -16], [-38.7, -17.9], [26.3, -49.9]]);
const foyer = turned([[-29.6, 42.9], [43.4, 42.9], [43.4, -17.1], [26.3, -17.1], [26.3, 28.8], [-21.7, 29.5], [-29.6, 29.5]]);

export function musicCentreModel(kit) {
  const { detail, box } = kit, { side, walls, cap, band } = massing(kit);
  walls(upper, base, top, patina, (l, i) => {
    const [x, z] = upper[i], [u, w] = upper[(i + 1) % upper.length];
    if (l < 12) return [];
    // North: tall slots of light. West: rows of practice rooms. Above the
    // foyer: one long ribbon under the eaves.
    if (x > 20 && u > 20) return [
      ...bays(l, 2.6, [[18, 1.7], [21.2, 1.7]], { w: 1.9, from: 4, to: l * 0.5 - 2, depth: 0.3, pane: clear }),
      ...bays(l, 2.6, [[4, 2], [7.6, 1.9], [11.1, 1.9], [14.6, 1.9], [18, 1.7], [21.2, 1.7]], { w: 1.9, from: l * 0.58, to: l - 2, depth: 0.3, pane: clear })];
    if (w < z - 20 || z < -10) return bays(l, 3.4, [[5, 3], [11.5, 1.9], [15.2, 1.9], [19, 1.9]], { w: 2.4, from: l * 0.42, to: l - 6, depth: 0.35, pane: clear });
    return bays(l, 1.6, [[17.4, 5]], { w: 1.4, from: 3, to: l - 3, depth: 0.4, pane: clear });
  }, { reveal: frame });
  band(upper, top - 0.35, 0.75, 0.12, deep);
  cap(upper, top, roof);
  // Floor-high glass on three sides of the foyer, with fins and a deep sill.
  walls(foyer, base, low - 0.9, frame, (l, i) => {
    const [x, z] = foyer[i], [u, w] = foyer[(i + 1) % foyer.length];
    if (l < 14 || (x < 27 && u < 27 && Math.min(z, w) < 30 && Math.max(z, w) < 30)) return [];
    return [[1.9, 4.6], [6.9, 4], [11.3, 4]].flatMap(([v, h]) => bays(l, 6.05, [[v, h]], { w: 5.85, from: 0.2, to: l - 0.2, depth: 0.25, pane: glass }));
  });
  band(foyer, low - 0.9, 1.15, 0.2, deep);
  cap(foyer, low, pale);
  detail(() => {
    for (const [a, b] of [[[-29.6, 42.9], [43.4, 42.9]], [[43.4, 42.9], [43.4, -17.1]]]) side(a, b, (l) => {
      const n = Math.round(l / 1.5);
      for (let i = 0; i <= n; i++) box(l * i / n, 8.8, 0.14, 0.08, 13.6, 0.34, frame);
    });
    side(upper.find(([x, z]) => z < -40), upper.find(([, z]) => z < -17 && z > -18), (l) => {
      for (let i = 0; i < 16; i++) box(3 + i * (l * 0.4 - 4) / 15, 13, 0.12, 0.1, 21, 0.3, deep);
    });
  });
  // Solar panels in long rows, a lift house and skylights.
  for (const [x, z, n, m] of [[-9, 6, 9, 4], [13, 6, 9, 4], [-14, -14, 4, 3], [14, -28, 5, 4]])
    for (let i = 0; i < n; i++) box(x, top + 0.32, z + (i - (n - 1) / 2) * 3.1, m * 4.6, 0.12, 1.9, panel, 0.22);
  box(5.5, 17.9, 38.2, 11, 2.6, 6, deep);
  for (const z of [-8, 6, 20]) box(35, low + 0.3, z, 2.4, 0.6, 3.6, clear);
  // Wide steps and plinth towards the park.
  for (let i = 0; i < 5; i++) box(6.9, base + 0.55 - i * 0.16, 44 + i * 0.5, 73 - i, 0.3, 2, stone);
}

export function musicCentreLamps() {
  const lamps = [];
  for (let i = 0; i < 7; i++) lamps.push([-20 + i * 10, 17.4, 33.5, 0.7, 8], [30.5, 17.4, 24 - i * 6, 0.7, 8]);
  for (const [x, z] of [[-34, 22], [-44, 4], [-30, -34], [0, -48]]) lamps.push([x, 4, z, 1, 15]);
  return lamps;
}
