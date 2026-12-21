import { routeKey } from "../domain/route-assets.js";
import { routeMatcher } from "../domain/route-match.js";

// One request per line, shared by the picker, ride and map. A confirmed
// empty pattern list is authoritative. A failed transfer can be retried
// while the rider stays on the same vehicle, without a background timer.
export function createRouteStore(load, clock, retryMs = 15000) {
  const routes = new Map();
  return function route(vehicle) {
    if (!vehicle) return;
    const key = routeKey(vehicle.mode, vehicle.line);
    if (!key) return;
    const entry = routes.get(key);
    if (entry?.match) return entry.match(vehicle);
    if (entry && (entry.loading || clock() < entry.retryAt)) return;
    const request = { loading: true };
    routes.set(key, request);
    Promise.resolve()
      .then(() => load(key))
      .then((patterns) => {
        if (!Array.isArray(patterns)) throw Error("Invalid route " + key);
        request.match = routeMatcher(key, patterns);
      })
      .catch(() => {
        request.retryAt = clock() + retryMs;
      })
      .finally(() => {
        request.loading = false;
      });
  };
}
