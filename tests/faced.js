// Two rooms may share a wall in one plane. Then the front of one lies on the back of the other.
export function faced({ position: p, normal: n, index }, spot, d) {
  for (let i = 0; i < index.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => 3 * index[i + k]), front = [0, 1, 2].map((k) => n[a + k] / 127), away = (q) => front.reduce((sum, v, k) => sum + v * (spot[k] - p[q + k]), 0);
    if (front.reduce((sum, v, k) => sum + v * d[k], 0) > -1e-3 || Math.abs(away(a)) > 0.01) continue;
    const side = (q, r) => { const e = [0, 1, 2].map((k) => p[r + k] - p[q + k]), f = [0, 1, 2].map((k) => spot[k] - p[q + k]); return front[0] * (e[1] * f[2] - e[2] * f[1]) + front[1] * (e[2] * f[0] - e[0] * f[2]) + front[2] * (e[0] * f[1] - e[1] * f[0]); };
    if (Math.min(side(a, b), side(b, c), side(c, a)) > -1e-3) return true;
  }
  return false;
}
