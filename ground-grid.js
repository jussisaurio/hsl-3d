import { bundledTile } from "./domain/map-source.js";
// Local map coordinates are relative to the Helsinki Central tile.
// Keep the original urban core and fortress index on its own request.
export const coreGround = "/ground.pack";
export function groundPack(x, y) {
  if (!bundledTile(x, y)) return;
  if ((x >= -2 && x < 2 && y >= -2 && y < 3) || (x >= 1 && x <= 2 && y >= 2))
    return coreGround;
  return x < 0 ? "/west-ground.pack" : "/east-ground.pack";
}
