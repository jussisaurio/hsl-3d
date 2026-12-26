import { isCoach } from "./fleet-assets.js";
import { sameService, serviceIdentity } from "./service.js";

// A vehicle can keep its line and destination across a route assignment.
// Instrument histories must start over there, even if a rider stays seated.
export function instrumentSample(vehicle, out = {}) {
  serviceIdentity(vehicle, out);
  out.routeId = vehicle.routeId;
  out.time = vehicle.time;
  return out;
}
export function sameInstrumentRun(a, b) {
  return sameService(a, b) && (a.routeId ?? null) === (b.routeId ?? null);
}

// A metro is silent while it stands, and its last report still tells the speed on
// the way in. How fast it goes follows from its way, see metro-plan.js.
export function speedOf(v) {
  return v.mode === "metro" && Number.isFinite(v.pace) ? v.pace : v.speed;
}
// Speeds in m/s. A moving leaf may be visible during a slow roll, while a
// person crossing the sill needs a stationary vehicle.
export function stoppedSpeed(speed) {
  return Number.isFinite(speed) && speed >= 0 && speed <= 0.35;
}
export function doorMotionSpeed(speed) {
  return Number.isFinite(speed) && speed >= 0 && speed <= 1;
}

// A repeated sample can still animate a pose, but cannot create a door edge.
export function continuousReport(previous, next) {
  return (
    previous &&
    sameInstrumentRun(previous, next) &&
    ((previous.time === undefined && next.time === undefined) ||
      (next.time >= previous.time && next.time - previous.time <= 3))
  );
}

// HFP drst is aggregate. A one means at least one door is open.
export function doorLabel(value) {
  return value === 1 ? "Door open" : value === 0 ? "Doors closed" : "";
}

// Do not play catch-up sounds on first observation, after a stale
// interval or when the same vehicle begins a different service.
export function doorChange(previous, v) {
  if (
    !continuousReport(previous, v) ||
    !(v.time > previous.time) ||
    !doorMotionSpeed(v.speed)
  )
    return;
  if (previous.doors === 0 && v.doors === 1) return "open";
  if (previous.doors === 1 && v.doors === 0) return "close";
}

// HFP reports acceleration, not a brake switch. Ignore low-speed noise.
// The live sampler already clears acceleration for stale and future fixes.
export function slowing(v, mode = v.mode) {
  return (
    isCoach(mode) &&
    Number.isFinite(v.speed) &&
    v.speed >= 0.7 &&
    Number.isFinite(v.acceleration) &&
    v.acceleration <= -0.65
  );
}
