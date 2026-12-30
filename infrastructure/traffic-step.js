import { roadModes } from "../domain/coach-designs.js";

// One transfer buffer travels in both directions. On the way out it holds the
// transit reports and the people near the road, and at a start before them the
// state of all cars. On the way back it lists the cars that can be seen.
function layout(...names) {
  return {
    ...Object.fromEntries(names.map((name, i) => [name, i])),
    stride: names.length,
  };
}
const car = layout("t", "speed", "alpha", "waiting", "away", "cause");
// For whom a car waits: its number, or one of these.
const nobody = -1, transit = -2, someTransit = Object.freeze({ hsl: true });
const seen = layout("id", "t", "speed", "alpha", "waiting", "braking");
const report = layout("mode", "angle", "speed", "x", "z");
export const transitStride = report.stride;
const person = layout("x", "z", "vx", "vz");

function checkpointSize(count) {
  return count * car.stride;
}
function snapshot(cars, state) {
  let k = 0;
  for (const c of cars) {
    state[k + car.t] = c.t;
    state[k + car.speed] = c.speed;
    state[k + car.alpha] = c.alpha;
    state[k + car.waiting] = c.waiting;
    state[k + car.away] = +c.away;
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

// Farther from the street focus than this nobody stands before a car in reach.
const beyond = 60;
export function trafficStep(cars) {
  const transitAt = checkpointSize(cars.length), transitCapacity = 512, peopleCapacity = 4096;
  const peopleAt = transitAt + transitCapacity * report.stride;
  const size = Math.max(peopleAt + peopleCapacity * person.stride, 1 + seen.stride * cars.length);
  const pool = [], vehicles = [], crowd = [], people = [];
  // How many people it wrote, or -1 if there is no room for them.
  function writeRequest(state, obstacles, count, walkers, x, z, radius, reset) {
    if (reset) snapshot(cars, state);
    for (let i = 0; i < count; i++) writeTransit(state, transitAt + i * report.stride, obstacles[i]);
    let n = 0;
    if (walkers) for (const p of walkers) {
      // The solver would not look at them either.
      if (p.riding || p.ground === 0 || p.raise > 0.6 || Math.abs(p.px - x) > radius + beyond || Math.abs(p.pz - z) > radius + beyond) continue;
      if (n === peopleCapacity) return -1;
      const k = peopleAt + n++ * person.stride;
      state[k + person.x] = p.px;
      state[k + person.z] = p.pz;
      state[k + person.vx] = p.vx || 0;
      state[k + person.vz] = p.vz || 0;
    }
    return n;
  }
  // Everybody goes on for the `lead` between the picture and the time that is asked for.
  function readRequest({ state, count, walkers, reset, lead }) {
    if (reset) restore(cars, state);
    vehicles.length = count;
    for (let i = 0; i < count; i++) readTransit(state, transitAt + i * report.stride, (vehicles[i] = pool[i] ??= {}), lead);
    people.length = walkers;
    for (let i = 0, k = peopleAt; i < walkers; i++, k += person.stride) {
      const p = (people[i] = crowd[i] ??= {});
      p.vx = state[k + person.vx];
      p.vz = state[k + person.vz];
      p.px = state[k + person.x] + p.vx * lead;
      p.pz = state[k + person.z] + p.vz * lead;
    }
    return { vehicles, people };
  }
  function writeResult(state, actors) {
    state[0] = actors.length;
    let k = 1;
    for (const c of actors) {
      state[k + seen.id] = c.id;
      state[k + seen.t] = c.t;
      state[k + seen.speed] = c.speed;
      state[k + seen.alpha] = c.alpha;
      state[k + seen.waiting] = c.waiting;
      state[k + seen.braking] = +c.braking;
      k += seen.stride;
    }
  }
  // Reject malformed or duplicate indices before anything moves. The solver
  // lists the cars in their order.
  function validResult(state) {
    if (!(state instanceof Float64Array) || state.length !== size) return false;
    const count = state[0];
    if (!Number.isInteger(count) || count < 0 || count > cars.length) return false;
    let last = -1;
    for (let i = 0, k = 1; i < count; i++, k += seen.stride) {
      const id = state[k + seen.id], t = state[k + seen.t], speed = state[k + seen.speed], alpha = state[k + seen.alpha],
        waiting = state[k + seen.waiting], braking = state[k + seen.braking];
      if (!Number.isInteger(id) || id <= last || id >= cars.length) return false;
      if (!(t >= 0 && t < cars[id].length && speed >= 0 && alpha >= 0 && alpha <= 1 && waiting >= 0 &&
        (braking === 0 || braking === 1) && Number.isFinite(speed + waiting))) return false;
      last = id;
    }
    return true;
  }
  function eachResult(state, tell) {
    for (let i = 0, k = 1; i < state[0]; i++, k += seen.stride)
      tell(state[k + seen.id], state[k + seen.t], state[k + seen.speed], state[k + seen.alpha], state[k + seen.waiting], !!state[k + seen.braking]);
  }
  return { allocate: () => new Float64Array(size), transitCapacity, writeRequest, readRequest, writeResult, validResult, resultCount: state => state[0], eachResult };
}
