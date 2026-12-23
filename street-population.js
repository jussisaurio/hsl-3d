import { crowdRange } from "./domain/street.js";
import { mildness } from "./crowd.js";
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

// People at stops, benches and lights follow once the street stands.
let company, retryAt = 0;
function invite(platform) {
  if (company || performance.now() < retryAt) return;
  company = import("./street-company.js").then(({ createCompany }) => {
    platform.company = createCompany({ warmth: mildness });
  }).catch(() => {
    company = undefined;
    retryAt = performance.now() + 60000;
  });
}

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
  if (radius && platform) invite(platform);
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
