// OSM service bridges in the HSL extract. Endpoints in project metres,
// followed by estimated width, crown elevation and presence of lighting.
export const spans = [
  [24448975, 2182.48, 2947.44, 2218.18, 2927.16, 4.6, 2.1, false],
  [117390374, 2350.33, 2784.4, 2418.16, 2803.39, 4.9, 2.95, true],
  [117426272, 2685.12, 3246.55, 2667.19, 3281.01, 5, 3.3, true],
].map(([id, x, z, a, b, w, h, lit]) => {
  const d = Math.hypot(a - x, b - z);
  return { id, x, z, d, u: (a - x) / d, v: (b - z) / d, r: w / 2, h, lit };
});
// Half the width on which the street of the map gives way to the bridge.
export const spanHalf = 4.5;

function point(s, t, k = 0) {
  return [s.x + t * s.u - k * s.v, s.z + t * s.v + k * s.u];
}
export function profile(s, t, heightAt) {
  if (t < 0 || t > s.d) {
    const reach = t < 0 ? -10 : s.d + 10;
    const bank = heightAt(...point(s, reach)) + 0.04;
    return (
      s.h - 0.42 + ((bank - s.h + 0.42) * Math.abs(t < 0 ? t : t - s.d)) / 10
    );
  }
  return s.h - 0.42 * Math.abs((2 * t) / s.d - 1);
}

export function woodenBridge(batch, detail, s, heightAt) {
  const { d, r, lit } = s;
  const p = (t, k, y) => {
    const [x, z] = point(s, t, k);
    return [x, profile(s, t, heightAt) + y, z];
  };
  // Prisms follow the same grade as the walking surface.
  function beam(g, a, b, k, l, lo, hi, kind) {
    const A = p(a, k, hi),
      B = p(b, k, hi),
      C = p(b, l, hi),
      D = p(a, l, hi);
    const E = p(a, k, lo),
      F = p(b, k, lo),
      G = p(b, l, lo),
      H = p(a, l, lo);
    // Encode lamp spacing along the deck in tenths of a metre.
    const top =
      lit && kind === 2 && a >= 0 && b <= d
        ? 10 + Math.round((100 * d) / n)
        : kind;
    g.quad(A, B, C, D, top, a, b, l - k);
    if (kind === 2) g.tread();
    g.quad(E, H, G, F, 3);
    g.quad(A, E, F, B, kind === 2 ? 3 : kind);
    g.quad(C, G, H, D, kind === 2 ? 3 : kind);
    g.quad(A, D, H, E, kind);
    g.quad(B, F, G, C, kind);
  }
  const n = Math.ceil(d / 4) * 2;
  for (const [a, b] of [
    [-10, 0],
    [0, d / 2],
    [d / 2, d],
    [d, d + 10],
  ]) {
    beam(batch, a, b, -r, r, -0.23, 0, 2);
    for (const side of [-1, 1]) {
      const k = side * (r - 0.14);
      beam(batch, a, b, k - 0.12, k + 0.12, -0.56, -0.21, 3);
      beam(batch, a, b, k - 0.11, k + 0.11, 0, 0.135, 3);
      beam(batch, a, b, k - 0.068, k + 0.068, 1.08, 1.18, 3);
      for (const h of [0.4, 0.64, 0.88])
        beam(detail, a, b, k - 0.024, k + 0.024, h, h + 0.04, 4);
      if (a < 0 || b > d)
        for (let j = 1; j <= 5; j++) {
          const t = a < 0 ? -j * 2 : d + j * 2;
          beam(
            detail,
            t - 0.045,
            t + 0.045,
            k - 0.045,
            k + 0.045,
            0.13,
            1.08,
            4,
          );
        }
    }
  }
  for (let i = 0; i <= n; i++) {
    const t = (i * d) / n;
    for (const sign of [-1, 1]) {
      const k = sign * (r - 0.14);
      beam(detail, t - 0.052, t + 0.052, k - 0.052, k + 0.052, 0.125, 1.08, 4);
      if (i === 0 || i === n || i % 5 === 0) {
        batch.post(point(s, t, k * 0.87), 0, [
          [0.23, -0.5],
          [0.23, profile(s, t, heightAt) - 0.47, 3],
        ]);
      }
    }
    if (i === 0 || i === n || i % 5 === 0)
      beam(batch, t - 0.22, t + 0.22, -r, r, -0.8, -0.52, 3);
    if (lit && i % 10 === 5) {
      const k = r - 0.14;
      detail.post(point(s, t, k), profile(s, t, heightAt), [
        [0.083, 0],
        [0.052, 4.28, 4],
        [0.245, 4.32, 4],
        [0.18, 4.59, 8],
        [0.31, 4.61, 4],
        [0, 4.78, 4],
      ]);
    }
  }
}
