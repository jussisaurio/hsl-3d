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
  const corner = ([x, y, z]) => {
    let row = known.get(x);
    if (!row) known.set(x, row = new Map());
    let column = row.get(z);
    if (!column) row.set(z, column = new Map());
    if (!column.has(y)) column.set(y, xyz.push(x, y, z) / 3 - 1);
    return column.get(y);
  };
  for (const part of parts) if (part?.treads) for (let r = 0; r < part.treads.length; r += 2)
    for (let i = part.treads[r]; i < part.treads[r + 1]; i += 3) {
      const [a, b, c] = [0, 1, 2].map((k) => { const v = 3 * part.index[i + k]; return part.xyz.subarray(v, v + 3); });
      if ([a, b, c].every(([x, y, z]) => y < Math.max(0, heightAt(x, z)))) continue;
      const ux = b[0] - a[0], uz = b[2] - a[2], vx = c[0] - a[0], vz = c[2] - a[2], flat = Math.abs(ux * vz - uz * vx);
      const uy = b[1] - a[1], vy = c[1] - a[1], area = Math.hypot(uy * vz - uz * vy, flat, ux * vy - uy * vx);
      // Nobody stands on a face steeper than 60 degrees, or on a sliver.
      if (flat < 1e-4 || flat < 0.5 * area) continue;
      const n = corners.length / 3;
      corners.push(corner(a), corner(b), corner(c));
      const [w, e, s, t] = [Math.min(a[0], b[0], c[0]), Math.max(a[0], b[0], c[0]), Math.min(a[2], b[2], c[2]), Math.max(a[2], b[2], c[2])].map((v) => Math.floor(v / cell));
      for (let p = w; p <= e; p++) for (let q = s; q <= t; q++) {
        const list = cells.get(key(p, q));
        if (list) list.push(n); else cells.set(key(p, q), [n]);
      }
    }
  const keys = Float64Array.from(cells.keys()), starts = new Uint32Array(keys.length + 1);
  [...cells.values()].forEach((list, i) => { starts[i + 1] = starts[i] + list.length; });
  const smallest = (most) => (most <= 65536 ? Uint16Array : Uint32Array);
  return { xyz: Float32Array.from(xyz), corners: smallest(xyz.length / 3).from(corners), keys, starts, list: smallest(corners.length / 3).from([...cells.values()].flat()) };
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
