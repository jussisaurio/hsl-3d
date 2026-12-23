import { footprintGrid, publishFootprints } from "../domain/footprints.js";
import { tileKey, tileSize } from "../domain/grid.js";
import { kit, solids } from "../domain/street-kit.js";

// Solid parts of the street furniture, by tile. domain/footprints.js applies
// them to the player, landings and the crowd.
let tiles = new Map(), grids = new Map(), ground;

export function publishPavement(pieces, height = () => 0) {
  tiles = pieces;
  ground = height;
  grids = new Map();
  publishFootprints("street-kit", pieces.size ? pavementNear : null);
}
// One tile is indexed on the first question about it.
function index(key, col, row) {
  const grid = footprintGrid();
  for (const { x, z, yaw, kind, variant } of tiles.get(key) ?? []) {
    // Both blades of a name post hang from one pole.
    if (kind === kit.nameplate && variant >> 15) continue;
    const [halfLength, halfDepth] = solids[kind];
    const wx = x + col * tileSize, wz = z + row * tileSize;
    grid.add({
      x: wx, z: wz, y: ground(wx, wz), c: Math.cos(yaw), s: Math.sin(yaw),
      boxes: [{ x: 0, z: 0, halfLength, halfDepth }],
    });
  }
  grids.set(key, grid);
  return grid;
}
let lastCol, lastRow, lastKey;
export function pavementNear(x, z) {
  const col = Math.floor(x / tileSize), row = Math.floor(z / tileSize);
  if (col !== lastCol || row !== lastRow) lastKey = tileKey((lastCol = col), (lastRow = row));
  return (grids.get(lastKey) ?? index(lastKey, col, row)).near(x, z);
}
