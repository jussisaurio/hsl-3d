import { acrossRoad, alongRoad, tilts } from "./road-tilt.js";
import { bodyLift } from "./vehicle-datum.js";

// Shared rigid-body pose for the coach model and its close-up camera.
export function coachGrade(v, yaw, length, ground, level, out = {}) {
  const most = tilts[v.mode] ?? tilts.bus;
  const half = length * 0.39,
    dx = Math.sin(yaw),
    dz = Math.cos(yaw);
  const front = ground(v.x - dx * half, v.z - dz * half);
  const back = ground(v.x + dx * half, v.z + dz * half);
  out.slope = alongRoad(Math.atan2(front - back, half * 2), most.along);
  out.bank = acrossRoad(Math.atan2(
    ground(v.x + dz, v.z - dx) - ground(v.x - dz, v.z + dx),
    2,
  ), most.across);
  out.level = Math.max(level, (front + back) * 0.5);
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
