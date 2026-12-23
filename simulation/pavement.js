import { footprintGrid, publishFootprints } from "../domain/footprints.js";
import { tileKey, tileSize } from "../domain/grid.js";
import { inPark } from "../domain/street-life.js";
import { kit, solids } from "../domain/street-kit.js";

// Solid parts of the street furniture, by tile. domain/footprints.js applies
// them to the player, landings and the crowd.
let seats = new Map();
let tiles = new Map(), grids = new Map(), ground;

export function publishPavement(pieces, height = () => 0) {
  tiles = pieces;
  ground = height;
  grids = new Map();
  seats = new Map();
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

// Benches in the open, each with one record for as long as the kit is loaded.
export function benchesNear(x, z, radius, visit) {
  for (let row = Math.floor((z - radius) / tileSize); row <= Math.floor((z + radius) / tileSize); row++)
    for (let col = Math.floor((x - radius) / tileSize); col <= Math.floor((x + radius) / tileSize); col++) {
      const key = tileKey(col, row);
      if (!seats.has(key))
        seats.set(key, (tiles.get(key) ?? []).filter((p) => p.kind === kit.bench && !p.raise).map((p) => {
          const wx = p.x + col * tileSize, wz = p.z + row * tileSize;
          return { x: wx, z: wz, y: ground(wx, wz), yaw: p.yaw, share: inPark(wx, wz) ? 0.13 : 0.08 };
        }));
      for (const bench of seats.get(key))
        if ((bench.x - x) ** 2 + (bench.z - z) ** 2 <= radius * radius) visit(bench);
    }
}
