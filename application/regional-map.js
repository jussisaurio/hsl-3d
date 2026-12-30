import { regionalStart } from "../domain/projection.js";

// Start loading ahead of a pinch. Keep the current surface through small
// reversals so oscillating at the boundary cannot churn the street scene.
const approach = 2700,
  hysteresis = 100;
// It is a second WebGL context with a canvas of its own, and some 130 ms of work before
// it stands. A phone has it only once somebody zooms out to where it is shown, and not
// because the opening came from above. The city stands until it is there.
// Starting its code and building it take some 130 and 50 ms on a slow phone, each in one
// piece. That waits for the fingers to leave the glass, but not for longer than this.
const patience = 1500;

export function createRegionalMap({
  load,
  touch,
  idle,
  calm = () => true,
  distance,
  target,
  clock,
  report,
}) {
  let active = false,
    loading,
    mount,
    map, asked,
    aimed = false;
  let retryAt = 0,
    backoff = 2000;
  const wanted = () => target() >= regionalStart || !touch && distance() > approach;
  const needed = () => active || wanted();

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
    if (wanted()) {
      asked ??= clock();
      if (calm() || clock() - asked > patience) prepare();
    } else asked = undefined;
    const still = calm() || asked !== undefined && clock() - asked > patience;
    // Import completion can race boarding. Only a frame can mount the map.
    const mounting = mount && still && (needed() || (!touch && idleLocal && idle()));
    // A speculative mount has only the bundled preview. Aim at the actual
    // entry point once per approach, even if a button skips the idle frames.
    if (!wanted()) aimed = false;
    const approaching = map && !active && !aimed && wanted() && range < regionalStart + hysteresis;
    if (mounting || approaching) {
      try {
        if (mounting) map = mount(x, z);
        if (range < regionalStart + hysteresis)
          map(x, z, regionalStart, yaw, width, height, false);
        aimed = wanted();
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
    if (active) aimed = true;
    if (!active && map && (idleLocal || needed())) map.resume();
    return active;
  }

  return {
    update,
    get prepared() {
      return !!(loading || mount || map);
    },
    warm(saveData) {
      if (!saveData && (touch ? wanted() : distance() > 1000)) return prepare();
    },
    draw(x, z, yaw, width, height) {
      if (active) map(x, z, distance(), yaw, width, height, true);
    },
  };
}
