import { braked, stopping } from "./gentle-stop.js";
import { signalPlan, signalTick } from "../domain/signal-plan.js";

// A simulated coordinated corridor. Seconds into a 48 s cycle.
// Main road green 0–26, amber 26–29, side road green 31–42.
// Offset adjacent intersections to release a platoon along Kaivokatu.
export const stopLines = [
  // x, z, direction of travel (radians from +X), phase offset
  [69.95, 447.72, -0.05, 0],
  [85.59, 426.15, 3.09, 0],
  [133.81, 444.68, -0.05, 6],
  [151.2, 422.9, 3.09, 6],
  [187.9, 442, -0.05, 12],
  [233.5, 419.2, 3.1, 12],
  [270, 436.7, -0.08, 18],
  [315, 427.7, -0.55, 24],
  [328.9, 373.95, 1.52, 24],
];

export function phase(time, offset) {
  const tick = signalTick(time);
  const local = tick - Math.abs(offset) - (offset < 0 ? signalPlan.sideStart : 0);
  const t = local % signalPlan.period;
  return t < 0 ? t + signalPlan.period : t;
}

// Whoever stands at the line needs a moment to see the green.
const asleep = 0.2;
export const noticing = ({ priority = 0.5 }) => 0.35 + 0.95 * priority;

// Only the generated traffic follows these phases. Radio observations
// retain priority even when a bus arrives against a simulated red light.
export function compileStopLines(rows) {
  const approach = 36;
  let minX = Infinity,
    minZ = Infinity,
    maxX = -Infinity,
    maxZ = -Infinity;
  const lines = rows.map(([x, z, yaw, offset]) => {
    minX = Math.min(minX, x - approach);
    maxX = Math.max(maxX, x + approach);
    minZ = Math.min(minZ, z - approach);
    maxZ = Math.max(maxZ, z + approach);
    const green = offset < 0 ? signalPlan.sideGreen : signalPlan.mainGreen;
    return { x, z, offset, green, u: Math.cos(yaw), v: Math.sin(yaw) };
  });
  return function limit(c, now) {
    if (
      now === undefined ||
      c.x < minX ||
      c.x > maxX ||
      c.z < minZ ||
      c.z > maxZ
    )
      return false;
    for (const { x, z, offset, green, u, v } of lines) {
      const dx = x - c.x,
        dz = z - c.z;
      if (Math.abs(dx) > approach || Math.abs(dz) > approach) continue;
      const t = phase(now, offset);
      if (t < green && !(c.speed < asleep && t < noticing(c))) continue;
      if (u * c.dx + v * c.dz < 0.86 || Math.abs(v * dx - u * dz) > 4.4)
        continue;
      const remaining = dx * u + dz * v - c.half - 0.95;
      if (remaining < -0.45 || remaining > 31) continue;
      // Do not demand impossible braking or halt a nose inside a junction.
      if (remaining < (c.speed * c.speed) / 10 - 0.45) continue;
      const gap = Math.max(0, remaining);
      braked(c, stopping(gap), gap);
      c.desired = Math.min(c.desired, stopping(gap));
      return true;
    }
    return false;
  };
}
const byPosition = compileStopLines(stopLines);
// Lights elsewhere are baked into the tours: metres along it, when
// its green begins in the cycle and how many seconds it lasts.
const sight = 36;
export function signalLimit(c, now) {
  const held = byPosition(c, now);
  if (now === undefined || !c.stops?.length) return held;
  for (const [at, start, green] of c.stops) {
    const remaining = at - c.t - c.half - 0.95;
    if (remaining > sight) return held;
    if (remaining < -0.45) continue;
    const t = phase(now, start);
    if (t < green && !(c.speed < asleep && t < noticing(c))) return held;
    // Do not demand impossible braking.
    if (remaining < (c.speed * c.speed) / 10 - 0.45) return held;
    const gap = Math.max(0, remaining);
    braked(c, stopping(gap), gap);
      c.desired = Math.min(c.desired, stopping(gap));
    return true;
  }
  return held;
}

// Through lanes surveyed at painted arrows and stop bars. Only deform
// the two centreline routes that traverse this part of Kaivokatu.
const west = [
  [46, 426.7],
  [64, 425.25],
  [85.8, 424.45],
  [151, 421.53],
  [191, 419.55],
  [210, 420.05],
  [233, 420.47],
  [247, 419.82],
  [276, 418.51],
  [292.4, 416],
];
const east = [
  [52.9, 448.8],
  [75, 448.5],
  [141, 445.5],
  [186, 443.1],
  [224, 440.26],
  [265, 438.5],
  [286, 436.93],
  [302.6, 433.7],
];
export function laneCentre(x, z, direction) {
  if (x <= 46 || x >= 302.6 || z < 412 || z > 452) return z;
  const lane = direction > 0 ? east : west;
  for (let i = 1; i < lane.length; i++) {
    const [a, b] = lane[i - 1],
      [u, v] = lane[i];
    if (x < a || x > u) continue;
    const target = b + ((v - b) * (x - a)) / (u - a);
    if (Math.abs(target - z) < 2.12) return target;
  }
  return z;
}
