import { broadFirst, widths } from "./broad-first.js";
import { meshSphere } from "./mesh-sphere.js";

// The parts of the waterfront joined into few meshes, so that a view of the
// harbour takes a handful of draws instead of fifty. Runs in the worker.
// Every part keeps its own place, its lighter copy and its reach.
const most = 65535;
// Numbers for each part: centre and radius, where the lighter copy takes over,
// where the part ends, then start and length of both in the index, then for both how
// much of it is as wide as each step of broad-first.js.
const steps = widths.length + 1;
export const record = 10 + 2 * steps;

// 0 the full copy, 1 the lighter one, 2 nothing. What is far comes back a little
// later than it went, so that nothing flickers at the border.
export function nextLevel(away, change, end, now) {
  if (away < change * (now === 1 || (now === 2 && change === end) ? 0.92 : 1)) return 0;
  return away < end * (now === 2 ? 0.92 : 1) ? 1 : 2;
}

// Neighbours in space should share a mesh. This walks the plane in a Z.
const spread = (v) => { let r = 0; for (let i = 0; i < 8; i++) r |= ((v >> i) & 1) << (2 * i); return r; };
const place = ({ bounds: [x, , z] }) => spread(Math.floor(x / 960) + 128) | (spread(Math.floor(z / 960) + 128) << 1);

const reachOf = (part) => part.reach ?? (part.detail ? 320 : 1700);

export function joinParts(parts) {
  // Rock has normals in signed bytes, all else has metres. Rock casts no shadow.
  // Bollards and ladders are half of all bytes and end after a few hundred metres.
  // Beside a wall that shows from far they would lie on the card all the time.
  const lists = [[], [], [], []];
  for (const part of parts) if (part?.index.length) lists[(part.uv instanceof Int8Array ? 0 : 2) + (reachOf(part) > 400)].push(part);
  const groups = [];
  for (const list of lists) {
    let size = Infinity;
    for (const part of list.sort((a, b) => place(a) - place(b))) {
      const n = part.finish.length;
      if (n > most) throw Error("A part of the waterfront is too large");
      if (size + n > most) { groups.push([]); size = 0; }
      groups.at(-1).push(part);
      size += n;
    }
  }
  return groups.map(join);
}

function join(parts) {
  const sum = (count) => parts.reduce((n, part) => n + count(part), 0);
  const vertices = sum((p) => p.finish.length), light = parts[0].uv instanceof Int8Array;
  const xyz = new Float32Array(3 * vertices), uv = new (light ? Int8Array : Float32Array)(2 * vertices), finish = new Uint8Array(vertices);
  const index = new Uint16Array(sum((p) => p.index.length + (p.far?.length ?? 0))), ranges = new Float32Array(record * parts.length);
  let vertex = 0, corner = 0;
  const put = (part, list) => {
    const start = corner, sorted = Uint16Array.from(list ?? []), ends = broadFirst(part.xyz, sorted);
    for (const i of sorted) index[corner++] = vertex + i;
    return { at: [start, corner - start], ends };
  };
  // All full copies first: neighbours in view then make one range.
  const near = parts.map((part) => {
    xyz.set(part.xyz, 3 * vertex);
    uv.set(part.uv, 2 * vertex);
    finish.set(part.finish, vertex);
    const range = put(part, part.index);
    vertex += part.finish.length;
    return range;
  });
  vertex = 0;
  parts.forEach((part, i) => {
    const [x, y, z, radius] = part.bounds, end = radius + reachOf(part);
    const far = put(part, part.far), change = far.at[1] ? Math.min(end, radius * 0.7 + 260) : end;
    ranges.set([x, y, z, radius, change, end, ...near[i].at, ...far.at, ...near[i].ends, ...far.ends], record * i);
    vertex += part.finish.length;
  });
  return { xyz, uv, finish, index, ranges, bounds: meshSphere(xyz, 3) };
}
