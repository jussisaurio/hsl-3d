// How high the houses are solid from the ground up, in squares of four metres.
// bake-solids.js writes it, behind-houses.js asks it what stands behind them.
export const solidStep = 4;
// Halls with a model of their own that one looks into from outside, through
// doors and windows, as [west, east, north, south] in metres of the city. The
// walls around them belong into the box. After a change run node bake-solids.js.
export const seenInto = [
  // The great hall of the station with its side arms, and the hall behind it
  // across the ends of the platforms: see domain/great-hall.js.
  [118, 162, 357, 401], [101, 176, 332, 362],
  // The platforms of Kalasatama metro station, which run through its houses.
  [2083, 2111, -1479, -1455], [2106, 2135, -1474, -1449], [2130, 2158, -1469, -1444], [2153, 2182, -1463, -1439],
];
export function openUp(cells, side, west, north, halls = seenInto) {
  for (const [left, right, top, bottom] of halls)
    for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) {
      const x = west + i * solidStep, z = north + j * solidStep;
      if (x + solidStep > left && x < right && z + solidStep > top && z < bottom) cells[j * side + i] = 0;
    }
  return cells;
}
