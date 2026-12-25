import { anyFootprint, footprintBlocked } from "../domain/footprints.js";
import { kit, solids } from "../domain/street-kit.js";

// What is in the way of a camera, and of what it looks at. Roofs come from a
// grid of two metres, trees as the size of their crowns.

// All trees between here and `reach` away, collected once for a shot that is
// being prepared. Rows of x, z, crown radius and height.
export function thicket(world, x, z, reach) {
  const rows = [];
  world.trees(x, z, reach, (a, b, r, h) => rows.push(a, b, r, h));
  return rows;
}

// Free air around the eye, in metres, no more than `enough`. Below nought it
// stands inside something.
export function freedom(world, trees, { x, y, z }, enough = 3) {
  let free = Math.min(enough, y - world.ground(x, z));
  for (const r of [0, 1, 2, 3, 5]) {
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
  // Up to 8 m the search covers a disk, beyond that only a ring.
  const near = world.posts(x, z, 8, true);
  for (let i = 0; i < near.length; i += 3) if (near[i + 2] < 0.15 && Math.hypot(near[i], near[i + 1]) < room) return true;
  for (const stop of world.stops.nearest(x, z)) {
    const at = stop.shelter ?? stop;
    if (Math.hypot(at.x - x, at.z - z) < (stop.shelter ? 4.2 : 1.6)) return true;
  }
  return false;
}

// A bus or tram that stands where the lens stands, or right in front of it.
export function parked(feed, subject, eye, to) {
  const dx = to.x - eye.x, dz = to.z - eye.z, far = Math.hypot(dx, dz) || 1;
  return feed.vehicles.some((v) => {
    if (v.id === subject || v.speed > 2 || Math.abs(v.x - eye.x) > 80 || Math.abs(v.z - eye.z) > 80) return false;
    const half = v.mode === "bus" ? 6.5 : v.mode === "train" ? 38 : 14, a = v.angle * Math.PI / 180;
    for (let s = -half; s <= half; s += 3) {
      const u = v.x + s * Math.sin(a) - eye.x, w = v.z - s * Math.cos(a) - eye.z, along = (u * dx + w * dz) / far;
      if (Math.hypot(u, w) < 4 || (along > 0 && along < Math.min(60, far) && Math.abs(u * dz - w * dx) / far < 2.4 + 0.06 * along)) return true;
    }
    return false;
  });
}

// Will a low camera meet another vehicle within the next seconds? `eyeAt` says
// where it is after t seconds.
export function meets(feed, subject, eyeAt, seconds = 9) {
  for (let t = 0; t <= seconds; t += 0.5) {
    const eye = eyeAt(t);
    if (feed.vehicles.some((v) => {
      if (v.id === subject || Math.abs(v.x - eye.x) > 160 || Math.abs(v.z - eye.z) > 160) return false;
      const a = v.angle * Math.PI / 180, dx = eye.x - v.x, dz = eye.z - v.z;
      return Math.abs(dx * Math.cos(a) + dz * Math.sin(a)) < 2.8 && Math.abs(dx * Math.sin(a) - dz * Math.cos(a) - (v.speed || 0) * t) < (v.mode === "bus" ? 9 : 17);
    })) return true;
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

// Advertising columns and parasols are as tall as a tram, and hide it from a
// lens at the height of a person.
const tall = [kit.column, kit.terrace].map((kind) => solids[kind]);
export function screened(eye, to, reach = 90) {
  const dx = to.x - eye.x, dz = to.z - eye.z, far = Math.hypot(dx, dz) || 1;
  for (let d = 1; d < Math.min(reach, far - 3); d += 0.7) {
    const x = eye.x + dx * d / far, z = eye.z + dz * d / far, room = 0.4 + 1.2 * d / far;
    if (anyFootprint(x, z, (frame) => frame.boxes.some((box) => tall.some(([a, b]) => a === box.halfLength && b === box.halfDepth) &&
      Math.hypot(x - frame.x, z - frame.z) < box.halfLength + room))) return true;
  }
  return false;
}

// A mast or a trunk a few steps before a still camera cuts its picture in two.
export function split(world, eye, to, reach = 6, spread = 0.7) {
  const near = world.posts(eye.x, eye.z, reach, true), x = to.x - eye.x, z = to.z - eye.z;
  for (let i = 0; i < near.length; i += 3) {
    const across = near[i] * z - near[i + 1] * x, along = near[i] * x + near[i + 1] * z;
    if (Math.abs(Math.atan2(across, along)) < spread) return true;
  }
  return false;
}

// Masts and trunks right in front of a long lens are thick bars.
export function bars(world, eye, to) {
  const x = to.x - eye.x, z = to.z - eye.z;
  let n = 0;
  for (const range of [8, 17, 26]) {
    const near = world.posts(eye.x, eye.z, range, true);
    for (let i = 0; i < near.length; i += 3) {
      const along = near[i] * x + near[i + 1] * z;
      if (near[i + 2] < 0.15 && along > 0 && Math.abs(near[i] * z - near[i + 1] * x) < 0.12 * along) n++;
    }
  }
  return n;
}

// A post that stands before the subject itself, seen from a lens that follows
// it past the given points.
export function barred(world, eye, points) {
  for (const range of [8, 17, 26]) {
    const near = world.posts(eye.x, eye.z, range, true);
    for (let i = 0; i < near.length; i += 3) {
      if (near[i + 2] >= 0.15) continue;
      for (const to of points) {
        const x = to.x - eye.x, z = to.z - eye.z, along = near[i] * x + near[i + 1] * z;
        if (along > 0 && Math.abs(near[i] * z - near[i + 1] * x) < 0.04 * along) return true;
      }
    }
  }
  return false;
}

// The roof of a shelter between a low lens and what it looks at.
export function sheltered(world, eye, to, reach = 45) {
  const dx = to.x - eye.x, dz = to.z - eye.z, far = Math.hypot(dx, dz) || 1;
  for (let d = 0; d <= Math.min(reach, far); d += 15)
    for (const { shelter } of world.stops.nearest(eye.x + dx * d / far, eye.z + dz * d / far)) {
      if (!shelter) continue;
      const u = shelter.x - eye.x, v = shelter.z - eye.z, along = (u * dx + v * dz) / far, off = Math.abs(u * dz - v * dx) / far;
      if (along > -3 && along < reach && off < 2.6 + 0.08 * along) return true;
    }
  return false;
}
