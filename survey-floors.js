import { surveyBounds } from "./survey-bounds.js";

// The survey closes every house at the bottom. That floor lies on the ground and
// looks down, so no eye is ever below it, and yet it is an eighth of all the
// triangles of the houses. Undersides of bays, arches and roofs stay: they hang
// higher than `low` metres over the ground at one of their corners.
const low = 0.3, downward = -0.3;

// part: a sheet as wall-frames.js and roof-frames.js leave it. heightAt: the ground.
// The order of what stays is kept. Corners that only a floor used go with it.
export function dropFloors(part, heightAt) {
  const { vertices: v, normals, wall, indices, above } = part, count = v.length / 5, size = normals.length / count;
  const kept = new indices.constructor(indices.length), place = new Int32Array(count).fill(-1);
  const seen = above && new Uint8Array(indices.length / 3);
  let used = 0, corners = 0;
  const lies = (o) => v[o + 1] - heightAt(v[o], v[o + 2]) < low;
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i] * 5, b = indices[i + 1] * 5, c = indices[i + 2] * 5;
    const ux = v[b] - v[a], uy = v[b + 1] - v[a + 1], uz = v[b + 2] - v[a + 2];
    const wx = v[c] - v[a], wy = v[c + 1] - v[a + 1], wz = v[c + 2] - v[a + 2];
    const x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx;
    if (y < downward * Math.hypot(x, y, z) && lies(a) && lies(b) && lies(c)) continue;
    // Faces that came later, see gate-opening.js, are not in the list.
    if (above) seen[used / 3] = above[i / 3] ?? 1;
    for (let k = 0; k < 3; k++) kept[used++] = indices[i + k];
  }
  if (used === indices.length && !above) return part;
  for (let i = 0; i < used; i++) place[kept[i]] = 0;
  for (let i = 0; i < count; i++) if (!place[i]) place[i] = corners++;
  const next = { vertices: new Float32Array(corners * 5), normals: new normals.constructor(corners * size), wall: new wall.constructor(corners) };
  for (let i = 0; i < count; i++) {
    const to = place[i];
    if (to < 0) continue;
    for (let k = 0; k < 5; k++) next.vertices[to * 5 + k] = v[i * 5 + k];
    for (let k = 0; k < size; k++) next.normals[to * size + k] = normals[i * size + k];
    next.wall[to] = wall[i];
  }
  const Indices = corners <= 65535 ? Uint16Array : Uint32Array, list = new Indices(used);
  for (let i = 0; i < used; i++) list[i] = place[kept[i]];
  return { ...part, ...next, indices: list, ...above && { above: seen.subarray(0, used / 3) }, boxes: surveyBounds(next.vertices, 5, list) };
}
