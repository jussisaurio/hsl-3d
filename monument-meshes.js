import { tileSize as span } from "./domain/grid.js";
import { surfacePalette } from "./surface-palette.js";
import { localHeight } from "./surface.js";
import { monumentKit } from "./monument-kit.js";
import { fullForm, joinSites, lightForm } from "./monument-parts.js";
import { classical } from "./classical.js";
import { clockTower } from "./domain/landmarks.js";
import { cathedralModel, cathedralLamps } from "./cathedral.js";
import { clockTowerModel, clockTowerLamps } from "./station-tower.js";
import * as uspenski from "./uspenski.js";
import * as hall from "./market-hall.js";
import * as palaces from "./esplanade-palaces.js";
import * as wheel from "./skywheel.js";
import * as parliament from "./parliament.js";
import * as stadium from "./stadium-tower.js";
import * as oodi from "./oodi.js";
import * as kiasma from "./kiasma.js";
import * as church from "./rock-church.js";
import * as finlandia from "./finlandia.js";
import * as music from "./music-centre.js";
import * as museum from "./national-museum.js";
import * as theatre from "./national-theatre.js";
import * as ateneum from "./ateneum.js";
import * as chapel from "./kamppi-chapel.js";

const models = {
  "helsinki-cathedral": [cathedralModel, cathedralLamps],
  "central-station-clock": [clockTowerModel, clockTowerLamps],
  uspenski: [uspenski.uspenskiModel, uspenski.uspenskiLamps],
  "market-hall": [hall.marketHallModel, hall.marketHallLamps],
  palace: [palaces.palaceModel, palaces.palaceLamps],
  "city-hall": [palaces.cityHallModel, palaces.cityHallLamps],
  skywheel: [wheel.skyWheelModel, wheel.skyWheelLamps],
  parliament: [parliament.parliamentModel, parliament.parliamentLamps],
  oodi: [oodi.oodiModel, oodi.oodiLamps],
  kiasma: [kiasma.kiasmaModel, kiasma.kiasmaLamps],
  "rock-church": [church.rockChurchModel, church.rockChurchLamps],
  finlandia: [finlandia.finlandiaModel, finlandia.finlandiaLamps],
  "music-centre": [music.musicCentreModel, music.musicCentreLamps],
  "national-museum": [museum.nationalMuseumModel, museum.nationalMuseumLamps],
  "national-theatre": [theatre.nationalTheatreModel, theatre.nationalTheatreLamps],
  ateneum: [ateneum.ateneumModel, ateneum.ateneumLamps],
  "kamppi-chapel": [chapel.kamppiChapelModel, chapel.kamppiChapelLamps],
  "stadium-tower": [stadium.stadiumTowerModel, stadium.stadiumTowerLamps],
};
// Every monument of a tile in one draw. All share one palette, so one texture
// and one material serve every model. The page passes the palette so far,
// since the worker retires between tiles.
export function monumentTile(sites, grid, finishes, plain) {
  const { meshes, ...rest } = modelSites(sites, grid, finishes, plain);
  return { mesh: joined(sites, meshes), ...rest };
}
const joined = (sites, meshes) => ({ ...joinSites(meshes), clock: sites.some(({ id }) => id === clockTower.id) });
// What the page asks for: the light copies of a batch in one mesh, unless they stand
// already, and the full form of every site in `near`, each on its own.
export function monumentForms(sites, grid, finishes, near, light = true) {
  const { meshes, finishes: grown } = modelSites(sites, grid, finishes);
  return { finishes: grown, light: light ? lightForm(joined(sites, meshes)) : null,
    full: sites.flatMap((site, i) => near.includes(site.id) ? [fullForm(joined([site], [meshes[i]]))] : []) };
}
function modelSites(sites, grid, finishes, plain) {
  const colours = surfacePalette(256, finishes?.palette, finishes?.used);
  const meshes = sites.map((site) => {
    const [model, lamps] = models[site.id];
    const { x, z, yaw } = site.survey, c = Math.cos(yaw), s = Math.sin(yaw);
    const west = Math.floor(x / span) * span, north = Math.floor(z / span) * span;
    const kit = monumentKit(colours.lookup, plain);
    const surface = (u, w) => localHeight(grid, x + c * u + s * w - west, z + c * w - s * u - north);
    model(classical(kit), surface);
    return kit.finish(site, lamps(surface));
  });
  return { meshes, finishes: { palette: colours.palette, used: colours.used } };
}
