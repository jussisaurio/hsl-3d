import { recordFloats, unpack } from "./wall-layout.js";
import { cover } from "./domain/paving-layers.js";
import { strip, stripCode } from "./domain/street-strips.js";

// What lies between a house and its lawn: a bed of crushed stone along the
// wall, which keeps the splash of the rain off it, and a paved way from each
// door that the wall shader draws to the nearest paving straight ahead. Both are
// illustrative, like the doors. They lie only where the photographs show lawn.
export const bedWidth = 0.55, pathHalf = 0.75, farthest = 26;
const step = 0.25;

// Metres along the wall to the middle of each door, as holeAt() in
// facade-engine.js places them.
export function doorsOf(r, o) {
  const street = r[o + 12], bays = r[o + 16], bay = r[o + 17], out = [];
  if (bays < 2 || r[o + 19] <= 0 || r[o + 18] <= 0 || !(street > 0 || unpack(r[o + 22], "door"))) return out;
  const seed = r[o + 3], margin = (r[o + 6] - bays * bay) / 2;
  const entry = Math.floor((seed * 7.7 - Math.floor(seed * 7.7)) * Math.min(bays, 6));
  for (let col = entry; col < bays; col += 6) out.push(margin + (col + 0.5) * bay);
  return out;
}

// The top of a door above the foot of its wall, as holeAt() draws it.
export function doorTop(r, o) {
  const storey = r[o + 14], bay = r[o + 17];
  if (r[o + 12] > 0) return 0.2 + 2 * (unpack(r[o + 22], "arcade") ? 1.55 : 1.42);
  return 0.12 + 2 * Math.min(r[o + 23] === 1 && bay > 3.6 && storey > 3.4 ? 1.7 : 1.2, storey * 0.35);
}
// The middle of the roof over a door in presentation/yard-models.js.
export const porchHigh = 2.62;

// `tables` holds wall records, each with the offset of its places in the tile.
// `kindAt` gives the class of the ground at a place, or -1 inside a house.
export function gardens(tables, kindAt) {
  const strips = [], paths = [];
  const quad = (x, z, ux, uz, from, to, left, right, half) => {
    const code = stripCode(strip.garden, half);
    const corner = (t, s) => strips.push(x + ux * t - uz * s, 0.012, z + uz * t + ux * s, s, t, code);
    corner(from, left); corner(to, left); corner(to, right);
    corner(to, right); corner(from, right); corner(from, left);
  };
  for (const [records, dx, dz] of tables) for (let o = 0; o < records.length; o += recordFloats) {
    const width = records[o + 6], lift = records[o + 21];
    // The beds beside a very short wall cover its foot. Walls that stand on a roof or over a passage have no ground of their own.
    if (width < 2.5 || records[o + 7] < 2.4 || lift > 2.5) continue;
    const x = records[o] + dx, z = records[o + 1] + dz, ux = records[o + 4], uz = records[o + 5], nx = uz, nz = -ux;
    const green = (t, out) => kindAt(x + ux * t + nx * out, z + uz * t + nz * out) === cover.grass;
    const count = Math.max(1, Math.round(width / 1.5)), each = width / count;
    for (let i = 0, from = -1; i <= count; i++) {
      const on = i < count && (green((i + 0.5) * each, 1.7) || green((i + 0.5) * each, 2.6));
      if (on && from < 0) from = i;
      if (on || from < 0) continue;
      // Around a corner the beds of two walls meet.
      quad(x, z, ux, uz, from ? from * each : -bedWidth, i < count ? i * each : width + bedWidth, -bedWidth, 0.05, bedWidth);
      from = -1;
    }
    for (const t of doorsOf(records, o)) {
      const a = x + ux * t, b = z + uz * t;
      if (!green(t, 1.7) && !green(t, 2.6)) continue;
      let end = 0;
      for (let d = 2.6; d < farthest; d += step) {
        const kind = kindAt(a + nx * d, b + nz * d);
        // Not through a house, nor close along its corner.
        if (kind === undefined || [-1, 0, 1].some((s) => kindAt(a + nx * d + ux * s * pathHalf, b + nz * d + uz * s * pathHalf) === -1)) break;
        if (kind !== cover.grass && kind !== cover.rock) { end = d; break; }
      }
      // Without paving ahead there is a step in front of the door.
      quad(a, b, nx, nz, 0, end || 1.5, -pathHalf, pathHalf, pathHalf);
      if (end) paths.push(a, b, a + nx * end, b + nz * end);
    }
  }
  return { strips, paths };
}
