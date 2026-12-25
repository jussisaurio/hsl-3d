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
// The pieces of one tile are others than before.
export function pavementChanged(key) {
  grids.delete(key);
  seats.delete(key);
}
// The first question about a tile only sorts its pieces into blocks. A block is
// indexed on the first question about it: the whole of the station's tile at
// once would stop the picture just when the crowd appears.
const block = 32, blocks = Math.ceil(tileSize / block);
// No piece matters further away than this.
const margin = 6;
function sorted(key) {
  const lists = new Map();
  for (const piece of tiles.get(key) ?? []) {
    if (!solids[piece.kind][0]) continue;
    // Both blades of a name post hang from one pole.
    if (piece.kind === kit.nameplate && piece.variant >> 15) continue;
    for (let j = Math.floor((piece.z - margin) / block); j <= Math.floor((piece.z + margin) / block); j++)
      for (let i = Math.floor((piece.x - margin) / block); i <= Math.floor((piece.x + margin) / block); i++) {
        if (i < 0 || j < 0 || i >= blocks || j >= blocks) continue;
        const list = lists.get(i + blocks * j);
        if (list) list.push(piece);
        else lists.set(i + blocks * j, [piece]);
      }
  }
  const tile = { lists, near: new Map() };
  grids.set(key, tile);
  return tile;
}
function index(tile, id, col, row) {
  const grid = footprintGrid();
  for (const { x, z, yaw, kind } of tile.lists.get(id) ?? []) {
    const [halfLength, halfDepth] = solids[kind];
    const wx = x + col * tileSize, wz = z + row * tileSize;
    grid.add({
      x: wx, z: wz, y: ground(wx, wz), c: Math.cos(yaw), s: Math.sin(yaw),
      boxes: [{ x: 0, z: 0, halfLength, halfDepth }],
    });
  }
  tile.near.set(id, grid.near);
  return grid.near;
}
let lastCol, lastRow, lastKey;
export function pavementNear(x, z) {
  const col = Math.floor(x / tileSize), row = Math.floor(z / tileSize);
  if (col !== lastCol || row !== lastRow) lastKey = tileKey((lastCol = col), (lastRow = row));
  const tile = grids.get(lastKey) ?? sorted(lastKey);
  const id = Math.floor((x - col * tileSize) / block) + blocks * Math.floor((z - row * tileSize) / block);
  return (tile.near.get(id) ?? index(tile, id, col, row))(x, z);
}

// Benches in the open, each with one record for as long as the kit is loaded.
// Lists one new tile at a time, and says whether that was all.
export function benchesNear(x, z, radius, visit) {
  let listed = false;
  for (let row = Math.floor((z - radius) / tileSize); row <= Math.floor((z + radius) / tileSize); row++)
    for (let col = Math.floor((x - radius) / tileSize); col <= Math.floor((x + radius) / tileSize); col++) {
      const key = tileKey(col, row);
      if (!seats.has(key)) {
        if (listed) return false;
        listed = true;
        seats.set(key, (tiles.get(key) ?? []).filter((p) => p.kind === kit.bench && !p.raise).map((p) => {
          const wx = p.x + col * tileSize, wz = p.z + row * tileSize;
          return { x: wx, z: wz, y: ground(wx, wz), yaw: p.yaw, share: inPark(wx, wz) ? 0.13 : 0.08 };
        }));
      }
      for (const bench of seats.get(key))
        if ((bench.x - x) ** 2 + (bench.z - z) ** 2 <= radius * radius) visit(bench);
    }
  return true;
}
