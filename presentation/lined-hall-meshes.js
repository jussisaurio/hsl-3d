import { levels } from "../domain/metro-way.js";
import { finish } from "../metro-way-meshes.js";

// What the halls of 2017 have in place of a grid of steel (metro-hall-meshes.js): over both
// edges of the platform a band with the name and a line of light under it, from there a
// lining that leans in up to a black ceiling, and lamps that hang from that. `lined` says of
// what the lining is, how far the lamps stand from each other, how low they hang and how
// much light falls on the lining. `of` may name one for each side, and `upright` ones stand
// straight up.
const { lamp, steel, dark } = finish, { platform } = levels;
const band = platform + 3, high = 0.62, piece = 4.1;
// How far the lining has come in at each height over the band.
const lean = [[0, 0], [0.16, 0.5], [0.42, 1], [0.8, 1.5], [1.3, 1.95]], straight = [[0.02, 0], [0.12, 1.8], [0.22, 3.6]];

export function linedFittings(plan, { over, sheetOf, steps, signs, lamps, faces: { box, down } }) {
  const { ends, houses, lined } = plan, from = ends.west, to = ends.east;
  for (const k of [0, 1]) {
    const inward = k ? -1 : 1, edge = (u) => plan.edges(u)[k], us = steps(from, to, piece);
    for (let i = 1; i < us.length; i++) {
      const [a, b] = [us[i - 1], us[i]], [p, q] = [edge(a), edge(b)], l = Math.hypot(b - a, q - p), way = [(b - a) / l, (q - p) / l].map((v) => v * (k ? -1 : 1)), start = k ? [b, q] : [a, p];
      signs.push({ at: [start[0], band, start[1]], way, size: [l, high], row: 0, ...(i % 3 !== 2 && { part: [0.01, 0.16] }) });
      const w = (p + q) / 2, [n, s] = [w - 0.09, w + 0.09];
      box(a + 0.1, b - 0.1, band - 0.1, band - 0.02, n + inward * 0.12, s + inward * 0.12, lamp);
      for (const t of [0.25, 0.75]) lamps.push([a + (b - a) * t, band - 0.16, w + inward * 0.12, 1.5, 0, -1]);
      // Light from behind the band, up the lining.
      for (const t of [0.25, 0.75]) lamps.push([a + (b - a) * t, band + high + 0.25, w + inward * 0.75, lined.glow, 0, 1]);
    }
    const fine = steps(from, to, 2.05), form = lined.upright ? straight : lean, top = form.at(-1)[0];
    const row = ([d, h]) => fine.map((u) => { const w = edge(u) + inward * d; return [u, d === top ? over(u, w) + 0.12 : band + high + h, w]; });
    sheetOf(form.map(row), [0, -0.5, inward * 0.87], finish[[lined.of].flat().at(k ? -1 : 0)]);
    // The case of the band, a little behind its picture.
    sheetOf([band, band + high].map((y) => fine.map((u) => [u, y, edge(u) - inward * 0.03])), [0, 0, inward], dark);
    sheetOf([-0.03, 0].map((d) => fine.map((u) => [u, band + high, edge(u) + inward * d])), [0, -1, 0], dark);
  }
  // Lamps on rods.
  const { pitch, low } = lined, free = (u, w) => !houses.some((one) => u > one.west - 0.8 && u < one.east + 0.8 && w > one.north - 0.8 && w < one.south + 0.8);
  for (let u = ends.west + 1.6; u < ends.east - 1.4; u += pitch) {
    const [n, s] = plan.edges(u), rows = Math.max(1, Math.round((s - n - 4.4) / pitch));
    for (let j = 0; j < rows; j++) {
      const w = n + 2.2 + (s - n - 4.4) * (j + 0.5) / rows, y = platform + low;
      if (!free(u, w)) continue;
      box(u - 0.09, u + 0.09, y, y + 0.06, w - 0.09, w + 0.09, steel); down(u - 0.08, u + 0.08, w - 0.08, w + 0.08, y - 0.008, lamp);
      box(u - 0.006, u + 0.006, y + 0.06, over(u, w) + 0.1, w - 0.006, w + 0.006, dark);
      lamps.push([u, y - 0.06, w, lined.each, 0, -1]);
    }
  }
}
