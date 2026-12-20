import { createRouteStore } from "./application/route-store.js";
import { routeData } from "./route-data.js";
import { project } from "./domain/grid.js";

export const route = createRouteStore(
  key => routeData(key, project),
  () => performance.now(),
);
