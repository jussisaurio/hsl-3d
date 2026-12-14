// The ground, road mesh and moving objects use the same diagonal in each cell.
// A bilinear lookup here would float above or cut into the rendered triangles.
export const span = 1216,
  step = 16,
  subdivisions = span / step;
const stride = subdivisions + 1;
export function sampleTile(x, z, height) {
  const grid = new Float32Array(stride * stride);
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
export function drape(road, grid, indices) {
  const output = [];
  const axes = [(p) => p[0], (p) => p[2], (p) => p[0] + p[2]];
  function emit(a) {
    // Split polygons share their cut points by reference, including both
    // ends of each fan. These records are local to this strip and never
    // alias a neighbouring lane with different paint or texture coordinates.
    if (indices) {
      if (a.vertex !== undefined) {
        indices.push(a.vertex);
        return;
      }
      a.vertex = output.length / 6;
      indices.push(a.vertex);
    }
    output.push(
      a[0],
      localHeight(grid, a[0], a[2]) + 0.018,
      a[2],
      a[3],
      a[4],
      a[5],
    );
  }
  function split(poly, axis) {
    if (axis === 3) {
      for (let j = 2; j < poly.length; j++) {
        emit(poly[0]);
        emit(poly[j - 1]);
        emit(poly[j]);
      }
      return;
    }
    const value = axes[axis];
    let min = Infinity,
      max = -Infinity;
    for (const p of poly) {
      const s = value(p);
      min = Math.min(min, s);
      max = Math.max(max, s);
    }
    const mid = step * Math.round((min + max) / (step * 2));
    if (mid <= min + 0.0001 || mid >= max - 0.0001) {
      split(poly, axis + 1);
      return;
    }
    const low = [],
      high = [];
    let a = poly[poly.length - 1],
      prev = value(a) - mid;
    for (const b of poly) {
      const next = value(b) - mid;
      if (prev * next < 0) {
        const t = prev / (prev - next);
        const p = [
          a[0] + t * (b[0] - a[0]),
          0,
          a[2] + t * (b[2] - a[2]),
          a[3] + t * (b[3] - a[3]),
          a[4] + t * (b[4] - a[4]),
          a[5],
        ];
        low.push(p);
        high.push(p);
      }
      if (next <= 0) low.push(b);
      if (next >= 0) high.push(b);
      a = b;
      prev = next;
    }
    split(low, axis);
    split(high, axis);
  }
  // Each six-vertex band is two triangles covering a convex quad.
  for (let i = 0; i < road.length; i += 36) {
    const poly = [0, 6, 12, 24].map((offset) =>
      road.subarray(i + offset, i + offset + 6),
    );
    // Tight miters can invert an edge, so preserve the original triangulation.
    const [a, b, c, d] = poly;
    const side = (p) =>
      (c[0] - a[0]) * (p[2] - a[2]) - (c[2] - a[2]) * (p[0] - a[0]);
    if (side(b) * side(d) > 0) {
      split([a, b, c], 0);
      split([a, c, d], 0);
    } else split(poly, 0);
  }
  return new Float32Array(output);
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
