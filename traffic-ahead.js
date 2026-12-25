import { trafficChannel } from "./infrastructure/traffic-channel.js";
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
  const channel = trafficChannel(worker, routes, step);
  let valid = false,
    expected,
    lastX,
    lastZ,
    cx,
    cz,
    range;
  function predict(frame) {
    const { x, z, radius, now, period, vehicles, level, taxis, cut } = frame ?? {};
    const state = channel.buffer;
    if (!period || !state) {
      valid = false;
      return;
    }
    // Project one display step within the outer simulation buffer.
    // Larger errors resume from the last accepted checkpoint. The renderer
    // always applies the edge fade at the actual street focus.
    const active = period <= 0.025;
    const dx = x - lastX,
      dz = z - lastZ;
    const project = active && valid && dx * dx + dz * dz <= 16 ** 2;
    const hit =
      valid &&
      !cut &&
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
    channel.send({
      x: cx,
      z: cz,
      radius,
      dt: period,
      now: expected,
      level,
      taxis,
      count,
      reset,
    });
    valid = !channel.failed;
    return visible;
  }
  return {
    predict,
    close: channel.close,
    get failed() {
      return channel.failed;
    },
  };
}
