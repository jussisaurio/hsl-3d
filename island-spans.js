import { heightAt, cellFooting } from "./terrain.js";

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

// Replace the base map's painted road with water only under the open span.
export function spanWater(key, road = false) {
  return spans
    .filter(
      (s) =>
        Math.floor(s.x / 1216) + 9327 === +key.slice(0, 4) &&
        Math.floor(s.z / 1216) + 4742 === +key.slice(-4),
    )
    .map(
      (s) => `{
 vec2 axis=vec2(${s.u},${s.v});
 vec2 offset=(cameraPosition-eyeVector).xz-vec2(${s.x},${s.z});
 float t=dot(axis,offset),side=abs(dot(vec2(-axis.y,axis.x),offset));
 ${road ? "if(side<4.5 && t>0. && t<" + s.d + ")discard;" : "water=max(water,(1.-smoothstep(3.,4.5,side))*smoothstep(1.,4.,min(t," + s.d + "-t)));"}
 }`,
    )
    .join("\n");
}

function point(s, t, k = 0) {
  return [s.x + t * s.u - k * s.v, s.z + t * s.v + k * s.u];
}
function profile(s, t) {
  if (t < 0 || t > s.d) {
    const reach = t < 0 ? -10 : s.d + 10;
    const bank = heightAt(...point(s, reach)) + 0.04;
    return (
      s.h - 0.42 + ((bank - s.h + 0.42) * Math.abs(t < 0 ? t : t - s.d)) / 10
    );
  }
  return s.h - 0.42 * Math.abs((2 * t) / s.d - 1);
}

export function walkingSurface(x, z, out) {
  // Include half a metre around the bridge bounds for the slope probes.
  if ((x < 2167.5 || x > 2700.5 || z < 2767.5 || z > 3296.5) &&
      cellFooting(x, z, out)) return;
  out[0] = walkingHeight(x, z);
  out[1] = walkingHeight(x + 0.5, z) - walkingHeight(x - 0.5, z);
  out[2] = walkingHeight(x, z + 0.5) - walkingHeight(x, z - 0.5);
}

export function walkingHeight(x, z) {
  const y = heightAt(x, z);
  if (x < 2168 || x > 2700 || z < 2768 || z > 3296) return y;
  for (const s of spans) {
    const t = (x - s.x) * s.u + (z - s.z) * s.v;
    if (
      t >= -10 &&
      t <= s.d + 10 &&
      Math.abs((z - s.z) * s.u - (x - s.x) * s.v) <= s.r
    )
      return Math.max(y, profile(s, t));
  }
  return y;
}

export function woodenBridge(batch, detail, s) {
  const { d, r, lit } = s;
  const p = (t, k, y) => {
    const [x, z] = point(s, t, k);
    return [x, profile(s, t) + y, z];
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
          [0.23, profile(s, t) - 0.47, 3],
        ]);
      }
    }
    if (i === 0 || i === n || i % 5 === 0)
      beam(batch, t - 0.22, t + 0.22, -r, r, -0.8, -0.52, 3);
    if (lit && i % 10 === 5) {
      const k = r - 0.14;
      detail.post(point(s, t, k), profile(s, t), [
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
