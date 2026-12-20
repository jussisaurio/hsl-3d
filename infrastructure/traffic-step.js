// The solver's only cross-frame dependencies. Recompute all pose, grid,
// collision and braking fields from these four scalars on the next step.
export function snapshot(cars, state) {
  let k = 0;
  for (const c of cars) {
    state[k++] = c.t;
    state[k++] = c.speed;
    state[k++] = c.alpha;
    state[k++] = c.waiting;
  }
}
export function restore(cars, state) {
  let k = 0;
  for (const c of cars) {
    c.t = state[k++];
    c.speed = state[k++];
    c.alpha = state[k++];
    c.waiting = state[k++];
  }
}

// Vehicle type is explicit on the wire. Dimensions can vary independently.
const modes = ["bus", "tram"];
export const transitStride = 5;
export function writeTransit(state, i, v) {
  state[i++] = modes.indexOf(v.mode);
  state[i++] = v.angle;
  state[i++] = v.speed;
  state[i++] = v.x;
  state[i] = v.z;
}
export function readTransit(state, i, v, dt) {
  v.mode = modes[state[i++]];
  v.angle = state[i++];
  v.speed = state[i++];
  const distance = v.speed * dt, angle = v.angle * Math.PI / 180;
  v.x = state[i++] + distance * Math.sin(angle);
  v.z = state[i] - distance * Math.cos(angle);
}
