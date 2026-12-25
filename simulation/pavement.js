import { footprintTiles, publishFootprints } from "../domain/footprints.js";
import { tileKey, tileSize } from "../domain/grid.js";
import { inPark } from "../domain/street-life.js";
import { kit, solids } from "../domain/street-kit.js";

// Solid parts of the street furniture, by tile. domain/footprints.js applies
// them to the player, landings and the crowd.
let seats = new Map();
let tiles = new Map(), solid, ground;

export function publishPavement(pieces, height = () => 0) {
  tiles = pieces;
  ground = height;
  solid = footprintTiles({
    // Both blades of a name post hang from one pole.
    pieces: (key) => (tiles.get(key) ?? []).filter(({ kind, variant }) => solids[kind][0] && !(kind === kit.nameplate && variant >> 15)),
    frame({ yaw, kind }, x, z) {
      const [halfLength, halfDepth] = solids[kind];
      return { x, z, y: ground(x, z), c: Math.cos(yaw), s: Math.sin(yaw), boxes: [{ x: 0, z: 0, halfLength, halfDepth }] };
    },
  });
  seats = new Map();
  publishFootprints("street-kit", pieces.size ? solid.near : null);
}
// The pieces of one tile are others than before.
export function pavementChanged(key) {
  solid?.forget(key);
  seats.delete(key);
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
