import { originX, originZ, tileKey, zoom } from "./grid.js";

// Both the overview and street scene must use the same vector tile vintage.
const vectorBase = "https://tiles.openfreemap.org/planet/20261122_124456_pt";
export const overviewSource = {
  type: "vector",
  tiles: [vectorBase + "/{z}/{x}/{y}.pbf"],
  minzoom: 8,
  maxzoom: zoom,
};

export const bundledBounds = Object.freeze({
  west: -4,
  east: 4,
  north: -3,
  south: 4,
});

export function bundledKeys() {
  const { west, east, north, south } = bundledBounds;
  const keys = [];
  for (let x = west; x < east; x++)
    for (let z = north; z < south; z++) keys.push(tileKey(x, z));
  return keys;
}

export function bundledTile(column, row) {
  const { west, east, north, south } = bundledBounds;
  return column >= west && column < east && row >= north && row < south;
}

export function regionalTileURL(column, row) {
  return `${vectorBase}/${zoom}/${originX + column}/${originZ + row}.pbf`;
}
