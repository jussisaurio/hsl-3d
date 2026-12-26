import { partsOnly } from "./presentation/card-only.js";
import { BufferGeometry, BufferAttribute, Sphere, Vector3 } from "three";
import { packNormals } from "./packed-normals.js";
import { subdivisions, step, span, terrainNormals } from "./surface.js";
import { terrainMesh } from "./terrain-mesh.js";
import { flatGround } from "./flat-ground.js";
import { clipSurvey, surveyBounds } from "./survey-view.js";
// 4 × 4 cells fit one 32-triangle survey cluster. Visit neighbouring
// clusters in Hilbert order, keeping the original diagonal in every cell.
const stride = subdivisions + 1;
const blocks = [];
for (let i = 0; i < 1024; i++) {
  let x = 0,
    y = 0;
  for (let side = 1, t = i; side < 32; side *= 2, t >>= 2) {
    const u = (t >> 1) & 1,
      v = (t ^ u) & 1;
    if (!v) {
      const x0 = x;
      x = u ? side - 1 - y : y;
      y = u ? side - 1 - x0 : x0;
    }
    x += side * u;
    y += side * v;
  }
  if (x < subdivisions / 4 && y < subdivisions / 4)
    blocks.push(4 * x + 4 * y * stride);
}
export function clusterTerrain(geometry) {
  const indices = geometry.index.array;
  let p = 0;
  for (const first of blocks)
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 4; i++) {
        const a = first + j * stride + i;
        indices[p++] = a;
        indices[p++] = a + stride;
        indices[p++] = a + 1;
        indices[p++] = a + stride;
        indices[p++] = a + stride + 1;
        indices[p++] = a + 1;
      }
  return geometry;
}
function terrainBoxes(geometry, grid) {
  const tail = geometry.index.array.subarray(blocks.length * 96);
  const boxes = new Float32Array(
    (blocks.length + Math.ceil(tail.length / 96)) * 6,
  );
  let k = 0;
  for (const first of blocks) {
    let low = Infinity,
      high = -Infinity;
    for (let j = 0; j <= 4; j++)
      for (let i = 0; i <= 4; i++) {
        const h = grid[first + stride * j + i];
        low = Math.min(low, h);
        high = Math.max(high, h);
      }
    const x = (first % stride) * step,
      z = Math.floor(first / stride) * step;
    boxes[k++] = x - 0.1;
    boxes[k++] = low - 0.1;
    boxes[k++] = z - 0.1;
    boxes[k++] = x + 4 * step + 0.1;
    boxes[k++] = high + 0.1;
    boxes[k++] = z + 4 * step + 0.1;
  }
  if (tail.length)
    surveyBounds(
      geometry.attributes.position.array,
      3,
      tail,
      boxes.subarray(k),
    );
  return boxes;
}
export function clipTerrain(mesh, grid) {
  clipSurvey(mesh, terrainBoxes(mesh.geometry, grid));
}

// All local tiles share immutable UV and element buffers for the lifetime
// of the renderer. Detach these before Three releases per-geometry buffers
// and vertex array bindings, including cancellation during staging.
let template;
class GroundGeometry extends BufferGeometry {
  dispose() {
    if (this.index === template.index) this.setIndex(null);
    this.deleteAttribute("uv");
    super.dispose();
  }
}
export function localTerrain(position, index) {
  template ??= clusterTerrain(terrainMesh(span, subdivisions, true));
  const g = new GroundGeometry();
  g.setIndex(index ?? template.index);
  g.setAttribute("uv", template.attributes.uv);
  g.setAttribute("position", position ?? template.attributes.position.clone());
  return g;
}

// Only the central tile has an extended index and UV stream. Keep each
// inserted point on the source plane, including its interpolated normal.
function openEntrances(source, patch) {
  const mesh = new BufferGeometry();
  mesh.boundingSphere = source.boundingSphere;
  const old = source.index.array;
  const index = new Uint16Array(old.length + patch.extra.length);
  index.set(old);
  for (const [k, a, b, c] of patch.changes) index.set([a, b, c], k);
  index.set(patch.extra, old.length);
  mesh.setIndex(new BufferAttribute(index, 1));
  for (const name of ["position", "uv", "normal"]) {
    const { array, itemSize: n } = source.attributes[name];
    const out = new Float32Array(array.length + n * patch.added.length);
    out.set(array);
    let offset = array.length;
    for (const [x, z] of patch.added) {
      const col = Math.floor(x / step),
        row = Math.floor(z / step);
      const u = x / step - col,
        v = z / step - row;
      const flip = u + v > 1;
      const a = (row * stride + col + (flip ? stride + 1 : 0)) * n;
      const dir = flip ? -n : n;
      for (let d = 0; d < n; d++) {
        const i = a + d;
        out[offset++] =
          array[i] +
          (array[i + dir] - array[i]) * (flip ? 1 - u : u) +
          (array[i + dir * stride] - array[i]) * (flip ? 1 - v : v);
      }
    }
    mesh.setAttribute(name, new BufferAttribute(out, n));
  }
  return mesh;
}

// Build the elevation stream and its culling data before handing a tile
// to the renderer. Ordinary tiles use the same UV and index buffers.
export function prepareTerrain(grid, patch, transfer) {
  const g = localTerrain();
  const xyz = g.attributes.position.array;
  let low = Infinity,
    high = -Infinity;
  for (let i = 0; i < grid.length; i++) {
    xyz[i * 3 + 1] = grid[i];
    low = Math.min(low, grid[i]);
    high = Math.max(high, grid[i]);
  }
  g.setAttribute("normal", new BufferAttribute(terrainNormals(grid), 3));
  const surface = patch ? openEntrances(g, patch) : g;
  const position = surface.attributes.position.array;
  const normal = packNormals(surface.attributes.normal.array);
  // A tile with much sea or level ground has an index of its own.
  const flat = patch ? undefined : flatGround(grid, subdivisions, blocks), own = flat?.length < .8 * surface.index.count;
  const boxes = own ? surveyBounds(position, 3, flat) : terrainBoxes(surface, grid);
  transfer.push(position.buffer, normal.buffer, boxes.buffer);
  const packet = { position, normal, boxes, low, high };
  if (own) transfer.push((packet.index = flat).buffer);
  if (patch) {
    packet.index = surface.index.array;
    packet.uv = surface.attributes.uv.array;
    transfer.push(packet.index.buffer, packet.uv.buffer);
  }
  return packet;
}

export function terrainGeometry({ position, normal, low, high, index, uv }) {
  const points = new BufferAttribute(position, 3);
  const g = uv ? new BufferGeometry() : localTerrain(points, index && new BufferAttribute(index, 1));
  if (uv) {
    g.setIndex(new BufferAttribute(index, 1));
    g.setAttribute("position", points);
    g.setAttribute("uv", new BufferAttribute(uv, 2));
  }
  g.setAttribute("normal", new BufferAttribute(normal, 4, true));
  partsOnly([points, g.attributes.normal]);
  g.boundingSphere = new Sphere(
    new Vector3(span / 2, (low + high) / 2, span / 2),
    Math.hypot(span, span, high - low) / 2 + 0.001,
  );
  return g;
}
