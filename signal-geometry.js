import * as T from "three";
import { sites } from "./signal-sites.js";

export function signalVertices(height) {
  const vertices = [];
  const pole = new T.CylinderGeometry(0.042, 0.061, 1, 9);
  const box = new T.BoxGeometry();
  const tube = new T.CylinderGeometry(
    0.119,
    0.119,
    0.133,
    10,
    1,
    true,
    -Math.PI * 0.5,
    Math.PI,
  ).rotateX(-Math.PI / 2);
  const lens = new T.CircleGeometry(0.098, 16);
  for (const [, x, z, offset, motor, walk, tram] of sites) {
    const y = height(x, z);
    let sn = 0,
      cs = 1;
    function put(g, h, kind, u = 0, v = 0, w = 1, r = 1, d = 1) {
      const { position: p, normal: n } = g.attributes;
      for (const i of g.index.array) {
        const a = u + p.getX(i) * w,
          b = v + p.getZ(i) * d;
        vertices.push(
          x + cs * a + sn * b,
          y + h + p.getY(i) * r,
          z - sn * a + cs * b,
          cs * n.getX(i) + sn * n.getZ(i),
          n.getY(i),
          -sn * n.getX(i) + cs * n.getZ(i),
          kind,
          offset,
          p.getX(i) * 10,
          p.getY(i) * 10,
        );
      }
    }
    const tall = motor != null || tram != null;
    const top = tall ? 3.77 : 2.79;
    put(pole, top * 0.5, 0, 0, 0, 1, top);
    put(pole, 0.17, 1, 0, 0, 1.94, 0.34);
    put(pole, top - 0.041, 1, 0, 0, 1.26, 0.092);
    function head(angle, h, first, n, u = 0) {
      if (angle == null) return;
      const r = (angle * Math.PI) / 180;
      sn = Math.sin(r);
      cs = Math.cos(r);
      put(box, h, 1, u, 0.132, 0.291, 0.27 * n + 0.048, 0.19);
      put(box, h, 2, u, 0.231, 0.326, 0.27 * n + 0.076, 0.023);
      put(box, h, 1, u, 0.248, 0.3, 0.27 * n + 0.047, 0.018);
      if (u) put(box, h, 0, u / 2, 0.016, Math.abs(u) + 0.09, 0.075, 0.088);
      for (let j = 0; j < n; j++) {
        const a = h + 0.27 * ((n - 1) * 0.5 - j);
        put(tube, a, 1, u, 0.321);
        put(lens, a, first + j, u, 0.261);
      }
    }
    head(motor, 3.271, 3, 3);
    head(walk, 2.351, 6, 2);
    head(tram, 3.271, 8, 3, motor == null ? 0 : 0.379);
    if (walk != null) {
      sn = Math.sin((walk * Math.PI) / 180);
      cs = Math.cos((walk * Math.PI) / 180);
      put(box, 1.095, 11, 0, 0.101, 0.136, 0.252, 0.112);
      put(box, 1.1, 1, 0, 0.161, 0.085, 0.144, 0.012);
      put(lens, 1.1, 2, 0, 0.17, 0.313, 0.313);
    }
  }
  return new Float32Array(vertices);
}
export function signalGeometry(height, vertices = signalVertices(height)) {
  const geo = new T.BufferGeometry(),
    buf = new T.InterleavedBuffer(vertices, 10);
  for (const [name, n, i] of [
    ["position", 3, 0],
    ["normal", 3, 3],
    ["fixture", 4, 6],
  ])
    geo.setAttribute(name, new T.InterleavedBufferAttribute(buf, n, i));
  return geo;
}
