import { makeCars } from "./simulation/traffic-routes.js";

self.onmessage = ({ data }) => {
  const cars = makeCars(data, false);
  // Several cars share each route. Transfer each backing store exactly once.
  const buffers = new Set(cars.map((car) => car.samples.buffer));
  self.postMessage(cars, [...buffers]);
  self.close();
};
