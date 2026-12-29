// What one can stand on besides the terrain and the bridges of deck-height.js.
// Whoever draws such a surface marks its triangles with tread(), and the very
// triangles that are drawn answer here. So feet cannot disagree with the picture.
const cell = 8, floors = new Map();
const key = (i, j) => (i + 32768) * 65536 + j + 32768;
let laid = 0;
// Grows with every new floor, for whoever keeps a height.
export const floorsLaid = () => laid;

// In the worker: the marked triangles of the parts, listed by cell. What lies
// under the terrain or under water is left out. Triangles share the corners that are
// the same to the last bit, which saves a third to a half.
export function packFloor(parts, heightAt) {
  const xyz = [], corners = [], known = new Map(), cells = new Map();
  // A number is enough to find candidates. Compare all three coordinates
  // exactly, including stacked decks and any collisions of the horizontal key.
  const next = [];
  function corner(x, y, z) {
    const key = x * 65536 + z, first = known.get(key);
    for (let i = first; i !== undefined; i = next[i]) {
      const a = i * 3;
      if (xyz[a] === x && xyz[a + 1] === y && xyz[a + 2] === z) return i;
    }
    const i = xyz.length / 3;
    xyz.push(x, y, z);
    next.push(first);
    known.set(key, i);
    return i;
  }
  for (const part of parts) if (part?.treads) for (let r = 0; r < part.treads.length; r += 2)
    for (let i = part.treads[r]; i < part.treads[r + 1]; i += 3) {
      // Read the three vertices in place. The shoreline alone has over 100,000 corners.
      const { xyz: v, index } = part, a = 3 * index[i], b = 3 * index[i + 1], c = 3 * index[i + 2];
      const ax = v[a], ay = v[a + 1], az = v[a + 2], bx = v[b], by = v[b + 1], bz = v[b + 2], cx = v[c], cy = v[c + 1], cz = v[c + 2];
      if (ay < Math.max(0, heightAt(ax, az)) && by < Math.max(0, heightAt(bx, bz)) && cy < Math.max(0, heightAt(cx, cz))) continue;
      const ux = bx - ax, uz = bz - az, vx = cx - ax, vz = cz - az, flat = Math.abs(ux * vz - uz * vx);
      const uy = by - ay, vy = cy - ay, area = Math.hypot(uy * vz - uz * vy, flat, ux * vy - uy * vx);
      // Nobody stands on a face steeper than 60 degrees, or on a sliver.
      if (flat < 1e-4 || flat < 0.5 * area) continue;
      const n = corners.length / 3;
      corners.push(corner(ax, ay, az), corner(bx, by, bz), corner(cx, cy, cz));
      const w = Math.floor(Math.min(ax, bx, cx) / cell), e = Math.floor(Math.max(ax, bx, cx) / cell);
      const s = Math.floor(Math.min(az, bz, cz) / cell), t = Math.floor(Math.max(az, bz, cz) / cell);
      for (let p = w; p <= e; p++) for (let q = s; q <= t; q++) {
        const list = cells.get(key(p, q));
        if (list) list.push(n); else cells.set(key(p, q), [n]);
      }
    }
  const keys = Float64Array.from(cells.keys()), starts = new Uint32Array(keys.length + 1);
  let i = 0;
  for (const rows of cells.values()) {
    starts[i + 1] = starts[i] + rows.length;
    i++;
  }
  const smallest = (most) => (most <= 65536 ? Uint16Array : Uint32Array);
  const list = new (smallest(corners.length / 3))(starts[i]);
  i = 0;
  for (const rows of cells.values()) list.set(rows, starts[i++]);
  return { xyz: Float32Array.from(xyz), corners: smallest(xyz.length / 3).from(corners), keys, starts, list };
}

// `name` replaces an earlier floor of the same owner, and no floor takes it away.
const owners = new Map();
export function layFloor(name, floor) {
  const old = owners.get(name);
  if (old) for (const k of old.keys) {
    const rest = floors.get(k)?.filter((f) => f.floor !== old);
    if (rest?.length) floors.set(k, rest); else floors.delete(k);
  }
  owners.delete(name);
  if (floor) {
    owners.set(name, floor);
    floor.keys.forEach((k, i) => {
      const entry = { floor, from: floor.starts[i], to: floor.starts[i + 1] }, list = floors.get(k);
      if (list) list.push(entry); else floors.set(k, [entry]);
    });
  }
  laid++;
}

export const floorNear = (x, z) => floors.has(key(Math.floor(x / cell), Math.floor(z / cell)));
// The highest floor at a point, or `ground` where that is higher.
export function floorAt(x, z, ground) {
  const near = floors.size && floors.get(key(Math.floor(x / cell), Math.floor(z / cell)));
  if (!near) return ground;
  let height = ground;
  for (const { floor: { xyz, corners, list }, from, to } of near) for (let i = from; i < to; i++) {
    const first = 3 * list[i], a = 3 * corners[first], b = 3 * corners[first + 1], c = 3 * corners[first + 2], ax = xyz[a], az = xyz[a + 2];
    const ux = xyz[b] - ax, uz = xyz[b + 2] - az, vx = xyz[c] - ax, vz = xyz[c + 2] - az, px = x - ax, pz = z - az;
    const area = ux * vz - uz * vx, s = (px * vz - pz * vx) / area, t = (ux * pz - uz * px) / area;
    if (s < -1e-6 || t < -1e-6 || s + t > 1.000001) continue;
    const y = xyz[a + 1] + s * (xyz[b + 1] - xyz[a + 1]) + t * (xyz[c + 1] - xyz[a + 1]);
    if (y > height) height = y;
  }
  return height;
}
