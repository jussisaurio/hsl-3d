import * as T from "three";

// Each ring follows the rake of the glass, bumper and roof fairing. The
// shoulders curve into the side panels without a separate flat overlay.
export function rearShell(width, tram) {
  const points = [],
    uv = [],
    indices = [];
  const profile = tram
    ? [
        [0.32, 0.09, 0.92],
        [0.49, 0.28, 0.97],
        [0.79, 0.35, 1],
        [1.12, 0.34, 1],
        [1.27, 0.28, 1],
        [1.6, 0.245, 0.994],
        [2.25, 0.18, 0.989],
        [2.62, 0.13, 0.98],
        [2.94, 0.085, 0.967],
        [3.12, 0.057, 0.94],
      ]
    : [
        [0.32, 0.08, 0.92],
        [0.43, 0.17, 0.98],
        [0.61, 0.195, 1],
        [1.2, 0.17, 1],
        [2.5, 0.165, 0.996],
        [2.94, 0.15, 0.994],
        [3.12, 0.105, 0.962],
      ];
  const columns = [
    -1, -0.986, -0.946, -0.886, -0.7, -0.4, 0, 0.4, 0.7, 0.886, 0.946, 0.986, 1,
  ];
  for (const [y, depth, taper] of profile) {
    for (const u of columns) {
      const shoulder = Math.max(0, (Math.abs(u) - 0.886) / 0.114);
      const wrap = depth + 0.14;
      const z =
        depth - wrap * (1 - Math.sqrt(Math.max(0, 1 - shoulder * shoulder)));
      const x = u * (width / 2 + 0.011) * taper;
      points.push(x, y, z);
      uv.push(0.5 + 0.499 * u, (y - 0.32) / 2.8);
      const b = points.length / 3 - 1,
        a = b - columns.length;
      if (a > 0 && u !== -1) indices.push(a - 1, a, b, a - 1, b, b - 1);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

// Four ASCII digits or letters in one instance attribute. Atlas positions
// are stable across line changes, with zero reserved for a blank.
export const alphabet = " 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
// Six bits fit the alphabet. The first byte also carries deceleration
// (bit 6) and selection (bit 7), including on the distant batch.
export function routeCode(target, i, line, braking = false) {
  const value = String(line || "").toUpperCase();
  const digit = (k) => Math.max(0, alphabet.indexOf(value[k] || " "));
  target.setXYZW(i, digit(0) + (braking ? 64 : 0), digit(1), digit(2), digit(3));
}
