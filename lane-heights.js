import { groundVersion, roadAlong } from "./terrain.js";

// The road under a lane does not change while cars drive over it. Each sample of a lane
// is asked for once, when the first car comes to it, instead of four times a picture for
// every car. A car then reads between two samples, which lie 2 m apart.
const stride = 5, spacing = 2;
const lanes = new WeakMap();

// For lanes as simulation/traffic-routes.js packs them: x, z, speed, dx, dz.
// `long` and `side` are the distances from the middle of a car to its wheels.
export function laneHeights(samples, long, side) {
  let lane = lanes.get(samples);
  if (!lane) {
    const n = samples.length / stride, middle = new Float32Array(n).fill(NaN), across = new Float32Array(n).fill(NaN);
    const at = (list, look, t) => {
      const u = Math.max(0, Math.min(n - 1, t / spacing)), i = Math.min(Math.floor(u), n - 2);
      if (list[i] !== list[i]) list[i] = look(i);
      if (list[i + 1] !== list[i + 1]) list[i + 1] = look(i + 1);
      return list[i] + (list[i + 1] - list[i]) * (u - i);
    };
    const level = (i) => {
      const k = i * stride;
      return roadAlong(samples[k + 3], samples[k + 4])(samples[k], samples[k + 1]);
    };
    const tilt = (i) => {
      const k = i * stride, x = samples[k], z = samples[k + 1], dx = samples[k + 3], dz = samples[k + 4], road = roadAlong(dx, dz);
      return road(x + side * dz, z - side * dx) - road(x - side * dz, z + side * dx);
    };
    lane = {
      version: groundVersion(), middle, across,
      front: (t) => at(middle, level, t + long),
      rear: (t) => at(middle, level, t - long),
      bank: (t) => at(across, tilt, t),
    };
    lanes.set(samples, lane);
  }
  const version = groundVersion();
  if (lane.version !== version) {
    lane.version = version;
    lane.middle.fill(NaN);
    lane.across.fill(NaN);
  }
  return lane;
}
