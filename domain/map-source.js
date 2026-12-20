import { originX, originZ, zoom } from "./grid.js";

// Both the overview and street scene must use the same vector tile vintage.
const vectorBase = "https://tiles.openfreemap.org/planet/20261122_124456_pt";
export const overviewSource = {
  type: "vector",
  tiles: [vectorBase + "/{z}/{x}/{y}.pbf"],
  minzoom: 8,
  maxzoom: zoom,
};

export function bundledTile(column, row) {
  return column >= -4 && column < 4 && row >= -3 && row < 4;
}

export function regionalTileURL(column, row) {
  return `${vectorBase}/${zoom}/${originX + column}/${originZ + row}.pbf`;
}
