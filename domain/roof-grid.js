import { tileSize } from "./grid.js";

// Municipal coverage masks and local roof rasters both store a byte per
// two-metre square, north to south. Arguments are tile-local metres.
export const roofStep = 2;
export const roofCells = tileSize / roofStep;
export const roofArea = roofCells * roofCells;
export function roofCell(x, z) {
  return Math.floor(z / roofStep) * roofCells + Math.floor(x / roofStep);
}
