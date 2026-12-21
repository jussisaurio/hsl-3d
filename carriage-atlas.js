import {
  chartDensity,
  traceSurface,
  defaultAlbedo,
  rackSlots,
} from "./domain/carriage-materials.js";
import { train } from "./domain/train.js";
// Allocate independent charts for pairs of triangles on the hard fittings.
// Each UV rectangle ends on texel centres, so linear filtering never samples
// the next chart. Do not generate mipmaps across these unrelated faces.
export const atlasWidth = 1280;
export function layoutCarriage(geometry, emit = () => {}, emitFace) {
  const { position: p, normal: n, coat, uv } = geometry.attributes;
  const charts = [];
  const dist = (i, j) =>
    Math.hypot(
      p.getX(i) - p.getX(j),
      p.getY(i) - p.getY(j),
      p.getZ(i) - p.getZ(j),
    );
  let signature = 2166136261;
  function mix(value) {
    signature = Math.imul(signature ^ Math.round(value * 10000), 16777619);
  }
  for (const value of [
    train.saloon.lo,
    train.saloon.hi,
    rackSlots.edge,
    rackSlots.frequency,
    rackSlots.halfGap,
  ])
    mix(value);
  // Fingerprint the same faces and optical properties sent to the tracer.
  function face(i, kind) {
    const surface = traceSurface(kind);
    if (!surface) return;
    const a = p.getY(i),
      b = p.getY(i + 1),
      c = p.getY(i + 2);
    if (Math.max(a, b, c) < 0.6 || Math.min(a, b, c) > 3.25) return;
    const albedo = surface.albedo ?? defaultAlbedo;
    const slotted = surface.slotted ? 1 : 0;
    mix(albedo);
    mix(slotted);
    for (let j = i * 3; j < i * 3 + 9; j++) mix(p.array[j]);
    emitFace?.(p.array, i * 3, albedo, slotted);
  }
  for (let i = 0; i < p.count; i += 3) {
    const kind = coat.getW(i);
    face(i, kind);
    if (!chartDensity(kind, false)) continue;
    if (
      i + 5 >= p.count ||
      dist(i + 1, i + 3) > 0.00001 ||
      dist(i + 2, i + 5) > 0.00001 ||
      kind !== coat.getW(i + 5)
    )
      throw Error("Carriage light chart topology changed");
    const z = (p.getZ(i) + p.getZ(i + 4)) / 2;
    face(i + 3, kind);
    const density = chartDensity(
      kind,
      z < train.saloon.hi && z > train.saloon.lo,
    );
    const a =
      1 + Math.ceil(Math.max(dist(i, i + 1), dist(i + 2, i + 4)) * density);
    const b =
      1 + Math.ceil(Math.max(dist(i, i + 2), dist(i + 1, i + 4)) * density);
    charts.push({ i, w: Math.max(a, b), h: Math.min(a, b), transpose: a < b });
    signature = Math.imul(signature ^ (a * 2048 + b), 16777619);
    for (const j of [i, i + 1, i + 2, i + 4]) {
      for (let k = 0; k < 3; k++) mix(n.array[j * 3 + k]);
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
