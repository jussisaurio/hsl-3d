import baked from "./metro-stations/circles.json" with { type: "json" };
import { supportsRide } from "./fleet-assets.js";

// The rails of the metro are known from end to end, but metro-line.js holds them
// and only loads near the line or for a ride. It then says exactly which trains
// have a body, and until then every metro may get one.
export const ridable = (v) => v.surfaced ?? true;
// Whether somebody on foot can take a seat in it, or only watch it from above.
export const seats = (v) => supportsRide(v.mode) || v.mode === "metro" && ridable(v);
// Whether the map looks at rails in the open, by map metres. These circles cover them.
const places = [[3200, -1600], [6500, -3800], [10100, -3700], [8100, -6200]];
// The entrances from where one walks down to the trains, each with a circle round it, see
// station-front.js: entrance B of Hakaniemi (OpenStreetMap node 10719145719), and the houses
// over Herttoniemi and Itäkeskus, both ends of Kamppi, Ruoholahti, Lauttasaari, Koivusaari and
// Puotila, whose circle holds both of its houses, exit C of Sörnäinen, and exit E of
// Helsingin yliopisto. Those of domain/metro-stations.js are baked.
export const entrances = [[602, 6, -779, 180], [5054, 12, -2255, 240], [7703, 5, -4001, 260], [-287, 10, 526, 200], [-487, 17, 655, 200], [-1370, 4, 1243, 200], [-3247, 6, 1608, 200], [-4636, 2, 1233, 200], [1257, 20, -1504, 200], [502, 6, 254, 200], [8533, 7, -4497, 260], ...baked];
export const nearEntrance = (x, z, y) => entrances.some(([u, h, w, far]) => Math.hypot(x - u, z - w, (y ?? h) - h) < far);
export const nearRails = (x, z) => places.some(([u, w]) => (x - u) ** 2 + (z - w) ** 2 < 2700 ** 2);
