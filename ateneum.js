import { massing, turned, bays } from "./massing.js";

// Ateneum, 1887: the long neo-Renaissance front on the station square with
// its temple-like centre. Plan and roofs follow the survey and the city map;
// busts and statues are simplified, unnamed figures.
const plaster = [0xdccfb2], stone = [0xe8dfc8], base = [0xb3a588, 2], slate = [0x474c50, 14], glass = [0x4d565a, 3], pane = [0x7f9aa0, 13], bar = [0x6a4a36], oak = [0x3b2a1e], gravel = [0x6f7472],
  bronze = [0x56705f, 1];
const foot = 1.1, eave = 21.4;
const sash = [1, 3, bar, 0.1];

export function ateneumModel(kit) {
  const { at, detail, box, lathe, sweep, column, pilaster, entablature, pediment } = kit, { walls, cap, face } = massing(kit);
  const ground = [[4, 3, 1.05, 2.1]], first = [[10, 4, 0, 1.5]], top = [[16, 3.4, 0.75, 1.5]];
  const windows = (l) => l < 5 ? [] :
    bays(l, 3.5, [...ground, ...first, ...top], { from: 1, to: l - 1, depth: 0.45, pane: glass, bars: sash });
  function trimmed(plan, holes) {
    walls(plan, 8.6, eave, plaster, (l, i) => holes(l, i).filter(({ v }) => v > 8.6), { reveal: stone });
    walls(plan, foot, 8.6, base, (l, i) => holes(l, i).filter(({ v }) => v < 8.6), { reveal: stone });
    sweep(plan, [[0.3, foot], [0.3, 2.9], [0.05, 3.1]], base);
    for (const [y, o] of [[8.6, 0.32], [14.9, 0.26]]) sweep(plan, [[0, y - 0.25], [o, y], [o, y + 0.35], [0, y + 0.45]], stone);
    // Dentils only where people stand close, on the square.
    sweep(plan, [[0, eave - 1.8], [0.12, eave - 1.7], [0.12, eave - 0.8], [0.45, eave - 0.5], [0.45, eave], [-0.6, eave + 0.05]], stone);
    detail(() => { for (let i = 0; i < 104; i++) { const x = -45.4 + i * 0.735; if (x < -19 || x > 3.5) box(x, eave - 0.66, -25, 0.32, 0.3, 0.5, stone); } });
    // Heads over the first floor and slim pilasters between the top windows.
    plan.forEach((a, i) => massing(kit).side(a, plan[(i + 1) % plan.length], (l) => detail(() => {
      const north = plan[i][1] < -20 && plan[(i + 1) % 4][1] < -20;
      for (const { u, v, w, h } of holes(l, i)) {
        if (v === 10) { box(u, 14.25, 0.2, w + 0.9, 0.3, 0.5, stone); box(u, 9.85, 0.16, w + 0.7, 0.25, 0.4, stone); if (north) for (const s of [-1, 1]) box(u + s * (w / 2 + 0.17), 12, 0.08, 0.26, 4.1, 0.2, stone); }
        if (v === 16 && north) for (const s of [-1, 1]) box(u + s * (w / 2 + 0.24), 17.3, 0.1, 0.3, 4, 0.24, stone);
        if (v === 4 && north) box(u, 7.3, 0.12, 0.5, 0.7, 0.4, stone);
      }
    })));
  }
  // One ring of galleries round two glazed courts, with a middle bar.
  const plan = turned([[-46, -24.7], [31, -24.7], [31, 25.1], [-45.4, 25.1]]);
  trimmed(plan, (l, i) => {
    const north = plan[i][1] < -20 && plan[(i + 1) % 4][1] < -20;
    // The middle of the front stands forward and is drawn on its own.
    return north ? windows(l).filter(({ u }) => { const x = 31 - u; return x < -19 || x > 4; }) : windows(l);
  });
  const roof = (x0, z0, x1, z1, ridge, turn) => {
    const [l, d] = turn ? [z1 - z0, x1 - x0] : [x1 - x0, z1 - z0], n = Math.ceil(l / 9);
    at((x0 + x1) / 2, 0, (z0 + z1) / 2, turn ? Math.PI / 2 : 0, () => {
      for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
        const [a, b] = s > 0 ? [i / n, (i + 1) / n] : [1 - i / n, 1 - (i + 1) / n], X = (t) => (t - 0.5) * l;
        face([[X(a), eave, s * d / 2], [X(b), eave, s * d / 2], [X(b), ridge, 0], [X(a), ridge, 0]], slate);
      }
    });
  };
  roof(-45.8, -24.5, 31, -10.5, 26.4, false);
  roof(-45.8, -17, -35, 25, 24.3, true);
  roof(17, -17, 30.8, 25, 27.6, true);
  roof(-18, -23.4, 2.6, 9, 30.4, true);
  face([[2.6, eave, -23.4], [-18, eave, -23.4], [-7.7, 30.4, -23.4]], plaster);
  face([[-18, eave, 9], [2.6, eave, 9], [-7.7, 30.4, 9]], slate);
  roof(-45, 13, 31, 25, 25.6, false);
  // Glazed courts behind the wings, sunk below the slates.
  cap(plan, eave - 0.1, gravel);
  for (const [x0, x1] of [[-32, -20], [4.6, 15]]) {
    const [x, z] = [(x0 + x1) / 2, 0.5], w = (x1 - x0) / 2, d = 10;
    box(x, eave + 0.3, z, w * 2, 0.8, d * 2, stone);
    // Every pane faces up and out, whichever side of the ridge it lies on.
    for (const s of [-1, 1]) {
      face([[x + s * w, eave + 0.9, z + s * d], [x + s * w, eave + 0.9, z - s * d], [x, eave + 2.9, z - s * d], [x, eave + 2.9, z + s * d]], pane);
      face([[x - s * w, eave + 0.7, z + s * d], [x + s * w, eave + 0.7, z + s * d], [x, eave + 2.9, z + s * d]], stone);
    }
    box(x, eave + 2.95, z, 0.5, 0.14, d * 2 + 0.2, slate);
  }
  // Dormers and chimneys on the street slopes.
  detail(() => {
    for (let i = 0; i < 7; i++) for (const x of [-43 + i * 3.8, 7 + i * 3.5]) box(x, 23.4, -21.6, 1.3, 1.5, 2, slate);
    for (const [x, z] of [[-30, -16], [10, -16], [25.4, 2], [-41, 4], [21, 17]]) box(x, 26, z, 1.3, 4.6, 1.8, stone);
  });

  // North front: two end pavilions and the great centre, turned to face +z.
  at(-7.6, 0, -24.7, Math.PI, () => {
    for (const u of [-34.6, 34.6]) {
      box(u, (foot + eave) / 2 + 0.4, 0, 7.4, eave - foot + 0.8, 1, plaster);
      for (const s of [-1, 1]) {
        for (const [a, b] of [[3.2, 8.4], [9, 14.6], [15.2, 19.6]]) pilaster(u + s * 3.1, 0.55, a, b, 0.75, stone, { capital: a > 10 });
      }
      for (const [v, h] of [[10, 4], [16, 3.4]]) for (const s of [-0.95, 0.95]) box(u + s, v + h / 2, 0.52, 1.25, h, 0.1, glass);
      box(u, 5.2, 0.52, 2.4, 4.2, 0.1, u < 0 ? glass : oak);
      detail(() => { for (const v of [9.8, 14.3, 19.7]) box(u, v, 0.7, 4.2, 0.28, 0.5, stone); });
      box(u, eave + 0.6, 0.2, 7.8, 1.1, 1.8, stone);
    }
    // Rusticated portal storey, paired columns and a pediment.
    const f = 2.1, half = 10.2;
    box(0, 4.9, f / 2 - 0.6, half * 2, 7.6, f + 1.2, base);
    box(0, 15, f / 2 - 1.2, half * 2 - 0.6, 12.8, f, plaster);
    for (const u of [-5.4, 0, 5.4]) {
      const w = u ? 2.2 : 3.2;
      box(u, 4.4, f + 0.02, w, 5.6, 0.12, u ? glass : oak);
      detail(() => { for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; box(u + Math.cos(a) * (w / 2 + 0.25), 6.4 + Math.sin(a) * w / 2, f + 0.1, 0.55, 0.6, 0.35, stone, 0, a); } });
      box(u, 12.2, f - 0.68, 2.4, 4.8, 0.12, glass);
      box(u, 17.6, f - 0.68, 2.4, 3.2, 0.12, glass);
      detail(() => { box(u, 15, f - 0.5, 3.4, 0.35, 0.7, stone); for (const s of [-1, 0, 1]) box(u + s * 1.2, 14, f - 0.62, s ? 0.28 : 0.09, 8.6, s ? 0.36 : 0.12, s ? stone : bar); });
    }
    box(0, 8.85, f / 2 + 0.3, half * 2 + 0.6, 0.6, f + 1.4, stone);
    for (const u of [-9.1, -7.7, -3.3, -2.1, 2.1, 3.3, 7.7, 9.1]) {
      column(u, f + 0.2, 9.15, 14.7, 0.4, stone, { order: "ionic", sides: 12 });
      column(u, f + 0.2, 15.3, 19.6, 0.34, stone, { sides: 12 });
    }
    box(0, 15, f / 2 + 0.3, half * 2 + 0.3, 0.55, f + 1.3, stone);
    const porch = [[-half, -1], [-half, f + 0.55], [half, f + 0.55], [half, -1]];
    entablature(porch, eave - 1.8, 1.9, stone, { closed: false, out: 0.42 });
    box(0, eave - 0.9, f / 2 - 0.2, half * 2 - 0.2, 1.6, f + 1, stone);
    pediment(half + 0.3, eave + 0.1, 5.4, f + 0.4, 4, stone, slate, plaster);
    // A seated figure between two standing ones over the pediment.
    const figure = (u, y, h) => lathe(u, f - 0.4, [[h * 0.2, y], [h * 0.22, y + h * 0.12], [h * 0.15, y + h * 0.5], [h * 0.2, y + h * 0.7], [h * 0.08, y + h * 0.8], [h * 0.1, y + h * 0.9], [0.02, y + h]], stone, 10);
    figure(0, eave + 5.7, 3.2); figure(-half, eave + 0.4, 2.4); figure(half, eave + 0.4, 2.4);
    detail(() => {
      for (let i = -4; i <= 4; i++) if (i) figure(i * 1.5, eave + 0.25, 3.6 - Math.abs(i) * 0.62);
      // Four busts on brackets between the storeys.
      for (const u of [-2.7, 2.7, -8.4, 8.4]) { box(u, 15.75, f + 0.5, 0.7, 0.3, 0.6, stone); lathe(u, f + 0.55, [[0.1, 15.9], [0.36, 16.1], [0.3, 16.35], [0.12, 16.5], [0.2, 16.75], [0.02, 17]], bronze, 10); }
    });
    for (let i = 0; i < 5; i++) box(0, 1.95 - i * 0.17, f + 0.6 + i * 0.4, 9 + i * 0.5, 0.3, 1.2, base);
  });
}

export function ateneumLamps() {
  const lamps = [];
  for (let i = 0; i < 9; i++) lamps.push([-43 + i * 8.8, 2.6, -38, 1.05, 12]);
  for (const x of [-16, -10, -5, 1]) lamps.push([x, 9.6, -29.6, 0.7, 6]);
  for (const z of [-16, -2, 12]) lamps.push([-54, 3, z, 0.6, 11], [39, 3, z, 0.6, 11]);
  return lamps;
}
