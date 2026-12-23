import { cathedral, clockTower } from "./domain/landmarks.js";
import { surfacePalette } from "./surface-palette.js";
import { localHeight } from "./surface.js";
import { monumentKit } from "./monument-kit.js";
import { joinSites } from "./monument-parts.js";
import { classical } from "./classical.js";
import { cathedralModel, cathedralLamps } from "./cathedral.js";
import { clockTowerModel, clockTowerLamps } from "./station-tower.js";

const models = [
  [cathedral, cathedralModel, cathedralLamps],
  [clockTower, clockTowerModel, clockTowerLamps],
];
// The landmarks share one draw but are culled one by one. Source heights are
// exact doubles sampled at the 16 m grid vertices of the station tile.
export function landmarkMeshes(grid) {
  const colours = surfacePalette(256);
  const meshes = models.map(([site, model, lamps]) => {
    const { x, z, yaw } = site.survey, c = Math.cos(yaw), s = Math.sin(yaw);
    const kit = monumentKit(colours.lookup);
    model(classical(kit), (u, w) => localHeight(grid, x + c * u + s * w, z + c * w - s * u));
    return kit.finish(site, lamps(), { clock: true });
  });
  return { mesh: joinSites(meshes), finishes: { palette: colours.palette, used: colours.used } };
}
