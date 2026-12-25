import { readFileSync } from "node:fs";
import { areaPath, unpackTour } from "../domain/traffic-area.js";
// The tours of all areas, or of those that `wanted(bounds)` picks, for tests and bakes.
const read = (path) => JSON.parse(readFileSync(new URL("../public" + path, import.meta.url)));
export function trafficRoutes(wanted = () => true) {
  return Object.entries(read("/traffic.json")).filter(([, bounds]) => wanted(bounds))
    .flatMap(([key]) => read(areaPath(key)).map(unpackTour));
}
