import { layWay, mouth } from "./deep-ways.js";
import { matinkyla } from "./metro-stations/matinkyla.js";
import { niittykumpu } from "./metro-stations/niittykumpu.js";

// Stations of the metro that are nothing but data: one entry each, with its sources. All
// that others need of them follows from it, and `node tools/station.js <name>` bakes it.
//
//   name, swedish, file   as on the signs, and in the names of the baked files
//   level, site           height of the platform over the sea, and where the hall lies on our
//                         rails (the tool tells it)
//   sources               mapped, published, estimated, pictures and what is left out
//   hall                  as in station-halls.js, without its houses and its openings
//   way                   the plan for layWay() in deep-ways.js: shafts, stairs, ends, doors, rooms, signs
const stations = [niittykumpu, matinkyla];

// Every shaft that ends on the platform stands in a house there, and is open at its front.
// One whose front is the end of the hall opens in the wall there.
function hallOf({ swedish, file, level, hall, way }) {
  const { ends } = hall, side = 0.1, all = (way.shafts ?? []).filter(({ low = level }) => low === level), last = ({ turned, front }) => Math.abs(front - (turned ? ends.west : ends.east)) < 0.5, shafts = all.filter((one) => !last(one));
  const houses = shafts.map(({ turned, front, north, south }) => ({ west: turned ? ends.west : front, east: turned ? front : ends.east, north: north - side, south: south + side }));
  const openings = [
    ...shafts.map(({ turned, north, south }, of) => ({ at: turned ? "house east" : "house west", of, w: (north + south) / 2, half: (south - north) / 2, height: mouth, way: true })),
    ...all.filter(last).map(({ turned, north, south }) => ({ at: turned ? "west" : "east", w: (north + south) / 2, half: (south - north) / 2, height: mouth, way: true })),
    ...(way.ends ?? []).map(({ west, w, half }) => ({ at: west ? "west" : "east", w, half, height: mouth, way: true })),
  ];
  return { file, swedish, level, wayUp: file, openings, ...(houses.length && { houses }), benches: [], ...hall };
}
const named = (run) => Object.fromEntries(stations.map((entry) => [entry.name, run(entry)]));
export const entries = named((entry) => entry);
export const entryHalls = named(hallOf);
export const entryWays = named(({ level, site, way }) => layWay({ site, platform: level, ...way }));
