import { bundledTile } from "./domain/map-source.js";
// Local map coordinates are relative to the Helsinki Central tile.
// The opening asset table lists the ground previews of the urban core and
// the fortress. The others are in two directories of their own.
export const coreGround = "core";
export function groundPack(x, y) {
  if (!bundledTile(x, y)) return;
  if ((x >= -2 && x < 2 && y >= -2 && y < 3) || (x >= 1 && x <= 2 && y >= 2))
    return coreGround;
  return x < 0 ? "/west-ground.pack" : "/east-ground.pack";
}
