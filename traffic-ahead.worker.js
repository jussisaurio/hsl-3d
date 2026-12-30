import { makeCars } from "./simulation/traffic-routes.js";
import { createTrafficSolver } from "./simulation/traffic-motion.js";
import { population } from "./application/traffic-areas.js";
import { trafficStep } from "./infrastructure/traffic-step.js";

let cars, step;
const advance = createTrafficSolver();
const actors = [];
// After a long picture the cars take several short steps, not one that is too long.
const longest = 0.06;
self.onmessage = ({ data }) => {
  if (data.routes) {
    cars = population(data.routes.map((rows) => makeCars(rows, false)));
    step = trafficStep(cars);
    self.postMessage(null);
    return;
  }
  const { state, x, z, radius, dt, now, level, taxis } = data;
  const { vehicles, people } = step.readRequest(data), steps = Math.max(1, Math.ceil(dt / longest - 1e-6));
  for (let i = steps - 1; i >= 0; i--)
    advance(cars, { x, z, radius, dt: dt / steps, vehicles, people, now: now - i * dt / steps, level, taxis, cut: data.cut && i === steps - 1 }, actors);
  step.writeResult(state, actors);
  self.postMessage({ sequence: data.sequence, state }, [state.buffer]);
};
