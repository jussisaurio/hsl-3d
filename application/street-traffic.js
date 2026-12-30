import { createTrafficSolver } from "../simulation/traffic-motion.js";

import { trafficRange } from "./street-frame.js";
export function trafficRadius(range) {
  return Math.min(930, Math.max(600, 350 + range * 0.73));
}

// Fade the edge of the local population only when submitting to the GPU.
// The solver must see the same drivable gap as the camera moves past it.
export function trafficOpacity(car, street, radius) {
  const dx = street.x - car.x, dz = street.z - car.z;
  const away = dx * dx + dz * dz, zoom = (trafficRange - street.range) / fadeRange;
  // A whole number needs no storage. Most cars end here, many every frame.
  if (car.alpha === 1 && zoom >= 1 && away < (radius - 64) ** 2) return 1;
  const edge = (radius - Math.sqrt(away)) / 64;
  return Math.max(0, Math.min(car.alpha, edge) * Math.min(1, zoom));
}

const retrySeconds = 15;
const fadeRange = 350;
// Whoever asks must be able to tell a place without cars from cars that are
// not known: only then may people step up to a bus.
const noCars = Object.freeze([]);
// The level of the hour creeps. A larger step is another chosen moment.
const levelJump = 0.03;
// Farther than anybody moves in one picture, metres.
const placeJump = 300;

// One authoritative population. Cameras, reflections, audio and weather
// borrow the same actor list until the next sample. No draw budgets here.
export function streetTraffic(cars, loadPrediction) {
  const local = [],
    frame = {},
    advance = createTrafficSolver();
  let previous = 0,
    started = false,
    atX,
    atZ,
    level,
    taxis,
    predictor,
    loading = false,
    retryAt = 0;
  async function requestPrediction() {
    loading = true;
    const asked = cars;
    try {
      const made = await loadPrediction(advance);
      // The population changed meanwhile, so this one counts wrong.
      if (asked !== cars) return void made?.close?.();
      predictor = made;
      // A deliberate opt-out such as Save-Data is not a startup failure.
      if (!predictor) retryAt = Infinity;
    } catch {
      retryAt = previous + retrySeconds;
    } finally {
      loading = false;
    }
  }
  // Overlap the worker download with the first car models. An early pinch
  // can reach the driving layer before a new request gets a network slot.
  function prime() {
    if (cars.length && !predictor && !loading && previous >= retryAt && loadPrediction) requestPrediction();
  }
  // Other areas came or left. Cars that stay keep their place and speed.
  function populate(next) {
    const stay = new Set(cars);
    for (const c of next) if (!stay.has(c)) c.away = c.rank >= (c.taxi ? taxis : level);
    cars = next;
    predictor?.close?.();
    predictor = undefined;
  }
  function sample({ x, z, range }, { clock, vehicles }, people, hour, previewReady = true) {
    const dt = clock - previous;
    previous = clock;
    if (predictor?.failed) {
      predictor = undefined;
      retryAt = clock + retrySeconds;
    }
    const visible = range < trafficRange;
    const approaching = !started && !visible && range < trafficRange + fadeRange;
    if ((approaching || visible) && !predictor && clock > 6) prime();
    const preview = approaching && previewReady && predictor?.prepare;
    if (!cars.length || !(visible || preview)) {
      predictor?.predict();
      return visible ? noCars : undefined;
    }
    frame.x = x;
    frame.z = z;
    frame.radius = trafficRadius(range);
    frame.dt = dt;
    frame.now = clock;
    frame.vehicles = vehicles;
    frame.people = people;
    if (preview) {
      frame.level = hour?.level;
      frame.taxis = hour?.taxis;
      predictor.prepare(frame);
      return;
    }
    // Whoever walks here must not be run over by an answer that is a moment old.
    frame.alone = !!people?.some((p) => p.player);
    if (hour) {
      frame.cut = !((x - atX) ** 2 + (z - atZ) ** 2 < placeJump ** 2) || !(Math.abs(hour.level - level) < levelJump && Math.abs(hour.taxis - taxis) < levelJump);
      frame.level = level = hour.level;
      frame.taxis = taxis = hour.taxis;
    }
    atX = x;
    atZ = z;
    started = true;
    return predictor?.predict(frame) ?? advance(cars, frame, local);
  }
  return Object.assign(sample, { populate, prime });
}
