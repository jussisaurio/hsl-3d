// Cuts triangles at the edge of their tile. Neighbours both hold what crosses it,
// and a shader that throws the rest away would cost every pixel of the city: the
// card can only skip hidden walls when none of them may turn out to be a hole.
import { tileSize } from "./grid.js";

const inside = (p, size) => p[0] >= 0 && p[2] >= 0 && p[0] <= size && p[2] <= size;
// Corners are lists that begin with x, y, z. What follows is interpolated along.
// Returns the corners of what is left, in the same order around, or nothing.
export function clipCorners(corners, size = tileSize) {
  if (corners.every((p) => inside(p, size))) return corners;
  for (const [axis, edge, sign] of [[0, 0, 1], [0, size, -1], [2, 0, 1], [2, size, -1]]) {
    const kept = [];
    let a = corners.at(-1);
    for (const b of corners) {
      const u = sign * (a[axis] - edge), v = sign * (b[axis] - edge);
      if (u * v < 0) {
        // From the same end on both sides of the edge, so that neighbours agree.
        const [p, q, t] = u < 0 ? [a, b, u / (u - v)] : [b, a, v / (v - u)];
        const cut = p.map((n, k) => n + (q[k] - n) * t);
        cut[axis] = edge;
        kept.push(cut);
      }
      if (v >= 0) kept.push(b);
      a = b;
    }
    corners = kept;
    if (corners.length < 3) return [];
  }
  // A wall that only touches the edge has no area.
  return corners;
}

// Loose triangles of the mapped houses. Normal and wall hold for a whole triangle.
export function clipHouses(houses, size = tileSize) {
  const { xyz, normals, wall } = houses;
  if (!xyz) return houses;
  const out = { xyz: [], normals: [], wall: [] };
  let whole = true;
  for (let i = 0; i < wall.length; i += 3) {
    const corners = [0, 1, 2].map((k) => [xyz[3 * (i + k)], xyz[3 * (i + k) + 1], xyz[3 * (i + k) + 2]]), left = clipCorners(corners, size);
    whole &&= left === corners;
    for (let k = 2; k < left.length; k++) for (const p of [left[0], left[k - 1], left[k]]) {
      out.xyz.push(...p);
      out.normals.push(normals[3 * i], normals[3 * i + 1], normals[3 * i + 2]);
      out.wall.push(wall[i]);
    }
  }
  return whole ? houses : { ...houses, xyz: new Float32Array(out.xyz), normals: new Int8Array(out.normals), wall: new Float32Array(out.wall) };
}

// Indexed positions, as the first picture of the city has them.
export function clipIndexed(positions, indices, size = tileSize) {
  const more = [], left = [], at = (i) => [positions[3 * i], positions[3 * i + 1], positions[3 * i + 2]];
  let count = positions.length / 3, cut = false;
  for (let i = 0; i < indices.length; i += 3) {
    const ids = [indices[i], indices[i + 1], indices[i + 2]], corners = ids.map(at), rest = clipCorners(corners, size);
    if (rest === corners) { left.push(...ids); continue; }
    cut = true;
    const own = rest.map((p) => { const k = corners.indexOf(p); if (k >= 0) return ids[k]; more.push(...p); return count++; });
    for (let k = 2; k < own.length; k++) left.push(own[0], own[k - 1], own[k]);
  }
  if (!cut) return { positions, indices };
  const all = new Float32Array(count * 3);
  all.set(positions);
  all.set(more, positions.length);
  return { positions: all, indices: count > 65535 ? new Uint32Array(left) : new Uint16Array(left) };
}
