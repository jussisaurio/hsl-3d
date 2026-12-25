import { createTrafficSolver } from "../simulation/traffic-motion.js";

import { aerialRange, trafficRange } from "./street-frame.js";
export function trafficRadius(range) {
  return Math.min(930, Math.max(600, 350 + range * 0.73));
}

// Fade the edge of the local population only when submitting to the GPU.
// The solver must see the same drivable gap as the camera moves past it.
export function trafficOpacity(car, street, radius) {
  const dx = street.x - car.x, dz = street.z - car.z;
  const away = dx * dx + dz * dz, zoom = (trafficRange - street.range) / 350;
  // A whole number needs no storage. Most cars end here, many every frame.
  if (car.alpha === 1 && zoom >= 1 && away < (radius - 64) ** 2) return 1;
  const edge = (radius - Math.sqrt(away)) / 64;
  return Math.max(0, Math.min(car.alpha, edge) * Math.min(1, zoom));
}

const retrySeconds = 15;
// The level of the hour creeps. A larger step is another chosen moment.
const levelJump = 0.03;

// One authoritative population. Cameras, reflections, audio and weather
// borrow the same actor list until the next sample. No draw budgets here.
export function streetTraffic(cars, loadPrediction, hour) {
  const local = [],
    frame = {},
    advance = createTrafficSolver();
  let previous = 0,
    level,
    taxis,
    predictor,
    loading = false,
    retryAt = 0;
  async function requestPrediction() {
    loading = true;
    try {
      predictor = await loadPrediction(advance);
      // A deliberate opt-out such as Save-Data is not a startup failure.
      if (!predictor) retryAt = Infinity;
    } catch {
      retryAt = previous + retrySeconds;
    } finally {
      loading = false;
    }
  }
  return function sample({ x, z, range }, { clock, vehicles }, people, period) {
    const dt = clock - previous;
    previous = clock;
    if (predictor?.failed) {
      predictor = undefined;
      retryAt = clock + retrySeconds;
    }
    if (range >= trafficRange || !cars.length) {
      predictor?.predict();
      return;
    }
    const aerial = range > aerialRange && !people?.length;
    if (
      aerial &&
      period &&
      !predictor &&
      !loading &&
      clock > 6 &&
      clock >= retryAt &&
      loadPrediction
    )
      requestPrediction();
    const radius = trafficRadius(range);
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
    if (hour) {
      const cars = hour.cars(), cabs = hour.taxis();
      frame.cut = !(Math.abs(cars - level) < levelJump && Math.abs(cabs - taxis) < levelJump);
      frame.level = level = cars;
      frame.taxis = taxis = cabs;
    }
    return predictor?.predict(frame) ?? advance(cars, frame, local);
  };
}
