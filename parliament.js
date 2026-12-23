import { rectangle } from "./monument-kit.js";

// Parliament House: fourteen granite columns above a wide flight of steps.
// The front faces +x in survey axes; `front` turns it to face +z.
const granite = [0xbfa595, 2], smooth = [0xc9b2a4], deep = [0xa98f81, 2], glass = [0x4d565a, 3], bronze = [0x4b3f33, 1],
  steel = [0x3f3a34], step = [0xd2c8bc, 2];
const terrace = 20, top = 44.4;

export function parliamentModel(kit, surface) {
  const { at, detail, box, sweep, skin, column } = kit;
  const sash = [2, 3, steel, 0.09];
  const rows = [[21.4, 3], [25.9, 2.7], [30.1, 2.7], [34.3, 2.7], [38.6, 2.2]];
  const windows = (from, to, pitch) => {
    const n = Math.floor((to - from) / pitch), edge = (to - from - n * pitch) / 2, holes = [];
    for (let i = 0; i < n; i++) for (const [v, h] of rows)
      holes.push({ u: from + edge + (i + 0.5) * pitch, v, w: 1.45, h, depth: 0.45, pane: glass, bars: sash });
    return holes;
  };
  const wall = (yaw, from, to, out, pitch = 3.7) => at(0, 0, 0, yaw, () => {
    skin(from, to, 11, top, windows(from, to, pitch), granite, { map: (u, y, d) => [u, y, out - d], reveal: smooth });
    detail(() => { for (const { u, v, w } of windows(from, to, pitch)) box(u, v - 0.12, out + 0.08, w + 0.5, 0.22, 0.3, smooth); });
  });
  wall(0, -40, 13.6, 20.62);
  wall(Math.PI, -13.6, 40, 56.22);
  wall(-Math.PI / 2, -56.2, 20.6, 40.02);
  const crown = (y) => [[0, y - 1.6], [0.14, y - 1.5], [0.14, y - 0.9], [0.5, y - 0.7], [0.7, y - 0.35], [0.7, y], [0.1, y + 0.1], [0.1, y + 0.9], [-0.4, y + 0.95], [-0.4, y]];
  sweep(rectangle(-40, -56.2, 13.6, 20.6), crown(top), smooth);
  sweep(rectangle(-40, -56.2, 13.6, 20.6), [[0, 24.7], [0.16, 24.8], [0.16, 25.1], [0, 25.2]], smooth);

  at(0, 0, 0, Math.PI / 2, () => {
    const centre = 18.3, half = 31.1, front = 17.65, back = 13.2;
    for (const s of [-1, 1]) skin(centre + (s < 0 ? -38.5 : half), centre + (s < 0 ? -half : 37.9), 11, top, [
      ...rows.map(([v, h]) => ({ u: centre + s * 34.6, v, w: 1.45, h, depth: 0.45, pane: glass, bars: sash }))], granite, { map: (u, y, d) => [u, y, 13.6 - d], reveal: smooth });
    // End piers and the wall at the back of the portico.
    for (const s of [-1, 1]) {
      box(centre + s * 30, (terrace + 38.6) / 2, (front + back) / 2, 2.2, 38.6 - terrace, front - back, granite);
      box(centre + s * 30, 11 + 4.5, (front + back) / 2, 2.2, 9, front - back, granite);
    }
    const bays = [];
    for (let i = 0; i < 13; i++) {
      const u = centre + (i - 6) * 4.2;
      bays.push({ u, v: 20.15, w: 2.3, h: 4.6, depth: 0.6, pane: i > 2 && i < 10 ? bronze : glass, bars: [2, 4, i > 2 && i < 10 ? smooth : steel, 0.1] });
      for (const [v, h] of [[26.3, 3.6], [31.2, 3.2], [35.6, 2.2]]) bays.push({ u, v, w: 1.9, h, depth: 0.45, pane: glass, bars: [3, 4, steel, 0.08] });
    }
    skin(centre - 29, centre + 29, terrace, 38.6, bays, granite, { map: (u, y, d) => [u, y, back - d], reveal: smooth });
    box(centre, 19.5, 15.6, 58, 1, 4.9, step);
    box(centre, 38.9, 15.4, 60, 0.6, 4.4, smooth);
    for (let i = 0; i < 14; i++) column(centre + (i - 6.5) * 4.2, 16.35, terrace, 38.6, 1.02, smooth, { sides: 18 });
    // Entablature, attic storey and parapet across the projecting front.
    const plan = [[centre - half, 13.5], [centre - half, front], [centre + half, front], [centre + half, 13.5]];
    sweep(plan, [[-3.6, 38.6], [-0.1, 38.6], [-0.1, 39.4], [0.05, 39.45], [0.05, 40.2], [0.35, 40.4], [0.55, 40.8], [0.55, 41.1], [0, 41.2]], smooth, false);
    skin(centre - half, centre + half, 41.2, top + 0.6, Array.from({ length: 14 }, (_, i) =>
      ({ u: centre + (i - 6.5) * 4.2, v: 41.9, w: 1.5, h: 1.5, depth: 0.4, pane: glass, bars: [2, 2, steel, 0.08] })), granite, { map: (u, y, d) => [u, y, front - d], reveal: smooth });
    for (const s of [-1, 1]) at(centre + s * half, 0, 15.6, s * Math.PI / 2, () => skin(-2.1, 2.1, 41.2, top + 0.6, [], granite));
    sweep(plan, crown(top + 0.6), smooth, false);
    box(centre, top + 0.3, 15.4, half * 2 - 0.4, 0.4, 4.5, deep);
    detail(() => { for (let i = 0; i < 74; i++) box(centre + (i - 36.5) * 0.83, 40.35, front + 0.2, 0.34, 0.3, 0.34, smooth); });
    // Great steps between the two podium blocks.
    const drop = Math.max(6, terrace - surface(33.5, -centre)), n = Math.round(drop / 0.19), tread = 0.36;
    for (let i = 0; i < n; i++) box(centre, terrace - 0.19 * i - 0.6, front + tread * (i + 0.5), 59, 1.2, tread + 0.02, step);
    for (const s of [-1, 1]) {
      box(centre + s * 30.3, terrace - 4.6, front + n * tread * 0.36, 1.8, 9.6, n * tread * 0.72, granite);
      box(centre + s * 30.3, terrace + 0.35, front + n * tread * 0.36, 2.1, 0.4, n * tread * 0.74, smooth);
    }
    detail(() => {
      for (const u of [-14, 14]) for (const s of [-1, 1]) kit.rod([centre + u + s * 0.05, terrace + 0.9, front + 0.4], [centre + u + s * 0.05, terrace + 0.9 - n * 0.19, front + 0.4 + n * tread], 0.045, bronze);
    });
  });
}

export function parliamentLamps() {
  const lamps = [], turn = (u, y, z, p, r) => lamps.push([z, y, -u, p, r]);
  for (let i = 0; i < 13; i++) turn(18.3 + (i - 6) * 4.2, 20.4, 14.9, 0.95, 7);
  for (let i = 0; i < 8; i++) turn(18.3 + (i - 3.5) * 8.4, 15, 46, 1.3, 22);
  for (let i = 0; i < 6; i++) lamps.push([-36 + i * 9, 21, 28, 0.6, 12], [-36 + i * 9, 21, -64, 0.6, 12]);
  return lamps;
}
