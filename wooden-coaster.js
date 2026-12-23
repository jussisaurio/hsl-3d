import * as T from "three";

// The wooden roller coaster of 1951 at Linnanmäki. Its loops are traced from
// the aerial photo; the heights of hills and valleys are illustrative, with
// the first drop at about 24 m. Points are [x, height, z].
const timber = [0xd9d3c4, 16], brace = [0xc4bcaa], deck = [0x8a7f70, 16], rail = [0x6e4a3a, 1], train = [0xa8332b, 1], seat = [0x2b2d30], cabin = [0xe6dfcb], roof = [0x9c3d2f, 14];
const loop = [[23.5, 2, 12], [5.3, 7, 11.4], [-11.9, 14, 11.1], [-30, 21, 10.1], [-44.1, 24, 9.1], [-51.7, 23.5, 3.2], [-51.7, 23, -6.5], [-44.9, 21, -11.4], [-32.4, 13, -10.1], [-19.1, 5, -9.2], [-3.5, 9, -8.1],
  [11.7, 16, -7.7], [26.5, 17.5, -8.2], [39, 16, -8.9], [49.4, 15, -6.9], [53.8, 14.5, 0.1], [51.8, 14, 7.1], [45.2, 12, 10.2], [35.8, 6, 8.2], [23, 4, 4.6], [8.1, 9, 0.5], [-4.8, 14.5, -1.6], [-17.7, 14, -3.7],
  [-31.8, 12, -6.2], [-43.1, 11.5, -7.1], [-48.2, 11, -2.9], [-46.9, 10.5, 3.5], [-40.3, 8, 5.9], [-29.2, 3.5, 5.7], [-16.4, 6, 5.3], [-4.4, 10, 3.2], [8.6, 5, 0.4], [20.9, 3, -1.9], [32.6, 7.5, -3.7],
  [42.3, 8, -4], [48.6, 7.5, -0.3], [47.5, 7, 5.9], [39.5, 5, 7.9], [28.5, 2.5, 7.2]];

export function woodenCoasterModel({ at, detail, box, rod, sheet }, surface) {
  const level = surface(0, 0), curve = new T.CatmullRomCurve3(loop.map(([x, h, z]) => new T.Vector3(x, h, z)), true, "centripetal");
  const length = curve.getLength(), n = Math.round(length / 3), points = curve.getSpacedPoints(n);
  const frames = points.map((p, i) => {
    const q = points[(i + 1) % n], o = points[(i + n - 1) % n], d = new T.Vector2(q.x - o.x, q.z - o.z).normalize();
    return { x: p.x, y: level + p.y, z: p.z, dx: d.x, dz: d.y };
  });
  const place = (s, side, lift) => {
    const t = s * n, i = Math.min(n - 1, Math.floor(t)), k = t - i, a = frames[i], b = frames[i + 1], mix = (p) => a[p] + (b[p] - a[p]) * k;
    return [mix("x") - mix("dz") * side, mix("y") + lift, mix("z") + mix("dx") * side];
  };
  // Track bed, its deep timber edges and the two rails.
  sheet((s, t) => place(s, 1.35 - 2.7 * t, 0), n, 1, deck);
  sheet((s, t) => place(s, -1.35 + 2.7 * t, -0.7), n, 1, deck);
  for (const e of [-1, 1]) sheet((s, t) => place(s, e * 1.35, (e > 0 ? t : 1 - t) - 0.7), n, 1, timber);
  detail(() => {
    for (const e of [-0.55, 0.55]) for (let i = 0; i < n; i++) rod(place(i / n, e, 0.1), place((i + 1) / n, e, 0.1), 0.06, rail, 4);
    for (let i = 0; i < n; i += 2) rod(place(i / n, 1.32, 1.05), place((i + 2) / n, 1.32, 1.05), 0.05, timber, 4);
  });
  // Trestles: battered posts, ledgers every four metres, crossed braces.
  for (let i = 0; i < n; i++) {
    const f = frames[i], g = frames[(i + 1) % n], ground = surface(f.x, f.z) - 0.3, h = f.y - 0.7 - ground;
    if (h < 0.6) continue;
    const post = (q, e, y) => { const base = surface(q.x, q.z) - 0.3, top = q.y - 0.7, k = Math.max(0, (top - y) / 24) * 1.5 + 1.2; return [q.x - q.dz * e * k, Math.min(Math.max(y, base), top), q.z + q.dx * e * k]; };
    const tiers = Math.max(1, Math.round(h / 4));
    for (const e of [-1, 1]) rod(post(f, e, ground), post(f, e, f.y), i % 2 ? 0.13 : 0.18, timber, 4);
    for (let k = 1; k < tiers; k++) {
      const y = ground + h * k / tiers;
      (i % 2 ? detail : (draw) => draw())(() => rod(post(f, -1, y), post(f, 1, y), 0.11, brace, 4));
      if (i % 2 === 0) rod(post(f, 1, y), post(frames[(i + 2) % n], 1, y), 0.1, brace, 4);
      if (i % 2) detail(() => rod(post(f, -1, y), post(frames[(i + 2) % n], -1, y), 0.08, brace, 4));
    }
    detail(() => { for (let k = 0; k < tiers; k++) {
      const [a, b] = [ground + h * k / tiers, ground + h * (k + 1) / tiers], e = (k + i) % 2 ? 1 : -1;
      rod(post(f, -e, a), post(f, e, b), 0.07, brace, 4);
      if (i % 3 === 0) rod(post(f, e, a), post(g, e, b), 0.07, brace, 4);
    } });
  }
  // A short train of the park's own kind, waiting at the station.
  detail(() => { for (let k = 0; k < 3; k++) {
    const s = 0.985 - k * 0.0068, [x, y, z] = place(s, 0, 0.2), f = frames[Math.floor(s * n)];
    at(x, y, z, Math.atan2(f.dx, f.dz), () => { box(0, 0.45, 0, 1.4, 0.7, 2.8, train); for (const u of [-0.7, 0.4]) box(0, 0.95, u, 1.2, 0.6, 0.25, seat); });
  } });
  const y = surface(26, 14);
  box(25, y + 1.2, 13.8, 17, 2.6, 2.4, cabin);
  for (let i = 0; i < 6; i++) box(17 + i * 3.4, y + 3.4, 9.6, 0.2, 5, 0.2, timber);
  box(25.4, y + 6, 11.4, 21, 0.3, 8.4, roof);
}

export function woodenCoasterLamps(surface = () => 30) {
  return [[-36, 8, 16, 1.3, 15], [-14, 8, 17, 1.3, 15], [10, 7, 17, 1.3, 14], [-30, 8, -17, 1.2, 15], [6, 8, -14, 1.2, 15], [32, 8, -15, 1.2, 15], [58, 7, 2, 1.2, 14], [-58, 10, -1, 1.3, 15]].map(([x, h, z, p, r]) => [x, surface(x, z) + h, z, p, r]);
}
