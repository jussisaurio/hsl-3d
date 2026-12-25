import { apparentElevation, sunDirection } from "./domain/sun.js";
import { helsinkiDate, isHoliday } from "./domain/helsinki-day.js";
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
// Estimates again, as shares of the cars of the fullest hour: two rushes on a
// working day, one long hump at the weekend and next to nobody at night.
const roadWork = [
  0.13, 0.08, 0.05, 0.05, 0.08, 0.2, 0.52, 0.9, 1, 0.8, 0.68, 0.68, 0.71,
  0.72, 0.79, 0.93, 1, 1, 0.76, 0.57, 0.46, 0.38, 0.29, 0.2,
];
const roadWeekend = [
  0.17, 0.13, 0.1, 0.09, 0.08, 0.09, 0.13, 0.2, 0.31, 0.44, 0.57, 0.66, 0.71,
  0.72, 0.71, 0.69, 0.66, 0.62, 0.55, 0.47, 0.4, 0.34, 0.28, 0.22,
];
// Taxis run by day at a steady share. The nights before Saturday and Sunday
// are the ones when all of them are out.
const taxiDay = [
  0.3, 0.22, 0.18, 0.18, 0.28, 0.45, 0.6, 0.7, 0.75, 0.7, 0.62, 0.6, 0.6, 0.6,
  0.62, 0.68, 0.72, 0.72, 0.68, 0.62, 0.58, 0.54, 0.48, 0.4,
];
const taxiNight = [1, 1, 1, 1, 0.85, 0.6];
const isWeekend = (day) => day === 6 || day === 0;
// The city is at its quietest from Christmas Eve at four until the metro starts
// on Christmas Day at eleven. Half of a weekend is an estimate as well.
const christmas = ({ month, day }, h) => month === 11 && (day === 24 && h >= 16 || day === 25 && h < 11) ? 0.5 : 1;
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
function byHour(levelAt) {
  let previousHour, start, end;
  const at = (hour) => {
    const { day, h } = localHour(hour * 3600000), date = helsinkiDate(hour * 3600000);
    return levelAt(day, h, isWeekend(day) || isHoliday(date), christmas(date, h));
  };
  return (ms = shown()) => {
    const hour = Math.floor(ms / 3600000);
    // Helsinki's UTC offset is a whole number of hours. Cache both endpoints
    // so daylight saving changes and weekend transitions stay continuous.
    if (hour !== previousHour) {
      start = at(hour);
      end = at(hour + 1);
      previousHour = hour;
    }
    return start + (end - start) * (ms / 3600000 - hour);
  };
}
export const crowdLevel = byHour((day, h, off, share) => (off ? weekend : work)[h] * share);
export const roadLevel = byHour((day, h, off, share) => (off ? roadWeekend : roadWork)[h] * share);
export const taxiLevel = byHour((day, h) => {
  if (isWeekend(day) && h < taxiNight.length) return taxiNight[h];
  // Friday and Saturday evening fill up towards midnight.
  if ((day === 5 || day === 6) && h > 20) return 0.7 + 0.1 * (h - 21);
  return taxiDay[h];
});
