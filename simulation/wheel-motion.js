import { coaches } from "../domain/coach.js";
import {
  continuousReport,
  instrumentSample,
  sameInstrumentRun,
} from "../domain/vehicle-instruments.js";

const snapDistance = 4;
const pause = 0.4;
// Use signed travel along the body axis. This stays stationary while the
// feed holds its last report and ignores lateral map-matching corrections.
export function updateWheel(state, x, z, yaw, radius) {
  if (state.x !== undefined) {
    const travelled =
      (x - state.x) * Math.sin(yaw) + (z - state.z) * Math.cos(yaw);
    if (Math.abs(travelled) < snapDistance)
      state.angle = (state.angle + travelled / radius) % (Math.PI * 2);
  }
  state.x = x;
  state.z = z;
  return state.angle;
}

// A small two-handed steering correction inferred from body yaw.
// Position snaps, held observations and gaps must not twist the wrists.
export function steering(state, yaw, time, travel) {
  const dt = time - state.time;
  const delta = yaw - state.yaw;
  state.time = time;
  state.yaw = yaw;
  if (!(dt >= 0 && dt < pause) || travel >= snapDistance)
    return (state.steer = 0);
  if (!dt) return state.steer;
  const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
  const target =
    travel > 0.0001 && Math.abs(turn) < 0.15
      ? 0.34 * Math.tanh((3.9 * turn) / Math.max(dt * 1.6, travel))
      : 0;
  return (state.steer += (target - state.steer) * -Math.expm1(-dt * 6));
}

// Stable cosmetic identity for a vehicle, even during a report gap.
function identity(v) {
  const id = String(v.id);
  let hash = 0;
  for (const char of id) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b);
  const number = id.split("/")[0].split("-").at(-1);
  return {
    service: instrumentSample(v),
    number: /^[0-9]{1,4}$/.test(number) ? number : "",
    seed: (hash >>> 0) / 4294967296,
    angle: 0,
    steer: 0,
  };
}

// A pose belongs to one feed stream. Only the authoritative street sample
// advances motion. Mirrors, filters, cabins and held poses can only read it.
export function createWheelMotion(layouts = coaches) {
  const states = new WeakMap();
  let frame = 0;
  function value(v) {
    let state = states.get(v);
    if (!state || !sameInstrumentRun(state.service, v)) {
      state = identity(v);
      states.set(v, state);
    }
    return state;
  }
  function sample(actors, clock, online) {
    frame++;
    for (const v of actors) {
      const layout = layouts[v.mode];
      if (
        !layout?.runningGear ||
        !Number.isFinite(v.angle) ||
        !Number.isFinite(v.x) ||
        !Number.isFinite(v.z)
      )
        continue;
      const state = value(v);
      const yaw = (-v.angle * Math.PI) / 180;
      const dt = clock - state.time;
      if (
        state.frame === frame - 1 &&
        state.online === online &&
        continuousReport(state.service, v) &&
        dt >= 0 &&
        dt < pause
      ) {
        const dx = v.x - state.x, dz = v.z - state.z;
        const travel = Math.sqrt(dx * dx + dz * dz);
        if (layout.wheel) steering(state, yaw, clock, travel);
        if (travel < snapDistance)
          updateWheel(state, v.x, v.z, yaw, layout.runningGear.radius);
      } else {
        state.steer = 0;
      }
      state.x = v.x;
      state.z = v.z;
      state.time = clock;
      state.yaw = yaw;
      state.frame = frame;
      state.online = online;
      state.service.time = v.time;
    }
  }
  return { sample, value };
}
