import format from "./footpaths.json" with { type: "json" };
import { tileSize } from "./grid.js";

// Mapped crossings and stairs can overlap. Estimated links bridge short
// gaps at terminal gates and connect the player and pole to the network.
export const { crossing, stairs, estimated } = format.flags;
export const sheetSize = tileSize * format.tilesPerSheet;
export const unitsPerMetre = format.unitsPerMetre;
export const arrivalMetres = 5;
