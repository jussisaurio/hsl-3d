import { serviceIdentity, sameService } from "./domain/service.js";
// Fixed eyes on surveyed platform islands. Directions are optical axes,
// independent of which track a vehicle serves. Never infer an HSL arrival.
export const platforms = [
  ["Lasipalatsi", "Facing Töölö", -68.6, 430.4, 16, 0.7, 0.116, 2.45],
  ["Helsinki Central", "Facing Kaisaniemi", 115, 437.9, 16, -1.44, 0.1, 2.45],
  ["Lasipalatsi", "Facing the centre", -66.73, 441.63, 16, -2.39, 0.1, 2.45],
  ["Helsinki Central", "Facing Lasipalatsi", 106, 431.7, 16, 1.7, 0.1, 2.45],
];

export function platformEye([, , x, z, r, yaw, elevation]) {
  const d = r * Math.cos(elevation);
  return [x + d * Math.sin(yaw), z + d * Math.cos(yaw), yaw];
}

// Only score trams on the visible stretch of track. Distances are to the
// platform viewpoint. Signals, turnouts and dwell time make ETAs unreliable.
export function spot(view, state, current) {
  const [, , x, z, range, yaw, elevation] = view;
  const s = Math.sin(yaw),
    c = Math.cos(yaw);
  let best,
    score = Infinity;
  for (const v of state.vehicles) {
    if (
      v.mode !== "tram" ||
      !(state.time >= v.time && state.time - v.time <= 10)
    )
      continue;
    const dx = x - v.x,
      dz = z - v.z;
    const ahead = dx * s + dz * c + range * Math.cos(elevation);
    const side = Math.abs(dx * c - dz * s);
    if (!(ahead > 0 && ahead < 250 && side < 12 + ahead * 0.11)) continue;
    const a = (v.angle * Math.PI) / 180;
    const closing = Math.sin(a) * s - Math.cos(a) * c;
    if (!(closing > 0.65)) continue;
    const distance = Math.round(Math.hypot(ahead, side));
    const moving = v.speed > 0.8;
    const rank = distance + (moving || distance < 35 ? 0 : 140);
    const preferred = current && sameService(v, current);
    if (!preferred && rank >= score) continue;
    score = rank;
    best = { ...serviceIdentity(v), distance, moving };
    if (preferred) break;
  }
  return best;
}
export function cameraFor(state) {
  let index = 0,
    best = Infinity;
  for (const [i, view] of platforms.entries()) {
    const tram = spot(view, state);
    if (!tram) continue;
    const score = Math.abs(tram.distance - 90) + (tram.moving ? 0 : 140);
    if (score < best) {
      best = score;
      index = i;
    }
  }
  return index;
}
