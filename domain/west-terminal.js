import { keyAt, localTile, tileKey, tileSize } from "./grid.js";

// Terminal 2, municipal city mesh from city_south.py. Coordinates are
// metres in the boarding gallery frame. Elevations use the survey datum.
// Piers, entrance subdivisions and paving are interpretations (HARBOR.md).
const west = [-37.97, 67.02, 19.24];
const westFold = [-3.44, 53.03, 25.31];
const ridge = [8.4, 50.51, 26.29];
const eastFold = [23.88, 53.07, 25.31];
const east = [58.42, 67.16, 19.14];
const supports = [0.18, 0.55, 0.88];

export const terminalSurvey = {
  x: -1357,
  z: 2730,
  east: 0.883,
  south: 0.469,
  visibleWithin: 730,
  hallAxis: 10.4,
  hallHalfWidth: 50,
  faces: [
    { id: "westWing", from: west, to: westFold, piers: supports },
    { id: "westHall", from: westFold, to: ridge },
    { id: "eastHall", from: ridge, to: eastFold },
    { id: "eastWing", from: eastFold, to: east, piers: supports },
  ],
  entrance: {
    x: 10.415,
    z: -64.64,
    slope: 0.00234,
    pitch: 1.55,
    baysPerSide: 9,
    doorBays: [-6, -2, 2, 6],
    transoms: [6.65, 10.8, 15.2, 19.49],
  },
  // [minimum across, maximum across, minimum along, maximum along]
  galleries: [
    [59, 111, -546, 151],
    [-48, -37, -18, 154],
  ],
  apron: [-51, 113, -80, 186],
};

export function compileTerminal(site) {
  const { x, z, east, south, entrance, hallAxis, hallHalfWidth } = site;
  const scale = 1 / (east ** 2 + south ** 2);
  if (![x, z, east, south, scale].every(Number.isFinite) || !(scale > 0))
    throw Error("Invalid terminal axes");
  if (!(
    entrance.pitch > 0 &&
    Number.isInteger(entrance.baysPerSide) &&
    entrance.baysPerSide > 0 &&
    entrance.doorBays.every(
      (bay) => Number.isInteger(bay) && Math.abs(bay) <= entrance.baysPerSide,
    )
  ))
    throw Error("Invalid terminal entrance bays");
  const names = new Set();
  for (const { id, from, to, piers = [] } of site.faces) {
    if (
      !id ||
      names.has(id) ||
      from.length !== 3 ||
      to.length !== 3 ||
      ![...from, ...to].every(Number.isFinite) ||
      (from[0] === to[0] && from[1] === to[1]) ||
      !piers.every((t) => t >= 0 && t <= 1)
    )
      throw Error("Invalid terminal face " + id);
    names.add(id);
  }

  // The measured axes are slightly off unit length. Preserve that scale
  // when inverting the same projection used by the two shaders.
  function toScene(u, v) {
    return [
      x + (east * u - south * v) * scale,
      z + (south * u + east * v) * scale,
    ];
  }
  const tile = keyAt(x, z);
  const [col, row] = localTile(tile);
  const tileOrigin = [x - col * tileSize, z - row * tileSize];
  const hall = [hallAxis - hallHalfWidth, hallAxis + hallHalfWidth, -67, 70];
  const tiles = new Set();
  // Conservatively cover every tile touched by each rotated finish zone.
  for (const rect of [hall, ...site.galleries, site.apron]) {
    const [left, right, near, far] = rect;
    if (!rect.every(Number.isFinite) || !(left < right && near < far))
      throw Error("Invalid terminal finish zone");
    const corners = [
      toScene(left, near),
      toScene(right, near),
      toScene(left, far),
      toScene(right, far),
    ];
    const xs = corners.map(([a]) => Math.floor(a / tileSize));
    const zs = corners.map(([, b]) => Math.floor(b / tileSize));
    for (let i = Math.min(...xs); i <= Math.max(...xs); i++)
      for (let j = Math.min(...zs); j <= Math.max(...zs); j++)
        tiles.add(tileKey(i, j));
  }
  return {
    ...site,
    hall,
    tile,
    tiles,
    tileOrigin,
    toScene,
    yaw: Math.atan2(south, east),
  };
}

export const terminal = compileTerminal(terminalSurvey);
