import * as T from "three";
import { rectangle } from "./monument-kit.js";

// The station's clock tower: four granite piers, a recessed shaft and an
// octagonal copper lantern that carries the dials. Survey heights, N2000.
const granite = [0xa68f84, 2], pale = [0xb49f94, 2], deep = [0x8b766d, 2], slit = [0x4d565a, 3],
  patina = [0x7da394, 1], fold = [0x5f8578, 1], trim = [0x93b8aa, 1], dark = [0x24332f], dial = [0x5c9482, 10];

export function clockTowerModel(kit) {
  const { at, detail, box, lathe, sweep, add } = kit;
  box(0, 17.5, 0, 6.2, 34, 6.7, granite);
  for (const x of [-1, 1]) for (const z of [-1, 1]) at(x * 2.625, 0, z * 2.875, 0, () => {
    const h = 1.325, plan = rectangle(-h, -h, h, h);
    sweep(plan, [[0.16, 1], [0.16, 4.7], [0.08, 4.85], [0, 5.1], [0, 40.2], [0.05, 40.25], [0.05, 40.6], [-0.3, 40.7]], granite);
    // Copper hood with nested panels and a soft cushion top.
    sweep(plan, [[-0.1, 40.55], [0.14, 40.6], [0.14, 40.8], [0.06, 40.9], [0.06, 43.25], [0.16, 43.35], [0.16, 43.5], [0, 43.55]], patina);
    lathe(0, 0, [[1.4, 43.5], [1.36, 43.85], [1.2, 44.2], [0.85, 44.42], [0.01, 44.5]].map(([r, y]) => [r * Math.SQRT2, y]), patina, 4, { flat: true, phase: Math.PI / 4 });
    for (const yaw of [x > 0 ? Math.PI / 2 : -Math.PI / 2, z > 0 ? 0 : Math.PI]) at(0, 0, 0, yaw, () => {
      for (const [i, w] of [0.92, 0.66, 0.4].entries()) box(0, 42.05, h + 0.05 + i * 0.045, w * 1.8, w * 2.2, 0.09, i % 2 ? trim : fold);
      box(0, 42.05, h + 0.2, 0.42, 0.62, 0.05, dark);
      detail(() => {
        // Stepped arrises catch the light along the full height.
        for (const s of [-1, 1]) {
          box(s * (h - 0.13), 22.6, h + 0.035, 0.16, 35, 0.09, pale);
          box(s * (h - 0.34), 22.6, h + 0.015, 0.1, 35, 0.05, deep);
        }
      });
    });
  });
  for (let side = 0; side < 4; side++) at(0, 0, 0, side * Math.PI / 2, () => {
    const z = side % 2 ? 3.1 : 3.35;
    for (const s of [-1, 1]) {
      box(s * 0.62, 20.5, z + 0.12, 0.36, 25.6, 0.42, pale);
      box(s * 1.06, 19, z + 0.05, 0.2, 29, 0.24, deep);
    }
    box(0, 19.6, z + 0.02, 0.62, 23, 0.08, slit);
    detail(() => {
      for (let i = 0; i < 9; i++) box(0, 9.4 + i * 2.55, z + 0.08, 0.86, 0.3, 0.16, granite);
      for (let i = -2; i <= 2; i++) box(i * 0.4, 33.6, z + 0.06, 0.16, 1.7, 0.2, deep);
    });
    // Folded copper apron between the piers.
    box(0, 39, z - 0.1, 2.6, 9, 0.7, patina);
    box(0, 34.62, z + 0.1, 2.62, 0.24, 0.5, trim);
    for (const s of [-1, 1]) {
      box(s * 1.13, 39, z + 0.3, 0.2, 8.9, 0.16, trim);
      box(s * 0.7, 40.4, z + 0.28, 0.12, 6, 0.12, fold);
      box(s * 0.3, 36.15, z + 0.27, 0.34, 1.3, 0.1, dark);
    }
    detail(() => {
      box(0, 36.15, z + 0.31, 0.08, 1.6, 0.12, trim);
      for (const y of [35.4, 36.15, 36.9]) box(0, y, z + 0.31, 1.05, 0.09, 0.12, trim);
      for (const i of [-1, 0, 1]) box(i * 0.32, 40.6, z + 0.27, 0.09, 5.4, 0.1, trim);
    });
    // Clock case standing proud of the lantern.
    const f = 2.86;
    box(0, 45.05, f - 0.35, 2.72, 3.4, 0.8, patina);
    box(0, 46.95, f - 0.33, 2.3, 0.5, 0.7, patina);
    box(0, 47.3, f - 0.36, 1.6, 0.3, 0.6, fold);
    for (const s of [-1, 1]) box(s * 1.42, 45.05, f - 0.02, 0.14, 3.7, 0.2, trim);
    box(0, 43.4, f - 0.02, 2.95, 0.16, 0.24, trim);
    box(0, 46.72, f - 0.02, 2.95, 0.12, 0.24, trim);
    const disc = (r, d, out, mat) => add(new T.CylinderGeometry(r, r, d, 40).rotateX(Math.PI / 2), 0, 45.05, f + out, mat);
    disc(1.4, 0.16, 0.06, trim);
    disc(1.33, 0.06, 0.13, fold);
    add(new T.CircleGeometry(1.3, 40), 0, 45.05, f + 0.17, dial);
  });
  const apothem = 1 / Math.cos(Math.PI / 8);
  const rows = [[2.58, 40], [2.58, 47.1], [2.68, 47.15], [2.68, 47.35], [2.54, 47.4], [2.48, 48.4], [2.3, 49.4], [1.98, 50.3], [1.5, 51.1], [0.92, 51.7], [0.3, 52], [0.01, 52.05]];
  lathe(0, 0, rows.map(([r, y]) => [r * apothem, y]), patina, 8, { flat: true, phase: Math.PI / 8 });
  detail(() => {
    for (let i = 0; i < 8; i++) at(0, 0, 0, (i + 0.5) * Math.PI / 4, () => {
      for (let k = 4; k < rows.length - 2; k++) {
        const [r, y] = rows[k], [q, t] = rows[k + 1];
        kit.rod([0, y, r * apothem], [0, t, q * apothem], 0.075, trim, 5);
      }
      kit.rod([0, 43, 2.6 * apothem], [0, 47.1, 2.6 * apothem], 0.09, trim, 5);
    });
    for (let i = 0; i < 4; i++) at(0, 0, 0, (i + 0.5) * Math.PI / 2, () => {
      box(0, 45.6, 2.56, 0.9, 2, 0.12, dark);
      for (const s of [-1, 1]) for (const [w, d] of [[0.52, 0.1], [0.72, 0.06]]) box(s * w, 45.3, 2.56, 0.1, 3.4, d * 2, trim);
      for (let j = 0; j < 5; j++) box(0, 44.9 + j * 0.36, 2.62, 0.9, 0.07, 0.1, fold);
      box(0, 50.2, 2, 0.42, 0.6, 0.1, dark, -0.5);
    });
    for (const [r, y] of [[2.42, 48.75], [2.14, 49.85], [1.75, 50.72]])
      lathe(0, 0, [[r * apothem, y - 0.05], [(r + 0.06) * apothem, y], [r * apothem, y + 0.05]], fold, 8, { flat: true, phase: Math.PI / 8 });
  });
}

export function clockTowerLamps() {
  const lamps = [];
  for (let i = 0; i < 4; i++) {
    const s = Math.sin(i * Math.PI / 2), c = Math.cos(i * Math.PI / 2);
    lamps.push([s * 13, 21, c * 13, 0.9, 13], [s * 5.6, 35, c * 5.6, 0.75, 7]);
    const q = (i + 0.5) * Math.PI / 2;
    lamps.push([Math.sin(q) * 7.4, 41, Math.cos(q) * 7.4, 0.8, 7], [s * 7.5, 43, c * 7.5, 1.1, 7]);
  }
  return lamps;
}
