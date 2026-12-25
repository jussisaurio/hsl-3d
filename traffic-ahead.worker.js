import { makeCars } from "./simulation/traffic-routes.js";
import { createTrafficSolver } from "./simulation/traffic-motion.js";
import { trafficStep } from "./infrastructure/traffic-step.js";

let cars, step;
const advance = createTrafficSolver();
const actors = [];
self.onmessage = ({ data }) => {
  if (data.routes) {
    cars = makeCars(data.routes, false);
    step = trafficStep(cars);
    self.postMessage(null);
    return;
  }
  const { state, x, z, radius, dt, now, level, taxis } = data;
  const vehicles = step.readRequest(data);
  advance(cars, { x, z, radius, dt, vehicles, now, level, taxis }, actors);
  step.writeResult(state, actors);
  self.postMessage({ sequence: data.sequence, state }, [state.buffer]);
};
