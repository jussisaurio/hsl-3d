import { roadModes } from "../domain/coach-designs.js";

// One transfer buffer travels in both directions. Its prefix holds the
// complete solver checkpoint. The suffix alternates between transit reports
// on the way out and an indexed list of active road poses on the way back.
function layout(...names) {
  return {
    ...Object.fromEntries(names.map((name, i) => [name, i])),
    stride: names.length,
  };
}
const car = layout("t", "speed", "alpha", "waiting", "away", "cause", "late");
// For whom a car waits: its number, or one of these.
const nobody = -1, transit = -2, someTransit = Object.freeze({ hsl: true });
const pose = layout("id", "x", "z", "dx", "dz", "braking");
const report = layout("mode", "angle", "speed", "x", "z");
export const transitStride = report.stride;

export function checkpointSize(count) {
  return count * car.stride;
}
export function snapshot(cars, state) {
  let k = 0;
  for (const c of cars) {
    state[k + car.t] = c.t;
    state[k + car.speed] = c.speed;
    state[k + car.alpha] = c.alpha;
    state[k + car.waiting] = c.waiting;
    state[k + car.away] = +c.away;
    state[k + car.late] = c.late;
    state[k + car.cause] = c.cause ? c.cause.id ?? transit : nobody;
    k += car.stride;
  }
}
function restore(cars, state) {
  let k = 0;
  for (const c of cars) {
    c.t = state[k + car.t];
    c.speed = state[k + car.speed];
    c.alpha = state[k + car.alpha];
    c.waiting = state[k + car.waiting];
    c.away = !!state[k + car.away];
    c.late = state[k + car.late];
    const cause = state[k + car.cause];
    c.cause = cause === nobody ? null : cause === transit ? someTransit : cars[cause];
    c.shown = false;
    k += car.stride;
  }
}

export function writeTransit(state, i, v) {
  state[i + report.mode] = roadModes.indexOf(v.mode);
  state[i + report.angle] = v.angle;
  state[i + report.speed] = v.speed;
  state[i + report.x] = v.x;
  state[i + report.z] = v.z;
}
export function readTransit(state, i, v, dt) {
  v.mode = roadModes[state[i + report.mode]];
  v.angle = state[i + report.angle];
  v.speed = state[i + report.speed];
  const distance = v.speed * dt,
    angle = (v.angle * Math.PI) / 180;
  v.x = state[i + report.x] + distance * Math.sin(angle);
  v.z = state[i + report.z] - distance * Math.cos(angle);
}

export function trafficStep(cars) {
  const base = checkpointSize(cars.length);
  const size =
    base + Math.max(512 * report.stride, 1 + pose.stride * cars.length);
  const transitCapacity = Math.floor((size - base) / report.stride);
  const pool = [],
    vehicles = [];
  function readRequest({ state, count, reset, dt }) {
    if (reset) restore(cars, state);
    vehicles.length = count;
    for (let i = 0; i < count; i++) {
      const v = (pool[i] ??= {});
      readTransit(state, base + i * report.stride, v, dt);
      vehicles[i] = v;
    }
    return vehicles;
  }
  function writeRequest(state, obstacles, count, reset) {
    if (reset) snapshot(cars, state);
    for (let i = 0; i < count; i++)
      writeTransit(state, base + i * report.stride, obstacles[i]);
  }
  function writeResult(state, actors) {
    snapshot(cars, state);
    state[base] = actors.length;
    let k = base + 1;
    for (const c of actors) {
      state[k + pose.id] = c.id;
      state[k + pose.x] = c.x;
      state[k + pose.z] = c.z;
      state[k + pose.dx] = c.dx;
      state[k + pose.dz] = c.dz;
      state[k + pose.braking] = +c.braking;
      k += pose.stride;
    }
  }
  // Reject malformed or duplicate indices before mutating the last accepted
  // step. The solver publishes active cars in their original route order.
  function validResult(state) {
    if (!(state instanceof Float64Array) || state.length !== size) return false;
    const count = state[base];
    if (!Number.isInteger(count) || count < 0 || count > cars.length)
      return false;
    for (let k = 0; k < base; k += car.stride) {
      const t = state[k + car.t],
        speed = state[k + car.speed],
        alpha = state[k + car.alpha],
        waiting = state[k + car.waiting],
        away = state[k + car.away],
        cause = state[k + car.cause];
      if (!(
        t >= 0 &&
        t < cars[k / car.stride].length &&
        speed >= 0 &&
        alpha >= 0 &&
        alpha <= 1 &&
        waiting >= 0 &&
        (away === 0 || away === 1) &&
        Number.isInteger(cause) &&
        cause >= transit &&
        cause < cars.length &&
        Number.isFinite(speed + waiting + state[k + car.late])
      ))
        return false;
    }
    let last = -1;
    for (let i = 0, k = base + 1; i < count; i++, k += pose.stride) {
      const id = state[k + pose.id];
      const braking = state[k + pose.braking];
      if (braking !== 0 && braking !== 1) return false;
      if (!Number.isInteger(id) || id <= last || id >= cars.length)
        return false;
      if (
        !Number.isFinite(
          state[k + pose.x] +
            state[k + pose.z] +
            state[k + pose.dx] +
            state[k + pose.dz],
        )
      )
        return false;
      last = id;
    }
    return true;
  }
  function accept(state, actors) {
    restore(cars, state);
    actors.length = state[base];
    for (let i = 0, k = base + 1; i < actors.length; i++, k += pose.stride) {
      const c = cars[state[k + pose.id]];
      c.x = state[k + pose.x];
      c.z = state[k + pose.z];
      c.dx = state[k + pose.dx];
      c.dz = state[k + pose.dz];
      c.braking = !!state[k + pose.braking];
      c.shown = true;
      actors[i] = c;
    }
  }
  return {
    allocate: () => new Float64Array(size),
    transitCapacity,
    readRequest,
    writeRequest,
    writeResult,
    validResult,
    accept,
  };
}
