import { onLand, vehicleProfiles } from "../domain/fleet-assets.js";
const clamp = (x) => Math.min(1, Math.max(0, x));
const offsets = [];
for (const radius of [18, 54, 118]) {
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    offsets.push([radius * Math.cos(a), radius * Math.sin(a)]);
  }
}

// Distances in terrain metres. Project sources onto the camera's right axis
// so steering the cab or rotating the map also turns the sound field.
export function soundField(listener, vehicles, cars, activity, ground) {
  const { x, y, z, rightX, rightZ } = listener;
  const pan = (dx, dz) =>
    (dx * rightX + dz * rightZ) / Math.sqrt(64 + dx * dx + dz * dz);
  const height = Math.max(0, y - ground(x, z));
  const near = 1 / (1 + (height / 105) ** 2);
  // NLS terrain is zero at sea level. Sample a neighbourhood to hear the
  // waterfront on the quay and blend naturally as the camera crosses a pier.
  let sea = 0,
    shore = 0;
  for (const [dx, dz] of offsets) {
    const wet = clamp(1 - ground(x + dx, z + dz));
    sea += wet;
    shore += wet * pan(dx, dz);
  }
  shore = (0.84 * shore) / Math.max(1, sea);
  sea = clamp(sea / (offsets.length * 0.63));
  const station = 1 / (1 + ((x - 175) ** 2 + (z - 388) ** 2) / 22500);
  const downtown = 1 / (1 + (x * x + z * z) / 3200000);
  const mix = {
    wind: [0.004 + 0.09 * (1 - near) + sea * 0.012, 0],
    surf: [sea * near * 0.47, shore - 0.23],
    swell: [sea * near * 0.32, shore + 0.23],
    city: [
      near *
        (1 - sea) *
        (0.009 + 0.045 * downtown + 0.061 * station) *
        (0.43 + 0.57 * activity),
      pan(141 - x, 425 - z) * station * 0.64,
    ],
    wheels: [0, 0, 1],
    motor: [0, 0, 1],
    rail: [0, 0, 1],
    rain: [0, 0],
    patter: [0, 0],
  };
  function add(channel, gain, direction, rate) {
    const c = mix[channel];
    if (gain <= 0) return;
    const power = c[0] ** 2 + gain ** 2;
    const weight = gain ** 2 / power;
    c[0] = Math.sqrt(power);
    c[1] += weight * (direction - c[1]);
    c[2] += weight * (rate - c[2]);
  }
  function vehicle(v) {
    if (v.mode && !onLand(v.mode)) return;
    const dx = v.x - x,
      dz = v.z - z,
      d2 = dx * dx + dz * dz;
    if (!(d2 < 14400)) return;
    const direction = pan(dx, dz),
      speed = clamp((v.speed || 0) / 16);
    const level = (v.alpha ?? 1) / (1 + (d2 + height * height) / 420);
    if (vehicleProfiles[v.mode]?.surface === "rail") {
      add(
        "rail",
        level * (0.075 + speed * 0.63),
        direction,
        0.65 + speed * 0.79,
      );
    } else {
      add(
        "motor",
        level * (0.065 + 0.11 * speed),
        direction,
        0.74 + 0.78 * speed,
      );
      add("wheels", level * 0.21 * speed, direction, 0.72 + 0.5 * speed);
    }
  }
  if (height < 160) {
    vehicles.forEach(vehicle);
    cars?.forEach(vehicle);
  }
  for (const entry of Object.values(mix)) {
    entry[0] = Math.min(0.61, entry[0]);
    entry[1] = Math.min(0.94, Math.max(-0.94, entry[1]));
  }
  return mix;
}
