import { crowdRange } from "./domain/street.js";
import { mildness } from "./crowd.js";
import { ferryLayout } from "./domain/ferry.js";
import { bodyLift } from "./domain/vehicle-datum.js";
import { waveTime } from "./look.js";
import { roadUniforms } from "./road-light.js";
import { createDeckCompany } from "./simulation/deck-company.js";
import { peopleIndoors } from "./domain/indoors.js";
import { below } from "./presentation/underground.js";
import { crowdLevel } from "./crowd-hours.js";
import { shownMoment } from "./shown-moment.js";
import { localHour } from "./helsinki-time.js";
import { marketOpen } from "./domain/shop-kinds.js";
import { stationTile } from "./domain/grid.js";
import { createMakeWay } from "./simulation/make-way.js";
import { createFootTraffic } from "./simulation/foot-traffic.js";
import { commuters, sampleCommuter, nearCommuters } from "./station-flow.js";

// World residency publishes the same groups that the street step samples.
const stations = new Map([
  [
    stationTile,
    { near: nearCommuters, create: commuters, sample: sampleCommuter },
  ],
]);
// Milliseconds a picture for people and pieces that are new, or a zoom to the street would
// stop for them. Tools that compare two runs ask for everybody at once.
const population = createFootTraffic(stations, (complete) => globalThis.__HSL_CROWD_AT_ONCE__ ? Infinity : complete ? 1.5 : 3);
export const walkers = population.walkers;
const aboard = createDeckCompany(ferryLayout, bodyLift), makeWay = createMakeWay();

// People at stops, benches and lights follow once the street stands.
let company, code, retryAt = 0;
// Only load the module in spare time. The platform and the live clock
// belong to the first actual street sample, including after a camera cut.
export function prepareCompany() {
  if (!code) {
    code = import("./street-company.js");
    code.catch(() => { code = undefined; });
  }
  return code;
}
function invite(platform) {
  if (company || performance.now() < retryAt) return;
  company = prepareCompany().then(({ createCompany }) => {
    platform.company = createCompany({ warmth: mildness });
  }).catch(() => {
    company = undefined;
    retryAt = performance.now() + 60000;
  });
}

// Borrowed until the next sample. Rendering may skip the whole frame.
export function sampleCrowd(
  { x, z, range, preparing },
  time,
  platform,
  level = crowdLevel(),
  trading = marketOpen(localHour(shownMoment()).h),
) {
  const radius =
    range < crowdRange ? Math.min(455, Math.max(245, range * 1.65 + 60)) : 0;
  if (radius && platform) invite(platform);
  // Nobody of the street is seen from below it.
  const actors = below.afoot || below.company ? [] : population.sample(
    x,
    z,
    radius,
    time,
    trading,
    level,
    platform,
    preparing || range < 1.6 * crowdRange ? 455 : 0,
    // Roughly three seconds from the covered opening to a first zoom to street level.
    preparing ? 3 : 0,
  );
  // They ride with the hull, so they swell with the same clock as it does. The
  // film on the ground only counts while a picture is drawn, the puddles stay.
  const company = radius ? aboard(platform?.vehicles, { x, z }, waveTime.value, mildness(), roadUniforms.puddles.value) : undefined;
  const indoors = company ? peopleIndoors({ x, z }, time, level) : undefined;
  makeWay([indoors, actors], radius ? platform?.visitor : undefined, time);
  if (indoors) for (const p of indoors) company.push(p);
  return { x, z, range, radius, time, actors, company, nearbySidewalks: population.nearbySidewalks };
}
