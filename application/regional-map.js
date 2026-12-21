import { regionalStart } from "../domain/projection.js";

// Start loading ahead of a pinch. Keep the current surface through small
// reversals so oscillating at the boundary cannot churn the street scene.
const approach = 2700,
  hysteresis = 100;

export function createRegionalMap({
  load,
  touch,
  idle,
  distance,
  target,
  clock,
  report,
}) {
  let active = false,
    loading,
    mount,
    map;
  let retryAt = 0,
    backoff = 2000;
  const needed = () =>
    active || distance() > approach || target() >= regionalStart;

  function failed(error) {
    retryAt = clock() + backoff;
    backoff = Math.min(60000, backoff * 2);
    report(error);
  }

  function prepare() {
    if (loading || map || mount || clock() < retryAt) return loading;
    loading = Promise.resolve()
      .then(() => load(needed, idle))
      .then((factory) => {
        mount = factory;
      }, failed)
      .finally(() => {
        loading = undefined;
      });
    return loading;
  }

  function update(x, z, yaw, width, height, idleLocal) {
    const range = distance();
    if (range > approach || target() >= (touch ? 1800 : regionalStart))
      prepare();
    // Import completion can race boarding. Only a frame can mount the map.
    if (mount && (needed() || (idleLocal && idle()))) {
      try {
        map = mount();
        if (range < regionalStart)
          map(x, z, regionalStart, yaw, width, height, false);
        backoff = 2000;
      } catch (error) {
        map?.dispose();
        map = undefined;
        failed(error);
      } finally {
        mount = undefined;
      }
    }
    active = !!map && range >= regionalStart + (active ? 0 : hysteresis);
    if (!active && map && (idleLocal || needed())) map.resume();
    return active;
  }

  return {
    update,
    get prepared() {
      return !!(loading || mount || map);
    },
    warm(saveData) {
      if (!saveData && distance() > (touch ? 1800 : 1000)) return prepare();
    },
    draw(x, z, yaw, width, height) {
      if (active) map(x, z, distance(), yaw, width, height, true);
    },
  };
}
