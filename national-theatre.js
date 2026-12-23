import { massing, turned, bays } from "./massing.js";

// Finnish National Theatre, 1902: a granite castle front on the square with
// red tiles, a copper roofed auditorium and the hipped stage tower. Plan,
// eaves and ridges follow the survey; the carving is simplified.
const granite = [0xa0a2a2, 2], rough = [0x898b8c, 2], smooth = [0xb6b6b1], plaster = [0xe3ddcd], stucco = [0xd2cbb9], tile = [0x9a4a31, 14], copper = [0x7fa38f, 14], trim = [0x6f9684, 1],
  glass = [0x4d565a, 3], oak = [0x3a2a1e], bar = [0xe4dfd2], gravel = [0x7f8481];
const foot = 1, rect = (x0, z0, x1, z1) => turned([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);
const sash = [2, 3, bar, 0.08];

export function nationalTheatreModel(kit) {
  const { at, detail, box, lathe, sweep, prism, skin, rod } = kit, { side, walls, cap, pitched, face } = massing(kit);
  const cornice = (plan, y, mat = smooth) => sweep(plan, [[0, y - 0.7], [0.15, y - 0.6], [0.2, y - 0.3], [0.45, y - 0.1], [0.45, y + 0.08], [-0.4, y + 0.12]], mat);
  // Cream side walls: three storeys behind the stage and the foyers.
  const quiet = (l) => l > 5 ? bays(l, 3.3, [[3, 2.4, 1.1], [7.6, 2.5], [12.2, 2.3], [15.6, 1.4]].filter(([v, h]) => v + h < 17.4), { w: 1.25, from: 0.8, to: l - 0.8, depth: 0.35, pane: glass, bars: [1, 3, bar, 0.09] }) : [];
  const bare = (l) => quiet(l).filter(({ v }) => v < 15).map((hole) => ({ ...hole, bars: undefined }));
  const block = (x0, z0, x1, z1, top, mat = plaster, holes = quiet) => {
    const plan = rect(x0, z0, x1, z1);
    walls(plan, foot, top, mat, holes, { reveal: stucco });
    sweep(plan, [[0.2, foot], [0.2, 2.4], [0, 2.6]], rough);
    cornice(plan, top, mat === plaster ? stucco : smooth);
    return plan;
  };
  // Back of the house and the fly tower.
  cap(block(-8.6, -57.5, 15.4, -32, 21.7, plaster, bare), 21.6, gravel);
  // The modern small stage closes the block to the north.
  cap(block(-16.4, -77.2, 21.4, -57.5, 22, stucco, bare), 21.9, gravel);
  box(12, 23, -69, 6, 2.2, 9, stucco);
  const fly = rect(-8.6, -32.3, 15.6, -15.4);
  walls(fly, 18, 30.6, plaster, (l) => bays(l, 2.9, [[27.2, 1.6, 0.6]], { w: 1.1, from: 1, to: l - 1, depth: 0.3, pane: glass }), { reveal: stucco });
  sweep(fly, [[0, 26.4], [0.2, 26.5], [0.2, 26.8], [0, 26.9]], stucco);
  cornice(fly, 30.7, stucco);
  // Hipped copper, cut off flat below a small lantern.
  at(3.5, 0, -23.85, 0, () => {
    const [w, d, u, v] = [12.6, 8.95, 3.6, 2.5];
    for (const s of [-1, 1]) {
      face([[-s * w, 30.7, s * d], [s * w, 30.7, s * d], [s * u, 38.6, s * v], [-s * u, 38.6, s * v]], copper);
      face([[s * w, 30.7, s * d], [s * w, 30.7, -s * d], [s * u, 38.6, -s * v], [s * u, 38.6, s * v]], copper);
    }
    box(0, 39.1, 0, u * 2, 1.2, v * 2, trim);
    box(0, 39.75, 0, u * 2 + 0.5, 0.2, v * 2 + 0.5, copper);
    detail(() => { for (const s of [-1, 1]) for (const t of [-1, 1]) rod([s * w, 30.8, t * d], [s * u, 38.65, t * v], 0.12, trim, 5); });
  });
  // Side wings along the stage, with a cross gable on each street.
  for (const [x0, x1, s] of [[-16.8, -8.6, -1], [15.6, 21.6, 1]]) {
    const plan = block(x0, -43, x1, -15.4, 18.3);
    face(s < 0 ? [[x0 - 0.4, 18.3, -43], [x0 - 0.4, 18.3, -15.2], [x1, 22, -15.2], [x1, 22, -43]] : [[x1 + 0.4, 18.3, -15.2], [x1 + 0.4, 18.3, -43], [x0, 21, -43], [x0, 21, -15.2]], copper);
    side(...(s < 0 ? [plan.find(([x, z]) => x < -16 && z < -40), plan.find(([x, z]) => x < -16 && z > -20)] : [[x1, -15.4], [x1, -43]]), (l) => {
      const c = s < 0 ? 20 : 7.6;
      prism([[-4.4, 0], [4.4, 0], [0, 5.6]], 6, plaster, c, 18.2, 0.35);
      for (const t of [-1, 1]) box(c + t * 2.25, 21.25, -2.6, 7.3, 0.22, 6.6, copper, 0, -t * 0.905);
      for (const u of [-1.1, 0, 1.1]) box(c + u, 20.1, 0.38, 0.7, 2.2 - Math.abs(u) * 0.5, 0.1, glass);
      if (l > 0) detail(() => box(c, 18.4, 0.42, 9.2, 0.3, 0.4, stucco));
    });
  }
  // Auditorium and foyers under one low copper roof.
  block(-13.4, -15.4, 18.2, 7, 17.6);
  const ridge = 2.2;
  for (const [x0, x1, y0, y1] of [[-13.9, ridge, 17.5, 24.1], [18.7, ridge, 17.5, 24.1]]) for (let i = 0; i < 3; i++) {
    const [a, b] = [-15.4 + i * 7.6, -7.8 + i * 7.6];
    face(x0 < x1 ? [[x0, y0, a], [x0, y0, b], [x1, y1, b], [x1, y1, a]] : [[x0, y0, b], [x0, y0, a], [x1, y1, a], [x1, y1, b]], copper);
  }
  box(ridge, 24.9, -3, 2.6, 2.6, 2.6, trim);
  detail(() => { for (const x of [-8, 11]) for (const z of [-10, -3, 3]) box(x, 20.6, z, 1.4, 1.2, 1.8, trim); });

  // The castle front. Rock-faced below, smoother above.
  const front = rect(-17.2, 7, 21.4, 19.4), sill = 21.7;
  walls(front, 8.2, sill, granite, (l, i) => {
    const [, z] = front[i], [, w] = front[(i + 1) % front.length];
    if (z > 19 && w > 19) return null;
    return l < 15 ? bays(l, 3.4, [[10.2, 3.6, 0.8], [16.6, 2.4]], { w: 1.5, from: 1, to: l - 1, depth: 0.5, pane: glass, bars: sash }) : [];
  }, { reveal: smooth });
  walls(front, foot, 8.2, rough, (l, i) => {
    const [, z] = front[i], [, w] = front[(i + 1) % front.length];
    return z > 19 && w > 19 ? null : l < 15 ? bays(l, 3.4, [[3, 3, 0.9]], { w: 1.8, from: 1, to: l - 1, depth: 0.6, pane: glass, bars: sash }) : [];
  }, { reveal: smooth });
  cornice(front, sill);
  pitched(-17.2, 7, 21.4, 19.4, sill, 26.5, tile, { hip: 4, turn: false });
  at(2.1, 0, 19.4, 0, () => {
    const face0 = { map: (u, y, d) => [u, y, 0.06 - d], reveal: smooth };
    // Three round portals carry a balcony; tall arched foyer windows above.
    skin(-11.2, 11.2, foot, 8.2, [-5.6, 0, 5.6].map((u) => ({ u, v: 1.4, w: 3.5, h: 5.2, arch: 1.75, depth: 1.5, pane: oak, bars: [4, 3, smooth, 0.12] })), rough, face0);
    skin(-11.2, 11.2, 8.2, sill, [...[-7.5, -2.5, 2.5, 7.5].map((u) => ({ u, v: 9.6, w: 3.3, h: 6, arch: 1.65, depth: 0.9, pane: glass, bars: [4, 6, bar, 0.09] })),
      ...[-8.4, -6.6, -3.4, -1.6, 1.6, 3.4, 6.6, 8.4].map((u) => ({ u, v: 17.5, w: 1.1, h: 2.5, arch: 0.55, depth: 0.5, pane: glass, bars: sash }))], granite, face0);
    for (const u of [-10, -5, 0, 5, 10]) {
      lathe(u, 0.3, [[0.55, 8.9], [0.42, 9.3], [0.4, 13.8], [0.62, 14.4], [0.62, 14.8]], smooth, 12);
      box(u, 18.2, 0.22, 0.9, 6.6, 0.45, granite);
    }
    detail(() => {
      for (const u of [-7.5, -2.5, 2.5, 7.5]) for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; box(u + Math.cos(a) * 1.95, 13.95 + Math.sin(a) * 1.95, 0.2, 0.5, 0.52, 0.32, smooth, 0, a); }
      for (const u of [-5.6, 0, 5.6]) for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; box(u + Math.cos(a) * 2.1, 4.85 + Math.sin(a) * 2.1, 0.24, 0.6, 0.62, 0.4, granite, 0, a); }
    });
    box(0, 8.3, 1.3, 21.4, 0.5, 2.8, smooth);
    for (const u of [-8.4, -2.8, 2.8, 8.4]) box(u, 7.6, 1.1, 0.8, 1.1, 2, granite);
    detail(() => { box(0, 9.55, 2.5, 21.2, 0.16, 0.3, smooth); for (let i = 0; i <= 30; i++) box(-10.5 + i * 0.7, 9, 2.5, 0.16, 1, 0.16, smooth); });
    // Broad central gable with a relief field and its red roof behind.
    prism([[-8, 0], [8, 0], [0, 6.3]], 1, granite, 0, sill, 0.35);
    for (const s of [-1, 1]) box(s * 4.05, sill + 3.42, -0.1, 10.6, 0.42, 1.6, smooth, 0, -s * Math.atan2(6.3, 8));
    for (const s of [-1, 1]) face(s < 0 ? [[-8, sill, -6], [-8, sill, -0.6], [0, sill + 6.2, -0.6], [0, sill + 6.2, -6]] : [[8, sill, -0.6], [8, sill, -6], [0, sill + 6.2, -6], [0, sill + 6.2, -0.6]], tile);
    for (const u of [-2.4, 0, 2.4]) box(u, sill + 1.7 - Math.abs(u) * 0.15, 0.4, 1.2, 2.3 - Math.abs(u) * 0.2, 0.1, glass);
    detail(() => { for (const u of [-1.2, 1.2, -3.4, 3.4]) box(u, sill + 1.7, 0.46, 0.34, 2.4, 0.3, smooth); box(0, sill + 0.4, 0.46, 9, 0.3, 0.32, smooth); });
  });
  // Corner towers: the western one taller, under a pointed tile roof.
  for (const [x, top, tip] of [[-12.6, 26.6, 34.4], [16.8, 25.6, 30.4]]) at(x, 0, 20.4, 0, () => {
    const h = 3.7, plan = rect(-h, -h, h, h);
    walls(plan, foot, 8.2, rough, (l) => [{ u: l / 2, v: 3, w: 1.9, h: 3.2, arch: 0.95, depth: 0.7, pane: glass, bars: sash }], { reveal: smooth });
    walls(plan, 8.2, top - 4.3, granite, (l) => [-1.4, 1.4].flatMap((u) => [{ u: l / 2 + u, v: 10, w: 1.4, h: 4.4, arch: 0.7, depth: 0.6, pane: glass, bars: sash }, { u: l / 2 + u, v: 16.4, w: 1.1, h: 2.6, depth: 0.5, pane: glass, bars: sash }]), { reveal: smooth });
    sweep(plan, [[0, 8], [0.3, 8.2], [0.3, 8.6], [0, 8.8]], smooth);
    // Open gallery of small arches under the roof.
    walls(plan, top - 4.3, top, granite, (l) => bays(l, 1.7, [[top - 3.5, 2.5, 0.5]], { w: 1, from: 0.4, to: l - 0.4, depth: 0.8, pane: [0x2a2724] }), { reveal: smooth });
    sweep(plan, [[0, top - 4.5], [0.35, top - 4.3], [0.35, top - 4], [0, top - 3.9]], smooth);
    cornice(plan, top);
    lathe(0, 0, [[(h + 0.5) * Math.SQRT2, top], [h * 0.95, top + (tip - top) * 0.34], [0.06, tip]], tile, 4, { flat: true, phase: Math.PI / 4 });
    rod([0, tip - 0.1, 0], [0, tip + 1.8, 0], 0.06, trim, 5);
    for (const a of [-1, 1]) for (const b of [-1, 1]) lathe(a * (h - 0.1), b * (h - 0.1), [[0.5, top - 5], [0.72, top - 4], [0.72, top + 0.9], [0.05, top + 2.4]], smooth, 8, { flat: true });
  });
  for (let i = 0; i < 5; i++) box(2.1, 1.75 - i * 0.16, 21 + i * 0.4, 19 + i * 0.6, 0.3, 1.6, smooth);
}

export function nationalTheatreLamps() {
  const lamps = [];
  for (let i = 0; i < 6; i++) lamps.push([-14 + i * 6.4, 3, 35, 0.65, 15]);
  for (const x of [-4, 2, 8]) lamps.push([x, 9.4, 25, 0.35, 8]);
  for (const x of [-10, 3.5, 17]) lamps.push([x, 22, -8, 0.9, 9]);
  for (const s of [-24, 29]) for (const z of [-40, -26, -10, 10]) lamps.push([s, 4, z, 0.6, 11]);
  return lamps;
}
