import { makeCars } from "./simulation/traffic-routes.js";

self.onmessage = ({ data }) => {
  const areas = data.map((rows) => makeCars(rows, false));
  // Several cars share each route. Transfer each backing store exactly once.
  const buffers = new Set(areas.flat().map((car) => car.samples.buffer));
  self.postMessage(areas, [...buffers]);
  self.close();
};
