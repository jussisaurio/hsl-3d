import { iceAt } from "./domain/season.js";

// How far sheltered water has frozen, from the date of the sky and a thaw.
// Nobody measured it, so the map never says that it is there.
export const seaIce = { value: 1 };
let ice = 1, celsius;
function publish() {
  const before = seaIce.value;
  const thaw = Number.isFinite(celsius) ? Math.min(1, Math.max(0, celsius / 5)) : 0;
  seaIce.value = ice * (1 - 0.7 * thaw);
  return Math.abs(seaIce.value - before) > 0.01;
}
// Snow without a date, as in image checks, comes in deep winter.
export function dateSea(ms) {
  ice = ms ? iceAt(ms) : 1;
  publish();
}
// True when cached pictures of the sea have become stale.
export function chillSea(value) {
  celsius = value;
  return publish();
}
