// Kiasma, the museum of contemporary art: a metal-clad body that bends and
// narrows from north to south, wrapped round a straight one, with a glazed
// atrium where they part. +z is the entrance end. Every station below was
// read from the survey: the high western edge and the low eastern one.
const zinc = [0xaebbbd, 14], brushed = [0xaebbbd, 0], plaster = [0xd3d2cb], glass = [0x6d7a80, 13], frame = [0x6f7577], stone = [0xa9a49b, 2], dark = [0x3c4245], band = [0xc3c8c6, 1];
const ground = 3.2, flat = 22.2;
const high = [[-38, -48, 29], [-27, -37, 29.1], [-17, -26, 28.9], [-12.4, -17, 28.5], [-8, -9.5, 28.1], [-4, 0, 27.8], [0.8, 12, 27.6], [5, 27, 27.4], [9.3, 44.6, 27.3]];
const low = [[-20, -68, 18.6], [-10, -53, 18.3], [-1, -40, 18], [5, -28, 18.1], [9, -14, 19.7], [11, 0, 21.8], [12.4, 13, 23.5], [13.3, 28, 24.7], [14.4, 44.2, 25.5]];
function curve(points, s) {
  const x = Math.min(0.9999, s) * (points.length - 1), i = Math.floor(x), t = x - i, at = (k) => points[Math.max(0, Math.min(points.length - 1, k))];
  return at(i).map((b, k) => {
    const a = at(i - 1)[k], c = at(i + 1)[k], d = at(i + 2)[k];
    return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
  });
}
// t climbs from the eastern gutter to the western ridge.
function hull(s, t, lift = 0) {
  const [x, z, h] = curve(high, s), [u, w, l] = curve(low, s), k = 1 - t, c = Math.sin(t * Math.PI / 2), r = 1 - Math.cos(t * Math.PI / 2);
  const f = t < 1e-9 ? 0 : r, n = Math.hypot(u - x, w - z);
  return [u + (x - u) * f + (u - x) / n * lift * k, l + (h - l) * (0.92 * c + 0.08 * t) + lift, w + (z - w) * f + (w - z) / n * lift * k];
}

export function kiasmaModel({ at, detail, box, skin, sheet, rod }, surface) {
  const base = Math.min(ground, surface(0, 30), surface(-20, -40), surface(10, -10)) - 0.6;
  // A straight face from one plan point to the next, walked anticlockwise.
  const wall = (ax, az, bx, bz, draw) => at(ax, 0, az, Math.atan2(az - bz, bx - ax), () => draw(Math.hypot(bx - ax, bz - az)));
  sheet((s, t) => hull(1 - s, t), 72, 12, brushed);
  sheet((s, t) => { const [x, z, h] = curve(low, 1 - s); return [x, base + (h - base) * t, z]; }, 72, 5, zinc);
  sheet((s, t) => { const [x, z, h] = curve(high, s); return [x, base + (h - base) * t, z]; }, 72, 6, zinc);
  for (const end of [0, 1]) sheet((s, t) => {
    const [x, y, z] = hull(end, end ? 1 - s : s);
    return [x, base + (y - base) * t, z];
  }, 12, 5, zinc);
  // Slots of daylight cut into the shoulder, each turned a little.
  for (let i = 0; i < 9; i++) for (const row of [0, 1]) {
    const s0 = 0.16 + i * 0.083 + row * 0.02, w = 0.03 - row * 0.012, t0 = row ? 0.3 : 0.52 - i * 0.006, h = row ? 0.1 : 0.15;
    if (row && i % 3 === 2) continue;
    const patch = (grow, lift) => (s, t) => hull(s0 - (s - 0.5) * (w + grow * 0.006) + (t - 0.5) * 0.012, t0 + (t - 0.5) * (h + grow * 0.02), lift);
    sheet(patch(1, 0.08), 3, 3, dark);
    sheet(patch(0, 0.14), 3, 3, glass);
  }
  // The straight body by the avenue.
  const pane = (u, v, w, h, across = 3, down = 2) => ({ u, v, w, h, depth: 0.35, pane: glass, bars: [across, down, frame, 0.08] });
  wall(-18.1, -24.1, -12.3, 49.4, (l) => skin(0, l, base, flat, [
    pane(18, 5, 3.2, 1.6), pane(26, 13.4, 1.6, 4.2, 1, 3), pane(34, 16.6, 6, 2.2), pane(56.4, 3.6, 31, 10.4, 15, 4), pane(47, 17, 3, 2.6, 2), pane(66, 16.4, 2.2, 3.6, 1),
  ], plaster, { reveal: band }));
  wall(-12.3, 49.4, 0.9, 48.3, (l) => skin(0, l, base, flat, [pane(l / 2, 4, l - 1.6, 15.4, 7, 6)], plaster, { reveal: band }));
  wall(0.9, 48.3, 0.6, 45.3, (l) => skin(0, l, base, flat, [], plaster));
  wall(-14, -21, -18.1, -24.1, (l) => skin(0, l, base, flat, [], plaster));
  sheet((s, t) => [-17.6 + 5.8 * s + (13 - 0.4 * s) * t, flat - 0.25, -23.6 + 72.4 * s + 0.4 * t], 14, 3, [0xb9b7b0]);
  for (const [ax, az, bx, bz] of [[-18.1, -24.1, -12.3, 49.4], [-12.3, 49.4, 0.9, 48.3]]) wall(ax, az, bx, bz, (l) => box(l / 2, flat + 0.05, -0.15, l + 0.3, 0.5, 0.5, band));
  // Glass over the atrium, from the flat roof up to the curved wall.
  sheet((s, t) => { const [x, z] = curve(high, 0.44 + 0.555 * s), a = -5.6 + 6.2 * s; return [x + (a - x) * (1 - t), flat - 0.1 + 3 * t, z]; }, 24, 2, glass);
  wall(0.6, 45.3, 9.6, 44.7, (l) => skin(0, l, base, 23.4, [pane(l / 2, 3.4, l - 0.5, 19.4, 5, 8)], band, { reveal: dark }));
  // Entrance canopy, forecourt and the long wall beside the ramp.
  box(6.6, 7.1, 47.6, 9.4, 0.35, 6.4, band);
  for (const x of [2.6, 10.8]) rod([x, base, 50.2], [x, 7, 50.2], 0.14, frame, 8);
  box(5, ground - 0.35, 53, 16, 0.5, 11, stone);
  detail(() => {
    // Folded joints along the ridge and gutter, rails on the flat roof.
    for (let i = 0; i < 44; i++) {
      const [x, z, h] = curve(high, i / 44), [u, w, l] = curve(high, (i + 1) / 44), [a, b, c] = curve(low, i / 44), [d, e, f] = curve(low, (i + 1) / 44);
      rod([x, h, z], [u, l, w], 0.12, band, 5);
      rod([a, c, b], [d, f, e], 0.09, band, 5);
    }
    for (let i = 0; i < 24; i++) {
      const x = -17.4 + i * 0.242, z = -20 + i * 2.9;
      rod([x, flat, z], [x, flat + 1, z], 0.03, frame, 4);
      rod([x, flat + 1, z], [x + 0.242, flat + 1, z + 2.9], 0.03, frame, 4);
    }
  });
}

export function kiasmaLamps() {
  const lamps = [];
  for (let i = 0; i < 9; i++) {
    const [x, z] = curve(low, i / 8.4 + 0.02);
    lamps.push([x + 6, 3.6, z - 1, 1, 14]);
  }
  for (let i = 0; i < 6; i++) lamps.push([-23 + i * 1.1, 3.6, -14 + i * 12, 0.8, 11]);
  lamps.push([4, 3.6, 57, 1.1, 14], [6.6, 6.6, 47.6, 0.6, 6], [-26, 3.6, -20, 0.8, 14]);
  return lamps;
}
