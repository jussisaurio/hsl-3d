import { stationTile } from "./grid.js";
import { roofCell } from "./roof-grid.js";

// Source IDs refer to the building layer in public/tiles/9327-4742.pbf.
// The fallback uses terrain-relative heights. Survey details are placed in
// N2000 at the measured centre of each tower, in station tile coordinates.
// Clearance bands approximate the silhouette for the moving camera.
export const cathedral = {
  id: "helsinki-cathedral",
  fallback: { x: 731, z: 437, yaw: 0.055 },
  survey: { x: 730.96, z: 437.06, yaw: 0.05274 },
  minimumHeight: 25,
  clearance: [[9, 60], [18, 37], [30, 26]],
  buildings: [
    15428506622, 15428506630, 15428506640, 15428506670, 15428506760,
    15428506780, 15428506800, 15428506810, 15428506822, 15428506842,
    15428506852, 15428506862, 15428506870, 15428506930, 15428507260,
    15428507270, 15428507362, 15428507402, 15428507422, 15428507432,
    15428507442, 15428507462,
  ],
};
export const clockTower = {
  id: "central-station-clock",
  fallback: { x: 190, z: 362, yaw: 0.055 },
  survey: { x: 190.34, z: 361.61, yaw: 0.057 },
  minimumHeight: 25,
  clearance: [[6, 53]],
  buildings: [3963733702],
};
export const stationSites = [cathedral, clockTower];
const replaced = new Set(stationSites.flatMap(site => site.buildings));
export function replacesBuilding(key, id) {
  return key === stationTile && replaced.has(id);
}

export function landmarkCoverage(mask) {
  const covered = {};
  for (const { id, survey, minimumHeight } of stationSites)
    covered[id] = mask[roofCell(survey.x, survey.z)] > minimumHeight;
  return covered;
}

export function landmarkHeight(x, z) {
  let height = 0;
  for (const site of stationSites) {
    const radius = Math.max(Math.abs(x - site.fallback.x), Math.abs(z - site.fallback.z));
    for (const band of site.clearance) {
      if (radius < band[0]) {
        height = Math.max(height, band[1]);
        break;
      }
    }
  }
  return height;
}
