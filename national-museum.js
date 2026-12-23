import { massing, turned, bays } from "./massing.js";

// National Museum, 1910: castle and church in one, grey granite under dark
// slate, with the tall tower beside the entrance. Wings, eaves and ridges
// follow the survey. Carved ornament is
// simplified.
const granite = [0xa59f97, 2], smooth = [0xb9b2a8], pale = [0xc4bcae, 2], brick = [0x8d5f4e, 11], slate = [0x4d5355, 14], copper = [0x6d8f80, 14],
  glass = [0x4d565a, 3], oak = [0x33261d], bar = [0xd9d3c6];
const foot = 8.5;
const sash = [2, 3, bar, 0.09];

export function nationalMuseumModel(kit) {
  const { at, detail, box, lathe, sweep, prism, skin, rod } = kit, { side, walls, pitched } = massing(kit);
  const rect = (x0, z0, x1, z1) => turned([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);
  const rows = [[11, 1.7, 0], [15, 2.8, 0], [19.6, 2.3, 0.6]];
  const windows = (l) => l > 5 ? bays(l, 3.45, rows, { w: 1.35, from: 0.8, to: l - 0.8, depth: 0.5, pane: glass, bars: l > 30 || l < 14 ? sash : [1, 3, bar, 0.1] }) : [];
  function wing(x0, z0, x1, z1, eave, ridge, options = {}) {
    const plan = rect(x0, z0, x1, z1);
    walls(plan, foot, eave, granite, options.holes ?? windows, { reveal: smooth });
    sweep(plan, [[0.3, foot], [0.3, 10.2], [0, 10.5]], granite);
    sweep(plan, [[0, eave - 0.8], [0.18, eave - 0.6], [0.18, eave - 0.35], [0.4, eave - 0.1], [0.4, eave + 0.05], [-0.3, eave + 0.1]], smooth);
    pitched(x0, z0, x1, z1, eave, ridge, slate, { gable: granite, ...options });
  }
  // Pointed gable with a stone coping, kneelers and a group of tall windows.
  function gable(a, b, eave, ridge, tall = 3) {
    side(a, b, (l) => {
      prism([[0, 0], [l, 0], [l / 2, ridge - eave + 0.5]], 0.9, granite, 0, eave - 0.1, 0.12);
      const slope = Math.atan2(ridge - eave + 0.5, l / 2), run = Math.hypot(ridge - eave + 0.5, l / 2);
      for (const s of [-1, 1]) {
        box(l / 2 + s * l / 4, (eave + ridge) / 2 + 0.38, -0.3, run + 0.4, 0.36, 1.3, smooth, 0, -s * slope);
        box(l / 2 + s * (l / 2 - 0.1), eave + 0.3, -0.25, 1.1, 1.1, 1.3, smooth);
      }
      box(l / 2, ridge + 0.9, -0.3, 0.7, 1.3, 0.8, smooth);
      for (let i = 0; i < tall; i++) {
        const u = l / 2 + (i - (tall - 1) / 2) * 1.6, h = 4.4 - Math.abs(i - (tall - 1) / 2) * 0.9;
        box(u, eave - 0.3 + h / 2, 0.16, 0.95, h, 0.12, glass);
        detail(() => { for (const s of [-1, 1]) box(u + s * 0.6, eave - 0.3 + h / 2, 0.22, 0.2, h + 0.3, 0.3, smooth); box(u, eave + h - 0.2, 0.22, 1.4, 0.24, 0.32, smooth); });
      }
    });
  }
  // The long hall, its cross wings and the court behind.
  wing(-50.3, 9, 15.6, 22.2, 23.5, 32.4, { hip: 0 });
  wing(0.6, -31.6, 13, 9, 24.2, 31.6);
  wing(-22.4, -31.4, -11.4, 9, 22.8, 24.6);
  wing(-11.6, -31, 0.8, -21.8, 23.2, 24.6, { turn: false });
  wing(-12, 22, -1.6, 44.8, 23.6, 29.8);
  gable([15.6, 22.2], [15.6, 9], 23.5, 32.6, 3);
  gable([-12, 44.8], [-1.6, 44.8], 23.6, 30, 3);
  gable([-50.3, 9], [-50.3, 22.2], 23.5, 32.4, 1);
  gable([13, -31.6], [0.6, -31.6], 24.2, 31.7, 3);
  // Corner turret by the park and a row of dormers along the slates.
  for (const [x, z, r, y, tip] of [[-20.6, -29.8, 2.7, 26.4, 33.5], [12.4, -31, 1.7, 25.6, 31.2], [-12, 44.6, 1.3, 24.6, 28.6], [15.4, 22.2, 1.5, 25.2, 30.4]]) {
    lathe(x, z, [[r * 1.12, foot], [r * 1.12, 10.4], [r, 10.6], [r, y - 0.6], [r * 1.14, y - 0.3], [r * 1.14, y]], granite, 14);
    lathe(x, z, [[r * 1.24, y], [r * 0.62, y + (tip - y) * 0.45], [0.05, tip]], slate, 14);
    detail(() => { for (let i = 0; i < 6; i++) at(x, 0, z, i * Math.PI / 3 + 0.4, () => { box(0, y - 2.4, r, 0.5, 1.7, 0.12, glass); box(0, y - 1.4, r, 0.8, 0.2, 0.22, smooth); }); rod([x, tip - 0.2, z], [x, tip + 1.6, z], 0.05, slate, 4); });
  }
  const dormer = (x, z, y, yaw) => at(x, y, z, yaw, () => {
    box(0, 0.7, -0.9, 1.5, 1.5, 2.2, granite);
    box(0, 0.75, 0.24, 0.9, 0.95, 0.08, glass);
    for (const s of [-1, 1]) box(s * 0.47, 1.72, -0.8, 1.2, 0.12, 2.5, slate, 0, -s * 0.75);
  });
  detail(() => {
    for (let i = 0; i < 9; i++) dormer(-44 + i * 4.8, 20.2, 24.6, 0);
    for (let i = 0; i < 6; i++) dormer(11.4, -26 + i * 5.4, 25.4, Math.PI / 2);
    for (let i = 0; i < 4; i++) dormer(-3, 26 + i * 4.6, 24.6, Math.PI / 2);
  });
  // The round corner tower and the low walled court to the south-west.
  lathe(-34.2, 41.3, [[5.3, foot], [5.3, 10.6], [4.9, 10.9], [4.9, 19], [5.4, 19.5], [5.4, 20.4]], granite, 24);
  lathe(-34.2, 41.3, [[5.7, 20.4], [3, 23.4], [0.05, 26.8]], slate, 24);
  const court = rect(-29.4, 33.4, -12, 44.4);
  walls(court, foot, 20.2, granite, windows, { reveal: smooth });
  pitched(-29.4, 33.4, -12, 44.4, 20.2, 22.6, slate, { gable: granite });
  walls(rect(-39.2, 22, -31.6, 38), foot, 20, granite, windows, { reveal: smooth });
  pitched(-39.2, 22, -31.6, 38, 20, 23.5, slate, { gable: granite });

  // The tower: a granite shaft with slits, a brick belfry behind tall
  // openings and a steep helm.
  at(3.1, 0, 22.8, 0, () => {
    const h = 3.75, plan = rect(-h, -h, h, h);
    sweep(plan, [[0.55, foot], [0.55, 11], [0.2, 11.4], [0.1, 24], [0, 24.1], [-0.12, 46]], granite);
    for (let i = 0; i < 4; i++) at(0, 0, 0, i * Math.PI / 2, () => {
      const out = h - 0.02;
      for (const [v, w, t] of [[16, 0.9, 2.6], [27, 0.8, 2.4], [33, 0.8, 2.4], [39.5, 0.8, 2.4]]) for (const s of v > 30 ? [-0.8, 0.8] : [0]) {
        box(s, v, out, w, t, 0.18, glass);
        detail(() => { box(s, v - t / 2 - 0.12, out + 0.05, w + 0.5, 0.24, 0.4, smooth); box(s, v + t / 2 + 0.14, out + 0.05, w + 0.6, 0.28, 0.36, smooth); });
      }
      skin(-h, h, 45.8, 54, [-1.9, 0, 1.9].map((u) => ({ u, v: 47.6, w: 1.15, h: 4.7, arch: 0.57, depth: 0.7, pane: oak })), brick, { map: (u, y, d) => [u, y, h - d], reveal: pale });
      for (const s of [-1, 1]) box(s * (h - 0.35), 49.9, h + 0.08, 0.8, 8.2, 0.34, pale);
      detail(() => { for (let k = -5; k <= 5; k++) box(k * 0.68, 53.6, h + 0.24, 0.3, 0.9, 0.44, pale); });
    });
    sweep(plan, [[0, 45.6], [0.4, 45.9], [0.4, 46.3], [0, 46.5]], pale);
    sweep(plan, [[0, 53.6], [0.55, 54.1], [0.55, 54.7], [0.35, 54.75], [0.35, 55.4], [-0.4, 55.5]], pale);
    lathe(0, 0, [[h * 1.36, 55.2], [h * 1.04, 58.2], [h * 0.46, 64], [0.06, 68.2]], slate, 4, { flat: true, phase: Math.PI / 4 });
    rod([0, 68, 0], [0, 71.4, 0], 0.09, copper, 6, 0.03);
    lathe(0, 0, [[0.02, 69.2], [0.26, 69.5], [0.02, 69.8]], [0xffc24f, 12], 10);
  });
  // Entrance between tower and east gable: steps, a deep arch and a porch.
  at(15.6, 0, 15.6, Math.PI / 2, () => {
    box(0, 13.4, 0.9, 6.6, 8.6, 1.9, granite);
    prism([[-3.6, 0], [3.6, 0], [0, 2.6]], 2.1, granite, 0, 17.6, 1.95);
    box(0, 12.2, 1.9, 2.7, 4.6, 0.1, oak);
    detail(() => {
      for (let i = 0; i < 9; i++) { const a = Math.PI * i / 8; box(Math.cos(a) * 1.75, 14.5 + Math.sin(a) * 1.5, 1.95, 0.5, 0.5, 0.3, smooth, 0, a); }
      for (const s of [-1, 1]) lathe(s * 1.9, 1.95, [[0.35, 9.8], [0.24, 10.1], [0.24, 14], [0.4, 14.4]], smooth, 10);
    });
    for (let i = 0; i < 6; i++) box(0, 9.7 - i * 0.18, 2.2 + i * 0.4, 6.6 + i * 0.3, 0.3, 1.2, smooth);
  });
}

export function nationalMuseumLamps() {
  const lamps = [];
  for (const [x, z, p] of [[24, 16, 1.2], [22, 0, 1], [22, -18, 1], [2, -40, 0.8], [-12, 52, 0.9], [4, 40, 1.1], [-26, 52, 0.7], [-44, 32, 0.7], [-58, 15, 0.7]]) lamps.push([x, 10.5, z, p, 13]);
  for (const [x, z] of [[11, 22.8], [-5, 24], [3.1, 33], [3.1, 13]]) lamps.push([x, 28, z, 1.1, 13], [3.1 + (x - 3.1) * 0.8, 43, 22.8 + (z - 22.8) * 0.8, 1, 10]);
  return lamps;
}
