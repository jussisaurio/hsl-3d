import { workerErrors } from "./infrastructure/worker-errors.js";
import { restore, snapshot, transitStride, writeTransit } from "./infrastructure/traffic-step.js";
import { advanceTraffic, clearance, transitObstacle } from "./simulation/traffic-motion.js";

// Predict at most one aerial frame. The main thread always owns
// the last accepted checkpoint and can resume immediately on a camera cut.
export function ahead(
  routes,
  cars,
  worker = new Worker(new URL("./traffic-ahead.worker.js", import.meta.url), {
    type: "module",
  }),
) {
  const visible = [],
    columns = new Array(64),
    pool = [];
  const base = cars.length * 4;
  let state = new Float64Array(base + 1 + Math.max(512 * transitStride, 6 * cars.length));
  let ready = false,
    pending = false,
    valid = false,
    expected,
    lastX,
    lastZ,
    cx,
    cz,
    range;
  const copy = new Float64Array(base);
  let checkpoint;
  worker.onmessage = ({ data }) => {
    if (!data) {
      ready = true;
      return;
    }
    pending = false;
    state = data;
  };
  function fail() {
    ready = valid = false;
    worker.terminate();
  }
  workerErrors(worker, fail);
  worker.postMessage({ routes });
  function reset() {
    valid = false;
    if (checkpoint) {
      restore(cars, checkpoint);
      checkpoint = null;
    }
  }
  return function predict(x, z, radius, now, period, vehicles, dt) {
    if (!period || !ready || pending) {
      reset();
      return;
    }
    // Only project a single display step. A 25 cm miss changes the
    // 64 m outer fade by less than one level out of 255. Larger errors
    // (including reversals) restore the last accepted checkpoint.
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
    if (!hit) reset();
    let k = base,
      count = 0;
    columns.fill(null);
    for (const v of vehicles) {
      if (v.mode !== "bus" && v.mode !== "tram") continue;
      if ((x - v.x) ** 2 + (z - v.z) ** 2 > (radius + 65) ** 2) continue;
      if (k + transitStride > state.length) {
        reset();
        return;
      }
      const obj = (pool[count++] ??= { hsl: true });
      transitObstacle(obj, v);
      const col = Math.floor(v.x / 48) & 63;
      obj.next = columns[col];
      columns[col] = obj;
      k += transitStride;
    }
    let result;
    if (!hit) {
      result = advanceTraffic(cars, x, z, radius, dt, vehicles, now, undefined, visible);
      snapshot(cars, state);
    } else {
      const count = state[base];
      k = base + 1;
      let drawn = 0;
      for (let i = 0; i < count; i++) {
        const id = state[k++],
          car = cars[id];
        car.t = state[id * 4];
        car.speed = state[id * 4 + 1];
        car.alpha = state[id * 4 + 2];
        car.x = state[k++];
        car.z = state[k++];
        car.dx = state[k++];
        car.dz = state[k++];
        car.braking = !!state[k++];
        // Live GPS can jump between ticks. Give the current pose priority.
        // The 48 m clearance box intersects at most two columns.
        const first = Math.floor((car.x - 24) / 48);
        for (let col = first; col <= first + 1; col++)
          for (let v = columns[col & 63]; v; v = v.next) {
            const dx = v.x - car.x,
              dz = v.z - car.z;
            if (Math.abs(dx) < 24 && Math.abs(dz) < 24)
              car.alpha = Math.min(car.alpha, clearance(car, v, dx, dz) / 1.35);
          }
        if (car.alpha > 0.01) visible[drawn++] = car;
      }
      visible.length = drawn;
      copy.set(state.subarray(0, base));
      checkpoint = copy;
      result = visible;
    }
    k = base;
    for (let i = 0; i < count; i++) {
      writeTransit(state, k, pool[i]);
      k += transitStride;
    }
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
          reset: !hit,
        },
        [state.buffer],
      );
      pending = valid = true;
    } catch {
      fail();
    }
    return result;
  };
}
