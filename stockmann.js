import { massing, turned, bays, inset } from "./massing.js";

// The department store of 1930 and its older neighbour to the south, plus
// the Three Smiths in front. Plan, eaves and roofs follow the survey. There
// is no sign or name on the building.
const brick = [0x8c5a46, 11], granite = [0x6f6a66, 2], stone = [0xb9a68c], copper = [0x3f4d48, 14], roof = [0x737a78], glass = [0x44505a, 3], shop = [0x5a666c, 13], bar = [0x37302b],
  render = [0xc9b99c], tile = [0x587266, 14], pane = [0x7f9aa0, 13], shaft = [0xa9b3ae, 14], bronze = [0x4c5a50, 1], red = [0xa9a096, 2];
const foot = 5, eave = 28.7;
const main = turned([[-7.4, 30.6], [-44.8, -25.1], [-14.3, -45.6], [-11, -46.6], [1.6, -49.5], [45.3, -49.4], [45.5, 17.8], [16, 22]]);
const older = turned([[-7.4, 30.6], [16, 22], [45.5, 17.8], [45.5, 60.9], [12.5, 60.7]]);

export function stockmannModel(kit, surface) {
  const { at, detail, box, lathe, sweep, skin, rod, prism } = kit, { side, walls, cap, band, face } = massing(kit);
  const shared = (list, i) => [list[i], list[(i + 1) % list.length]].every(([x, z]) => (x < -7 && z > 30) || (x === 16 && z === 22) || (x > 45 && z === 17.8));
  // Granite street floor with shop windows, tall brick piers above.
  walls(main, foot, 11.4, granite, (l, i) => shared(main, i) ? null : bays(l, 4.9, [[6, 4.3]], { w: 3.9, from: 0.8, to: l - 0.8, depth: 0.7, pane: shop, bars: [2, 1, bar, 0.12] }));
  walls(main, 11.4, eave, brick, (l, i) => shared(main, i) ? null : l < 5 ? [] :
    bays(l, 2.45, [[12.8, 11.2], [25, 2]], { w: 1.35, from: 0.8, to: l - 0.8, depth: 0.55, pane: glass, bars: [2, 8, bar, 0.09] }), { reveal: brick });
  sweep(main, [[0, 11.1], [0.35, 11.3], [0.35, 11.8], [0, 12]], stone);
  sweep(main, [[0, eave - 0.6], [0.4, eave - 0.3], [0.7, eave], [0.7, eave + 0.3], [-1.6, eave + 0.35]], stone);
  // Set-back floor under the copper slope.
  const back = inset(main, 1.6), crown = inset(main, 8.6);
  walls(back, eave, 33.6, brick, (l, i) => shared(main, i) ? [] : bays(l, 2.45, [[29.9, 2.4]], { w: 1.4, from: 1, to: l - 1, depth: 0.35, pane: glass, bars: [2, 2, bar, 0.09] }));
  band(back, 33.4, 0.5, 0.45, stone);
  back.forEach((a, i) => {
    const j = (i + 1) % back.length, b = back[j], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 9)), mix = (p, q, t) => p.map((v, k) => v + (q[k] - v) * t);
    for (let k = 0; k < n; k++) {
      const [p, q, r, s] = [mix(a, b, k / n), mix(a, b, (k + 1) / n), mix(crown[i], crown[j], (k + 1) / n), mix(crown[i], crown[j], k / n)];
      face([[p[0], 33.8, p[1]], [q[0], 33.8, q[1]], [r[0], 42.6, r[1]], [s[0], 42.6, s[1]]], copper);
    }
  });
  cap(crown, 42.6, roof);
  band(crown, 42.5, 0.5, 0.15, copper);
  // Roof lights over the central hall, plant rooms and the round flue.
  at(3, 0, -9, -0.18, () => {
    box(0, 43.3, 0, 19, 1.4, 9, stone);
    for (const s of [-1, 1]) face(s > 0 ? [[-9, 44, 4.2], [9, 44, 4.2], [9, 46, 0], [-9, 46, 0]] : [[9, 44, -4.2], [-9, 44, -4.2], [-9, 46, 0], [9, 46, 0]], pane);
    for (const u of [-7.6, 7.6]) lathe(u, 5.8, [[2, 42.6], [2, 45], [2.2, 45], [0.05, 47.6]], shaft, 4, { flat: true, phase: Math.PI / 4 });
  });
  lathe(2, 2, [[2.3, 42.4], [2.3, 59.6], [2.5, 59.7], [2.5, 60.5], [2.1, 60.5], [2.1, 59.8]], shaft, 20);
  for (const [x, z, w, d] of [[24, -26, 9, 6], [-12, -24, 12, 5], [27, 0, 5, 11], [-14, 0, 5, 9]]) box(x, 43.6, z, w, 2, d, roof);

  // The older house: pale stone below, red brick with stone trim, gables on
  // the west and a round corner tower to the south.
  walls(older, foot, 11, red, (l, i) => shared(older, i) ? null : bays(l, 4.3, [[6, 4, 1]], { w: 3, from: 0.8, to: l - 0.8, depth: 0.6, pane: shop, bars: [2, 2, bar, 0.1] }), { reveal: stone });
  walls(older, 11, 28.4, brick, (l, i) => shared(older, i) ? null : bays(l, 2.5, [[12.6, 2.6], [17, 2.6], [21.3, 2.5], [25, 2, 0.6]], { w: 1.35, from: 0.8, to: l - 0.8, depth: 0.4, pane: glass, bars: [2, 3, [0xd5cbb8], 0.08] }), { reveal: render });
  for (const [y, h, o] of [[11, 0.5, 0.3], [16, 0.25, 0.14], [20.4, 0.25, 0.14], [24.4, 0.3, 0.2], [28.2, 0.6, 0.55]]) band(older, y, h, o, render);
  const inner = inset(older, 4.5);
  older.forEach((a, i) => {
    if (shared(older, i)) return;
    const j = (i + 1) % older.length, b = older[j];
    face([[a[0], 28.7, a[1]], [b[0], 28.7, b[1]], [inner[j][0], 33.6, inner[j][1]], [inner[i][0], 33.6, inner[i][1]]], tile);
    side(a, b, (l) => {
      for (const t of l > 34 ? [0.22, 0.62] : [0.5]) {
        prism([[-3.4, 0], [3.4, 0], [3.4, 2.2], [0, 7.4], [-3.4, 2.2]], 2.6, brick, l * t, 28.2, 0.3);
        for (const s of [-1, 1]) box(l * t + s * 1.75, 33, -1, 0.35, 6.3, 3, render, 0, s * 0.58);
        for (const u of [-1.3, 1.3]) box(l * t + u, 30.3, 0.34, 1.2, 2.4, 0.12, glass);
        box(l * t, 33, 0.34, 0.9, 1.3, 0.12, glass);
      }
    });
  });
  cap(inner, 33.5, roof);
  box(30, 34.8, 34, 11, 2.6, 8, pane);
  at(13.6, 0, 58.6, 0, () => {
    lathe(0, 0, [[3.7, foot], [3.7, 11], [3.95, 11.1], [3.95, 11.5], [3.6, 11.6], [3.6, 30.6], [4, 31], [4, 31.5]], brick, 24);
    lathe(0, 0, [[4.3, 31.5], [3, 34.4], [1.2, 38.2], [0.05, 41.6]], tile, 24);
    rod([0, 41.4, 0], [0, 43.6, 0], 0.07, copper, 5);
    detail(() => { for (let i = 0; i < 9; i++) at(0, 0, 0, i * 0.4 - 1.6, () => { for (const y of [14, 18.3, 22.6, 27]) { box(0, y, 3.62, 1, 2.3, 0.12, glass); box(0, y - 1.3, 3.66, 1.3, 0.22, 0.24, render); } }); });
  });

  // Three smiths swing their hammers round an anvil on a granite drum.
  const x = -55.6, z = -48.8, y = surface(x, z);
  at(x, y, z, 0.5, () => {
    lathe(0, 0, [[2.9, -0.4], [2.9, 0.35], [2.5, 0.4], [2.5, 0.75], [2.15, 0.85], [2, 2.05], [2.2, 2.15], [2.2, 2.45], [0.01, 2.5]], red, 28);
    lathe(0, 0, [[0.34, 2.45], [0.24, 2.7], [0.24, 2.95]], bronze, 8);
    box(0, 3.08, 0, 0.95, 0.24, 0.34, bronze);
    // Joints of one figure facing the anvil along -z: raised hammer, hammer
    // at the shoulder, and the man who holds the work.
    const smith = (turn, arms) => at(0, 2.48, 0, turn, () => at(0, 0, 1.28, 0, () => {
      const limb = (list, radii) => { for (let i = 0; i + 1 < list.length; i++) { rod(list[i], list[i + 1], radii[i], bronze, 7, radii[i + 1]); lathe(list[i + 1][0], list[i + 1][2], [[0.01, list[i + 1][1] - radii[i + 1]], [radii[i + 1], list[i + 1][1]], [0.01, list[i + 1][1] + radii[i + 1]]], bronze, 7); } };
      limb([[-0.24, 0.02, -0.34], [-0.22, 0.56, -0.24], [-0.12, 1.04, 0.02]], [0.08, 0.1, 0.14]);
      limb([[0.26, 0.02, 0.3], [0.22, 0.56, 0.12], [0.12, 1.04, 0.02]], [0.08, 0.1, 0.14]);
      limb([[0, 1, 0.02], [0, 1.28, -0.02], [0, 1.62, -0.1]], [0.19, 0.18, 0.24]);
      rod([0, 1.7, -0.12], [0, 1.9, -0.17], 0.08, bronze, 7);
      lathe(0, -0.19, [[0.01, 1.82], [0.09, 1.86], [0.125, 1.97], [0.1, 2.08], [0.01, 2.13]], bronze, 8);
      for (const [s, elbow, hand] of arms) limb([[s * 0.25, 1.62, -0.1], elbow, hand], [0.09, 0.075, 0.06]);
    }));
    smith(0, [[-1, [-0.34, 2, -0.12], [-0.08, 2.24, 0.1]], [1, [0.36, 2, -0.1], [0.06, 2.3, 0.16]]]);
    smith(2.2, [[-1, [-0.4, 1.4, -0.4], [-0.1, 1.5, -0.62]], [1, [0.42, 1.44, -0.3], [0.08, 1.62, -0.56]]]);
    smith(-2.1, [[-1, [-0.36, 1.3, -0.38], [-0.12, 0.98, -0.72]], [1, [0.36, 1.32, -0.36], [0.14, 1, -0.72]]]);
    const hammer = (turn, a, b) => at(0, 2.48, 0, turn, () => at(0, 0, 1.28, 0, () => { rod(a, b, 0.032, bronze, 5); box(b[0], b[1], b[2], 0.42, 0.2, 0.2, bronze); }));
    hammer(0, [0, 2.1, 0], [0, 2.78, 0.62]);
    hammer(2.2, [0, 1.36, -0.3], [0, 2.1, -0.95]);
    hammer(-2.1, [0, 1, -0.6], [0, 0.72, -1.2]);
  });
}

export function stockmannLamps() {
  const lamps = [];
  for (const list of [main, older]) list.forEach((a, i) => {
    const b = list[(i + 1) % list.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / 13);
    if (list === main ? a[1] > 17 && b[1] > 17 : a[1] < 31 && b[1] < 31) return;
    for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; lamps.push([a[0] + (b[0] - a[0]) * t + nx * 6, 12.4, a[1] + (b[1] - a[1]) * t + nz * 6, 1, 11]); }
  });
  for (let i = 0; i < 3; i++) lamps.push([-55.6 + 5 * Math.cos(i * 2.1), 6.6, -48.8 + 5 * Math.sin(i * 2.1), 0.6, 6]);
  return lamps;
}
