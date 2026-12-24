import { footprintBlocked } from "../domain/footprints.js";

// What is in the way of a camera, and of what it looks at. Roofs come from a
// grid of two metres, trees as the size of their crowns.

// All trees between here and `reach` away, collected once for a shot that is
// being prepared. Rows of x, z, crown radius and height.
export function thicket(world, x, z, reach) {
  const rows = [];
  world.trees(x, z, reach, (a, b, r, h) => rows.push(a, b, r, h));
  return rows;
}

// The highest thing within `r` of a point.
export function topAt(world, x, z, r = 2) {
  let top = world.ground(x, z);
  for (let a = -r; a <= r; a += r) for (let b = -r; b <= r; b += r) top = Math.max(top, world.roof(x + a, z + b) || -Infinity);
  return top;
}

// Free air around the eye, in metres, no more than `enough`. Below nought it
// stands inside something.
export function freedom(world, trees, { x, y, z }, enough = 3) {
  let free = Math.min(enough, y - world.ground(x, z));
  for (const r of [0, 1, 2, 3]) {
    if (r >= free) break;
    for (let i = 0; i < (r ? 8 : 1); i++) {
      const a = i * Math.PI / 4;
      if (world.roof(x + r * Math.sin(a), z + r * Math.cos(a)) > y - 0.6) { free = Math.min(free, r - 1); break; }
    }
  }
  for (let i = 0; i < trees.length; i += 4) {
    const away = Math.hypot(trees[i] - x, trees[i + 1] - z), r = trees[i + 2], h = trees[i + 3];
    if (away > r + enough) continue;
    const base = world.ground(trees[i], trees[i + 1]), up = y - base;
    if (up > h + enough) continue;
    // Under the crown only the trunk is in the way.
    const gap = up < 0.24 * h - 0.4 ? away - 0.5 : Math.max(away - r, up - h);
    free = Math.min(free, gap);
  }
  return free;
}

// Share of the line from the eye to a point that nothing covers: 0 behind a
// house, between 0 and 1 through leaves. The last metres belong to the subject.
export function sight(world, trees, eye, x, y, z, skip = 3) {
  const dx = x - eye.x, dy = y - eye.y, dz = z - eye.z, far = Math.hypot(dx, dz);
  if (far < skip) return 1;
  const step = Math.max(1.5, far / 160);
  for (let d = 1.5; d < far - skip; d += step) {
    const k = d / far, a = eye.x + dx * k, b = eye.z + dz * k, h = eye.y + dy * k;
    if (world.roof(a, b) > h - 0.3 || world.ground(a, b) > h + 0.15) return 0;
  }
  let open = 1;
  for (let i = 0; i < trees.length; i += 4) {
    const u = trees[i] - eye.x, v = trees[i + 1] - eye.z, k = (u * dx + v * dz) / (far * far);
    if (k <= 0 || k * far > far - skip) continue;
    const off = Math.abs(u * dz - v * dx) / far, r = trees[i + 2], h = trees[i + 3];
    if (off > r) continue;
    const up = eye.y + dy * k - world.ground(trees[i], trees[i + 1]);
    if (up > h) continue;
    if (up < 0.24 * h) open *= off < 0.45 ? 0.5 : 1;
    else open *= 0.25 + 0.75 * (off / r) ** 2;
    if (open < 0.05) return 0;
  }
  return open;
}

// Lamp posts, masts and shelters close to a low camera.
export function crowded(world, { x, z }, room = 1.3) {
  if (footprintBlocked(x, z, room * 0.6)) return true;
  const near = world.posts(x, z, 9, true);
  for (let i = 0; i < near.length; i += 3) if (near[i + 2] < 0.15 && Math.hypot(near[i], near[i + 1]) < room) return true;
  for (const stop of world.stops.nearest(x, z)) {
    const at = stop.shelter ?? stop;
    if (Math.hypot(at.x - x, at.z - z) < (stop.shelter ? 4.2 : 1.6)) return true;
  }
  return false;
}

// Planters, bins and parked cars right in front of a lens near the ground.
export function cluttered({ x, z }, to, reach = 11, spread = 0.42) {
  const way = Math.atan2(to.x - x, to.z - z);
  for (let r = 1; r <= reach; r += 0.8) for (let a = -spread; a <= spread; a += spread / 3)
    if (footprintBlocked(x + r * Math.sin(way + a), z + r * Math.cos(way + a), 0.15)) return true;
  return false;
}
