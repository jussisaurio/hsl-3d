import { tileSize as span } from "./domain/grid.js";
import { monuments } from "./domain/monuments.js";
import { surfacePalette } from "./surface-palette.js";
import { localHeight } from "./surface.js";
import { monumentKit } from "./monument-kit.js";
import { classical } from "./classical.js";
import * as uspenski from "./uspenski.js";
import * as hall from "./market-hall.js";
import * as palaces from "./esplanade-palaces.js";
import * as wheel from "./skywheel.js";
import * as parliament from "./parliament.js";
import * as stadium from "./stadium-tower.js";

const models = {
  uspenski: [uspenski.uspenskiModel, uspenski.uspenskiLamps],
  "market-hall": [hall.marketHallModel, hall.marketHallLamps],
  palace: [palaces.palaceModel, palaces.palaceLamps],
  "city-hall": [palaces.cityHallModel, palaces.cityHallLamps],
  skywheel: [wheel.skyWheelModel, wheel.skyWheelLamps],
  parliament: [parliament.parliamentModel, parliament.parliamentLamps],
  "stadium-tower": [stadium.stadiumTowerModel, stadium.stadiumTowerLamps],
};
// All monuments share one palette, so one texture and one material serve
// every model. The page passes back the palette so far, since the worker
// retires between tiles.
export function monumentMesh(id, grid, finishes) {
  const colours = surfacePalette(256, finishes?.palette, finishes?.used);
  const site = monuments.find((m) => m.id === id), [model, lamps] = models[id];
  const { x, z, yaw } = site.survey, c = Math.cos(yaw), s = Math.sin(yaw);
  const west = Math.floor(x / span) * span, north = Math.floor(z / span) * span;
  const kit = monumentKit(colours.lookup);
  model(classical(kit), (u, w) => localHeight(grid, x + c * u + s * w - west, z + c * w - s * u - north));
  return { mesh: kit.finish(site, lamps()), finishes: { palette: colours.palette, used: colours.used } };
}
