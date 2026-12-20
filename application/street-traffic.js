import { createTrafficSolver } from "../simulation/traffic-motion.js";

export const trafficRange = 1550;
const aerialRange = 850;

// One authoritative population. Cameras, reflections, audio and weather
// borrow the same actor list until the next sample. No draw budgets here.
export function streetTraffic(cars, loadPrediction) {
  const local = [],
    frame = {},
    advance = createTrafficSolver();
  let previous = 0,
    predict,
    requested = false;
  return function sample({ x, z, range }, { clock, vehicles }, people, period) {
    const dt = clock - previous;
    previous = clock;
    if (range >= trafficRange || !cars.length) {
      predict?.();
      return;
    }
    const aerial = range > aerialRange && !people?.length;
    if (aerial && period && !requested && clock > 6 && loadPrediction) {
      requested = true;
      loadPrediction(advance)
        .then((ready) => {
          predict = ready;
        })
        .catch(() => {
          // Worker startup is optional. The local solver remains authoritative.
        });
    }
    const radius = Math.min(930, Math.max(600, 350 + range * 0.73));
    // Reuse a warm predictor during steady aerial travel. A pedestrian
    // entering the simulation always invalidates the outstanding forecast.
    const tick = aerial ? period || (dt > 0.014 && dt < 0.019 ? 1 / 60 : 0) : 0;
    frame.x = x;
    frame.z = z;
    frame.radius = radius;
    frame.dt = dt;
    frame.now = clock;
    frame.period = tick;
    frame.vehicles = vehicles;
    frame.people = people;
    return predict?.(frame) ?? advance(cars, frame, local);
  };
}
