import { acrossRoad, alongRoad, tilts } from "./road-tilt.js";
import { suspend } from "./suspension.js";
import { bodyLift } from "./vehicle-datum.js";

const supports = [0.17, 0.32, 0.46], stride = 2, spread = 2 * supports.reduce((sum, a) => sum + a * a, 0);

const steepest = 0.15, near = (h, level, most) => Math.max(level - most, Math.min(level + most, h));

// Shared rigid-body pose for the coach model and its close-up camera.
export function coachGrade(v, yaw, length, ground, level, out = {}) {
  const most = tilts[v.mode] ?? tilts.bus;
  const dx = Math.sin(yaw),
    dz = Math.cos(yaw);
  // The straight line that fits the ground under the whole body best, and at
  // speed that of the last and the next second.
  const long = Math.max(length, stride * (v.pace ?? 0));
  let sum = level, rise = 0;
  for (const share of supports) {
    // Beside a bridge or below it is not where its wheels will go.
    const a = share * long, most = 0.05 + steepest * a;
    const front = near(ground(v.x - dx * a, v.z - dz * a, level), level, most), back = near(ground(v.x + dx * a, v.z + dz * a, level), level, most);
    sum += front + back;
    rise += share * (front - back);
  }
  const mean = sum / (1 + 2 * supports.length), crest = level - mean;
  out.slope = suspend(v, "slope", alongRoad(Math.atan2(rise, spread * long), most.along), 2, 0.02);
  out.bank = suspend(v, "bank", acrossRoad(Math.atan2(
    ground(v.x + dz, v.z - dx, level) - ground(v.x - dz, v.z + dx, level),
    2,
  ), most.across), 1.5, 0.02);
  // On a crest the middle must stay above the road.
  out.level = suspend(v, "level", crest > 0 ? mean + crest * crest / (crest + 0.1) : mean, 2.5, 0.12);
  return out;
}

// Mounted coordinates are already mirrored (+X points at the curb). Rotate
// bank, pitch, then yaw, like the instanced body's YXZ Euler. A zero lift
// leaves an approaching pedestrian in the horizontal pavement frame.
export function coachMount(v, layout, ground, surface) {
  const yaw = (-v.angle * Math.PI) / 180;
  const { level, slope, bank } = coachGrade(
    v,
    yaw,
    layout.length,
    ground,
    surface,
  );
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  const cb = Math.cos(bank),
    sb = Math.sin(bank);
  const cp = Math.cos(slope),
    sp = Math.sin(slope);
  return (lateral, height, aft, out, lift = 1) => {
    const rolled = lateral * sb + height * cb;
    const x = lateral + lift * (lateral * cb - height * sb - lateral);
    const z = aft + lift * (rolled * sp + aft * cp - aft);
    out.x = x * c + z * s;
    out.z = z * c - x * s;
    out.y = level + bodyLift + rolled * cp - aft * sp;
    return out;
  };
}
