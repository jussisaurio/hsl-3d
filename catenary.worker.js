import { contactHeight } from "./domain/vehicle-datum.js";
import { roofCell } from "./domain/roof-grid.js";
import { localHeight, span } from "./surface.js";

// Recover the unshifted route from the two edges of each road or rail band.
// The six-vertex quads have already been filtered for tunnel segments.
function segments(raw) {
  const result = [];
  for (let i = 0; i < raw.length; i += 36) {
    const width = raw[i + 5];
    if (width <= 0) continue;
    const x = (raw[i] + raw[i + 24]) * 0.5,
      z = (raw[i + 2] + raw[i + 26]) * 0.5;
    const u = (raw[i + 6] + raw[i + 12]) * 0.5,
      v = (raw[i + 8] + raw[i + 14]) * 0.5;
    const length = Math.hypot(u - x, v - z);
    if (length < 0.1) continue;
    result.push({
      x,
      z,
      u,
      v,
      length,
      width,
      t: raw[i + 4],
      dx: (u - x) / length,
      dz: (v - z) / length,
    });
  }
  return result;
}

function near(s, x, z, r) {
  const d = Math.min(
    s.length,
    Math.max(0, (x - s.x) * s.dx + (z - s.z) * s.dz),
  );
  return (x - s.x - d * s.dx) ** 2 + (z - s.z - d * s.dz) ** 2 < r * r;
}

export function catenaryData(raw, grid, heights, curb = []) {
  const lines = segments(raw);
  const tracks = lines.filter((s) => s.width < 1);
  if (!tracks.length) return new Float32Array();
  const out = [];
  const roads = new Map();
  const cell = (x, z) => Math.floor(x / 32) + 128 * Math.floor(z / 32);
  for (const s of lines) {
    const w = Math.max(s.width + 1, 3);
    for (
      let i = Math.floor((Math.min(s.x, s.u) - w) / 32);
      i <= Math.floor((Math.max(s.x, s.u) + w) / 32);
      i++
    )
      for (
        let j = Math.floor((Math.min(s.z, s.v) - w) / 32);
        j <= Math.floor((Math.max(s.z, s.v) + w) / 32);
        j++
      ) {
        const k = i + 128 * j;
        if (!roads.has(k)) roads.set(k, []);
        roads.get(k).push(s);
      }
  }
  const floor = (x, z) => localHeight(grid, x, z);
  const roof = (x, z) =>
    heights?.[roofCell(x, z)] || 0;
  const inside = (x, z, pad = 0) =>
    x >= pad && z >= pad && x < span - pad && z < span - pad;
  const emit = (a, b, width, kind = 0) => out.push(...a, ...b, width, kind);
  const contact = (x, z) => [x, floor(x, z) + contactHeight, z];
  const anchors = [],
    supports = [],
    unique = new Set();
  const occupied = (x, z) =>
    anchors.some((a) => (a.x - x) ** 2 + (a.z - z) ** 2 < 11 ** 2);
  function anchor(x, z, dx, dz, y) {
    // Follow the cross-span past all carriageways and parallel tracks. A wall
    // bracket is preferable where the pavement meets a tall building.
    for (let d = 3.7; d <= 17.5; d += 0.55) {
      const u = x + d * dx,
        v = z + d * dz;
      if (!inside(u, v, 1.5)) return null;
      if (roof(u, v)) {
        if (roof(u, v) < y + 1) return null;
        return { x: u, z: v, wall: true };
      }
      if (
        roads
          .get(cell(u, v))
          ?.some((s) => near(s, u, v, Math.max(2.6, s.width + 0.85)))
      )
        continue;
      if (Math.abs(floor(u, v) + 6.65 - y) > 1.3 || occupied(u, v)) return null;
      let blocked = false;
      for (let j = 0; j < curb.length; j += 3)
        if ((u - curb[j]) ** 2 + (v - curb[j + 1]) ** 2 < 2.8 ** 2) {
          blocked = true;
          break;
        }
      if (blocked) continue;
      return { x: u, z: v };
    }
  }
  function pole(p, y) {
    const { x, z } = p;
    if (p.wall) return;
    anchors.push(p);
    const base = floor(x, z);
    emit([x, base - 0.12, z], [x, y + 0.22, z], 0.145, 1);
    emit([x, base - 0.12, z], [x, base + 0.69, z], 0.255, 2);
    emit([x, y - 0.15, z], [x, y + 0.04, z], 0.23, 2);
  }
  function support(s, d) {
    const x = s.x + s.dx * d,
      z = s.z + s.dz * d;
    if (!inside(x, z, 4) || roof(x, z)) return;
    // Avoid repeated spans on double track and directly over turnouts.
    if (supports.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < 23 ** 2)) return;
    const streets = roads.get(cell(x, z)) || [];
    if (
      streets.some(
        (q) =>
          Math.abs(q.dx * s.dz - q.dz * s.dx) > 0.48 &&
          near(q, x, z, q.width + 2),
      )
    )
      return;
    const y = floor(x, z) + 6.65;
    const a = anchor(x, z, s.dz, -s.dx, y);
    const b = anchor(x, z, -s.dz, s.dx, y);
    if (!a || !b) return;
    supports.push({ x, z });
    pole(a, y);
    pole(b, y);
    const mid = [x, y - 0.51, z];
    for (const p of [a, b]) {
      const end = [p.x, y, p.z];
      emit(end, mid, 0.023);
      const insulator = (t) => end.map((v, i) => v + (mid[i] - v) * t);
      emit(insulator(0.17), insulator(0.21), 0.085, 2);
    }
    emit(mid, contact(x, z), 0.024);
    // Suspend the second trolley wire from the same span, exactly where the
    // cross-span intersects its mapped track.
    for (const q of streets) {
      const dot = q.dx * s.dx + q.dz * s.dz;
      if (q.width >= 1 || Math.abs(dot) < 0.89) continue;
      const t = ((x - q.x) * s.dx + (z - q.z) * s.dz) / dot;
      if (t < 0 || t >= q.length) continue;
      const u = q.x + t * q.dx,
        v = q.z + t * q.dz;
      const delta = (u - x) * s.dz - (v - z) * s.dx;
      const end = delta > 0 ? a : b;
      const f = Math.abs(delta) / Math.hypot(end.x - x, end.z - z);
      if (Math.abs(delta) > 1.9 && f < 0.92) {
        emit([u, mid[1] + 0.51 * f, v], contact(u, v), 0.024);
      }
    }
  }

  for (const s of tracks) {
    const point = (x, z) => Math.round(x * 20) + "," + Math.round(z * 20);
    const id = [point(s.x, s.z), point(s.u, s.v)].sort().join(";");
    if (unique.has(id)) continue;
    unique.add(id);
    // Clip buffered vector-tile geometry at a common boundary. Sampling the
    // local terrain every few metres preserves clearance over changes of grade.
    let lo = 0,
      hi = s.length;
    for (const [start, dir] of [
      [s.x, s.dx],
      [s.z, s.dz],
    ]) {
      if (Math.abs(dir) < 1e-8) {
        if (start < 0 || start >= span) hi = -1;
        continue;
      }
      const a = -start / dir,
        b = (span - start) / dir;
      lo = Math.max(lo, Math.min(a, b));
      hi = Math.min(hi, Math.max(a, b));
    }
    if (hi - lo < 0.005) continue;
    const steps = Math.ceil((hi - lo) / 8);
    const at = (d) => contact(s.x + d * s.dx, s.z + d * s.dz);
    let a = at(lo);
    for (let j = 1; j <= steps; j++) {
      const b = at(lo + ((hi - lo) * j) / steps);
      if (!roof((a[0] + b[0]) / 2, (a[2] + b[2]) / 2)) emit(a, b, 0.032);
      a = b;
    }
    for (
      let d = 18 + Math.ceil((s.t + lo - 18) / 34) * 34 - s.t;
      d < hi;
      d += 34
    )
      support(s, d);
  }
  return new Float32Array(out);
}
