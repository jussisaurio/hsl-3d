import { matchRoute } from "./route-match.js";
import { routeData } from "./route-data.js";
import { project } from "./domain/grid.js";
const routes = new Map();
export function route(v) {
  if (!v) return;
  const key = v.mode + v.line;
  if (!/^[a-z0-9]+$/i.test(key)) return;
  if (!routes.has(key)) {
    routes.set(key, null);
    routeData(key, project)
      .then((data) => routes.set(key, data))
      .catch(() => routes.set(key, []));
  }
  const patterns = routes.get(key);
  if (!patterns?.length) return;
  return matchRoute(v, key, patterns);
}
