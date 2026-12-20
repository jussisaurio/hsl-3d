import { keyAt, stationTile, tileSize } from "./grid.js";
import { centre } from "./island-church.js";

// Coordinates are scene metres. Measured axes for Terminal 2 include a
// small scale correction, so retain both components in the inverse map.
export const terminal = {
  x: -1357,
  z: 2730,
  east: 0.883,
  south: 0.469,
  visibleWithin: 730,
};
export const terminalView = [terminal.x, terminal.z, 219, 0.93, 0.32, 13];
export const kiosk = {
  x: 219.56,
  z: 399.54,
  yaw: 0.05786,
  photoWithin: 390,
};
export const counterYaw = kiosk.yaw + Math.PI / 4;
export const portTile = keyAt(terminal.x, terminal.z);
export const islandTile = keyAt(...centre);
const westTerminal = new Set();
// The terminal finish extends one tile north and east of the apron.
for (const dx of [0, tileSize])
  for (const dz of [0, -tileSize])
    westTerminal.add(keyAt(terminal.x + dx, terminal.z + dz));

export function surveyVariant(key) {
  if (key === stationTile) return "WEST_OFFICES";
  if (key === islandTile) return "SUOMENLINNA";
  return westTerminal.has(key) ? "WEST_TERMINAL" : "";
}

export const surveyLandmarks = {
  grill: kiosk,
  palace: { x: 743, z: 1003, visibleWithin: 1200 },
  frontage: { x: 854, z: 696, visibleWithin: 1200 },
  lattice: { x: 152, z: 463, visibleWithin: 575 },
  terminal,
  church: { x: centre[0], z: centre[1] },
  jetty: { x: 2558.06, z: 2825.84, east: 0.99814, south: 0.0609 },
};

const sites = new Map();
for (const [name, { x, z }] of Object.entries(surveyLandmarks)) {
  const tile = keyAt(x, z);
  if (!sites.has(tile)) sites.set(tile, []);
  sites.get(tile).push(name);
}
const empty = [];
export function landmarksFor(key) {
  return sites.get(key) ?? empty;
}
