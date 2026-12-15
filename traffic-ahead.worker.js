import { advanceTraffic, makeCars } from "./traffic-motion.js";
import { restore, snapshot } from "./traffic-step.js";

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
    v.mode = state[j++] ? "tram" : "bus";
    v.angle = state[j++];
    v.speed = state[j++];
    const d = v.speed * dt,
      a = (v.angle * Math.PI) / 180;
    v.x = state[j++] + d * Math.sin(a);
    v.z = state[j++] - d * Math.cos(a);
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
