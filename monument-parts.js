import * as T from "three";
import { joinEdges } from "./join-edges.js";

// Runs in tools/bake-monuments.js: a light copy of each model for the distance, and one
// draw for all monuments of a tile.

// Collapse vertices that share a cell and a facing onto one of them. Every
// cell keeps a common anchor, so neighbouring faces still meet at corners.
export function farIndex(position, normal, finish, near, size = 1.2) {
  const anchors = new Map(), kept = new Map(), swap = new Uint32Array(finish.length), side = (n) => Math.round(n * 1.4) + 1;
  const list = [], seen = new Set();
  const cellOf = (i) => Math.floor(position[i * 3] / size) * 73856093 ^ Math.floor(position[i * 3 + 1] / size) * 19349663 ^ Math.floor(position[i * 3 + 2] / size) * 83492791;
  const used = new Uint8Array(finish.length);
  for (const i of near) used[i] = 1;
  const away = (i, a) => (position[i * 3] - position[a * 3]) ** 2 + (position[i * 3 + 1] - position[a * 3 + 1]) ** 2 + (position[i * 3 + 2] - position[a * 3 + 2]) ** 2;
  const groups = [];
  for (let i = 0; i < finish.length; i++) {
    if (!used[i]) continue;
    const cell = cellOf(i), a = anchors.get(cell) ?? i;
    if (a === i) anchors.set(cell, i);
    const key = cell + "," + (side(normal[i * 3]) * 16 + side(normal[i * 3 + 1]) * 4 + side(normal[i * 3 + 2])) + "," + finish[i];
    // Hashed cells can collide; distant strangers stay apart.
    const o = kept.get(key), far = away(i, a);
    if (o === undefined || away(i, o.at) > 3 * size * size) { const g = { at: i, far }; kept.set(key, g); groups[i] = g; }
    else { if (far < o.far) { o.at = i; o.far = far; } groups[i] = o; }
  }
  for (let i = 0; i < swap.length; i++) swap[i] = groups[i]?.at ?? i;
  for (let i = 0; i < near.length; i += 3) {
    const a = swap[near[i]], b = swap[near[i + 1]], c = swap[near[i + 2]];
    if (a === b || b === c || c === a) continue;
    const key = [a, b, c].sort((p, q) => p - q).join();
    if (!seen.has(key)) { seen.add(key); list.push(a, b, c); }
  }
  return list;
}

// That copy again with fewer and fewer triangles, by how many metres its surface may be
// off. A flat wall is cut into cells for its light, and one stays whole where the light
// is even. monument-draw.js takes the last whose error is small on the screen. All but the
// first are only for far away, and nobody sees from there what looks straight down.
export const farSteps = [0.3, 0.75, 1.5, 2.2, 3.2];
const evenLight = 60, alike = 0.8 * 127 * 127;
export function farCopies(position, normal, finish, uv, list) {
  const same = (a, b, plain) => {
    a *= 4;
    b *= 4;
    return finish[a] === finish[b] && (plain || normal[a] * normal[b] + normal[a + 1] * normal[b + 1] + normal[a + 2] * normal[b + 2] > alike &&
      Math.abs(finish[a + 1] - finish[b + 1]) <= evenLight && Math.abs(finish[a + 2] - finish[b + 2]) <= evenLight);
  };
  const apartIn = (a, b) => Math.abs(uv[a * 2] - uv[b * 2]) + Math.abs(uv[a * 2 + 1] - uv[b * 2 + 1]);
  // Within ten degrees and a quarter of the light. Curved roofs got dark wedges without it.
  const shows = (c, corners, shares) => {
    let x = 0, y = 0, z = 0, open = 0, glow = 0;
    for (let k = 0; k < 3; k++) {
      const o = corners[k] * 4, s = shares[k];
      x += normal[o] * s; y += normal[o + 1] * s; z += normal[o + 2] * s;
      open += finish[o + 1] * s; glow += finish[o + 2] * s;
    }
    c *= 4;
    return x * normal[c] + y * normal[c + 1] + z * normal[c + 2] > 0.985 * 127 * Math.hypot(x, y, z) && Math.abs(open - finish[c + 1]) < 60 && Math.abs(glow - finish[c + 2]) < 60;
  };
  const up = (_, i, all) => {
    i -= i % 3;
    const [a, b, c] = [all[i] * 3, all[i + 1] * 3, all[i + 2] * 3], ux = position[b] - position[a], uy = position[b + 1] - position[a + 1], uz = position[b + 2] - position[a + 2];
    const vx = position[c] - position[a], vy = position[c + 1] - position[a + 1], vz = position[c + 2] - position[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    return y > -0.9 * Math.hypot(x, y, z);
  };
  return joinEdges(position, list, same, apartIn, farSteps, shows).map((copy, i) => i ? copy.filter(up) : copy);
}

// Join models in the frame of the first. Each keeps its own sphere and
// ranges, so it is culled and simplified independently of the others.
export function joinSites(meshes) {
  const [first] = meshes, count = meshes.reduce((n, m) => n + m.attributes.finish.array.length / 4, 0);
  const attributes = Object.fromEntries(Object.entries(first.attributes).map(([name, a]) =>
    [name, { ...a, array: new a.array.constructor(count * a.itemSize) }]));
  const index = new (count > 65535 ? Uint32Array : Uint16Array)(meshes.reduce((n, m) => n + m.index.length, 0));
  const back = new T.Matrix4().makeRotationY(first.yaw).setPosition(first.x, first.y, first.z).invert(), v = new T.Vector3();
  // One stage after the other, each with all sites, so that neighbours join into one draw.
  const stages = first.parts[0].stages?.length ?? 0, sizes = [(p) => p.far[1], ...Array.from({ length: stages }, (_, k) => (p) => p.stages[k].range[1]), (p) => p.near[1]];
  const next = [];
  let base = 0, sum = 0;
  for (const size of sizes) { next.push(sum); sum += meshes.reduce((n, m) => n + size(m.parts[0]), 0); }
  const parts = [];
  for (const mesh of meshes) {
    const [part] = mesh.parts, n = mesh.attributes.finish.array.length / 4;
    const move = back.clone().multiply(new T.Matrix4().makeRotationY(mesh.yaw).setPosition(mesh.x, mesh.y, mesh.z));
    const spin = new T.Matrix3().setFromMatrix4(move);
    for (const [name, { array, itemSize }] of Object.entries(mesh.attributes)) {
      const out = attributes[name].array, o = base * itemSize;
      out.set(array, o);
      if (mesh !== first && name === "position") for (let i = 0; i < n; i++) v.fromArray(array, i * 3).applyMatrix4(move).toArray(out, o + i * 3);
      if (mesh !== first && name === "normal") for (let i = 0; i < n; i++)
        v.fromArray(array, i * 4).applyMatrix3(spin).normalize().multiplyScalar(127).round().toArray(out, o + i * 4);
    }
    const put = ([start, size], at) => { for (let i = 0; i < size; i++) index[at + i] = mesh.index[start + i] + base; return [at, size]; };
    const lay = (range, k) => { const at = next[k]; next[k] += range[1]; return put(range, at); };
    parts.push({ ...part, far: lay(part.far, 0), stages: (part.stages ?? []).map(({ off, range }, k) => ({ off, range: lay(range, k + 1) })), near: lay(part.near, stages + 1), centre: v.fromArray(part.centre).applyMatrix4(move).toArray() });
    base += n;
  }
  const whole = new T.Sphere().makeEmpty();
  for (const { centre, radius } of parts) whole.union(new T.Sphere(new T.Vector3(...centre), radius));
  return { ...first, index, attributes, parts, center: whole.center.toArray(), radius: whole.radius };
}

// joinSites() and the kit lay the full forms after all copies for the distance.
const fullFrom = ({ parts }) => Math.min(...parts.map(({ near }) => near[0]));
// Only the copies for the distance, with the few corners that they use: a fifth of
// the bytes. The nearest of them also stands in until the full form is there.
export function lightForm(mesh) {
  const list = mesh.index.subarray(0, fullFrom(mesh)), swap = new Map();
  for (const i of list) if (!swap.has(i)) swap.set(i, swap.size);
  const attributes = Object.fromEntries(Object.entries(mesh.attributes).map(([name, a]) => {
    const { array, itemSize } = a, own = new array.constructor(swap.size * itemSize);
    for (const [from, to] of swap) for (let k = 0; k < itemSize; k++) own[to * itemSize + k] = array[from * itemSize + k];
    return [name, { ...a, array: own }];
  }));
  return { ...mesh, attributes, index: new (swap.size > 65535 ? Uint32Array : Uint16Array)(Array.from(list, (i) => swap.get(i))),
    parts: mesh.parts.map((part) => ({ ...part, near: part.far, coarse: part.far[1] })) };
}
// And only the full form, for one that is near.
export function fullForm(mesh) {
  const from = fullFrom(mesh);
  return { ...mesh, full: true, index: mesh.index.slice(from),
    parts: mesh.parts.map(({ near: [start, count], far, stages, ...part }) => ({ ...part, near: [start - from, count] })) };
}
