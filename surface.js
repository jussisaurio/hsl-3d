import { bridgeMark, strip, stripType, vertexStride, stripStride, stripAxis } from "./domain/street-strips.js";

const stripPart = { [strip.railway]: "rail", [strip.terminal]: "rail", [strip.kerb]: "kerb" };
import { tileSize as span, terrainStep as step } from "./domain/grid.js";
// The ground, road mesh and moving objects use the same diagonal in each cell.
// A bilinear lookup here would float above or cut into the rendered triangles.
export { span, step };
export const subdivisions = span / step;
const stride = subdivisions + 1;
export function sampleTile(x, z, height, grid = new Float32Array(stride * stride)) {
  for (let row = 0; row < stride; row++)
    for (let col = 0; col < stride; col++)
      grid[row * stride + col] = height(
        x * span + step * col,
        z * span + step * row,
      );
  return grid;
}
function triangle(a, b, c, u, v) {
  return a + (b - a) * u + (c - a) * v;
}
export function localHeight(grid, x, z) {
  const u = Math.min(subdivisions, Math.max(0, x / step)),
    v = Math.min(subdivisions, Math.max(0, z / step));
  const i = Math.min(subdivisions - 1, Math.floor(u)),
    j = Math.min(subdivisions - 1, Math.floor(v));
  const k = j * stride + i,
    dx = u - i,
    dz = v - j;
  return dx + dz <= 1
    ? triangle(grid[k], grid[k + 1], grid[k + stride], dx, dz)
    : triangle(
        grid[k + stride + 1],
        grid[k + stride],
        grid[k + 1],
        1 - dx,
        1 - dz,
      );
}
export function surfaceHeight(read, x, z) {
  const i = Math.floor(x / step) * step,
    j = Math.floor(z / step) * step;
  const u = (x - i) / step,
    v = (z - j) / step;
  const b = read(i + step, j),
    c = read(i, j + step);
  return u + v <= 1
    ? triangle(read(i, j), b, c, u, v)
    : triangle(read(i + step, j + step), c, b, 1 - u, 1 - v);
}

// Split each road strip along terrain edges, interpolating lane coordinates
// through the cuts. The original drawing order also defines junction priority.
// `surface` gives the height where a bridge can carry the strip. It also gets
// the direction of the strip, because streets pass under bridges.
// `cut` leaves out what the next tile holds as well, { size }, and the places
// where a bridge of its own takes the road, { gaps: [{ x, z, u, v, d, half }] }.
// `cut.marks` are places in the list of strips, and come back as places in the
// list of triangles.
export function drape(road, grid, indexed = false, surface = (x, z) => localHeight(grid, x, z), cut) {
  // Recycle points per strip and partition lists per recursion depth. Keep
  // intersections in double precision until the final terrain sample.
  const points = [], partitions = [];
  let used = 0, end = 0;
  const axis = {};
  let output = new Float32Array(Math.ceil(road.length * 1.5));
  let words = new Uint32Array(output.buffer);
  const recent = indexed && new Uint32Array(512);
  let indices = indexed && new Uint16Array(Math.ceil(road.length * 0.75));
  let corners = 0;
  function reference(vertex) {
    // All-ones is reserved for primitive restart in WebGL2.
    const widen = vertex >= 65535 && indices.BYTES_PER_ELEMENT === 2;
    if (corners === indices.length || widen) {
      const Type = widen ? Uint32Array : indices.constructor;
      const larger = new Type(corners === indices.length ? 2 * corners : indices.length);
      larger.set(indices);
      indices = larger;
    }
    indices[corners++] = vertex;
  }
  function point(x, z, s, t, kind) {
    const p = points[used] ??= { x, z, s, t, kind, vertex: -1, y: null };
    used++;
    p.x = x;
    p.z = z;
    p.s = s;
    p.t = t;
    p.kind = kind;
    p.vertex = -1;
    p.y = null;
    return p;
  }
  function corner(i) {
    return point(road[i], road[i + 2], road[i + 3], road[i + 4], road[i + 5]);
  }
  // Undefined where a strip on a bridge hangs over its edge.
  function level(p) {
    if (p.y !== null) return p.y;
    // The axis of the strip beside this point tells on which level the strip lies.
    const along = (p.x - axis.x) * axis.dx + (p.z - axis.z) * axis.dz;
    return p.y = surface(p.x, p.z, axis.dx, axis.dz, axis.x + along * axis.dx, axis.z + along * axis.dz, axis.part);
  }
  function emit(p) {
    if (indices && p.vertex >= 0) {
      reference(p.vertex);
      return;
    }
    if (end + vertexStride > output.length) {
      const larger = new Float32Array(output.length * 2);
      larger.set(output);
      output = larger;
      words = new Uint32Array(output.buffer);
    }
    output[end] = p.x;
    output[end + 1] = level(p) + 0.018;
    output[end + 2] = p.z;
    output[end + 3] = p.s;
    output[end + 4] = p.t;
    output[end + 5] = p.kind;
    if (indices) {
      // Consecutive bands often share both ends of a miter. Hash the map
      // coordinates, but require identical bits for all six attributes.
      const hash = Math.imul(words[end], 0x9e3779b1) ^ Math.imul(words[end + 2], 0x85ebca6b);
      const slot = hash >>> 23;
      const at = recent[slot] - 1;
      // Limit reuse to 128 nearby records for GPU vertex cache locality.
      if (at >= 0 && end - at <= 128 * vertexStride &&
          words[at] === words[end] && words[at + 1] === words[end + 1] &&
          words[at + 2] === words[end + 2] && words[at + 3] === words[end + 3] &&
          words[at + 4] === words[end + 4] && words[at + 5] === words[end + 5]) {
        p.vertex = at / vertexStride;
        reference(p.vertex);
        return;
      }
      recent[slot] = end + 1;
      p.vertex = end / vertexStride;
      reference(p.vertex);
    }
    end += vertexStride;
  }
  function value(p, axis) {
    return axis === 0 ? p.x : axis === 1 ? p.z : p.x + p.z;
  }
  // The edge of the tile is one of the lines where strips are split.
  function within(poly, count) {
    let x = 0, z = 0;
    for (let i = 0; i < count; i++) { x += poly[i].x; z += poly[i].z; }
    return x > 0 && z > 0 && x < cut.size * count && z < cut.size * count;
  }
  // Cuts the gaps out of a triangle, one side of a gap after the other. New
  // corners lie on the triangle, whatever the surface is like beside a bridge.
  function carve(poly, n) {
    if (n === cut.gaps.length) {
      for (let j = 2; j < poly.length; j++) { emit(poly[0]); emit(poly[j - 1]); emit(poly[j]); }
      return;
    }
    const { x, z, u, v, d, half } = cut.gaps[n];
    const beyond = [(p) => -(p.x - x) * u - (p.z - z) * v, (p) => (p.x - x) * u + (p.z - z) * v - d,
      (p) => (p.z - z) * u - (p.x - x) * v - half, (p) => (p.x - x) * v - (p.z - z) * u - half];
    if (beyond.some((far) => poly.every((p) => far(p) >= 0))) return carve(poly, n + 1);
    for (const far of beyond) {
      const free = [], rest = [];
      let a = poly.at(-1), before = far(a);
      for (const b of poly) {
        const after = far(b);
        if (before * after < 0) {
          const t = before / (before - after), mix = (k) => a[k] + t * (b[k] - a[k]), p = point(mix("x"), mix("z"), mix("s"), mix("t"), a.kind);
          p.y = mix("y");
          free.push(p);
          rest.push(p);
        }
        if (after >= 0) free.push(b);
        if (after <= 0) rest.push(b);
        a = b;
        before = after;
      }
      if (free.length > 2) carve(free, n + 1);
      if (rest.length < 3) return;
      poly = rest;
    }
  }
  function split(poly, count, axis, depth) {
    if (axis === 3) {
      if (cut?.size && !within(poly, count)) return;
      for (let j = 2; j < count; j++) {
        if (level(poly[0]) === undefined || level(poly[j - 1]) === undefined || level(poly[j]) === undefined) continue;
        if (cut?.gaps?.length) {
          carve([poly[0], poly[j - 1], poly[j]], 0);
          continue;
        }
        emit(poly[0]);
        emit(poly[j - 1]);
        emit(poly[j]);
      }
      return;
    }
    let min = Infinity, max = -Infinity;
    for (let i = 0; i < count; i++) {
      const s = value(poly[i], axis);
      min = Math.min(min, s);
      max = Math.max(max, s);
    }
    const mid = step * Math.round((min + max) / (step * 2));
    if (mid <= min + 0.0001 || mid >= max - 0.0001) {
      split(poly, count, axis + 1, depth);
      return;
    }
    const low = partitions[depth] ??= [];
    const high = partitions[depth + 1] ??= [];
    let l = 0, h = 0;
    let a = poly[count - 1], prev = value(a, axis) - mid;
    for (let i = 0; i < count; i++) {
      const b = poly[i];
      const next = value(b, axis) - mid;
      if (prev * next < 0) {
        const t = prev / (prev - next);
        const p = point(
          a.x + t * (b.x - a.x),
          a.z + t * (b.z - a.z),
          a.s + t * (b.s - a.s),
          a.t + t * (b.t - a.t),
          a.kind,
        );
        low[l++] = high[h++] = p;
      }
      if (next <= 0) low[l++] = b;
      if (next >= 0) high[h++] = b;
      a = b;
      prev = next;
    }
    split(low, l, axis, depth + 2);
    split(high, h, axis, depth + 2);
  }
  // A bed along a wall is narrow and touches no other strip. Where the ground
  // under it rises by less than the strip lies above it (1.8 cm) over the line
  // between its ends, one piece will do.
  function straight(...ends) {
    for (let e = 0; e < 4; e++) {
      const a = ends[e], b = ends[(e + 1) % 4], from = level(a), to = level(b), n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z));
      if (from === undefined || to === undefined) return false;
      for (let k = 1; k < n; k++) {
        const t = k / n, y = surface(a.x + t * (b.x - a.x), a.z + t * (b.z - a.z), axis.dx, axis.dz, a.x + t * (b.x - a.x), a.z + t * (b.z - a.z), axis.part);
        const rise = y - from - t * (to - from);
        if (!(rise < 0.012 && rise > -0.025)) return false;
      }
    }
    return true;
  }
  const poly = [];
  const marks = [];
  for (let i = 0; i < road.length; i += stripStride) {
    while (cut?.marks && marks.length < cut.marks.length && cut.marks[marks.length] <= i) marks.push(corners);
    used = 0;
    // A sliver at a miter keeps the direction of the piece before it.
    const { dx: lastX, dz: lastZ } = axis;
    if (!stripAxis(road, i, axis)) {
      const same = i && road[i + 5] === road[i - 1];
      axis.dx = same ? lastX : undefined;
      axis.dz = same ? lastZ : undefined;
    }
    axis.part = road[i + 1] === bridgeMark ? "bridge" : stripPart[stripType(road[i + 5])] ?? "street";
    const a = poly[0] = corner(i);
    const b = poly[1] = corner(i + vertexStride);
    const c = poly[2] = corner(i + 2 * vertexStride);
    const d = poly[3] = corner(i + 4 * vertexStride);
    if (stripType(road[i + 5]) === strip.garden && (!cut?.size || poly.every((p) => Math.min(p.x, p.z) >= 0 && Math.max(p.x, p.z) <= cut.size)) && straight(a, b, c, d)) {
      split(poly, 4, 3, 0);
      continue;
    }
    // Tight miters can invert an edge, so preserve the original triangulation.
    const dx = c.x - a.x, dz = c.z - a.z;
    if ((dx * (b.z - a.z) - dz * (b.x - a.x)) *
        (dx * (d.z - a.z) - dz * (d.x - a.x)) > 0) {
      split(poly, 3, 0, 0);
      poly[1] = c;
      poly[2] = d;
      split(poly, 3, 0, 0);
    } else split(poly, 4, 0, 0);
  }
  const vertices = output.slice(0, end);
  while (cut?.marks && marks.length < cut.marks.length) marks.push(corners);
  return indexed ? { road: vertices, index: indices.slice(0, corners), marks } : vertices;
}

// Same triangle order and Float32 accumulation as computeVertexNormals.
// The regular grid makes two components of each edge constant. Run in the
// tile worker to avoid a second mesh traversal during the first upload.
export function terrainNormals(grid) {
  const normals = new Float32Array(grid.length * 3);
  function add(i, x, z) {
    normals[3 * i] += x;
    normals[3 * i + 1] += step * step;
    normals[3 * i + 2] += z;
  }
  for (let row = 0; row < subdivisions; row++) {
    for (let col = 0; col < subdivisions; col++) {
      const a = row * stride + col, b = a + stride, c = a + 1, d = b + 1;
      const x = step * (grid[a] - grid[c]), z = step * (grid[a] - grid[b]);
      add(a, x, z);
      add(b, x, z);
      add(c, x, z);
      const u = step * (grid[b] - grid[d]), v = step * (grid[c] - grid[d]);
      add(b, u, v);
      add(d, u, v);
      add(c, u, v);
    }
  }
  for (let i = 0; i < normals.length; i += 3) {
    const x = normals[i], y = normals[i + 1], z = normals[i + 2];
    const scale = 1 / Math.sqrt(x*x + y*y + z*z);
    normals[i] *= scale;
    normals[i + 1] *= scale;
    normals[i + 2] *= scale;
  }
  return normals;
}
