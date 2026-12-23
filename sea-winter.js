import { iceAt, seasonAt } from "./domain/season.js";

// What winter does to the sea: new ice in the enclosed bays, sea smoke and
// how grey and slack the open water lies. Ice follows the date of the sky.
// Smoke needs a real or previewed air temperature, since it only forms when
// the air is far colder than the water. All of it is simulated.
export const winterSea = { value: new Float32Array(3) };
const ease = (v) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };
let ice = 0, celsius;
function publish() {
  const value = winterSea.value, known = Number.isFinite(celsius);
  // A thaw thins new ice within days, and hard frost runs ahead of the date.
  const frozen = Math.min(1, ice * (known ? 0.4 + 0.6 * ease((4 - celsius) / 6) + 0.5 * ease((-6 - celsius) / 10) : 1));
  const smoke = known ? ease((-7 - celsius) / 9) : 0;
  const changed = Math.abs(frozen - value[0]) + Math.abs(smoke - value[1]) > 0.01;
  value[0] = frozen;
  value[1] = smoke;
  return changed;
}
// The fixed rigs have no date. Their sun stands as high as in summer.
export function dateSea(ms) {
  ice = ms === undefined ? 0 : iceAt(ms);
  winterSea.value[2] = ms === undefined ? 0 : 1 - seasonAt(ms)[0];
  publish();
}
// True when cached pictures of the sea have become stale.
export function chillSea(value) {
  celsius = value;
  return publish();
}
