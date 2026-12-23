import { tileSize as span } from "./domain/grid.js";
import { surfacePalette } from "./surface-palette.js";
import { localHeight } from "./surface.js";
import { monumentKit } from "./monument-kit.js";
import { joinSites } from "./monument-parts.js";
import { classical } from "./classical.js";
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
import * as stockmann from "./stockmann.js";
import * as kallio from "./kallio-church.js";
import * as bowl from "./olympic-stadium.js";
import * as coaster from "./wooden-coaster.js";

const models = {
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
  stockmann: [stockmann.stockmannModel, stockmann.stockmannLamps],
  "kallio-church": [kallio.kallioChurchModel, kallio.kallioChurchLamps],
  "olympic-stadium": [bowl.olympicStadiumModel, bowl.olympicStadiumLamps],
  "wooden-coaster": [coaster.woodenCoasterModel, coaster.woodenCoasterLamps],
  "stadium-tower": [stadium.stadiumTowerModel, stadium.stadiumTowerLamps],
};
// Every monument of a tile in one draw. All share the palette of the opening
// landmarks, so one texture and one material serve every model. The page
// passes the palette so far, since the worker retires between tiles.
export function monumentTile(sites, grid, finishes, plain) {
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
  return { mesh: joinSites(meshes), finishes: { palette: colours.palette, used: colours.used } };
}
