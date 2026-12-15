import { BufferGeometry } from "three";
import { subdivisions, step, span } from "./surface.js";
import { terrainMesh } from "./terrain-mesh.js";
import { clipSurvey } from "./survey-view.js";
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
export function clipTerrain(mesh, grid) {
  const boxes = new Float32Array(blocks.length * 6);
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
  clipSurvey(mesh, boxes);
}

// All local tiles share immutable UV and element buffers for the lifetime
// of the renderer. Detach these before Three releases per-geometry buffers
// and vertex array bindings, including cancellation during staging.
let template;
class GroundGeometry extends BufferGeometry {
  dispose() {
    this.setIndex(null);
    this.deleteAttribute("uv");
    super.dispose();
  }
}
export function localTerrain() {
  template ??= clusterTerrain(terrainMesh(span, subdivisions, true));
  const g = new GroundGeometry();
  g.setIndex(template.index);
  g.setAttribute("uv", template.attributes.uv);
  g.setAttribute("position", template.attributes.position.clone());
  return g;
}
