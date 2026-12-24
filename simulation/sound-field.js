import { hasBody, vehicleProfiles } from "../domain/fleet-assets.js";
const clamp = (x) => Math.min(1, Math.max(0, x));
const offsets = [];
for (const radius of [18, 54, 118]) {
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    offsets.push([radius * Math.cos(a), radius * Math.sin(a)]);
  }
}
// How far the wash of traffic carries, squared metres.
const carry = 130 ** 2, horizon = 600 ** 2;

// The sound without a place of its own. Distances in terrain metres. Project
// sources onto the camera's right axis so that steering the cab or rotating
// the map also turns the sound field. Each entry is [level, balance].
export function soundField(listener, vehicles, cars, activity, ground) {
  const { x, y, z, rightX, rightZ } = listener;
  const pan = (dx, dz) =>
    (dx * rightX + dz * rightZ) / Math.sqrt(64 + dx * dx + dz * dz);
  const height = Math.max(0, y - ground(x, z));
  const near = 1 / (1 + (height / 190) ** 2);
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
  // Every moving vehicle within earshot thickens the same distant wash, so
  // it follows the live city and not a clock. The nearest few speak alone.
  let flow = 0, side = 0;
  function mover(v) {
    if (v.mode && vehicleProfiles[v.mode]?.surface === "water") return;
    if (v.mode && !hasBody(v.mode)) return;
    const speed = clamp((v.speed || 0) / 13);
    if (!speed) return;
    const dx = v.x - x, dz = v.z - z, d2 = dx * dx + dz * dz;
    if (!(d2 < horizon)) return;
    const share = (speed * (v.alpha ?? 1) * (v.mode ? 1.5 : 1) * (1 - d2 / horizon)) / (1 + (d2 + height * height) / carry);
    flow += share;
    side += share * pan(dx, dz);
  }
  if (height < 900) {
    vehicles.forEach(mover);
    cars?.forEach(mover);
  }
  const wash = 1 - Math.exp(-flow / 9);
  const town = (1 - 0.7 * sea) * (0.014 + 0.024 * downtown + 0.022 * station) * (0.4 + 0.6 * activity);
  return {
    height, sea, wash,
    wind: [0.02 + 0.16 * (1 - near) + 0.03 * sea * near, 0],
    surf: [0.1 * sea / (1 + (height / 60) ** 2), shore],
    city: [near * (town + 0.13 * wash), flow ? (0.6 * side) / flow : 0],
    rain: [0, 0],
    patter: [0, 0],
  };
}
