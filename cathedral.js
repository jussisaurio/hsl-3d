import * as T from "three";
import { emperor as standing, terrace } from "./domain/senate-square.js";
import { rectangle } from "./monument-kit.js";
import { robed, sculpt, ball, limb, slab, melt } from "./sculpture.js";

// Helsinki Cathedral and Senate Square. Plan and heights follow the city
// survey: +z faces the square, heights are N2000 metres.
const white = [0xf6f2e8], cream = [0xe9e3d5], ashlar = [0xb3aba0, 2], step = [0xa9a196, 2],
  sheet = [0x4c5a4d, 14], copper = [0x4d6054, 1], shell = [0x4b5f53, 9], gold = [0xffc95e, 12],
  glass = [0x4d565a, 3], oak = [0x4a3527], bronze = [0x2d5a52, 1], zinc = [0x8f9a95, 1],
  enamel = [0xffffff, 4];
const floor = 20, landing = 16.95, eaves = 32.5, attic = 35.3;

export function cathedralModel(kit, surface) {
  const { at, detail, box, lathe, skin, sweep, add, column, pilaster, entablature, pediment, cross, star, balustrade } = kit;
  const a = 11.4, b = 28.6;
  const cross12 = [[-a, b], [a, b], [a, a], [b, a], [b, -a], [a, -a], [a, -b], [-a, -b], [-a, -a], [-b, -a], [-b, a], [-a, a]];
  // Plinth under the whole cross, and the entablature around it.
  sweep(cross12, [[0.45, 8], [0.45, 18.9], [0.3, 19.05], [0.3, 19.9], [0.22, floor], [-5, floor]], ashlar);
  entablature(cross12, eaves, attic - eaves, white, { shade: cream });

  const apostle = [robed({ turn: 0.2, raise: 0.8, cell: 0.08 }), robed({ turn: -0.25, raise: 0.1, beard: 1.4, cell: 0.08 }), robed({ raise: 1, book: false, beard: 0.6, cell: 0.08 })];
  for (let side = 0; side < 4; side++) at(0, 0, 0, side * Math.PI / 2, () => {
    // Portico: six columns, an open porch and the wall behind it.
    for (const x of [-10.4, -6.3, -2.1, 2.1, 6.3, 10.4]) {
      column(x, 27.55, floor, eaves, 0.79, white);
      at(x, 0, 24.3, 0, () => pilaster(0, 0, floor, eaves, 1.4, white, { proud: 0.26 }));
    }
    skin(-10.9, 10.9, floor, eaves, [
      { u: 0, v: floor + 0.1, w: 2.9, h: 6.4, depth: 0.7, pane: oak, bars: [2, 5, cream, 0.12] },
      { u: 0, v: floor + 7.9, w: 2.7, h: 2.6, pane: glass, bars: [4, 3, white, 0.11] },
      ...[-4.2, 4.2].map((u) => ({ u, v: floor + 1.4, w: 2, h: 5, arch: 1, depth: 0.8, pane: cream })),
    ], white, { map: (u, y, d) => [u, y, 24.3 - d], reveal: cream });
    for (const s of [-1.75, 1.75]) box(s, floor + 3.4, 24.42, 0.46, 6.9, 0.4, white);
    box(0, floor + 7.05, 24.5, 4.6, 0.5, 0.8, white);
    box(0, eaves + 0.9, 26.3, 21.8, 1.6, 4, cream);
    // Side walls between the portico and the corner towers.
    for (const s of [-1, 1]) at(0, 0, 0, s * Math.PI / 2, () => {
      skin(s > 0 ? -24.3 : 11.4, s > 0 ? -11.4 : 24.3, floor, eaves, [], white, { map: (u, y, d) => [u, y, 10.9 - d] });
      const m = (x) => s > 0 ? -x : x;
      for (const x of [16.95, 20.7, 23.8]) pilaster(m(x), 10.9, floor, eaves, 1.3, white);
      box(m(18.8), floor + 3.9, 10.98, 2.5, 5.7, 0.3, white);
      box(m(18.8), floor + 3.9, 11.12, 1.9, 5.1, 0.1, glass);
      box(m(18.8), floor + 6.95, 11.15, 3, 0.36, 0.7, white);
      box(m(18.8), floor + 0.95, 11.1, 2.8, 0.3, 0.6, white);
      box(m(18.8), floor + 10, 10.98, 2.3, 2.1, 0.3, white);
      box(m(18.8), floor + 10, 11.12, 1.7, 1.5, 0.1, glass);
      box(m(22.25), floor + 9.9, 11, 1.7, 1.7, 0.22, cream);
      detail(() => {
        for (const u of [-0.48, 0, 0.48]) box(m(18.8) + u, floor + 3.9, 11.19, 0.09, 5.1, 0.08, white);
        for (let i = 1; i < 6; i++) box(m(18.8), floor + 1.35 + i * 0.85, 11.19, 1.9, 0.09, 0.08, white);
        for (const u of [-0.3, 0.3]) box(m(18.8) + u, floor + 10, 11.19, 0.08, 1.5, 0.08, white);
        box(m(18.8), floor + 10, 11.19, 1.7, 0.08, 0.08, white);
      });
    });
    pediment(11.95, attic, 3.75, 28.95, 7.2, white, sheet, cream);
    // The arm's attic and hipped copper roof run into the crossing.
    sweep([[-10.9, 24.2], [10.9, 24.2]], [[0, attic], [0, 37.2], [0.22, 37.3], [0.34, 37.55], [0.34, 37.72], [-0.3, 37.78]], white, false);
    for (const s of [-1, 1])
      sweep(s > 0 ? [[10.9, 24.2], [10.9, 11]] : [[-10.9, 11], [-10.9, 24.2]],
        [[0, attic], [0, 37.2], [0.22, 37.3], [0.34, 37.55], [0.34, 37.72], [-0.3, 37.78]], white, false);
    hip(11.15, 24.45, 17.5, 10.5, 37.72, 42.1);
    lunette();
    // Zinc apostles stand on the three corners of every pediment.
    for (const [i, x] of [-11.1, 0, 11.1].entries()) {
      const y = i === 1 ? 39.6 : 36;
      box(x, y - 0.1, 28.3, 1.5, 1.3, 1.5, white);
      box(x, y + 0.6, 28.3, 1.75, 0.18, 1.75, white);
      detail(() => {
        const figure = apostle[(side * 3 + i * 2 + (side >> 1)) % 3].clone().scale(1.85, 1.75, 1.85);
        figure.rotateY((1 - i) * -0.3 + (side % 2) * 0.15);
        add(figure, x, y + 0.68, 28.3, zinc);
        if ((side + i) % 3 === 0) kit.rod([x - 0.72, y + 0.7, 28.75], [x - 0.6, y + 4.7, 28.7], 0.05, zinc);
      });
    }
  });

  function hip(half, front, ridge, back, y, top) {
    const points = [], face = (...p) => {
      const g = new T.BufferGeometry().setFromPoints(p.map((q) => new T.Vector3(...q)));
      g.computeVertexNormals();
      points.push(g);
    };
    const L = [-half, y, front], R = [half, y, front], A = [0, top, ridge];
    face(L, R, A);
    for (const s of [-1, 1]) {
      const near = s < 0 ? L : R, far = [s * half, y, back], peak = [0, top, back];
      if (s > 0) { face(near, far, A); face(far, peak, A); }
      else { face(far, near, A); face(peak, far, A); }
    }
    for (const g of points) add(g, 0, 0, 0, sheet);
  }
  // Half-round dormer that lights the vault from above each arm.
  function lunette() {
    const r = 3.5, holes = [-2, -1, 0, 1, 2].map((i) => ({ u: i * 1.75, v: 41.1, w: 1.3, h: 1.35, arch: 0.35 }));
    skin(-Math.PI / 2 * r, Math.PI / 2 * r, 39, 42.9, holes, white, {
      map: (u, y, d) => [(r - d) * Math.sin(u / r), y, 13 + (r - d) * Math.cos(u / r)], depth: 0.25, pane: glass, cell: 1.2,
    });
    at(0, 0, 13, 0, () => {
      lathe(0, 0, [[r, 42.6], [r + 0.3, 42.85], [r + 0.3, 43]], white, 20, { arc: Math.PI, phase: -Math.PI / 2 });
      lathe(0, 0, [[r + 0.3, 43], [r * 0.8, 43.75], [r * 0.4, 44.2], [0.01, 44.35]], sheet, 20, { arc: Math.PI, phase: -Math.PI / 2 });
    });
  }

  // Crossing: the tall white block that carries the drum.
  const block = rectangle(-a, -a, a, a);
  sweep(block, [[0, attic], [0, 44.6], [0.14, 44.7], [0.14, 45.1], [0.4, 45.3], [0.5, 45.6], [0.5, 45.85], [0.05, 45.95], [0.05, 46.4], [-3.6, 46.45]], white);
  for (let side = 0; side < 4; side++) at(0, 0, 0, side * Math.PI / 2, () =>
    detail(() => { for (let i = -13; i <= 13; i++) box(i * 0.84, 45.22, a + 0.24, 0.3, 0.26, 0.26, white); }));

  // Four corner towers with open bell arches under small domes.
  for (const x of [-14.05, 14.1]) for (const z of [-14.15, 14.15]) at(x, 0, z, 0, () => {
    const r = 2.48, plan = rectangle(-r, -r, r, r);
    sweep(plan, [[0.3, 9], [0.3, 19.9], [0, floor]], ashlar);
    for (let side = 0; side < 4; side++) at(0, 0, 0, side * Math.PI / 2, () => {
      skin(-r, r, floor, 50, [
        { u: 0, v: 21.4, w: 1.7, h: 5.4, arch: 0.85, depth: 0.5, pane: glass, bars: [3, 7, white, 0.08] },
        { u: 0, v: 28.9, w: 1.5, h: 1.9, depth: 0.35, pane: glass, bars: [3, 3, white, 0.08] },
        { u: 0, v: 39.7, w: 2.5, h: 4.9, arch: 1.25, depth: 0.95, pane: [0x26312f] },
      ], white, { map: (u, y, d) => [u, y, r - d] });
      for (const s of [-1, 1]) {
        pilaster(s * 2.02, r, 38.6, 45, 0.6, white, { proud: 0.14, capital: false });
        box(s * 1.44, 40.75, r + 0.06, 0.2, 5.6, 0.2, white);
      }
      detail(() => {
        for (let i = 0; i < 9; i++) box(0, 40.4 + i * 0.4, r - 0.75, 2.4, 0.1, 0.34, bronze, 0.6);
        for (let i = -3; i <= 3; i++) lathe(i * 0.33, r - 0.1, [[0.06, 39.7], [0.1, 39.95], [0.05, 40.3]], white, 6);
        box(0, 40.38, r - 0.1, 2.5, 0.14, 0.24, white);
        for (const y of [47.2, 48.9]) box(0, y, r + 0.05, 3.2, 0.08, 0.1, cream);
      });
    });
    sweep(plan, [[0, 32.4], [0.18, 32.6], [0.18, 33.2], [0.45, 34.7], [0.6, 35], [0.6, 35.3], [0, 35.4]], white);
    sweep(plan, [[0, 38.1], [0.24, 38.2], [0.24, 38.5], [0, 38.6]], white);
    sweep(plan, [[0, 45], [0.14, 45.1], [0.14, 45.5], [0.42, 45.75], [0.52, 46.05], [0.52, 46.3], [0, 46.4]], white);
    sweep(plan, [[0, 49.3], [0.22, 49.5], [0.3, 49.8], [0.3, 50], [-2.4, 50.1]], white);
    dome(2.42, 50.05, 3.1, 24, 2);
  });

  function dome(r, y, h, sides, rows) {
    lathe(0, 0, [[r * 1.02, y], [r * 1.02, y + h * 0.05], [r * 1.09, y + h * 0.07], [r * 1.09, y + h * 0.1], [r, y + h * 0.11]], white, sides);
    const arc = Array.from({ length: 13 }, (_, i) => {
      const t = i / 12 * 1.46;
      return [r * Math.cos(t), y + h * 0.11 + h * 0.89 * Math.sin(t)];
    });
    lathe(0, 0, arc, shell, sides);
    // Gilded stars on the copper, clear of the standing seams.
    detail(() => {
      for (let row = 0; row < rows; row++) {
        const t = 0.24 + row * (rows > 3 ? 0.3 : 0.5), n = sides / (rows > 3 ? 3 : 4);
        for (let i = 0; i < n; i++) {
          const q = (i + (row % 2) / 2 + 0.25) * Math.PI * 2 / n, R = r * Math.cos(t) + 0.03;
          star(Math.sin(q) * R, y + h * 0.11 + h * 0.89 * Math.sin(t), Math.cos(q) * R, Math.atan(Math.tan(t) * r / h), q, r * (0.055 - row * 0.005), gold);
        }
      }
    });
    const peak = y + h, k = r * 0.12;
    lathe(0, 0, [[k * 1.8, peak - k * 0.5], [k * 1.9, peak], [k * 1.2, peak + k * 0.2], [k, peak + k * 2], [k * 1.35, peak + k * 2.2], [k * 0.5, peak + k * 3.2]], copper, 16);
    cross(0, peak + k * 3, 0, r * 0.5 + 0.5, gold);
  }

  // Drum: sixteen tall arched windows behind a ring of engaged columns.
  lathe(0, 0, [[9.6, 46.4], [9.6, 46.9], [9.3, 47], [9.3, 47.7], [9.05, 47.85], [8.5, 47.9]], white, 48);
  const R = 7.85, bay = Math.PI * 2 / 16 * R;
  skin(0, bay * 16, 47.8, 60, Array.from({ length: 16 }, (_, i) =>
    ({ u: (i + 0.5) * bay, v: 49.8, w: 1.66, h: 8, arch: 0.83, depth: 0.5, pane: glass, bars: [3, 9, white, 0.1] })), white, {
    map: (u, y, d) => [(R - d) * Math.sin(u / R), y, (R - d) * Math.cos(u / R)], cell: 1.6 });
  for (let i = 0; i < 16; i++) at(0, 0, 0, i * Math.PI / 8, () => {
    column(0, 8.36, 47.9, 60, 0.46, white, { sides: 12, half: true });
    at(0, 0, 0, Math.PI / 16, () => {
      box(0, 49.55, 8, 2.1, 0.26, 0.6, white);
      box(0, 48.7, 7.95, 1.7, 1, 0.3, cream);
      detail(() => box(0, 57.9, 7.95, 0.34, 0.5, 0.4, white));
    });
  });
  lathe(0, 0, [[8.5, 60], [8.85, 60], [8.85, 60.4], [8.95, 60.45], [8.95, 60.8], [8.7, 60.85], [8.7, 61.7], [9, 61.8], [9.1, 62.1], [9.55, 62.25],
    [9.7, 62.6], [9.7, 62.75], [8.9, 62.85], [8.9, 63.5], [8.4, 63.6]], white, 64);
  detail(() => {
    for (let i = 0; i < 72; i++) at(0, 0, 0, i * Math.PI / 36, () => box(0, 61.95, 9.18, 0.3, 0.24, 0.36, white));
  });
  dome(8.4, 63.4, 9.1, 48, 5);
  for (let side = 0; side < 4; side++) at(0, 0, 0, side * Math.PI / 2, () => {
    const ring = (r, d, z, mat) => add(new T.CylinderGeometry(r, r, d, 40).rotateX(Math.PI / 2), 0, 61.4, z, mat);
    ring(1.62, 0.5, 9, white);
    ring(1.45, 0.1, 9.28, gold);
    add(new T.CircleGeometry(1.34, 40), 0, 61.4, 9.35, enamel);
  });

  square(kit, surface);
}

// Terrace, great steps, guardhouse walls and the monument. The ground
// shader paves the square.
function square({ at, detail, box, lathe, add, sweep, prism, balustrade }, surface) {
  const terrace = [0xada59a, 6];
  box(0, landing - 5, 28.15, 66, 10, 23.7, terrace);
  function stairs(width, start, depth, count, top, bottom, kind) {
    const xyz = [], normals = [], uv = [], indices = [], rise = (top - bottom) / count;
    // UV.x holds the displacement that unfolds each tread up close.
    const edge = (z, y, displace, upward) => {
      for (let i = 0; i <= 8; i++) {
        xyz.push((i / 8 - 0.5) * width, y, z);
        normals.push(0, upward, 1 - upward);
        uv.push(displace, 0);
      }
    };
    for (let i = 0; i < count; i++) {
      const k = xyz.length / 3, z = start + i * depth, y = top - rise * i;
      edge(z, y, 0, 1);
      edge(z + depth, y - rise, rise, 1);
      edge(z + depth, y - rise, rise, 0);
      edge(z + depth, y - rise, 0, 0);
      for (const n of [k, k + 18]) for (let j = 0; j < 8; j++)
        indices.push(n + j, n + j + 9, n + j + 1, n + j + 1, n + j + 9, n + j + 10);
      for (const sign of [-1, 1]) {
        const o = xyz.length / 3, x = sign * width / 2;
        xyz.push(x, y, z, x, bottom - 1, z, x, y - rise, z + depth, x, bottom - 1, z + depth);
        uv.push(0, 1, 0, 1, rise, 1, 0, 1);
        for (let j = 0; j < 4; j++) normals.push(sign, 0, 0);
        if (sign > 0) indices.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
        else indices.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(indices);
    add(g, 0, 0, 0, [0xa39c93, kind]);
  }
  const foot = surface(0, 57) + 0.1;
  stairs(23.38, 28.79, 0.42, 16, floor, landing, 8);
  stairs(62.9, 40, 17 / 36, 36, landing, foot, 7);
  box(0, foot - 0.5, 56.81, 62.89, 1, 0.38, step);
  // The other three porticoes have shorter flights down to the yard.
  for (const side of [1, 2, 3]) at(0, 0, 0, side * Math.PI / 2, () => {
    const outline = [[28.6, floor - 5.4], [28.8 + 16 * 0.42, floor - 5.4]];
    for (let i = 15; i >= 0; i--) outline.push([28.8 + (i + 1) * 0.42, floor - 0.19 * (i + 1)], [28.8 + i * 0.42, floor - 0.19 * (i + 1)]);
    at(0, 0, 0, -Math.PI / 2, () => prism(outline, 23.4, step, 0, 0, 11.7));
  });
  for (const sign of [-1, 1]) {
    const x = sign * 43.62;
    box(x, 11.86, 47.16, 24.24, 10.1, 14.8, terrace);
    box(x, 13.41, 54.64, 24.29, 6.94, 0.37, [0xb3a99e, 2]);
    box(x, 16.91, 54.69, 24.44, 0.36, 0.78, white);
    balustrade(Math.min(sign * 31.6, sign * 55.7), 54.68, Math.max(sign * 31.6, sign * 55.7), 54.68, 17.05, 1.25, cream);
    add(new T.BoxGeometry(0.75, 0.55, Math.hypot(17, landing - foot), 1, 1, 8).rotateX(Math.atan2(landing - foot, 17)),
      sign * 31.6, (landing + foot) / 2 + 0.24, 48.5, ashlar);
  }
  monument({ at, detail, box, lathe, add, sweep }, surface(...standing));
}

// The round terrace below the emperor, see domain/senate-square.js. The bed has the same
// radius in the map. Heights are estimated from photographs. The lanterns on the four
// pillars are those of masts.js, and the pillars hide their posts.
const rise = 0.8, steps = 5;
function platform({ detail, box, lathe, add, at }, y, granite) {
  const { bed, wall, flights } = terrace, quarter = Math.PI / 2, top = y + rise, inner = 7, iron = [0x23292a], coping = [0xb9ab9b, 2], stone = [0xa08f80, 2];
  lathe(0, 0, [[inner, top], [bed, top]], [0x9c8069], 40);
  // Leaves within, a rim of white and lilac. The kinds of flowers change every year.
  const tones = [0xe4dfe2, 0xa68fb4, 0xd9d2cf, 0x8d7aa3], beds = 48;
  for (let i = 0; i < beds; i++)
    lathe(0, 0, [[bed, top], [bed - 0.08, top + 0.2], [bed - 0.75, top + 0.28]], [tones[i % 4]], 1, { phase: i * 2 * Math.PI / beds, arc: 2 * Math.PI / beds });
  lathe(0, 0, [[bed - 0.75, top + 0.28], [4.2, top + 0.34], [2.5, top + 0.36]], [0x55603a], 32);
  flights.forEach(({ half, radius: outer, tread }, side) => {
    const middle = side * quarter, { half: next } = flights[(side + 1) % 4], from = middle + half, arc = quarter - half - next;
    for (let i = 0; i < steps; i++) {
      const r = outer - i * tread, high = y + rise * (i + 1) / steps, last = i === steps - 1;
      lathe(0, 0, [[r, i ? high - rise / steps : y - 0.3], [r, high], [last ? inner : r - tread, high]], coping, 10, { phase: middle - half, arc: 2 * half });
      // The two ends of the step.
      for (const s of [-1, 1]) at(0, 0, 0, middle + s * half, () => {
        const deep = r - (last ? inner : r - tread), g = new T.PlaneGeometry(deep, high - y + 0.3).rotateY(s * quarter);
        add(g, 0, (high + y - 0.3) / 2, r - deep / 2, stone);
      });
    }
    // The wall between two flights, its pillar and the posts at its ends.
    lathe(0, 0, [[wall, y - 0.3], [wall, top - 0.16], [wall + 0.06, top - 0.16], [wall + 0.06, top], [inner, top]], stone, 12, { phase: from, arc });
    for (const a of [from + 0.035, from + arc - 0.035]) at(0, 0, 0, a, () => {
      box(0, y + 0.6, wall - 0.25, 0.5, 1.8, 0.5, coping);
      detail(() => box(0, y + 1.55, wall - 0.25, 0.6, 0.14, 0.6, coping));
    });
    detail(() => {
      const count = Math.round(arc * wall / 0.6), h = top + 0.5;
      lathe(0, 0, [[wall - 0.22, h], [wall - 0.22, h + 0.05], [wall - 0.28, h + 0.05], [wall - 0.28, h]], iron, 10, { phase: from, arc });
      for (let i = 1; i < count; i++) at(0, 0, 0, from + arc * i / count, () => box(0, top + 0.25, wall - 0.25, 0.04, 0.5, 0.04, iron));
    });
  });
  for (let i = 0; i < 4; i++) at(0, 0, 0, (i + 0.5) * quarter, () => {
    const pillar = (w, from, to, mat = granite) => box(0, (from + to) / 2, wall - 0.3, w, to - from, w, mat);
    pillar(0.95, y - 0.3, y + 1.35);
    pillar(0.72, y + 1.35, y + 1.6);
    pillar(0.5, y + 1.6, y + 6.1);
    detail(() => pillar(0.6, y + 6.1, y + 6.25));
  });
}

// The emperor in guards uniform above four allegorical groups.
function monument({ at, detail, box, lathe, add, sweep }, y) {
  const granite = [0x8d5f50, 2], dark = [0x7a5247, 2], metal = [0x3c5a50, 1];
  const plan = (r) => rectangle(-r, -r, r, r);
  at(standing[0], 0, standing[1], 0, () => {
    platform({ at, detail, box, lathe, add, sweep }, y, granite);
    sweep(plan(2.5), [[1.05, y + rise], [1.05, y + 1.05], [0.75, y + 1.1], [0.75, y + 1.3], [0.2, y + 1.42], [0.2, y + 1.6], [0, y + 1.7], [0, y + 1.95], [-0.9, y + 2]], granite);
    sweep(plan(1.45), [[0.25, y + 1.95], [0.25, y + 2.25], [0.05, y + 2.45], [0, y + 2.6], [0, y + 5.35], [0.12, y + 5.45], [0.3, y + 5.65], [0.3, y + 5.85], [0.05, y + 5.95], [0.05, y + 6.15], [-1.4, y + 6.2]], dark);
    const figure = robed({ raise: 0.5, beard: 0, cell: 0.08 });
    const calm = robed({ raise: 0, turn: 0.3, beard: 0, cell: 0.08 });
    for (let i = 0; i < 4; i++) at(0, 0, 0, i * Math.PI / 2, () => {
      box(0, y + 4.2, 1.5, 2, 1.7, 0.14, granite);
      detail(() => add((i % 2 ? calm : figure).clone().scale(1.35, 1.35, 1.35), 0, y + 2, 1.95, metal));
    });
    detail(() => add(lion().rotateY(0.6), 1.15, y + 2, 1.95, metal));
    detail(() => add(emperor(), 0, y + 6.18, 0, metal));
  });
}
function emperor() {
  return sculpt((x, y, z) => {
    let d = Math.min(limb(x, y, z, [-0.17, 0.12, 0.02], [-0.15, 1.5, 0], 0.13, 0.17), limb(x, y, z, [0.2, 0.12, 0.16], [0.14, 1.5, 0], 0.13, 0.17));
    d = melt(d, Math.min(slab(x, y, z, -0.17, 0.07, 0.1, 0.1, 0.08, 0.22, 0.05), slab(x, y, z, 0.2, 0.07, 0.24, 0.1, 0.08, 0.22, 0.05)), 0.06);
    const skirt = Math.max(Math.hypot(x / 1.1, z / 0.85) - 0.27 - 0.07 * Math.max(0, 1.75 - y), Math.abs(y - 1.62) - 0.36);
    d = melt(d, skirt, 0.08);
    d = melt(d, ball(x, y, z, 0, 2.2, 0, 0.36, 0.5, 0.25), 0.12);
    d = melt(d, limb(x, y, z, [-0.36, 2.5, 0], [0.36, 2.5, 0], 0.11), 0.1);
    for (const s of [-1, 1]) d = Math.min(d, slab(x, y, z, s * 0.43, 2.6, 0, 0.13, 0.035, 0.1, 0.02));
    d = melt(d, limb(x, y, z, [-0.42, 2.46, 0], [-0.62, 2.02, 0.12], 0.11, 0.09), 0.05);
    d = melt(d, limb(x, y, z, [-0.62, 2.02, 0.12], [-0.74, 2.0, 0.55], 0.09, 0.065), 0.05);
    d = melt(d, limb(x, y, z, [0.42, 2.46, 0], [0.52, 2.0, -0.02], 0.11, 0.09), 0.05);
    d = melt(d, limb(x, y, z, [0.52, 2.0, -0.02], [0.4, 1.66, 0.22], 0.09, 0.065), 0.05);
    d = Math.min(d, limb(x, y, z, [0.4, 1.7, 0.2], [0.55, 0.5, -0.25], 0.035));
    d = melt(d, limb(x, y, z, [0, 2.5, 0], [0, 2.8, 0.02], 0.1), 0.06);
    d = melt(d, ball(x, y, z, 0, 2.95, 0.03, 0.145, 0.19, 0.165), 0.04);
    d = melt(d, ball(x, y, z, 0, 2.9, 0.19, 0.028, 0.05, 0.04), 0.03);
    return melt(d, ball(x, y, z, 0, 2.82, 0.12, 0.13, 0.05, 0.07), 0.03);
  }, [-1, -0.05, -0.5], [0.8, 3.25, 0.75], 0.075);
}
export function lion() {
  return sculpt((x, y, z) => {
    let d = limb(x, y, z, [0, 0.62, -0.62], [0, 0.72, 0.35], 0.27, 0.29);
    for (const [a, c] of [[-0.17, 0.42], [0.17, 0.5], [-0.17, -0.6], [0.17, -0.66]])
      d = melt(d, limb(x, y, z, [a, 0.55, c - 0.05], [a, 0.07, c + 0.06], 0.13, 0.085), 0.1);
    const mane = ball(x, y, z, 0, 1, 0.45, 0.33, 0.4, 0.3) + 0.018 * Math.sin(Math.atan2(x, y - 1) * 14);
    d = melt(d, mane, 0.1);
    d = melt(d, ball(x, y, z, 0, 1.08, 0.66, 0.17, 0.2, 0.2), 0.05);
    d = melt(d, slab(x, y, z, 0, 0.99, 0.84, 0.09, 0.075, 0.12, 0.05), 0.05);
    return melt(d, limb(x, y, z, [0, 0.6, -0.85], [0.18, 0.2, -1.05], 0.05, 0.07), 0.05);
  }, [-0.5, -0.02, -1.25], [0.5, 1.5, 1.1], 0.075);
}

// The cathedral stands in white light, unlike the warm towers around it.
const lamp = (x, y, z, power, range) => [x, y, z, power, range, 1];
export function cathedralLamps(surface) {
  const lamps = [];
  // The four lanterns around the emperor, as warm as the light on the paving.
  for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const far = (terrace.wall - 0.3) * Math.SQRT1_2;
    lamps.push([standing[0] + x * far, surface(...standing) + 6.4, standing[1] + z * far, 1.6, 7, 0]);
  }
  const turned = (side, x, y, z, power, range) => {
    const s = Math.sin(side * Math.PI / 2), c = Math.cos(side * Math.PI / 2);
    lamps.push(lamp(x * c + z * s, y, z * c - x * s, power, range));
  };
  for (let side = 0; side < 4; side++) {
    for (const x of [-15, -5, 5, 15]) turned(side, x, 17.6, 41, 1.25, 17);
    for (const x of [-8.3, -4.2, 0, 4.2, 8.3]) turned(side, x, 20.4, 26.2, 0.75, 4.5);
    for (const x of [-7.5, 7.5]) turned(side, x, 38.6, 26, 0.9, 9);
    for (const x of [-19.5, 19.5]) turned(side, x, 38, 19.5, 1.1, 8);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i + 0.5) * Math.PI / 6;
    lamps.push(lamp(Math.sin(a) * 11, 46.9, Math.cos(a) * 11, 0.95, 9));
    if (i % 2) lamps.push(lamp(Math.sin(a) * 15.5, 55, Math.cos(a) * 15.5, 0.8, 12));
  }
  for (const x of [-9, 9]) lamps.push(lamp(x, 12, 97 + 7, 0.7, 8));
  return lamps;
}
