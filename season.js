import { snowCover } from "./snow.js";
import { clothing, usualAir } from "./domain/usual-air.js";
import { localHour } from "./helsinki-time.js";
import { kaisaniemi } from "./station-cache.mjs";

// How warmly people dress, in the street and in a cabin: 0 in July, 1 in
// January or on snow, more in a frost.
export const chill = { value: 1 };
let dressed = false;
// By the thermometer at Kaisaniemi when it has been read for the city's own
// time, and by the usual air of the month and hour otherwise.
function dressing(date) {
  const now = Date.now();
  const air = Math.abs(date - now) < 3600000 ? kaisaniemi.read(now)?.t2m : undefined;
  return clothing(Number.isFinite(air) ? air : usualAir(date, localHour(date).h));
}
export function dressPeople(date = Date.now()) {
  const wanted = Math.max(dressing(date), snowCover.value > 0 ? 1 : 0);
  // A new reading changes one person at a time, not the whole street.
  const step = !dressed || Math.abs(wanted - chill.value) > 0.3 ? 2 : 0.0004;
  chill.value += Math.max(-step, Math.min(step, wanted - chill.value));
  dressed = true;
}
