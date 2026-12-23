import * as T from "three";

// Old Market Hall, 1889: red and yellow striped brick under a clerestory
// roof. Survey roofs stay; x runs across the hall and z along the quay.
const red = [0x95473a, 11], yellow = [0xd9b777, 11], stone = [0xa39a8f, 2], glass = [0x4d565a, 3], green = [0x2f5246],
  cream = [0xefe2c4], roof = [0x5f6a66, 14];
const sash = [3, 4, cream, 0.09];
const ground = 1.4, west = -6.25, east = 9.75, south = 54.15, north = -31, mid = 11.6;

export function marketHallModel(kit) {
  const { at, detail, box, skin, prism, add, lathe } = kit;
  // Polychrome bands wrap every wall between the window heads and sills.
  const stripes = (from, to, out, top, skip = []) => {
    box((from + to) / 2, ground + 0.35, out + 0.05, to - from, 1.1, 0.2, stone);
    detail(() => {
      for (let y = ground + 1.5; y < top - 0.3; y += 0.62) {
        let start = from;
        for (const [a, b, lo, hi] of [...skip, [to, to, -1, 99]]) {
          if (y < lo || y > hi) continue;
          if (a > start) box((start + a) / 2, y, out + 0.015, a - start, 0.15, 0.05, yellow);
          start = Math.max(start, b);
        }
      }
    });
  };
  function side(yaw, out) {
    at(0, 0, 0, yaw, () => {
      const s = Math.sign(yaw), place = (z) => -s * z;
      for (const [a, b] of [[north, mid - 5.7], [mid + 6.1, south]]) {
        const from = Math.min(place(a), place(b)), to = Math.max(place(a), place(b)), n = Math.round((to - from) / 4.05), w = (to - from) / n;
        const holes = Array.from({ length: n }, (_, i) => ({ u: from + (i + 0.5) * w, v: ground + 1.6, w: 2.3, h: 3, arch: 0.75, depth: 0.32, pane: glass, bars: sash }));
        // Every third bay is a door to one of the stalls.
        for (let i = 1; i < n; i += 3) Object.assign(holes[i], { v: ground + 0.35, w: 1.9, h: 4.1, arch: 0.95, pane: green, bars: [2, 4, cream, 0.08] });
        skin(from, to, ground - 1, 6.9, holes, red, { map: (u, y, d) => [u, y, out - d], reveal: yellow });
        stripes(from, to, out, 6.6, holes.map(({ u, v, w: W, h }) => [u - W / 2 - 0.02, u + W / 2 + 0.02, v, v + h]));
        box((from + to) / 2, 6.78, out + 0.12, to - from, 0.24, 0.4, cream);
        detail(() => {
          for (let i = 0; i <= n; i++) box(from + i * w, 4, out + 0.1, 0.5, 5.4, 0.24, red);
          for (const { u, v, w: W, h, arch } of holes) {
            const g = new T.TorusGeometry(W / 2 + 0.13, 0.11, 4, 12, Math.PI).scale(1, arch / (W / 2), 1);
            add(g, u, v + h - arch, out + 0.02, yellow);
          }
          for (let u = from + 0.3; u < to; u += 0.42) box(u, 6.5, out + 0.08, 0.2, 0.26, 0.2, yellow);
        });
      }
      // Clerestory glazing along the raised nave.
      const c = s > 0 ? 4.65 : 1.45;
      for (const [a, b] of [[north, mid - 5.7], [mid + 6.1, south]]) {
        const from = Math.min(place(a), place(b)), to = Math.max(place(a), place(b)), n = Math.round((to - from) / 2);
        box((from + to) / 2, 9.65, c, to - from, 1.4, 0.1, cream);
        detail(() => { for (let i = 0; i < n; i++) box(from + (i + 0.5) * (to - from) / n, 9.7, c + 0.06, (to - from) / n - 0.35, 0.9, 0.06, glass); });
      }
    });
  }
  side(Math.PI / 2, east);
  side(-Math.PI / 2, -west);
  // Gabled entrances: one at each end and two on the cross hall.
  function gable(half, eaves, peak, out, wide) {
    const holes = [{ u: 0, v: ground + 0.25, w: 3, h: 4.6, arch: 1.5, depth: 0.7, pane: green, bars: [4, 4, cream, 0.09] },
      ...(wide ? [-1, 1].map((s) => ({ u: s * half * 0.62, v: ground + 1.7, w: 1.7, h: 3.2, arch: 0.85, depth: 0.32, pane: glass, bars: sash })) : []),
      ...(eaves > 10 ? [{ u: 0, v: 7.3, w: 2.8, h: 3, arch: 1.4, depth: 0.35, pane: glass, bars: [4, 4, cream, 0.09] }, ...[-1, 1].map((s) => ({ u: s * half * 0.62, v: 7.5, w: 1.5, h: 2.6, arch: 0.75, depth: 0.32, pane: glass, bars: sash }))] : [])];
    skin(-half, half, ground - 1, eaves, holes, red, { map: (u, y, d) => [u, y, out - d], reveal: yellow });
    stripes(-half, half, out, eaves, [...holes].sort((a, b) => a.u - b.u).map(({ u, v, w, h }) => [u - w / 2, u + w / 2, v, v + h]));
    prism([[-half, 0], [half, 0], [0, peak - eaves]], 0.4, red, 0, eaves, out);
    const slope = Math.atan2(peak - eaves, half), l = Math.hypot(peak - eaves, half) + 0.6;
    for (const s of [-1, 1]) {
      box(s * half / 2, (eaves + peak) / 2 + 0.12, out + 0.14, l, 0.34, 0.5, cream, 0, -s * slope);
      box(s * half / 2, (eaves + peak) / 2 + 0.36, out - 0.1, l, 0.12, 1.2, roof, 0, -s * slope);
      box(s * (half - 0.35), (ground + eaves) / 2, out + 0.12, 0.8, eaves - ground + 0.6, 0.36, red);
      lathe(s * (half - 0.35), out + 0.1, [[0.45, eaves + 0.3], [0.5, eaves + 0.5], [0.32, eaves + 0.6], [0.3, eaves + 1.1], [0.02, eaves + 1.9]], cream, 8);
    }
    // The low end gables carry a fanlight above the sign.
    if (eaves < 10) {
      add(new T.CircleGeometry(1.35, 16, 0, Math.PI), 0, 8, out + 0.03, glass);
      detail(() => {
        add(new T.TorusGeometry(1.45, 0.14, 4, 16, Math.PI), 0, 8, out + 0.03, yellow);
        box(0, 7.94, out + 0.05, 3.1, 0.16, 0.2, cream);
        for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) box(Math.sin(a) * 0.67, 8 + Math.cos(a) * 0.67, out + 0.06, 0.07, 1.34, 0.05, cream, 0, -a);
      });
    }
    detail(() => {
      for (const { u, v, w, h, arch } of holes) add(new T.TorusGeometry(w / 2 + 0.16, 0.14, 4, 14, Math.PI).scale(1, arch / (w / 2), 1), u, v + h - arch, out + 0.03, yellow);
      for (let i = -4; i <= 4; i++) if (eaves > 10 || Math.abs(i) > 1) { const h = (1 - Math.abs(i) / 5.4) * (peak - eaves) * 0.7; box(i * half / 5.2, eaves + h / 2 + 0.1, out + 0.05, 0.22, h, 0.14, yellow); }
      box(0, 6.5, out + 0.12, 5.4, 0.8, 0.2, green);
      for (const s of [-1, 1]) for (const y of [6.14, 6.86]) box(0, y, out + 0.16, 5.5, 0.07, 0.24, cream);
    });
  }
  const centre = (west + east) / 2, h = (east - west) / 2;
  at(centre, 0, 0, 0, () => gable(h, 7.4, 11.9, south + 0.05, true));
  at(centre, 0, 0, Math.PI, () => gable(h, 7.4, 11.9, -north + 0.05, true));
  at(0, 0, mid, Math.PI / 2, () => gable(5.75, 12.4, 14.6, 11.05, true));
  at(0, 0, mid, -Math.PI / 2, () => gable(5.75, 12.4, 14.6, 7.4, true));
  // Flanks of the cross hall where it rises over the aisles.
  for (const s of [-1, 1]) box((11 - 7.35) / 2, 9.4, mid + s * 5.6, 18.2, 6, 0.3, red);
}

export function marketHallLamps() {
  const lamps = [];
  for (let z = -28; z < 54; z += 8.2) lamps.push([west - 5, 2, z, 0.85, 7], [east + 5, 2, z, 0.85, 7]);
  lamps.push([-2.5, 2, south + 5, 1.2, 8], [6, 2, south + 5, 1.2, 8], [-2.5, 2, north - 5, 1.2, 8], [6, 2, north - 5, 1.2, 8], [18, 2, mid, 1.2, 10], [-14, 2, mid, 1.2, 10]);
  return lamps;
}
