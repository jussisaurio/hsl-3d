// Kamppi Chapel, 2012: a windowless bowl of curved spruce boards on the
// square, lit only from a ring of glass round its roof. Place and outline
// follow the city map; the height is general knowledge.
const spruce = [0xc99a63, 16], dark = [0x9a7043, 16], rim = [0xb98a55], glass = [0x5f6d74, 13], roof = [0xa9a7a0], stone = [0x9b968c, 2], door = [0x3c2f24], metal = [0x4b4f50];
const height = 11.5, a = 9.5, b = 6.3, turns = 72;
// The oval is fuller at its eastern end.
const oval = (t, k = 1) => { const c = Math.cos(t), s = Math.sin(t); return [(a * c) * k, b * s * (1 + 0.1 * c) * k]; };
// The wall leans outwards, then closes a little below the rim.
const swell = (v) => 0.8 + 0.235 * Math.sin(Math.min(1, v * 1.18) * Math.PI / 2) ** 1.25 - 0.035 * Math.max(0, v - 0.75) / 0.25;

export function kamppiChapelModel({ detail, box, sheet, at }, surface) {
  const y0 = surface(0, 0);
  const ring = (s, k) => { const [x, z] = oval(-s * Math.PI * 2, k); return [x, z]; };
  sheet((s, t) => { const [x, z] = ring(s, swell(t)); return [x, y0 - 0.4 + (height + 0.4) * t, z]; }, turns, 14, spruce);
  // Dark joints: every board course is a separate ring of bent wood.
  detail(() => { for (let i = 1; i < 26; i++) {
    const v = i / 26, y = y0 - 0.4 + (height + 0.4) * v, k = swell(v);
    sheet((s, t) => { const [x, z] = ring(s, k + 0.0016); return [x, y - 0.03 + 0.06 * t, z]; }, turns, 1, dark);
  } });
  const top = y0 + height;
  const flat = (k0, y1, k1, y2, mat) => sheet((s, t) => { const [x, z] = ring(s, k0 + (k1 - k0) * t); return [x, y1 + (y2 - y1) * t, z]; }, turns, 1, mat);
  flat(swell(1), top, 0.95, top + 0.05, rim);
  flat(0.95, top + 0.05, 0.94, top - 0.3, rim);
  flat(0.94, top - 0.3, 0.8, top - 0.25, glass);
  flat(0.8, top - 0.25, 0.79, top - 0.05, roof);
  flat(0.79, top - 0.05, 0.001, top + 0.05, roof);
  detail(() => { for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 2, [x, z] = oval(t, 0.87); at(x, 0, z, Math.atan2(x, z), () => box(0, top - 0.2, 0, 0.1, 0.12, 1.3, metal)); } });
  // The low entrance building stands beside the bowl.
  at(-1.2, 0, 18.6, -0.913, () => {
    box(0, y0 + 1.7, 0, 9.8, 3.6, 5.4, stone);
    box(0, y0 + 3.6, 0, 10.2, 0.24, 5.8, roof);
    box(1, y0 + 1.6, -2.74, 6.4, 2.5, 0.12, glass);
    box(-3.4, y0 + 1.5, -2.76, 1.1, 2.4, 0.14, door);
  });
}

export function kamppiChapelLamps(surface = () => 5) {
  const lamps = [];
  for (let i = 0; i < 8; i++) { const [x, z] = oval(i / 8 * Math.PI * 2, 1.55); lamps.push([x, surface(x, z) + 1.4, z, 1.1, 10]); }
  return lamps;
}
