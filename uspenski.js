import * as T from "three";
import { rectangle } from "./monument-kit.js";

// Uspenski Cathedral on Katajanokka: a brick cross under thirteen gilded
// cupolas. +x is the apse end; heights are N2000 metres from the survey.
const brick = [0x89503f, 11], dark = [0x6b3d31, 11], stone = [0x9c948b, 2], pale = [0xc9b8a2],
  copper = [0x5e8d7c, 14], trim = [0x6f9e8c, 1], gold = [0xffc24f, 12], glass = [0x4d565a, 3], oak = [0x3a281d];
const ground = 14.2, eaves = 31.3, shoulder = 33.3, ridge = 39.5;
const sash = [3, 6, pale, 0.09];

export function uspenskiModel(kit) {
  const { at, detail, box, lathe, sweep, skin, prism, add, cross } = kit;
  const quad = (a, b, c, d, mat) => {
    const g = new T.BufferGeometry().setFromPoints([a, b, c, a, c, d].map((p) => new T.Vector3(...p)));
    g.computeVertexNormals();
    add(g, 0, 0, 0, mat);
  };
  function onion(x, y, z, r, h) {
    lathe(x, z, [[0.5, 0], [0.56, 0.03], [0.5, 0.06], [0.72, 0.13], [0.94, 0.22], [1, 0.31], [0.95, 0.41], [0.78, 0.52], [0.5, 0.64], [0.26, 0.76], [0.1, 0.9], [0.02, 1]]
      .map(([a, b]) => [a * r, y + b * h]), gold, r > 1.4 ? 28 : 14);
    cross(x, y + h * 0.94, z, h * 0.62, gold);
  }
  // Brick turret with an open arcade, a copper spire and a gilded bulb.
  function turret(x, z, y0, y1, r, tip) {
    at(x, 0, z, 0, () => {
      lathe(0, 0, [[r, y0], [r, y1 - 3.2], [r * 1.16, y1 - 3], [r * 1.16, y1 - 2.75], [r * 0.94, y1 - 2.7], [r * 0.94, y1 - 0.3], [r * 1.12, y1 - 0.15], [r * 1.2, y1]], brick, 8, { flat: true, phase: Math.PI / 8 });
      detail(() => {
        for (let i = 0; i < 8; i++) at(0, 0, 0, i * Math.PI / 4, () => {
          const f = r * 0.94 * Math.cos(Math.PI / 8);
          box(0, y1 - 1.65, f, r * 0.4, 1.7, 0.08, i % 2 ? dark : [0x221a18]);
          prism([[-r * 0.42, 0], [r * 0.42, 0], [0, r * 0.62]], 0.24, trim, 0, y1 - 0.1, r * 1.16);
        });
      });
      lathe(0, 0, [[r * 1.18, y1], [r * 0.52, y1 + (tip - y1) * 0.62], [r * 0.3, tip]], copper, 8, { flat: true, phase: Math.PI / 8 });
      onion(0, tip - 0.15, 0, r * 0.62, r * 1.7);
    });
  }
  // A frieze of little round arches on corbels below each eave.
  const frieze = (u0, u1, y, z) => detail(() => {
    const n = Math.max(2, Math.round((u1 - u0) / 0.62)), w = (u1 - u0) / n;
    for (let i = 0; i <= n; i++) box(u0 + i * w, y - 0.42, z + 0.1, w * 0.34, 0.84, 0.24, brick);
    box((u0 + u1) / 2, y + 0.12, z + 0.12, u1 - u0 + 0.2, 0.28, 0.34, dark);
    box((u0 + u1) / 2, y + 0.4, z + 0.2, u1 - u0 + 0.3, 0.26, 0.5, brick);
  });

  sweep(rectangle(-12.6, -12.7, 12.4, 12.7), [[0.3, ground - 5], [0.3, 16.2], [0.1, 16.4], [-0.5, 16.45]], stone);
  for (let side = 0; side < 4; side++) at(0, 0, 0, side * Math.PI / 2, () => {
    const face = 12.35, apse = side === 1, porch = side === 0;
    const flat = (z) => (u, y, d) => [u, y, z - d];
    const lancet = (u, v, w, h) => ({ u, v, w, h, arch: w / 2, depth: 0.55, pane: glass, bars: sash });
    skin(-7.5, 7.5, ground, shoulder, apse || porch ? [lancet(0, 27.6, 1.5, 4.6), lancet(-2.4, 27.6, 1.2, 3.8), lancet(2.4, 27.6, 1.2, 3.8)] :
      [lancet(0, 18.4, 1.9, 9.4), lancet(-3, 18.4, 1.5, 7.8), lancet(3, 18.4, 1.5, 7.8), lancet(0, 29.6, 1.1, 2.6), lancet(-1.9, 29.6, 0.9, 2.1), lancet(1.9, 29.6, 0.9, 2.1)],
      brick, { map: flat(face), reveal: dark });
    prism([[-7.9, 0], [7.9, 0], [0, ridge - shoulder + 0.35]], 1.2, brick, 0, shoulder, face);
    // Stepped arches fill the gable under a raking copper verge.
    detail(() => {
      for (let i = -5; i <= 5; i++) {
        const h = (1 - Math.abs(i) / 6.4) * 4.6;
        box(i * 1.12, shoulder + h / 2 + 0.2, face + 0.09, 0.3, h, 0.22, brick);
        if (i > -5) box((i - 0.5) * 1.12, shoulder + (1 - Math.abs(i - 0.5) / 6.4) * 4.6 + 0.2, face + 0.1, 0.86, 0.36, 0.26, dark);
      }
      for (const u of [-1.5, 0, 1.5]) box(u, shoulder + 1.3, face + 0.03, 0.66, 1.8 - Math.abs(u) * 0.3, 0.08, [0x221a18]);
    });
    for (const s of [-1, 1]) {
      const slope = Math.atan2(ridge - shoulder, 7.5), l = Math.hypot(ridge - shoulder, 7.5) + 0.5;
      box(s * 3.85, (ridge + shoulder) / 2 + 0.35, face + 0.12, l, 0.42, 0.62, brick, 0, -s * slope);
      box(s * 3.85, (ridge + shoulder) / 2 + 0.64, face + 0.02, l, 0.12, 1, trim, 0, -s * slope);
      quad(...(s > 0 ? [[7.8, shoulder - 0.1, face], [7.8, shoulder - 0.1, 0], [0, ridge, 0], [0, ridge, face]]
        : [[-7.8, shoulder - 0.1, 0], [-7.8, shoulder - 0.1, face], [0, ridge, face], [0, ridge, 0]]), copper);
      // Lower corner bay, one window on each street face.
      const c = s * 10, w = 2.2;
      skin(c - w, c + w, ground, eaves, [lancet(c, 18.6, 1.3, 6.4), lancet(c, 26.9, 0.9, 2.1)], brick, { map: flat(12), reveal: dark });
      frieze(c - w, c + w, eaves - 0.7, 12);
      box(c + s * 1.95, (ground + eaves) / 2, 12.05, 0.7, eaves - ground, 0.5, brick);
      turret(s * 7, 12.6, ground - 3, 36.8, 0.98, 39);
      detail(() => {
        for (const [v, h, b] of [[18.6, 6.4, 1.3], [26.9, 2.1, 0.9]]) {
          box(c, v - 0.2, 12.12, b + 0.6, 0.3, 0.4, pale);
          for (const t of [-1, 1]) box(c + t * (b / 2 + 0.22), v + h * 0.42, 12.08, 0.22, h * 0.86, 0.26, brick);
        }
      });
    }
    frieze(-6.1, 6.1, shoulder - 0.8, face);
    quad([7.3, shoulder, 7.3], [7.3, eaves + 0.15, 12.6], [12.6, eaves + 0.15, 12.6], [12.6, eaves + 0.15, 7.3], copper);
    lathe(0, 11.2, [[1.25, ridge - 2], [1.25, ridge + 0.3]], brick, 8, { flat: true, phase: Math.PI / 8 });
    turret(0, 11.2, ridge - 0.5, 42, 0.92, 44.3);
  });

  // Tall drum: twelve windows between colonnettes under pointed gablets.
  const R = 6.15, n = 12, bay = Math.PI * 2 * R / n;
  skin(0, bay * n, 35.6, 48, Array.from({ length: n }, (_, i) =>
    ({ u: (i + 0.5) * bay, v: 40.4, w: 1.55, h: 6, arch: 0.775, depth: 0.5, pane: glass, bars: sash })), brick, {
    map: (u, y, d) => [(R - d) * Math.sin(u / R), y, (R - d) * Math.cos(u / R)], reveal: dark, cell: 1.7 });
  lathe(0, 0, [[6.7, 38.6], [6.7, 39.4], [6.4, 39.7], [6.15, 39.8]], brick, 36);
  for (let i = 0; i < n; i++) at(0, 0, 0, i * Math.PI * 2 / n, () => {
    lathe(0, 6.3, [[0.36, 39.6], [0.36, 40], [0.24, 40.1], [0.24, 46], [0.4, 46.3], [0.4, 46.6]], brick, 8);
    at(0, 0, 0, Math.PI / n, () => {
      prism([[-1.72, 0], [1.72, 0], [1.72, 0.5], [0, 2.9], [-1.72, 0.5]], 0.55, brick, 0, 46.9, 6.62);
      for (const s of [-1, 1]) box(s * 0.87, 48.75, 6.42, 3, 0.12, 0.72, trim, 0, -s * Math.atan2(2.4, 1.72));
      detail(() => { box(0, 48, 6.66, 0.5, 1, 0.1, [0x221a18]); box(0, 47.05, 6.68, 3.3, 0.22, 0.24, dark); });
    });
  });
  const tent = (r0, y0, r1, y1, phase = 0) => lathe(0, 0, [[r0, y0], [r1, y1]], copper, n, { flat: true, phase });
  tent(6.35, 48, 3.95, 53.1);
  lathe(0, 0, [[4, 53], [4, 54.1], [4.2, 54.2], [4.2, 54.4]], trim, n, { flat: true });
  tent(4.2, 54.4, 1.45, 57);
  for (let i = 0; i < n; i++) at(0, 0, 0, (i + 0.5) * Math.PI * 2 / n, () => {
    prism([[-0.95, 0], [0.95, 0], [0, 1.5]], 0.5, trim, 0, 53.2, 4.15);
    kit.rod([0, 48.1, 6.35 * Math.cos(Math.PI / n)], [0, 53, 3.95 * Math.cos(Math.PI / n)], 0.06, trim, 4);
  });
  lathe(0, 0, [[1.5, 56.8], [1.32, 57.1], [1.32, 57.9], [1.5, 58], [1.5, 58.15], [1.2, 58.2]], trim, 20);
  onion(0, 58, 0, 2.05, 5);

  // Three apses towards the sea.
  at(0, 0, 0, Math.PI / 2, () => {
    for (const [u, r, top, windows] of [[0, 5.1, 28.6, 5], [-8.6, 2.9, 25.6, 3], [8.6, 2.9, 25.6, 3]]) {
      const arc = Math.PI * r, z = 12.2;
      skin(-arc / 2, arc / 2, ground, top, Array.from({ length: windows }, (_, i) =>
        ({ u: (i - (windows - 1) / 2) * arc / (windows + 0.5), v: 18.4, w: 1.2, h: windows > 3 ? 7 : 4.8, arch: 0.6, depth: 0.45, pane: glass, bars: sash })), brick, {
        map: (a, y, d) => [u + (r - d) * Math.sin(a / r), y, z + (r - d) * Math.cos(a / r)], reveal: dark, cell: 1.5 });
      at(u, 0, z, 0, () => {
        const half = { arc: Math.PI, phase: -Math.PI / 2 };
        lathe(0, 0, [[r + 0.35, ground - 3], [r + 0.35, 16.2], [r + 0.05, 16.4]], stone, 20, half);
        lathe(0, 0, [[r, top - 0.7], [r + 0.2, top - 0.6], [r + 0.2, top - 0.3], [r + 0.42, top - 0.1], [r + 0.42, top + 0.1]], dark, 20, half);
        lathe(0, 0, [[r + 0.42, top + 0.1], [r * 0.72, top + r * 0.36], [r * 0.34, top + r * 0.55], [0.01, top + r * 0.6]], copper, 20, half);
        detail(() => {
          const count = Math.round(arc / 0.62);
          for (let i = 0; i <= count; i++) at(0, 0, 0, (i / count - 0.5) * Math.PI, () => box(0, top - 1.1, r + 0.08, 0.22, 0.9, 0.24, brick));
        });
      });
    }
  });

  // Vestibule and bell tower.
  for (const s of [-1, 1]) at(0, 0, 0, s * Math.PI / 2, () =>
    skin(s > 0 ? -21.4 : 12.3, s > 0 ? -12.3 : 21.4, ground, 23.6, [14.6, 18].map((z) => ({ u: -s * z, v: 17.4, w: 1.3, h: 4, arch: 0.65, depth: 0.45, pane: glass, bars: sash })), brick,
      { map: (u, y, d) => [u, y, 2.75 - d], reveal: dark }));
  for (const s of [-1, 1]) quad(...(s > 0 ? [[3, 23.5, 21.6], [3, 23.5, 12], [0, 26, 12], [0, 26, 21.6]] : [[-3, 23.5, 12], [-3, 23.5, 21.6], [0, 26, 21.6], [0, 26, 12]]), copper);
  at(0, 0, 24.8, 0, () => {
    const h = 3.05, plan = rectangle(-h, -h, h, h);
    sweep(plan, [[0.3, ground - 5], [0.3, 16], [0, 16.2]], stone);
    for (let side = 0; side < 4; side++) at(0, 0, 0, side * Math.PI / 2, () => {
      skin(-h, h, ground, 28, side === 2 ? [] : side ? [{ u: 0, v: 18, w: 1.4, h: 4.6, arch: 0.7, depth: 0.5, pane: glass, bars: sash }] :
        [{ u: 0, v: ground + 0.5, w: 2.5, h: 5.4, arch: 1.25, depth: 1.1, pane: oak, bars: [2, 4, trim, 0.1] }, { u: 0, v: 21.6, w: 1.5, h: 3.4, arch: 0.75, depth: 0.45, pane: glass, bars: sash }],
        brick, { map: (u, y, d) => [u, y, h - d], reveal: dark });
      frieze(-h + 0.2, h - 0.2, 26.9, h);
      for (const s of [-1, 1]) box(s * (h - 0.35), (ground + 28) / 2, h + 0.04, 0.8, 28 - ground, 0.3, brick);
      const b = 2.2;
      skin(-b, b, 28, 34.4, [{ u: 0, v: 29.2, w: 2, h: 4.1, arch: 1, depth: 0.9, pane: [0x241d1a] }], brick, { map: (u, y, d) => [u, y, b - d], reveal: dark });
      prism([[-b - 0.1, 0], [b + 0.1, 0], [0, 2.4]], 0.6, brick, 0, 34.2, b + 0.12);
      for (const s of [-1, 1]) box(s * 1.15, 35.5, b + 0.05, 3.35, 0.12, 0.7, trim, 0, -s * Math.atan2(2.4, 2.3));
      detail(() => {
        lathe(0, b - 0.75, [[0.62, 30.4], [0.5, 30.7], [0.34, 31.5], [0.1, 31.8]], trim, 12);
        for (const s of [-1, 1]) lathe(s * 1.06, b + 0.02, [[0.2, 29.2], [0.13, 29.4], [0.13, 32], [0.22, 32.3]], pale, 8);
        if (!side) {
          box(0, 20.4, h + 0.3, 3.6, 0.3, 1, trim);
          for (const s of [-1, 1]) lathe(s * 1.5, h + 0.24, [[0.3, ground + 0.3], [0.2, ground + 0.7], [0.18, 18.6], [0.32, 18.9]], stone, 10);
        }
      });
    });
    sweep(plan, [[0, 27.6], [0.35, 27.8], [0.35, 28.1], [-1, 28.7]], trim);
    lathe(0, 0, [[2.2 * 1.42, 34.3], [0.35, 38.6]], copper, 4, { flat: true, phase: Math.PI / 4 });
    onion(0, 38.3, 0, 0.85, 2.2);
    for (let i = 0; i < 4; i++) box(0, ground + 0.4 - i * 0.16, h + 0.5 + i * 0.36, 4.4 + i * 0.5, 0.3, 1, stone);
  });
}

export function uspenskiLamps() {
  const lamps = [];
  for (let i = 0; i < 12; i++) {
    const a = (i + 0.5) * Math.PI / 6;
    lamps.push([Math.sin(a) * 23, 16, Math.cos(a) * 23, 1.35, 15], [Math.sin(a) * 8.4, 38.5, Math.cos(a) * 8.4, 0.95, 8]);
    if (i % 2) lamps.push([Math.sin(a) * 9, 47, Math.cos(a) * 9, 1.1, 9]);
  }
  lamps.push([0, 15, 33, 1.3, 11], [-5.5, 15, 25, 0.8, 8], [5.5, 15, 25, 0.8, 8]);
  return lamps;
}
