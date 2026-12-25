import { kit } from "../domain/street-kit.js";
import { surface, patch, twigs } from "./kit-surfaces.js";

// Pieces of the suburban yards (domain/yards.js), drawn by the street kit.
// Nothing carries a name, a number or a sign.
const steel = [0.56, 0.59, 0.6], dark = [0.13, 0.145, 0.15], plank = [0.5, 0.36, 0.23], grey = [0.47, 0.45, 0.42], sand = [0.66, 0.56, 0.4];
const paints = [[0.68, 0.14, 0.1], [0.12, 0.3, 0.52], [0.85, 0.62, 0.12], [0.15, 0.4, 0.27]];
const noise = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };

export const yardMakers = [];
const make = (kind, maker) => { yardMakers[kind] = maker; };
const pole = (m, x, z, h, r, n) => m.turn(x, z, [[0, r], [h, r], [h + 0.01, 0]], n);
const legs = (m, w, d, h, t) => { for (const x of [-w, w]) for (const z of [-d, d]) m.box(x, h / 2, z, t, h, t, 0, 15); };

make(kit.carpet, (m, v, fine) => {
  m.use(v % 2 ? steel : [0.2, 0.3, 0.24], surface.metal);
  for (const x of [-1.4, 1.4]) pole(m, x, 0, 1.95, 0.035, fine ? 7 : 3);
  for (const [y, z] of fine ? [[1.9, 0], [1.45, 0.2], [1.05, 0]] : [[1.9, 0], [1.05, 0]]) m.bar([[-1.4, y, z], [1.4, y, z]], 0.028, fine ? 6 : 3);
  if (fine) for (const x of [-1.4, 1.4]) m.bar([[x, 1.45, 0], [x, 1.45, 0.2]], 0.02, 4);
});
make(kit.line, (m, v, fine) => {
  m.use(steel, surface.metal);
  for (const x of [-2, 2]) { pole(m, x, 0, 1.9, 0.03, fine ? 7 : 3); m.box(x, 1.88, 0, 0.04, 0.04, 1.1); }
  m.use([0.8, 0.8, 0.78]);
  for (const z of fine ? [-0.5, -0.17, 0.17, 0.5] : [-0.4, 0.4]) m.box(0, 1.9, z, 4, 0.008, 0.008, 0, 19);
  if (v === 3) return;
  const cloths = [[0.88, 0.88, 0.85], [0.5, 0.62, 0.74], [0.78, 0.45, 0.4], [0.86, 0.79, 0.6]];
  for (let i = 0; i < 4; i++) m.use(cloths[(i + v) % 4], surface.cloth).box(-1.4 + i * 0.9, 1.9 - 0.3 - 0.12 * noise(i + v), i % 2 ? 0.17 : -0.17, 0.72, 0.6 + 0.24 * noise(i + v), 0.012, 0, 3);
});
make(kit.sandpit, (m, v, fine) => {
  m.use(sand, surface.stone).box(0, 0.13, 0, 2.3, 0.04, 2.3, 0, 16);
  m.use(v % 2 ? plank : grey, surface.wood);
  for (const s of [-1, 1]) { m.box(0, 0.14, s * 1.17, 2.5, 0.28, 0.14); m.box(s * 1.17, 0.14, 0, 0.14, 0.28, 2.2); }
  if (!fine) return;
  for (const [x, z] of [[-1, -1], [1, 1]]) m.box(x * 0.95, 0.3, z * 0.95, 0.5, 0.04, 0.5);
  m.use(paints[v]).turn(0.35, 0.2, [[0.15, 0.07], [0.32, 0.1], [0.33, 0]], 8);
  m.use(sand, surface.stone).turn(-0.4, -0.3, [[0.14, 0.38], [0.24, 0.22], [0.32, 0]], 9);
});
make(kit.swing, (m, v, fine) => {
  const n = fine ? 6 : 3;
  m.use(v % 2 ? paints[v] : steel, surface.metal);
  for (const x of [-1.85, 1.85]) for (const z of [-1, 1]) m.bar([[x, 0, z], [x, 2.2, 0]], 0.04, n);
  m.bar([[-1.9, 2.2, 0], [1.9, 2.2, 0]], 0.045, n);
  for (const x of [-0.8, 0.8]) {
    m.use(dark);
    for (const s of [-0.22, 0.22]) m.box(x + s, 1.33, 0, 0.014, 1.74, 0.014, 0, 15);
    m.box(x, 0.45, 0, 0.46, 0.04, 0.18);
  }
});
make(kit.slide, (m, v, fine) => {
  m.use(steel, surface.metal);
  m.quad([-0.24, 1.42, -0.5], [0.24, 1.42, -0.5], [0.24, 0.3, 1.45], [-0.24, 0.3, 1.45], [0, 0.87, 0.5]);
  m.quad([-0.24, 0.3, 1.45], [0.24, 0.3, 1.45], [0.24, 0.24, 1.85], [-0.24, 0.24, 1.85], [0, 1, 0]);
  m.use(paints[v]);
  for (const x of [-0.27, 0.27]) {
    m.quad([x, 1.36, -0.5], [x, 0.24, 1.45], [x, 0.44, 1.5], [x, 1.62, -0.5], [1, 0, 0]);
    m.box(x, 0.98, -0.8, 0.05, 1.96, 0.05, 0, 15);
    m.box(x, 0.7, -0.5, 0.05, 1.4, 0.05, 0, 15);
    if (fine) m.bar([[x, 0, -1.6], [x, 1.42, -0.85]], 0.025, 5);
  }
  m.box(0, 1.41, -0.66, 0.56, 0.05, 0.36);
  for (let i = 1; i < (fine ? 6 : 3); i++) { const t = i / (fine ? 6 : 3); m.box(0, 1.42 * t, -1.6 + 0.75 * t, 0.5, 0.035, 0.07); }
});
make(kit.climber, (m, v, fine) => {
  m.use(plank, surface.wood);
  legs(m, 0.85, 0.85, 2.1, 0.11);
  m.box(0, 1.15, 0, 1.75, 0.07, 1.75);
  m.use(paints[v]);
  // A pitched roof over the platform.
  for (const s of [-1, 1]) m.quad([-1.05, 2.1, s * 1.05], [1.05, 2.1, s * 1.05], [1.05, 2.75, 0], [-1.05, 2.75, 0], [0, 0.85, s * 0.52]);
  m.box(0, 1.5, -0.86, 1.7, 0.5, 0.04);
  if (!fine) return;
  m.box(-0.86, 1.5, 0, 0.04, 0.5, 1.6);
  m.use(steel, surface.metal);
  for (let y = 0.25; y < 1.15; y += 0.22) m.bar([[-0.8, y, 0.88], [0.8, y, 0.88]], 0.018, 5);
});
make(kit.spring, (m, v, fine) => {
  m.use(dark, surface.metal).turn(0, 0, [[0, 0.11], [0.36, 0.09]], fine ? 8 : 4);
  m.use(paints[v]).box(0, 0.56, 0, 0.8, 0.36, 0.07);
  m.box(0.36, 0.84, 0, 0.26, 0.26, 0.07);
  m.use(plank, surface.wood).box(-0.06, 0.62, 0, 0.3, 0.05, 0.26);
  if (fine) m.use(steel, surface.metal).bar([[0.2, 0.78, -0.18], [0.2, 0.78, 0.18]], 0.015, 5);
});
// Wheeled bins inside a slatted screen, open to +Z.
make(kit.bins, (m, v, fine) => {
  const wood = v % 2 ? plank : [0.36, 0.27, 0.2];
  m.use(wood, surface.wood);
  if (fine) for (let i = 0; i < 7; i++) { const y = 0.14 + i * 0.21; m.box(0, y, -0.98, 3.9, 0.15, 0.03, 0, 51); for (const x of [-1.95, 1.95]) m.box(x, y, -0.05, 0.03, 0.15, 1.85, 0, 60); }
  else { m.box(0, 0.78, -0.98, 3.9, 1.45, 0.03, 0, 19); for (const x of [-1.95, 1.95]) m.box(x, 0.78, -0.05, 0.03, 1.45, 1.85, 0, 28); }
  const lids = [[0.16, 0.17, 0.18], [0.12, 0.27, 0.45], [0.35, 0.22, 0.12], [0.16, 0.36, 0.22]];
  for (let i = 0; i < 3; i++) {
    const x = -1.25 + i * 1.25;
    m.use([0.2, 0.215, 0.22]).box(x, 0.6, -0.35, 1.02, 0.95, 0.75, 0, 15);
    m.use(lids[(i + v) % 4]).box(x, 1.13, -0.35, 1.08, 0.12, 0.82, 0.06);
    if (fine) for (const a of [-0.42, 0.42]) m.use(dark).box(x + a, 0.07, -0.05, 0.06, 0.14, 0.14);
  }
});
make(kit.table, (m, v, fine) => {
  m.use(v % 2 ? grey : plank, surface.wood);
  if (!fine) { m.box(0, 0.73, 0, 1.7, 0.05, 0.72); for (const z of [-0.66, 0.66]) m.box(0, 0.44, z, 1.7, 0.05, 0.26); m.box(0, 0.36, 0, 1.2, 0.7, 0.06, 0, 3); return; }
  for (let i = 0; i < 5; i++) m.box(0, 0.73, -0.3 + i * 0.15, 1.75, 0.04, 0.135);
  for (const s of [-1, 1]) for (const d of [0.6, 0.74]) m.box(0, 0.44, s * d, 1.75, 0.04, 0.125);
  for (const x of [-0.62, 0.62]) {
    for (const s of [-1, 1]) m.bar([[x, 0, s * 0.62], [x, 0.71, s * 0.22]], 0.035, 4);
    m.box(x, 0.4, 0, 0.05, 0.08, 1.56);
  }
});
make(kit.shed, (m, v, fine) => {
  const wall = [[0.45, 0.13, 0.09], [0.66, 0.56, 0.36], [0.55, 0.55, 0.52], [0.3, 0.22, 0.16]][v], roof = [0.16, 0.165, 0.17];
  m.use(wall, surface.wood).box(0, 1.02, 0, 2.4, 2.04, 1.8, 0, 15);
  for (const s of [-1, 1]) {
    m.quad([s * 1.2, 2.04, -0.9], [s * 1.2, 2.04, 0.9], [s * 1.2, 2.6, 0], [s * 1.2, 2.6, 0], [s, 0, 0]);
    m.use(roof).quad([-1.33, 1.96, s * 1.03], [1.33, 1.96, s * 1.03], [1.33, 2.64, 0], [-1.33, 2.64, 0], [0, 0.83, s * 0.55]);
    m.use(wall, surface.wood);
  }
  m.use([0.8, 0.8, 0.76]).box(0.35, 0.95, 0.91, 0.8, 1.86, 0.03, 0, 13);
  m.use(wall.map((c) => c * 0.75), surface.wood).box(0.35, 0.95, 0.93, 0.68, 1.78, 0.02, 0, 1);
  if (!fine) return;
  m.use([0.8, 0.8, 0.76]);
  for (const x of [-1.2, 1.2]) for (const z of [-0.9, 0.9]) m.box(x, 1.02, z, 0.1, 2.04, 0.1, 0, 15);
  m.box(-0.65, 1.3, 0.91, 0.56, 0.56, 0.03);
  m.use([0.12, 0.16, 0.19], surface.metal).box(-0.65, 1.3, 0.93, 0.44, 0.44, 0.01, 0, 1);
});
make(kit.trampoline, (m, v, fine) => {
  const n = fine ? 20 : 9;
  m.use(dark).turn(0, 0, [[0.7, 1.35], [0.705, 0]], n);
  m.use([[0.12, 0.32, 0.55], [0.15, 0.42, 0.3]][v % 2]).turn(0, 0, [[0.66, 1.58], [0.73, 1.56], [0.735, 1.3]], n);
  m.use(steel, surface.metal);
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; m.bar([[1.5 * Math.cos(a), 0, 1.5 * Math.sin(a)], [1.55 * Math.cos(a), 2.4, 1.55 * Math.sin(a)]], 0.022, fine ? 5 : 3); }
  m.use(dark).turn(0, 0, [[2.38, 1.55], [2.41, 1.55]], n);
});
make(kit.flagpole, (m, v, fine) => {
  m.use([0.9, 0.9, 0.88]).turn(0, 0, [[0, 0.075], [7 + v, 0.035]], fine ? 9 : 4);
  m.use(fine ? [0.78, 0.62, 0.2] : [0.9, 0.9, 0.88], surface.metal).turn(0, 0, [[7 + v, 0.02], [7.06 + v, 0.075], [7.13 + v, 0.075], [7.18 + v, 0]], fine ? 8 : 4);
  if (fine) m.use([0.5, 0.48, 0.455], surface.stone).turn(0, 0, [[0, 0.17], [0.1, 0.16], [0.11, 0]], 9);
});
// Two metres of a clipped hedge. The look holds the season in its high bits.
// Odd ones are spruce and stay green. The texture coordinates count metres
// along the hedge and round it, `patch` to the unit. The shader lays single
// leaves on them, or bare twigs beyond `twigs`. Without these a hedge looked
// like a green tarpaulin.
make(kit.hedge, (m, look, fine) => {
  const v = look & 3, spruce = v & 1, bare = look < 16 && !spruce, high = spruce ? 1.3 : 1.1, n = fine ? 5 : 1, tint = spruce ? [0.12, 0.2, 0.1] : bare ? [0.4, 0.34, 0.29] : look < 32 ? [0.27, 0.42, 0.13] : [0.15, 0.27, 0.1];
  m.use(tint, surface.leaf);
  const bump = (i, j) => (fine ? 0.09 : 0.03) * (noise(i * 7.3 + j * 3.1 + v * 11) - 0.5);
  // The profile runs up one side, over the top and down the other.
  const profile = [[0, 0.3], [0.5, 0.36], [0.94, 0.33], [1, 0.2], [1, -0.2], [0.94, -0.33], [0.5, -0.36], [0, -0.3]];
  const round = [1];
  for (let j = 1; j < 8; j++) round.push(round[j - 1] + Math.hypot((profile[j][0] - profile[j - 1][0]) * high, profile[j][1] - profile[j - 1][1]));
  const along = (x) => x + 2 + 4 * v + (bare ? twigs : 0);
  const first = [];
  for (let i = 0; i <= 2 * n; i++) for (const [j, [y, z]] of profile.entries()) {
    // Every piece ends alike, so that the joints of a run do not show.
    const edge = i % (2 * n) === 0, x = -1 + i / n, d = edge ? 0 : bump(i, j);
    first.push(m.vertex([x, y * high + (j > 1 && j < 6 ? d : 0), z + Math.sign(z) * d], [0, y > 0.9 ? 0.8 : 0.1, Math.sign(z) * (y > 0.98 ? 0.3 : 1)], along(x) / patch, round[j] / patch, (0.55 + 0.45 * y) * (edge ? 1 : 0.85 + 0.3 * noise(i * 3.7 + j * 5.9 + v))));
  }
  for (let i = 0; i < 2 * n; i++) for (let j = 0; j < 7; j++) {
    const q = first[i * 8 + j], r = q + 8;
    m.link(q, r, q + 1, q + 1, r, r + 1);
  }
  // Closed ends, seen where a run stops.
  for (const side of [-1, 1]) {
    const cap = profile.map(([y, z]) => m.vertex([side, y * high, z], [side, 0.1, 0], along(z) / patch, (1 + y * high) / patch, 0.6 + 0.35 * y));
    for (let j = 1; j < 7; j++) m.link(cap[0], cap[j], cap[j + 1]);
  }
  if (!fine) return;
  // Leaves or twigs that the shears missed fray the clipped edges.
  for (let i = 0; i < 56; i++) {
    const at = noise(i * 1.7 + v * 40), side = i % 2 ? 1 : -1, over = i % 3, x = 1.96 * (at - 0.5), turn = 6.28 * noise(i * 2.9 + v);
    const y = over ? high - 0.02 : high * (0.35 + 0.58 * noise(i * 4.1)), z = side * (over ? 0.34 * noise(i * 2.3 + v) : 0.345), out = over ? [0, 0.9, side * 0.4] : [0, 0.3, side];
    const long = bare ? 0.07 + 0.08 * noise(i * 5.1) : 0.035 + 0.03 * noise(i * 5.1), wide = bare ? 0.004 : 0.016;
    const c = Math.cos(turn), s = Math.sin(turn), shade = 0.75 + 0.5 * noise(i * 6.7);
    const tip = [x + 0.6 * long * c, y + long * (over ? 0.9 : 0.35), z + side * long * (over ? 0.25 : 0.8)];
    const middle = [(x + tip[0]) / 2, (y + tip[1]) / 2, (z + tip[2]) / 2];
    const p = m.vertex([x, y, z], out, 0, 0, shade);
    m.vertex([middle[0] - wide * s, middle[1], middle[2] + wide * c], out, 0, 0, shade);
    m.vertex([middle[0] + wide * s, middle[1], middle[2] - wide * c], out, 0, 0, shade);
    m.vertex(tip, out, 0, 0, shade * 1.1);
    m.link(p, p + 1, p + 2, p + 1, p + 3, p + 2);
  }
});
// Bedrock that breaks through the lawn, half sunk.
make(kit.boulder, (m, v, fine) => {
  const n = fine ? 11 : 6, rows = [[-0.12, 1], [0.12, 0.93], [0.3, 0.7], [0.4, 0.36], [0.43, 0]], first = [];
  for (const [j, [y, r]] of rows.entries()) for (let i = 0; i <= n; i++) {
    const a = ((i % n) * 2 * Math.PI) / n, d = 0.8 + 0.4 * noise((i % n) * 3.3 + v * 17 + (j > 2 ? 5 : 0));
    m.use([0.45, 0.42, 0.4], surface.stone);
    first.push(m.vertex([0.85 * r * d * Math.cos(a), y * (0.7 + 0.5 * noise(v + 2)), 0.62 * r * d * Math.sin(a)], [Math.cos(a) * r, 1.1 - r, Math.sin(a) * r], 0, 0, 0.75 + 0.4 * noise(i % n + j * 7 + v)));
    if (j && i) { const q = first[j * (n + 1) + i]; m.link(q, q - 1, q - n - 2, q, q - n - 2, q - n - 1); }
  }
});
make(kit.recycling, (m, v, fine) => {
  const tints = [[0.16, 0.36, 0.26], [0.2, 0.33, 0.5], [0.5, 0.52, 0.52], [0.75, 0.6, 0.18]];
  for (let i = 0; i < 3; i++) {
    const x = -1.5 + i * 1.5;
    m.use(tints[(i + v) % 4]).box(x, 0.72, 0, 1.35, 1.36, 1.15, 0, 15);
    m.box(x, 1.47, 0, 1.2, 0.16, 1);
    m.use(dark).turn(x, 0.585, [[1.1, 0.02], [1.1, 0.02]], 3);
    if (fine) m.box(x, 1.15, 0.58, 0.42, 0.14, 0.012, 0, 1);
  }
});
make(kit.grill, (m, v, fine) => {
  m.use([0.44, 0.43, 0.41], surface.stone).turn(0, 0, [[0, 0.36], [0.6, 0.34], [0.62, 0.27], [0.5, 0.25], [0.5, 0]], fine ? 12 : 6);
  if (fine) m.use(dark, surface.metal).box(0, 0.63, 0, 0.62, 0.02, 0.5);
});
// A flat roof on two stays, and a lamp under it. The wall is at -Z, the roof at
// porchHigh (garden.js) before the row lifts it over its door.
make(kit.porch, (m, v, fine) => {
  m.use([[0.33, 0.35, 0.36], [0.62, 0.62, 0.59], [0.24, 0.2, 0.17], [0.3, 0.38, 0.34]][v]).box(0, 2.62, 0.02, 1.7, 0.11, 1.24);
  if (fine) { m.use(steel, surface.metal); for (const x of [-0.7, 0.7]) m.bar([[x, 3.05, -0.58], [x, 2.68, 0.45]], 0.014, 4); }
  m.use([1, 0.86, 0.62], surface.light).box(0, 2.54, -0.1, 0.24, 0.05, 0.24, 0, fine ? 47 : 32);
});
