import { keyAt, tileSize } from "./grid.js";
import { pylon } from "./pylon.js";
import { stationSites } from "./landmarks.js";

// Monuments that join once the map is running. Position and yaw follow the
// surveyed walls. Survey triangles that lie wholly inside a clearing
// [west, east, north, south] give way to the model; a trailing true keeps
// the surveyed roof.
// The optional last box holds the parts of the city map the model includes.
const site = (id, x, z, yaw, clearing, parts) => ({ id, tile: keyAt(x, z), survey: { x, z, yaw }, clearing, parts });
export const monuments = [
  ...stationSites,
  site("uspenski", 1158.5, 643.9, 0.062, [[-19, 19, -15.5, 29.6]]),
  site("market-hall", 762, 895, 0.055, [[-7.8, 11.5, -31.5, 54.7, true]]),
  site("palace", 965, 665, 0.05, [[-20.2, 13, 2.4, 6.5], [-28, -19.2, 2.9, 25.6, true], [12, 21.3, 2.9, 25.6, true]]),
  site("city-hall", 755, 690, 0.055, [[-20.8, 49.4, 9.8, 12.2, true], [4, 25, 9.8, 17]]),
  site("skywheel", 1085, 848, -0.6, []),
  site("parliament", -317, 209, 0.3, [[13.1, 18.4, -57, 21.4], [-40.6, 14.4, 19.8, 21.4], [-40.6, 14.4, -56.8, -55.6], [-40.6, -39.5, -57, 21.4]]),
  site("oodi", -51, 53, 0.05, [[-16.4, 17.6, -55, 93.5]], [-30, 18, -59, 93]),
  site("kiasma", -120, 262, 0.05, [[-41, 16.5, -74, 51]], [-39, 16, -73, 60]),
  site("rock-church", -766, 153, 0, [[-14.5, 28.5, -32, 15.5]], [-18, 28, -33, 24]),
  site("finlandia", -300, -150, 0.287, [[-34, 36, -118, 85]], [-38, 37, -126, 88]),
  site("music-centre", -225, 60, 0.285, [[-44.5, 45, -52, 46.5]], [-46, 45, -52, 49]),
  site("national-museum", -400, -85, 0.478, [[-53, 18, -35, 50]], [-53, 18, -35, 50]),
  site("national-theatre", 268, 232, 0.053, [[-19, 24, -79, 28]], [-19, 24, -79, 28]),
  site("ateneum", 290, 476, 0.048, [[-48, 33, -29, 27.5]], [-48, 33, -29, 30]),
  site("kamppi-chapel", -168, 541, 0.05, [[-13, 13, -9, 25]], [-13, 13, -9, 25]),
  site("stadium-tower", -715.75, -1338.6, 0.19, [[-3.4, 3.4, -4.2, 4.4]]),
];
// Two that come when somebody is near: the inside of the central station, and the
// roof of Kalasatama, whose tracks say how far it is turned (surface-stations.js).
export const stationWalls = { survey: { x: 140.5, z: 395.5, yaw: 0.054 }, clearing: [[-6.4, 6.2, -0.3, 0.3], [-34.8, 34.4, -52.9, -52.2]] };
const platformRoof = { survey: { x: 2050.5, z: -1478, yaw: 0 }, clearing: [[36, 57, -11.2, 12.7]] };
// Every place where surveyed walls may still give way.
export const clearings = [...monuments, stationWalls, platformRoof];
// These only dress a surveyed building; the rest have an outline of their own.
const dressing = ["market-hall", "palace", "city-hall"];
export const dresses = ({ id }) => dressing.includes(id);
export const outlined = monuments.filter((m) => !dresses(m));
export const monumentsIn = (tile) => monuments.filter((m) => m.tile === tile);
const within = ({ survey: { x, z, yaw }, parts }, px, pz) => {
  if (!parts) return false;
  const c = Math.cos(yaw), s = Math.sin(yaw), u = c * (px - x) - s * (pz - z), w = s * (px - x) + c * (pz - z);
  return u > parts[0] && u < parts[1] && w > parts[2] && w < parts[3];
};
// A model stands in for the whole building here, so its surveyed walls and
// roof wear no balconies, chimneys or skylights of ordinary houses.
export const replaced = (x, z) => monuments.some((m) => within(m, x, z));
// Outline points are metres from the corner of their tile.
export const modelled = (tile, points) => monumentsIn(tile).some((m) => {
  const west = Math.floor(m.survey.x / tileSize) * tileSize, north = Math.floor(m.survey.z / tileSize) * tileSize;
  return points.every((p) => within(m, p.x + west, p.y + north));
});
// Buildings of the city map that a bridge brings along or covers. First the
// pylon of Kruunuvuorensilta, which the map lists as three buildings. It must
// not lift a camera that rides past it, and stands across the edge of two tiles.
// Then a room below its eastern end. Nobody has written down its height, and
// with the 5 m of the map it stood out of the deck, across both tracks.
// Last the hall and the platform roof of Kulosaari, see surface-stations.js.
const ofBridges = [[pylon.x, pylon.z, 16], [3963, 466, 16], [3766.5, -1605.5, 17], [3828, -1616, 51]];
// The houses that the map has for metro stations of surface-stations.js, in metres along
// and across their tracks. Kalasatama: roof, deck and street hall, then the shafts beside
// them. The others: roofs over the platforms and the halls.
const ofStations = [
  { x: 2050.5, z: -1478, ux: 0.97473, uz: 0.22339, boxes: [[-3, 131, -10, 10.5], [40, 58, -11.5, 13]] },
  { x: 5772.6, z: -3380.98, ux: 0.5309, uz: -0.8474, boxes: [[36, 187, -9, 12]] },
  { x: 7544.23, z: -5708.4, ux: 0.3802, uz: 0.9249, boxes: [[-1, 169, -9.5, 10.5]] },
  { x: 7912.87, z: -6811.62, ux: 0.8656, uz: -0.5007, boxes: [[61, 172, -10, 11.2]] },
  { x: 9460.81, z: -7185.49, ux: 0.8526, uz: -0.5226, boxes: [[-30, 165, -12.5, 9]] },
  { x: 10039.67, z: -3480.39, ux: 0.9421, uz: 0.3353, boxes: [[15, 166, -12.2, 11.5]] },
  { x: 11171.08, z: -3647.91, ux: 0.9907, uz: -0.1358, boxes: [[-40, 183, -14.3, 12.5]] },
];
const ofStation = (points, west, north) => ofStations.some(({ x, z, ux, uz, boxes }) => boxes.some(([a0, a1, w0, w1]) => points.every((p) => {
  const dx = west + p.x - x, dz = north + p.y - z, a = dx * ux + dz * uz, w = dz * ux - dx * uz;
  return a > a0 && a < a1 && w > w0 && w < w1;
})));
export const bridgePart = (west, north, points) =>
  ofBridges.some(([x, z, reach]) => points.every((p) => Math.hypot(west + p.x - x, north + p.y - z) < reach)) || ofStation(points, west, north);

// Surveyed walls without house windows, as [x, z, radius, paint, greatest
// height]: the white stands of the stadium, the granite podium of Parliament and the quarried
// ring round the Rock Church.
const plain = [
  [-683, -1450, 175, [0.9, 0.89, 0.85]],
  [-317, 209, 78, [0.74, 0.67, 0.62], 10],
  [-766, 153, 40, [0.6, 0.56, 0.52]],
];
export const plainWall = (x, z, height) => replaced(x, z) ? [0.6, 0.6, 0.58] :
  plain.find(([u, w, r, , top = 99]) => height < top && Math.hypot(x - u, z - w) < r)?.[3];
