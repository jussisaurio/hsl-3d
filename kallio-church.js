import { massing, turned, bays } from "./massing.js";

// Kallio Church, 1912: grey granite on its hill, the great tower square on
// the axis of the long street below. Masses, eaves and the dome's height
// follow the survey; openings are drawn from general knowledge.
const granite = [0xa3a19b, 2], rough = [0x8d8b86, 2], smooth = [0xb9b6ad], copper = [0x7aa08d, 14], dome = [0x7aa08d, 9], glass = [0x47525a, 3], dark = [0x272a2b], oak = [0x3a2a1e], gold = [0xffc24f, 12], bar = [0x30363a];

const foot = 25, rect = (x0, z0, x1, z1) => turned([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);

export function kallioChurchModel(kit) {
  const { at, detail, box, lathe, sweep, skin, rod } = kit, { walls, pitched, face, cap } = massing(kit);
  const cornice = (plan, y, out = 0.5) => sweep(plan, [[0, y - 0.8], [0.18, y - 0.7], [0.22, y - 0.35], [out, y - 0.1], [out, y + 0.1], [-0.4, y + 0.15]], smooth);
  const base = (plan) => sweep(plan, [[0.45, foot], [0.45, 28.4], [0, 28.9]], rough);
  // High nave with round-arched windows, lower aisles on each side.
  const nave = rect(-11, -20.9, 5.4, 13.2), mid = -2.8;
  walls(nave, 36, 49.4, granite, (l) => l > 20 ? bays(l, 5.4, [[40.6, 6.4, 1.5]], { w: 3, from: 1, to: l - 1, depth: 0.8, pane: glass, bars: [4, 5, bar, 0.1] }) : [{ u: l / 2, v: 40.4, w: 5, h: 7.4, arch: 2.5, depth: 0.8, pane: glass, bars: [6, 6, bar, 0.1] }], { reveal: smooth });
  cornice(nave, 49.4);
  pitched(-11, -20.9, 5.4, 13.2, 49.5, 54.9, copper, { gable: granite });
  for (const [x0, x1, s] of [[-16.6, -11, -1], [5.4, 11.8, 1]]) {
    const plan = rect(x0, -20.9, x1, 13.2);
    walls(plan, foot, 36.8, granite, (l) => l > 20 ? bays(l, 5.4, [[30, 4.2, 1.1]], { w: 2.2, from: 1, to: l - 1, depth: 0.8, pane: glass, bars: [3, 4, bar, 0.1] }) : [], { reveal: smooth });
    base(plan); cornice(plan, 36.8);
    const [o, i] = s < 0 ? [x0 - 0.4, x1] : [x1 + 0.4, x0];
    for (let k = 0; k < 4; k++) { const [a, b] = [-21 + k * 8.55, -12.45 + k * 8.55]; face(s < 0 ? [[o, 36.8, a], [o, 36.8, b], [i, 39, b], [i, 39, a]] : [[o, 36.8, b], [o, 36.8, a], [i, 39, a], [i, 39, b]], copper); }
    face(s < 0 ? [[i, 36.8, -20.9], [o, 36.8, -20.9], [i, 39, -20.9]] : [[o, 36.8, -20.9], [i, 36.8, -20.9], [i, 39, -20.9]], granite);
    for (let k = 0; k <= 6; k++) box(s < 0 ? x0 - 0.35 : x1 + 0.35, 31, -20.2 + k * 5.4, 1, 12, 1.1, rough);
  }
  // Round choir and sacristy to the north.
  lathe(mid, -20.9, [[7.6, foot], [7.6, 28.4], [7.2, 28.9], [7.2, 39.4], [7.7, 39.8], [7.7, 40.2]], granite, 28, { arc: Math.PI, phase: Math.PI / 2 });
  lathe(mid, -20.9, [[7.9, 40.1], [4.6, 43], [0.05, 44.4]], copper, 28, { arc: Math.PI, phase: Math.PI / 2 });
  // Stair pavilions either side of the tower, under hipped copper.
  for (const [x0, x1] of [[-26.8, -15.8], [11, 21.8]]) {
    const plan = rect(x0, 10.6, x1, 23.6);
    walls(plan, foot, 38.6, granite, (l) => bays(l, 3.5, [[29.6, 2.4, 0], [33.6, 3.2, 0.7]], { w: 1.4, from: 1, to: l - 1, depth: 0.6, pane: glass, bars: [2, 3, bar, 0.09] }), { reveal: smooth });
    base(plan); cornice(plan, 38.6);
    pitched(x0, 10.6, x1, 23.6, 38.7, 42.2, copper, { hip: 4.6 });
  }
  // A broad front between them carries the tower.
  const porch = rect(-15.8, 12.4, 11, 22.6);
  walls(porch, foot, 37.4, granite, (l) => l > 20 ? [-10.4, 10.4].flatMap((u) => [{ u: l / 2 + u, v: 29.4, w: 1.8, h: 5.4, arch: 0.9, depth: 0.7, pane: glass, bars: [2, 5, bar, 0.09] }]) : [], { reveal: smooth });
  base(porch); cornice(porch, 37.4);
  cap(porch, 37.3, copper);

  // The tower: battered granite, long recesses, an open belfry with round
  // arches and the green dome with its cross.
  at(-2.45, 0, 18.3, 0, () => {
    const h = 5.9, d = 5.3, plan = rect(-h, -d, h, d);
    const shaft = (y0, y1, off, mat = granite) => { const p = rect(-h - off, -d - off, h + off, d + off); sweep(p, [[0, y0], [0, y1], [-0.7, y1 + 0.1]], mat); };
    shaft(foot, 40, 0.5); shaft(40, 45, 0.25);
    for (let i = 0; i < 4; i++) at(0, 0, 0, i * Math.PI / 2, () => {
      const [w, out] = i % 2 ? [d, h] : [h, d];
      skin(-w, w, 45, 62, [-2.5, 0, 2.5].map((u) => ({ u, v: 47, w: 1.25, h: 13, arch: 0.62, depth: 0.55, pane: [granite[0] - 0x101010, 2] })), granite, { map: (u, y, z) => [u, y, out - z], reveal: smooth });
      skin(-w, w, 62, 77.4, [-2.35, 2.35].map((u) => ({ u, v: 64.6, w: 3, h: 9.6, arch: 1.5, depth: 1.5, pane: dark, bars: [1, 9, [0x4a4640], 0.35] })), granite, { map: (u, y, z) => [u, y, out - z], reveal: smooth });
      detail(() => {
        for (const u of [-2.5, 0, 2.5]) for (const y of [49, 53.4, 57.6]) box(u, y, out - 0.5, 0.5, 1.8, 0.1, glass);
        for (const u of [-2.35, 2.35]) for (let k = 0; k <= 8; k++) { const a = Math.PI * k / 8; box(u + Math.cos(a) * 1.85, 72.7 + Math.sin(a) * 1.85, out + 0.08, 0.6, 0.62, 0.36, smooth, 0, a); }
        for (let k = -6; k <= 6; k++) box(k * w / 6.6, 76.6, out + 0.2, 0.34, 0.9, 0.5, smooth);
      });
      for (const s of [-1, 1]) box(s * (w - 0.55), 61.4, out + 0.12, 1.3, 32, 0.4, granite);
    });
    sweep(plan, [[0, 61.5], [0.4, 61.9], [0.4, 62.4], [0, 62.7]], smooth);
    sweep(plan, [[0, 76.8], [0.3, 77.1], [0.7, 77.7], [0.7, 78.2], [-0.6, 78.4]], smooth);
    // Stepped crown, drum and dome.
    sweep(rect(-h + 0.9, -d + 0.9, h - 0.9, d - 0.9), [[0, 78.2], [0, 79.8], [-0.9, 80]], granite);
    for (const a of [-1, 1]) for (const b of [-1, 1]) { lathe(a * (h - 0.8), b * (d - 0.8), [[0.75, 78.2], [0.75, 79.7], [0.95, 79.9], [0.6, 80.9], [0.04, 81.6]], smooth, 10); }
    lathe(0, 0, [[4.7, 79.6], [4.55, 80.2], [4.5, 82.6], [4.95, 82.9], [4.95, 83.2]], granite, 24);
    detail(() => { for (let k = 0; k < 12; k++) at(0, 0, 0, k * Math.PI / 6, () => box(0, 81.3, 4.5, 0.9, 1.8, 0.16, dark)); });
    lathe(0, 0, Array.from({ length: 9 }, (_, k) => { const t = k / 8 * Math.PI / 2; return [4.75 * Math.cos(t) ** 0.9 + 0.55 * Math.sin(t), 83.2 + 6.4 * Math.sin(t)]; }), dome, 24);
    lathe(0, 0, [[0.95, 89.5], [0.95, 91.2], [1.2, 91.4], [0.7, 92.3], [0.12, 93]], copper, 12);
    rod([0, 92.8, 0], [0, 96.6, 0], 0.1, gold, 6); box(0, 95.4, 0, 1.5, 0.18, 0.18, gold);
    // Triple portal with a deep arch above the steps.
    skin(-5.4, 5.4, foot, 39.4, [{ u: 0, v: 27.6, w: 5.4, h: 8.6, arch: 2.7, depth: 1.1, pane: oak, bars: [3, 4, smooth, 0.16] }], rough, { map: (u, y, z) => [u, y, d + 1.7 - z], reveal: smooth });
    for (const s of [-1, 1]) box(s * 5.05, 32.2, d + 0.9, 0.72, 14.4, 1.62, rough);
    box(0, 39.6, d + 0.9, 11.6, 0.5, 2.4, smooth);
    detail(() => { for (let k = 0; k <= 12; k++) { const a = Math.PI * k / 12; box(Math.cos(a) * 3.1, 33.5 + Math.sin(a) * 3.1, d + 1.78, 0.72, 0.74, 0.36, smooth, 0, a); } });
    for (let k = 0; k < 9; k++) box(0, 27.4 - k * 0.17, d + 2.4 + k * 0.42, 10.4 + k * 0.7, 0.3, 1.4, smooth);
  });
}

export function kallioChurchLamps() {
  const lamps = [];
  const [x, z] = [-2.45, 18.3];
  for (const [u, w] of [[-9, 13], [9, 13]]) lamps.push([x + u, 28, z + w, 1.1, 14]);
  for (const [u, w] of [[0, 14], [-14, 0], [14, 0], [0, -14]]) lamps.push([x + u, 44, z + w, 1.25, 16], [x + u * 0.85, 62, z + w * 0.85, 1.25, 13], [x + u * 0.75, 81, z + w * 0.75, 1, 9]);
  for (const k of [-16, -4, 8]) lamps.push([-25, 29, k, 0.6, 12], [20, 29, k, 0.6, 12]);
  return lamps;
}
