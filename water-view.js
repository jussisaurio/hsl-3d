import { tileSize } from "./domain/grid.js";
import { roofCell } from "./domain/roof-grid.js";

// How much of the picture is water that a mirror could show. The terrain
// grid cannot tell: it slopes into harbour basins and dips on dry quays. Each
// tile keeps one bit per cell of its drawn water, and its roofs hide what
// lies behind them, so a street in the middle of town never pays for a sea
// at the end of its view.
export const wetSide = 128;
const cell = tileSize / wetSide, columns = 20, rows = 12;
const tiles = new Map();
const id = (a, b) => a * 4096 + b;
let flooded = 0;
// Grows with every tile, for whoever has asked too early.
export const floods = () => flooded;
export function floodTile(a, b, wet, heights) {
  flooded++;
  tiles.set(id(a, b), { wet, heights });
}
export function drainTile(a, b, wet) {
  if (tiles.get(id(a, b))?.wet === wet) tiles.delete(id(a, b));
}
let tile, u, v;
function locate(x, z) {
  const a = Math.floor(x / tileSize), b = Math.floor(z / tileSize);
  tile = tiles.get(id(a, b));
  u = x - a * tileSize;
  v = z - b * tileSize;
  return tile;
}
export function wetAt(x, z) {
  if (!locate(x, z)?.wet) return false;
  const k = Math.floor(v / cell) * wetSide + Math.floor(u / cell);
  return !!(tile.wet[k >> 3] & (1 << (k & 7)));
}
export const roofOver = (x, z) => locate(x, z)?.heights?.[roofCell(u, v)] ?? 0;
const tallest = 45;
function hidden(eye, dx, dy, dz, reach) {
  // Walk back from the water and stop above the roofs.
  const stride = Math.max(9, reach / 40);
  for (let t = reach - stride; t > 0; t -= stride) {
    const y = eye.y + dy * t;
    if (y > tallest) return false;
    if (locate(eye.x + dx * t, eye.z + dz * t)?.heights?.[roofCell(u, v)] > y) return true;
  }
  return false;
}
// Share of the picture, 0 to 1, and how far the water in it reaches.
export const waterSeen = { share: 0, reach: 0 };
export function lookForWater(camera, range, seen = waterSeen) {
  const e = camera.matrixWorld.elements, p = camera.projectionMatrix.elements, eye = camera.position;
  let hits = 0, far = 0;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < columns; i++) {
      const x = ((2 * i + 1) / columns - 1 + p[8]) / p[0], y = ((2 * j + 1) / rows - 1 + p[9]) / p[5];
      const dy = e[1] * x + e[5] * y - e[9];
      if (dy >= 0) continue;
      const dx = e[0] * x + e[4] * y - e[8], dz = e[2] * x + e[6] * y - e[10];
      const k = 1 / Math.hypot(dx, dy, dz), reach = -eye.y / (dy * k);
      if (reach > range || !wetAt(eye.x + dx * k * reach, eye.z + dz * k * reach)) continue;
      if (!hidden(eye, dx * k, dy * k, dz * k, reach)) {
        hits++;
        far = Math.max(far, reach);
      }
    }
  seen.share = hits / (columns * rows);
  seen.reach = far;
  return seen;
}
