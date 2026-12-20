import { advanceTraffic, makeCars } from "./simulation/traffic-motion.js";
import { restore, snapshot, transitStride, readTransit } from "./infrastructure/traffic-step.js";

let cars;
const pool = [],
  shown = [],
  vehicles = [];
self.onmessage = ({ data }) => {
  if (data.routes) {
    cars = makeCars(data.routes, false);
    for (let i = 0; i < cars.length; i++) cars[i].id = i;
    self.postMessage(null);
    return;
  }
  const { state, reset, x, z, radius, dt, now, count } = data;
  if (reset) restore(cars, state);
  vehicles.length = 0;
  for (let i = 0, j = cars.length * 4; i < count; i++) {
    const v = (pool[i] ??= {});
    readTransit(state, j, v, dt);
    j += transitStride;
    vehicles.push(v);
  }
  advanceTraffic(cars, x, z, radius, dt, vehicles, now, undefined, shown);
  snapshot(cars, state);
  let k = 4 * cars.length;
  state[k++] = shown.length;
  for (const c of shown) {
    state[k++] = c.id;
    state[k++] = c.x;
    state[k++] = c.z;
    state[k++] = c.dx;
    state[k++] = c.dz;
    state[k++] = +c.braking;
  }
  self.postMessage(state, [state.buffer]);
};
