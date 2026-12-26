import * as hakaniemi from "./hakaniemi-way.js";
import * as deep from "./deep-ways.js";
import { kamppi } from "./kamppi-way.js";
import { koivusaari } from "./koivusaari-way.js";
import { lauttasaari } from "./lauttasaari-way.js";
import { puotila } from "./puotila-way.js";
import { entries, entryWays } from "./metro-stations.js";
import { ruoholahti } from "./ruoholahti-way.js";
import { find, height, shortWays, wayRoom } from "./short-ways.js";
import * as sornainen from "./sornainen-way.js";
import * as yliopisto from "./yliopisto-way.js";

// The ways from the street down to the platforms, by the name of the station. `state` says
// whether somebody in the street means to go in (`wanted`, see station-front.js), and holds
// what is built (`way`, see station-way.js).
const { doors: state, entrance, flights, house, levels, site } = hakaniemi;
const short = ({ name, file, street, platform, places, wells, ...way }) => ({
  name, file, street, platform, site: way.site, doors: way.doors, state: way.state, paint: way.paint,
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
const long = (name, way, file = name.toLowerCase()) => ({
  name, file, platform: way.platform, site: way.site, state: way.state, doors: way.doors, flights: way.flights, paint: way.paint, deep: way,
  slats: way.mouths.map(({ k, front, middle, half }) => ({ u: front + 0.1 * k, w: middle, half, height: deep.mouth, y: way.platform })),
  find: (plan, x, z, eye) => deep.find(way, plan, x, z, eye),
  room: (plan) => deep.wayRoom(way, plan),
  // At the openings to the platform, from where trains show.
  atFoot: (u, y) => y < way.platform + 6 && way.mouths.some(({ front }) => Math.abs(u - front) < 32),
  onPlatform: () => false,
  near: (u) => Math.abs(u) < 150,
});
// One that ends in the corridor between two halls, so it has a plan of its own, and exits that
// stand at an angle to it. The last of these has the doors to the street.
const between = (name, file, swedish, way, plan, exits, onward) => {
  const [exit, { spot }] = exits.at(-1);
  return {
    ...long(name, way), file, swedish, plan, exits, halls: [name + " east", name + " west"], shut: [onward],
    doors: exit.doors.map((door) => ({ ...door, at: (t, deep) => spot(...door.at(t, deep)) })),
    slats: [{ u: 2.62, w: 0, half: 2.95, height: 2.6, y: way.platform }],
    atFoot: () => false,
  };
};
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
  Ruoholahti: long("Ruoholahti", ruoholahti),
  Lauttasaari: long("Lauttasaari", lauttasaari),
  Koivusaari: long("Koivusaari", koivusaari),
  Puotila: long("Puotila", puotila),
  ...Object.fromEntries(Object.entries(entryWays).map(([name, way]) => [name, long(name, way, entries[name].file)])),
  "Sörnäinen": between("Sörnäinen", "sornainen", "Sörnäs", sornainen.sornainen, sornainen.plan, [[sornainen.exitC, sornainen.frame]], sornainen.onward),
  "Helsingin yliopisto": between("Helsingin yliopisto", "yliopisto", "Helsingfors universitet", yliopisto.yliopisto, yliopisto.plan, yliopisto.parts, yliopisto.onward),
  ...Object.fromEntries(Object.entries(shortWays).map(([name, way]) => [name, short(way)])),
};
