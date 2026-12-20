import { workerErrors } from "./infrastructure/worker-errors.js";
import { trafficStep } from "./infrastructure/traffic-step.js";
import {
  createTrafficSolver,
  forecastObstacles,
} from "./simulation/traffic-motion.js";

// Predict at most one aerial frame. The main thread always owns
// the last accepted checkpoint and can resume immediately on a camera cut.
export function ahead(
  routes,
  cars,
  {
    advance = createTrafficSolver(),
    worker = new Worker(new URL("./traffic-ahead.worker.js", import.meta.url), {
      type: "module",
    }),
  } = {},
) {
  const visible = [],
    obstacles = forecastObstacles();
  const step = trafficStep(cars);
  let state = step.allocate(),
    failed = false;
  let ready = false,
    pending = false,
    valid = false,
    expected,
    lastX,
    lastZ,
    cx,
    cz,
    range;
  function fail() {
    if (failed) return;
    failed = true;
    ready = valid = pending = false;
    worker.terminate();
  }
  worker.onmessage = ({ data }) => {
    if (failed) return;
    if (data === null && !ready) {
      ready = true;
      return;
    }
    if (!pending || !step.validResult(data)) return fail();
    pending = false;
    state = data;
  };
  workerErrors(worker, fail);
  try {
    worker.postMessage({ routes });
  } catch {
    fail();
  }
  return function predict(frame) {
    const { x, z, radius, now, period, vehicles } = frame ?? {};
    if (!period || !ready || pending) {
      valid = false;
      return;
    }
    // Only project a single display step. A 25 cm miss changes the
    // 64 m outer fade by less than one level out of 255. Larger errors
    // (including reversals) resume from the last accepted checkpoint.
    const active = period <= 0.025;
    const dx = x - lastX,
      dz = z - lastZ;
    const project = active && valid && dx * dx + dz * dz <= 16 ** 2;
    const hit =
      valid &&
      (active
        ? (cx - x) ** 2 + (cz - z) ** 2 <= 0.25 ** 2
        : cx === x && cz === z) &&
      range === radius &&
      Math.abs(now - expected) < (active ? 0.002 : 0.01);
    const count = obstacles.collect(vehicles, x, z, radius);
    if (count > step.transitCapacity) {
      valid = false;
      return;
    }
    let reset = !hit;
    if (hit) {
      step.accept(state, visible);
      reset = obstacles.reconcile(visible);
    } else {
      advance(cars, frame, visible);
    }
    step.writeRequest(state, obstacles.pool, count, reset);
    lastX = x;
    lastZ = z;
    cx = project ? x + dx : x;
    cz = project ? z + dz : z;
    range = radius;
    // Anchor to the last predicted tick so small refresh-rate offsets
    // cannot accumulate into a different simulation clock.
    expected = (active && hit ? expected : now) + period;
    try {
      worker.postMessage(
        {
          state,
          x: cx,
          z: cz,
          radius,
          dt: period,
          now: expected,
          count,
          reset,
        },
        [state.buffer],
      );
      pending = valid = true;
    } catch {
      fail();
    }
    return visible;
  };
}
