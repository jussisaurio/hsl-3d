import { supportsRide } from "./fleet-assets.js";

// The rails of the metro are known from end to end, but metro-line.js holds them
// and only loads near the line or for a ride. It then says exactly which trains
// have a body, and until then every metro may get one.
export const ridable = (v) => v.surfaced ?? true;
// Whether somebody on foot can take a seat in it, or only watch it from above.
export const seats = (v) => supportsRide(v.mode) || v.mode === "metro" && ridable(v);
// Whether the map looks at rails in the open, by map metres. These circles cover them.
const places = [[3200, -1600], [6500, -3800], [10100, -3700], [8100, -6200]];
// Entrance B of Hakaniemi (OpenStreetMap node 10719145719), from where one walks down to
// the trains, see station-front.js.
export const entranceB = { x: 602, y: 6, z: -779 };
export const nearEntrance = (x, z, y = entranceB.y) => Math.hypot(x - entranceB.x, z - entranceB.z, y - entranceB.y) < 180;
export const nearRails = (x, z) => places.some(([u, w]) => (x - u) ** 2 + (z - w) ** 2 < 2700 ** 2);
