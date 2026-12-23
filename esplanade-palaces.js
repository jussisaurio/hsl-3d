import * as T from "three";

// The empire-style fronts along the Market Square. Survey roofs stay; the
// street elevations, wings and forecourt are modelled.
const white = [0xf4f0e6], stone = [0xb7aea2, 2], glass = [0x4d565a, 3], frame = [0xefe9db], iron = [0x20262a, 1],
  gold = [0xffc95e, 12], oak = [0x5a4030], copper = [0x5e8d7c, 14];
const sash = [2, 4, frame, 0.09];

// One storeyed elevation: rusticated base, tall main floor, attic windows.
function elevation(kit, { from, to, pitch, map, out, base, first, second, eaves, wall, plinth = stone, door, arch = 0.95 }) {
  const { detail, box, skin } = kit;
  const n = Math.round((to - from) / pitch), w = (to - from) / n, holes = [], ground = [];
  for (let i = 0; i < n; i++) {
    const u = from + (i + 0.5) * w, entry = door?.includes(i);
    ground.push({ u, v: entry ? base + 0.15 : base + 1.2, w: entry ? 1.9 : 1.3, h: entry ? 3.6 : 2.4, arch: entry ? 0.95 : arch * 0.65, depth: 0.4, pane: entry ? oak : glass, bars: entry ? [2, 4, frame, 0.08] : sash });
    holes.push({ u, v: first + 0.9, w: 1.35, h: 2.7, depth: 0.28, pane: glass, bars: [2, 5, frame, 0.08] },
      { u, v: second + 0.7, w: 1.3, h: Math.min(2, eaves - second - 1.6), depth: 0.25, pane: glass, bars: [2, 3, frame, 0.08] });
  }
  skin(from, to, base - 1, first - 0.3, ground, plinth, { map, reveal: plinth });
  skin(from, to, first - 0.3, eaves, holes, wall, { map, reveal: white });
  box((from + to) / 2, first - 0.18, out + 0.06, to - from, 0.36, 0.34, white);
  detail(() => {
    for (const { u } of ground) {
      box(u, first + 0.78, out + 0.08, 1.9, 0.18, 0.3, white);
      box(u, first + 3.9, out + 0.06, 1.75, 0.3, 0.2, white);
      box(u, first + 4.12, out + 0.14, 2.05, 0.14, 0.42, white);
      for (const s of [-1, 1]) {
        box(u + s * 0.82, first + 2.25, out + 0.04, 0.22, 2.9, 0.14, white);
        box(u + s * 0.78, first + 3.82, out + 0.2, 0.2, 0.42, 0.24, white);
      }
      box(u, second + 0.6, out + 0.06, 1.7, 0.16, 0.24, white);
    }
    for (let i = 1; i < 5; i++) box((from + to) / 2, base + i * (first - base) / 5.4, out - 0.01, to - from, 0.05, 0.06, [0x7f776d]);
  });
}

export function palaceModel(kit) {
  const { at, detail, box, sweep, skin, column, entablature, pediment, prism, lathe, add } = kit;
  const cream = [0xeadcae], base = 2.4, first = 6.7, second = 11.8, eaves = 15.4, mid = -3.6;
  // Central block with six columns standing on the arcaded ground floor.
  for (const [from, to, pitch] of [[-27.6, mid - 7.9, 2.7], [mid + 7.9, 20.9, 2.7]])
    elevation(kit, { from, to, pitch, map: (u, y, d) => [u, y, 3.45 - d], out: 3.45, base, first, second, eaves, wall: cream });
  elevation(kit, { from: mid - 7.9, to: mid + 7.9, pitch: 3.16, map: (u, y, d) => [u, y, 4 - d], out: 4, base, first, second, eaves, wall: cream, door: [1, 2, 3] });
  for (const s of [-1, 1]) box(mid + s * 7.85, 9, 3.7, 0.12, 13, 0.7, cream);
  box(mid, 4.3, 5.1, 16.6, 4.4, 1.9, stone);
  for (let i = 0; i < 5; i++) {
    const u = mid + (i - 2) * 3.16;
    box(u, 3.9, 6.08, 1.8, 3.2, 0.12, i % 4 ? oak : glass);
    detail(() => { add(arch(0.95), u, 5.45, 6.06, white); });
  }
  box(mid, 6.6, 5.2, 17, 0.36, 2.3, white);
  for (let i = 0; i < 6; i++) column(mid + (i - 2.5) * 3.16, 5.35, 6.78, eaves, 0.46, white, { sides: 14 });
  detail(() => { for (let i = 0; i < 5; i++) kit.balustrade(mid + (i - 2.5) * 3.16 + 0.6, 5.9, mid + (i - 1.5) * 3.16 - 0.6, 5.9, 6.78, 0.95, white, { gap: 0.3, pier: 9 }); });
  const plan = [[-27.6, 3.4], [mid - 8.2, 3.4], [mid - 8.2, 5.8], [mid + 8.2, 5.8], [mid + 8.2, 3.4], [20.9, 3.4]];
  entablature(plan, eaves, 1.75, white, { closed: false });
  box(mid, 15.9, 4.7, 16.2, 1, 2.2, white);
  at(mid, 0, 0, 0, () => pediment(8.75, 17.15, 2.7, 5.9, 5, white, copper, cream));
  detail(() => {
    // Arms, flagpole and a clock-round tympanum wreath.
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; box(mid + Math.sin(a) * 0.72, 18.35 + Math.cos(a) * 0.72, 5.98, 0.3, 0.3, 0.16, gold); }
    box(mid, 18.35, 5.98, 0.7, 0.86, 0.14, gold);
  });
  box(mid, 24.4, 0, 0.12, 9, 0.12, white);
  // Low wings embrace the forecourt.
  for (const [x0, x1] of [[-27.6, -19.65], [12.4, 20.9]]) {
    const c = (x0 + x1) / 2, h = (x1 - x0) / 2, front = 25.05;
    at(c, 0, front, 0, () => {
      skin(-h, h, 1.4, 8, [-1, 0, 1].map((i) => ({ u: i * h * 0.6, v: 3.4, w: 1.4, h: 3, arch: 0.7, depth: 0.35, pane: glass, bars: sash })), cream, { reveal: white });
      prism([[-h - 0.1, 0], [h + 0.1, 0], [0, 1.5]], 0.5, cream, 0, 7.95, 0.1);
      sweep([[-h, -1], [-h, 0], [h, 0], [h, -1]], [[0, 7.4], [0.12, 7.5], [0.12, 7.8], [0.36, 7.95], [0.36, 8.15], [0, 8.2]], white, false);
      for (const s of [-1, 1]) { kit.pilaster(s * (h - 0.4), 0, 2, 7.4, 0.6, white, { proud: 0.1, capital: false }); box(s * h / 2, 8.85, 0.1, h + 0.5, 0.2, 0.7, white, 0, -s * Math.atan2(1.5, h)); }
    });
    for (const s of [-1, 1]) at(0, 0, 0, s * Math.PI / 2, () => {
      const face = s > 0 ? x1 : -x0, u0 = s > 0 ? -25.05 : 4, u1 = s > 0 ? -4 : 25.05;
      skin(u0, u1, 1.4, 8, Array.from({ length: 6 }, (_, i) => ({ u: u0 + (i + 0.5) * (u1 - u0) / 6, v: 3.4, w: 1.3, h: 2.9, arch: 0.65, depth: 0.35, pane: glass, bars: sash })), cream, { map: (u, y, d) => [u, y, face - d], reveal: white });
      box((u0 + u1) / 2, 7.85, face + 0.1, u1 - u0, 0.3, 0.45, white);
      box((u0 + u1) / 2, 2.4, face + 0.03, u1 - u0, 1, 0.2, stone);
    });
  }
  // Wrought-iron screen with gilded tips and a central gate.
  detail(() => {
    const z = 24.7;
    for (let x = -19.2; x < 12.2; x += 0.27) {
      box(x, 3.6, z, 0.035, 2.5, 0.035, iron);
      box(x, 4.94, z, 0.06, 0.18, 0.06, gold);
    }
    for (const y of [2.7, 4.5]) box(mid, y, z, 32, 0.06, 0.06, iron);
  });
  for (const x of [-19.2, -13.8, -8.4, mid - 2.4, mid + 2.4, 1.6, 7, 12]) {
    box(x, 3.6, 24.7, 0.75, 3.2, 0.75, stone);
    lathe(x, 24.7, [[0.5, 5.2], [0.5, 5.35], [0.12, 5.5], [0.3, 5.75], [0.02, 6.05]], white, 10);
  }
  box(mid, 2.1, 24.7, 32, 0.6, 0.5, stone);
}
function arch(r) {
  return new T.TorusGeometry(r, 0.12, 5, 14, Math.PI);
}

export function cityHallModel(kit) {
  const { box, detail, column, entablature, balustrade } = kit;
  const blue = [0xaebfce], base = 1.9, first = 6.6, second = 12, eaves = 16.4, mid = 14.3;
  const z = 11.15;
  for (const [from, to] of [[-20.4, mid - 8.6], [mid + 8.6, 48.9]])
    elevation(kit, { from, to, pitch: 3.3, map: (u, y, d) => [u, y, z - d], out: z, base, first, second, eaves, wall: blue });
  elevation(kit, { from: mid - 8.6, to: mid + 8.6, pitch: 3.44, map: (u, y, d) => [u, y, z + 0.5 - d], out: z + 0.5, base, first, second, eaves, wall: blue, door: [1, 2, 3] });
  for (const s of [-1, 1]) box(mid + s * 8.58, 9, z + 0.2, 0.1, 14.8, 0.7, blue);
  box(mid, 4.1, z + 1.5, 18, 4.6, 2, stone);
  for (let i = 0; i < 5; i++) {
    const u = mid + (i - 2) * 3.44;
    box(u, 3.6, z + 2.52, 2, 3.3, 0.12, i % 4 ? oak : glass);
    detail(() => add(kit, arch(1.05), u, 5.2, z + 2.52));
  }
  box(mid, 6.5, z + 1.6, 18.4, 0.34, 2.5, white);
  for (let i = 0; i < 6; i++) column(mid + (i - 2.5) * 3.44, z + 1.75, 6.68, eaves, 0.5, white, { sides: 14 });
  detail(() => { for (let i = 0; i < 5; i++) balustrade(mid + (i - 2.5) * 3.44 + 0.65, z + 2.3, mid + (i - 1.5) * 3.44 - 0.65, z + 2.3, 6.68, 0.95, white, { gap: 0.3, pier: 9 }); });
  entablature([[-20.4, z], [mid - 8.9, z], [mid - 8.9, z + 2.25], [mid + 8.9, z + 2.25], [mid + 8.9, z], [48.9, z]], eaves, 1.8, white, { closed: false });
  box(mid, 16.9, z + 1, 17.4, 1, 2.2, white);
  // A plain attic with a balustrade closes the centre.
  box(mid, 19, z + 0.2, 17.6, 1.7, 3.4, blue);
  box(mid, 19.95, z + 0.2, 18.1, 0.24, 3.9, white);
  detail(() => { for (const s of [-1, 1]) balustrade(mid + (s < 0 ? -21 : 9), z - 0.3, mid + (s < 0 ? -9 : 21), z - 0.3, 18.15, 1, white, { pier: 4 }); });
  for (const x of [-19, 47.4]) for (const s of [-0.9, 0.9]) kit.pilaster(x + s, z, first, eaves, 0.8, white, { proud: 0.14 });
}
const add = (kit, g, x, y, z) => kit.add(g, x, y, z, white);

export function palaceLamps() {
  const lamps = [];
  for (let i = 0; i < 6; i++) lamps.push([-3.6 + (i - 2.5) * 3.16, 7, 6.6, 0.45, 5], [-18 + i * 5.7, 3, 12, 0.95, 9]);
  for (const x of [-23.6, 16.6]) lamps.push([x, 2.4, 32, 0.9, 8]);
  lamps.push([-3.6, 15, 12, 0.9, 7]);
  return lamps;
}
export function cityHallLamps() {
  return Array.from({ length: 12 }, (_, i) => [-19 + i * 6.1, 2.6, 22, 0.8, 11])
    .concat(Array.from({ length: 6 }, (_, i) => [14.3 + (i - 2.5) * 3.44, 7, 12.2, 0.8, 5.5]));
}
