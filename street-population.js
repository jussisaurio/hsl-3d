import { stationTile } from "./domain/grid.js";
import { createFootTraffic } from "./simulation/foot-traffic.js";
import { commuters, sampleCommuter, nearCommuters } from "./station-flow.js";

// World residency publishes the same groups that the street step samples.
const stations = new Map([
  [
    stationTile,
    { near: nearCommuters, create: commuters, sample: sampleCommuter },
  ],
]);
export const { walkers, sample: samplePedestrians } =
  createFootTraffic(stations);
