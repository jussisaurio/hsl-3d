import * as hakaniemi from "./hakaniemi-way.js";
import * as deep from "./deep-ways.js";
import { kamppi } from "./kamppi-way.js";
import { find, height, shortWays, wayRoom } from "./short-ways.js";
import { exitC, frame, levels as below, onward, plan, sornainen } from "./sornainen-way.js";

// The ways from the street down to the platforms, by the name of the station. `state` says
// whether somebody in the street means to go in (`wanted`, see station-front.js), and holds
// what is built (`way`, see station-way.js).
const { doors: state, entrance, flights, house, levels, site } = hakaniemi;
const short = ({ name, file, street, platform, places, wells, ...way }) => ({
  name, file, street, platform, site: way.site, doors: way.doors, state: way.state,
  slats: places.map((one) => ({ ...one, height: 2.4, y: platform })),
  // Those laid as they are, and those turned half round.
  flights: [1, -1].map((k) => wells.filter(({ own }) => own.k === k && own.flight).map(({ own }) => own.flight)),
  find: (plan, x, z, eye) => find(shortWays[name], plan, x, z, eye),
  room: (plan) => wayRoom(shortWays[name], plan),
  // The whole of it is so small that one may see the platform from everywhere.
  atFoot: (u, y, w, inside) => inside,
  onPlatform: (u, y) => y < platform + height,
  near: (u) => Math.abs(u) < 220,
});
const long = (name, way) => ({
  name, file: name.toLowerCase(), platform: way.platform, site: way.site, state: way.state, doors: way.doors, flights: way.flights, deep: way,
  slats: way.shafts.map(({ k, front, middle, north, south }) => ({ u: front + 0.1 * k, w: middle, half: (south - north) / 2, height: deep.mouth, y: way.platform })),
  find: (plan, x, z, eye) => deep.find(way, plan, x, z, eye),
  room: (plan) => deep.wayRoom(way, plan),
  // In the open ends of the shafts, from where trains show.
  atFoot: (u, y) => y < way.platform + 6 && way.shafts.some(({ front }) => Math.abs(u - front) < 32),
  onPlatform: () => false,
  near: (u) => Math.abs(u) < 150,
});
// A door of an exit that has its own metres, in those of the whole way.
const seenFrom = ({ spot }, door) => ({ ...door, at: (t, deep) => spot(...door.at(t, deep)) });
export const waysUp = {
  Hakaniemi: {
    name: "Hakaniemi", file: "hakaniemi", street: levels.street, platform: levels.platform, site, state,
    doors: [{ ...entrance, y: levels.street, at: (t, deep) => entrance.at(entrance.t + t, deep) }],
    slats: state.places.map(({ u, w, half }, i) => ({ u: u + (i ? -0.2 : 0.2), w, half: half + 0.1, height: house.door, y: levels.platform })),
    flights: [flights, []],
    find: hakaniemi.find, room: hakaniemi.wayRoom,
    // In the house on the platform, from where trains show.
    atFoot: (u, y, w) => y < levels.bridge + 2.6 && u > house.west - 1 && u < house.east + 1 && Math.abs(w) < 3,
    // From the platform one sees the way only through the doors of its house.
    onPlatform: (u, y, w) => y < levels.platform + 6 && !(u > house.west && u < house.east && w > house.north && w < house.south),
    seen: { at: [(house.west + house.east) / 2, levels.platform + 3.5, 0], radius: 11.5 },
    near: (u, w) => Math.hypot(u - 24, w) < 130,
  },
  Kamppi: long("Kamppi", kamppi),
  // It ends in the corridor between two halls, so it has a plan of its own, and an exit
  // that stands at an angle to it.
  "Sörnäinen": {
    ...long("Sörnäinen", sornainen), file: "sornainen", swedish: "Sörnäs", plan, halls: ["Sörnäinen east", "Sörnäinen west"], exits: [[exitC, frame]],
    doors: exitC.doors.map((door) => seenFrom(frame, door)),
    slats: [{ u: 2.62, w: 0, half: 2.95, height: 2.6, y: below.platform }], shut: [onward],
    atFoot: () => false,
  },
  ...Object.fromEntries(Object.entries(shortWays).map(([name, way]) => [name, short(way)])),
};
