import { apparentElevation, sunDirection } from "./domain/sun.js";
import { localHour } from "./helsinki-time.js";
// Artistic estimates of pedestrian activity, expressed as fractions of the
// existing peak population. They follow the hour that the sky shows.
const work = [
  0.19, 0.11, 0.07, 0.05, 0.06, 0.16, 0.42, 0.8, 1, 0.83, 0.73, 0.77, 0.84,
  0.79, 0.78, 0.85, 1, 0.97, 0.82, 0.68, 0.59, 0.49, 0.39, 0.28,
];
const weekend = [
  0.36, 0.29, 0.22, 0.16, 0.11, 0.09, 0.13, 0.21, 0.33, 0.46, 0.61, 0.72, 0.81,
  0.88, 0.9, 0.88, 0.84, 0.8, 0.75, 0.7, 0.65, 0.59, 0.51, 0.43,
];
let previousHour, start, end;
const dayHour = 13, nightHour = 19;
let shown = () => Date.now();
// A chosen moment, or the live one.
export function showMoment(ms) {
  shown = () => ms;
}
// The fixed day and night. They stand for the present as long as its sun
// agrees, else for the middle of this day or its evening.
export function showLight(day) {
  shown = () => {
    const now = Date.now(), height = apparentElevation(sunDirection(now));
    if (day ? height >= 0 : height <= -4) return now;
    return now + ((day ? dayHour : nightHour) - localHour(now).h) * 3600000;
  };
}
export function crowdLevel(ms = shown()) {
  const hour = Math.floor(ms / 3600000);
  // Helsinki's UTC offset is a whole number of hours. Cache both endpoints
  // so daylight saving changes and weekend transitions stay continuous.
  if (hour !== previousHour) {
    start = localLevel(hour);
    end = localLevel(hour + 1);
    previousHour = hour;
  }
  return start + (end - start) * (ms / 3600000 - hour);
}

function localLevel(hour) {
  const {day, h} = localHour(hour * 3600000);
  return (day === 6 || day === 0 ? weekend : work)[h];
}
