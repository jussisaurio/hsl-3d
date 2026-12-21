import { crowdRange } from "./domain/street.js";
import { crowdLevel } from "./crowd-hours.js";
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
const population = createFootTraffic(stations);
export const walkers = population.walkers;

// Borrowed until the next sample. Rendering may skip the whole frame.
export function sampleCrowd(
  { x, z, range },
  time,
  daylight,
  platform,
  level = crowdLevel(),
) {
  const radius =
    range < crowdRange ? Math.min(455, Math.max(245, range * 1.65 + 60)) : 0;
  const actors = population.sample(
    x,
    z,
    radius,
    time,
    daylight,
    level,
    platform,
  );
  return { x, z, range, radius, time, actors, nearbySidewalks: population.nearbySidewalks };
}
