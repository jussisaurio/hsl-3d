// Which faces of the surveyed houses a phone draws from high above: writes
// public/from-above.bin, which from-above.js reads. The houses of a tile are drawn from 32 directions at four heights each,
// with the pixels of a phone 600 m up: 80 cm straight below, more at a slant. A face stays
// if it fills `least` pixels of any of the pictures, or if without it a hole of two by
// two pixels opened in one of them, in a roof even of one: at night lit walls shone through. Floors, thin edges and what other houses always
// hide go. Run it again when the survey or its repairs change, tests/from-above.test.js
// counts the faces: node bake-from-above.js [tile ...] (with tiles it only counts)
import { writeFileSync } from "node:fs";
import { surveySheet, tileKeys } from "./building-survey.js";
import { packFaces } from "./from-above.js";
import { ready } from "./bake-solids.js";

const pixel = .8, least = 9, deep = 1, heights = [20, 35, 60, 80], turns = 32;

// Draws faces that `on` holds, or all: the nearest face and its depth for each pixel.
function draw({ v, index, first }, { wide, cell, a, e, x0, z0 }, depth, face, on) {
  const dx = Math.cos(e) * Math.cos(a), dy = Math.sin(e), dz = Math.cos(e) * Math.sin(a);
  // Right and up of the picture.
  const rx = -Math.sin(a), rz = Math.cos(a), ux = -Math.sin(e) * Math.cos(a), uy = Math.cos(e), uz = -Math.sin(e) * Math.sin(a);
  const n = v.length / 5, px = new Float32Array(n), py = new Float32Array(n), pz = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = v[i * 5] - x0, y = v[i * 5 + 1], z = v[i * 5 + 2] - z0;
    px[i] = (x * rx + z * rz) / cell + wide / 2;
    py[i] = (x * ux + y * uy + z * uz) / cell + wide / 2;
    pz[i] = x * dx + y * dy + z * dz;
  }
  for (let t = 0; t < index.length; t += 3) {
    if (on && !on[first + t / 3]) continue;
    const i = index[t], j = index[t + 1], k = index[t + 2], ax = px[i], ay = py[i], bx = px[j], by = py[j], cx = px[k], cy = py[k];
    const left = Math.max(0, Math.ceil(Math.min(ax, bx, cx))), right = Math.min(wide - 1, Math.floor(Math.max(ax, bx, cx))), low = Math.max(0, Math.ceil(Math.min(ay, by, cy))), high = Math.min(wide - 1, Math.floor(Math.max(ay, by, cy)));
    if (left > right || low > high) continue;
    const area = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay);
    if (Math.abs(area) < 1e-6) continue;
    const bX = (cy - ay) / area, bY = (ax - cx) / area, cX = (ay - by) / area, cY = (bx - ax) / area, za = pz[i], zb = pz[j] - za, zc = pz[k] - za;
    for (let y = low; y <= high; y++) for (let x = left; x <= right; x++) {
      const b = (x - ax) * bX + (y - ay) * bY, c = (x - ax) * cX + (y - ay) * cY;
      if (b < 0 || c < 0 || b + c > 1) continue;
      const z = za + b * zb + c * zc, at = y * wide + x;
      if (z > depth[at] + .02) { depth[at] = z; face[at] = first + t / 3; }
    }
  }
}

export function facesFromAbove(sheets) {
  const west = Math.min(...sheets.map((s) => s.min[0])), east = Math.max(...sheets.map((s) => s.max[0])), north = Math.min(...sheets.map((s) => s.min[2])), south = Math.max(...sheets.map((s) => s.max[2]));
  const wide = Math.ceil((Math.hypot(east - west, south - north) + 2 * 40) / pixel), views = [];
  for (let turn = 0; turn < turns; turn++) for (const height of heights) views.push({ wide, cell: pixel / Math.sin(height * Math.PI / 180), a: turn / turns * 2 * Math.PI, e: height * Math.PI / 180, x0: (west + east) / 2, z0: (north + south) / 2 });
  let count = 0;
  const parts = sheets.map(({ vertices: v, indices: index }) => { const first = count; count += index.length / 3; return { v, index, first }; });
  // Whether it looks up, as a roof does.
  const roof = new Uint8Array(count);
  for (const { v, index, first } of parts) for (let t = 0; t < index.length; t += 3) {
    const [a, b, c] = [5 * index[t], 5 * index[t + 1], 5 * index[t + 2]], ux = v[b] - v[a], uy = v[b + 1] - v[a + 1], uz = v[b + 2] - v[a + 2], wx = v[c] - v[a], wy = v[c + 1] - v[a + 1], wz = v[c + 2] - v[a + 2];
    const x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx;
    roof[first + t / 3] = y > .3 * Math.hypot(x, y, z) ? 1 : 0;
  }
  const picture = () => [new Float32Array(wide * wide), new Int32Array(wide * wide)], [depth, face] = picture(), [behind, other] = picture();
  const take = (view, d, f, on) => { d.fill(-1e4); f.fill(-1); for (const part of parts) draw(part, view, d, f, on); };
  const on = new Uint8Array(count), won = new Uint32Array(count);
  for (const view of views) {
    take(view, depth, face);
    won.fill(0);
    for (let i = 0; i < face.length; i++) if (face[i] >= 0) won[face[i]]++;
    for (let i = 0; i < count; i++) if (won[i] >= least) on[i] = 1;
  }
  for (const view of views) {
    take(view, depth, face);
    take(view, behind, other, on);
    const hole = (i) => depth[i] - behind[i] > deep;
    for (let i = 0; i < face.length; i++) if (roof[face[i]] && hole(i)) on[face[i]] = 1;
    for (let i = 0; i < face.length - wide - 1; i++) if (hole(i) && hole(i + 1) && hole(i + wide) && hole(i + wide + 1)) on[face[i]] = on[face[i + 1]] = on[face[i + wide]] = on[face[i + wide + 1]] = 1;
  }
  return on;
}

if (process.argv[1]?.endsWith("bake-from-above.js")) {
  await ready();
  const wanted = process.argv.slice(2), lists = [];
  let faces = 0, stay = 0;
  for (const key of wanted.length ? wanted : tileKeys()) {
    const sheets = [];
    for (let i = 0, sheet; (sheet = surveySheet(key, i)); i++) sheets.push(sheet);
    if (!sheets.length) continue;
    const on = facesFromAbove(sheets);
    let at = 0;
    for (const [i, { indices }] of sheets.entries()) lists.push({ name: key + "-" + i, on: on.subarray(at, at += indices.length / 3) });
    faces += on.length;
    stay += on.reduce((n, v) => n + v, 0);
    console.log(key, on.length, "faces");
  }
  console.log(faces, "faces,", stay, "stay");
  if (!wanted.length) writeFileSync("public/from-above.bin", packFaces(lists));
}
