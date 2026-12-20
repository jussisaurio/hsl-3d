import { train } from "./domain/train.js";
// Allocate independent charts for pairs of triangles on the hard fittings.
// Each UV rectangle ends on texel centres, so linear filtering never samples
// the next chart. Do not generate mipmaps across these unrelated faces.
export const atlasWidth = 1280;
export function layoutCarriage(geometry, emit = () => {}) {
  const { position: p, normal: n, coat, uv } = geometry.attributes;
  const charts = [];
  const dist = (i, j) =>
    Math.hypot(
      p.getX(i) - p.getX(j),
      p.getY(i) - p.getY(j),
      p.getZ(i) - p.getZ(j),
    );
  let signature = 2166136261;
  for (let i = 0; i < p.count; i += 3) {
    const kind = coat.getW(i);
    // The fingerprint also covers occluders that have no lightmap UVs.
    if (kind !== 41 && !(kind >= 22 && kind <= 24)) {
      signature = Math.imul(signature ^ Math.floor(kind), 16777619);
      for (let j = i * 3; j < i * 3 + 9; j++)
        signature = Math.imul(
          signature ^ Math.round(p.array[j] * 10000),
          16777619,
        );
    }
    if (![31, 32, 33, 34, 37, 39, 40, 44, 45].includes(kind)) continue;
    if (
      i + 5 >= p.count ||
      dist(i + 1, i + 3) > 0.00001 ||
      dist(i + 2, i + 5) > 0.00001 ||
      kind !== coat.getW(i + 5)
    )
      throw Error("Carriage light chart topology changed");
    const z = (p.getZ(i) + p.getZ(i + 4)) / 2;
    const density =
      z < train.saloon.hi && z > train.saloon.lo
        ? kind === 33 || kind === 34
          ? 52
          : 32
        : 10;
    const a =
      1 + Math.ceil(Math.max(dist(i, i + 1), dist(i + 2, i + 4)) * density);
    const b =
      1 + Math.ceil(Math.max(dist(i, i + 2), dist(i + 1, i + 4)) * density);
    charts.push({ i, w: Math.max(a, b), h: Math.min(a, b), transpose: a < b });
    signature = Math.imul(signature ^ (a * 2048 + b), 16777619);
    for (const j of [i, i + 1, i + 2, i + 4]) {
      for (let k = 0; k < 3; k++)
        signature = Math.imul(
          signature ^ Math.round(p.array[j * 3 + k] * 10000),
          16777619,
        );
    }
    i += 3;
  }
  charts.sort((a, b) => b.h - a.h || b.w - a.w);
  // Place the next rectangle on the fullest shelf that still fits it.
  // Descending height means every earlier shelf is tall enough.
  const shelves = [];
  let height = 0;
  for (const c of charts) {
    if (c.w > atlasWidth) throw Error("Oversized train light chart");
    let best;
    for (const shelf of shelves) {
      if (shelf.x + c.w <= atlasWidth && (!best || shelf.x > best.x))
        best = shelf;
    }
    if (!best) {
      best = { x: 0, y: height };
      shelves.push(best);
      height += c.h;
    }
    c.x = best.x;
    c.y = best.y;
    best.x += c.w;
    signature = Math.imul(signature ^ (c.y * 2048 + c.x), 16777619);
  }
  for (const c of charts) {
    const { i, x, y, w, h, transpose } = c;
    const ids = transpose ? [i, i + 2, i + 1, i + 4] : [i, i + 1, i + 2, i + 4];
    for (let k = 0; k < 4; k++) {
      const u = (x + 0.5 + (k % 2) * (w - 1)) / atlasWidth,
        v = (y + 0.5 + (k >> 1) * (h - 1)) / height;
      uv.setXY(ids[k], u, v);
      if (ids[k] === i + 1) uv.setXY(i + 3, u, v);
      if (ids[k] === i + 2) uv.setXY(i + 5, u, v);
    }
    emit(c, ids, p, n);
  }
  return { width: atlasWidth, height, signature: signature >>> 0 };
}
