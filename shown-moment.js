import { apparentElevation, sunDirection } from "./domain/sun.js";
import { localHour } from "./helsinki-time.js";

// The moment that the city shows. People, cars, windows, shops and the market
// all ask here, so nobody can live in another hour than the rest. Departures
// and the clock of the station keep the real time, like the vehicles.
const dayHour = 13, nightHour = 19;
let shown = () => Date.now();
export const shownMoment = () => shown();
// A chosen moment, or the live one.
export function showMoment(ms) {
  shown = () => ms;
}
// The fixed day and night. They stand for the present as long as its sun
// agrees, else for the middle of this day or its evening. `pinned` always
// takes those hours, for pictures that have to repeat.
export function showLight(day, pinned = false) {
  let minute, shift;
  shown = () => {
    const now = Date.now(), at = Math.floor(now / 60000);
    if (at !== minute) {
      minute = at;
      const height = apparentElevation(sunDirection(now));
      const agrees = !pinned && (day ? height >= 0 : height <= -4);
      shift = agrees ? 0 : ((day ? dayHour : nightHour) - localHour(now).h) * 3600000;
    }
    return now + shift;
  };
}
