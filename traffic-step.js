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
