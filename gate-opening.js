import earcut from "earcut";
import { gate, passageOutline } from "./domain/passage.js";
import { islandTile } from "./domain/survey-landmarks.js";
import { surveyBounds } from "./survey-view.js";

// The survey closes the King's Gate with a plain wall at both ends of the
// passage. Draw those two walls anew around the arch, along the edge of the
// lining in jetty.js. The old triangles stay in the list without an area, so
// that everything which counts them still finds the others.
export const faces = [6.8, 19.18];
const local = (v, j) => { const x = v[j] - gate.x, z = v[j + 2] - gate.z; return [gate.east * x + gate.south * z, v[j + 1], gate.east * z - gate.south * x]; };

export function openGate(part, key) {
  if (key !== islandTile) return part;
  const { vertices: v, indices, normals, wall } = part, last = v.length / 5, step = normals.length / last;
  const rows = [], sides = [], owners = [], left = Array.from(indices);
  for (const face of faces) {
    const found = [];
    for (let i = 0; i < indices.length; i += 3) {
      const corners = [0, 1, 2].map((k) => local(v, indices[i + k] * 5));
      if (corners.every((p) => Math.abs(p[2] - face) < 0.06) && Math.min(...corners.map((p) => p[0])) < -2.45 && Math.max(...corners.map((p) => p[0])) > 2.45) found.push(i);
    }
    if (!found.length) continue;
    const ids = [...new Set(found.flatMap((i) => [indices[i], indices[i + 1], indices[i + 2]]))];
    const across = (i) => local(v, i * 5)[0], height = (i) => v[i * 5 + 1];
    const pick = (side, up) => ids.filter((i) => Math.sign(across(i)) === side).sort((a, b) => up * (height(b) - height(a)))[0];
    const [footWest, footEast, topWest, topEast] = [pick(-1, -1), pick(1, -1), pick(-1, 1), pick(1, 1)];
    if (found.length !== 2 || [footWest, footEast, topWest, topEast].includes(undefined)) throw Error("The wall of the gate has changed");
    // Every corner of the opening lies between the two feet, at its own height.
    const place = (x, y) => {
      const t = (x - across(footWest)) / (across(footEast) - across(footWest)), mix = (k) => v[footWest * 5 + k] + t * (v[footEast * 5 + k] - v[footWest * 5 + k]);
      const rise = (y - mix(1)) / (height(topWest) - height(footWest));
      return [mix(0), y, mix(2), mix(3) + rise * (v[topWest * 5 + 3] - v[footWest * 5 + 3]), mix(4) + rise * (v[topWest * 5 + 4] - v[footWest * 5 + 4])];
    };
    const foot = Math.max(height(footWest), height(footEast));
    const ring = [[footWest], ...passageOutline.map(([x, y]) => [undefined, x, Math.max(foot, y)]), [footEast], [topEast], [topWest]];
    const numbers = ring.map(([id, x, y]) => {
      if (id !== undefined) return id;
      rows.push(...place(x, y));
      for (let k = 0; k < step; k++) sides.push(normals[indices[found[0]] * step + k]);
      owners.push(wall[indices[found[0]]]);
      return last + owners.length - 1;
    });
    const flat = ring.flatMap(([id, x, y]) => id === undefined ? [x, y] : [across(id), height(id)]);
    const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const [a, b, c] = [0, 1, 2].map((k) => local(v, indices[found[0] + k] * 5)), way = Math.sign(turn(a, b, c)), pieces = earcut(flat);
    for (let i = 0; i < pieces.length; i += 3) {
      const three = pieces.slice(i, i + 3), at = three.map((k) => [flat[2 * k], flat[2 * k + 1]]);
      if (Math.sign(turn(...at)) !== way) three.reverse();
      left.push(...three.map((k) => numbers[k]));
    }
    for (const i of found) left[i + 1] = left[i + 2] = left[i];
  }
  if (!owners.length) return part;
  const join = (Kind, a, b) => { const all = new Kind(a.length + b.length); all.set(a); all.set(b, a.length); return all; };
  const next = { vertices: join(Float32Array, v, rows), normals: join(Int8Array, normals, sides), wall: join(Float32Array, wall, owners), indices: new (last + owners.length > 65535 ? Uint32Array : Uint16Array)(left) };
  return { ...part, ...next, boxes: surveyBounds(next.vertices, 5, next.indices) };
}
