import { isCoach } from "../domain/fleet-assets.js";
import { sameService, serviceIdentity } from "../domain/service.js";

// Feed reports are discrete and may skip states on first sight or resume.
// Never replay a movement after a pause or open a moving vehicle.
export function aperture(states, v, now, frame) {
  const target =
    v.doors === 1 && Number.isFinite(v.speed) && v.speed >= 0 && v.speed <= 1
      ? 1
      : 0;
  let state = states.get(v);
  if (
    !state ||
    !sameService(state.service, v) ||
    (frame !== undefined && state.frame !== frame - 1)
  ) {
    if (!target && v.doors !== 0) return 0;
    state = { service: serviceIdentity(v), value: target, now };
    states.set(v, state);
  }
  state.frame = frame;
  const elapsed = now - state.now;
  state.now = now;
  if (!(elapsed >= 0 && elapsed < 0.45)) state.value = target;
  else if (target) state.value = Math.min(1, state.value + elapsed / 1.18);
  else state.value = Math.max(0, state.value - elapsed / 0.98);
  return state.value;
}

// Sample once from the current feed before any vehicle filtering, mesh
// selection or crowd decisions. Both consumers see the same leaf position.
export function createDoorMotion() {
  const states = new WeakMap();
  const open = [];
  let frame = 0;
  function sample(vehicles, now) {
    ++frame;
    open.length = 0;
    for (const v of vehicles) {
      if (!isCoach(v.mode)) continue;
      const value = aperture(states, v, now, frame);
      if (v.mode === "bus" && value === 1 && v.doors === 1) open.push(v);
    }
    return open;
  }
  function value(v) {
    // A cached draw pose may outlive its last usable door report.
    const state = states.get(v);
    return state?.frame === frame ? state.value : 0;
  }
  return { sample, value };
}
