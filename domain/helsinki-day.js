// Finland follows EU summer time: clocks change at 01:00 UTC on the last
// Sundays of March and October.
const hour = 3600000;
const lastSunday = (year, month) => {
  const end = new Date(Date.UTC(year, month + 1, 0, 1));
  return end.getTime() - end.getUTCDay() * 24 * hour;
};
export function helsinkiOffset(ms) {
  const year = new Date(ms).getUTCFullYear();
  return (ms >= lastSunday(year, 2) && ms < lastSunday(year, 9) ? 3 : 2) * hour;
}
export function helsinkiDate(ms) {
  const d = new Date(ms + helsinkiOffset(ms));
  return { year: d.getUTCFullYear(), month: d.getUTCMonth(), day: d.getUTCDate() };
}
export function helsinkiMidnight({ year, month, day }) {
  const utc = Date.UTC(year, month, day);
  return utc - helsinkiOffset(utc - 2 * hour);
}
// Easter Sunday as days since 1 March, after the anonymous Gregorian rule.
function easter(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
  return d + e - 7 * Math.floor((a + 11 * d + 22 * e) / 451) + 21;
}
const fixed = new Set(["0-1", "0-6", "4-1", "11-6", "11-24", "11-25", "11-26"]);
// Public holidays in Finland that can fall on a working day, with the eves of
// Christmas and midsummer, when nearly all have the day off as well.
export function isHoliday({ year, month, day }) {
  if (fixed.has(month + "-" + day)) return true;
  const date = Date.UTC(year, month, day);
  if (month === 5 && day >= 19 && day <= 25 && new Date(date).getUTCDay() === 5) return true;
  // Good Friday, Easter Monday and Ascension Day.
  return [-2, 1, 39].includes(Math.round((date - Date.UTC(year, 2, 1)) / (24 * hour)) - easter(year));
}
// Accepts 16:40 on the current day, or 2026-06-21T22:30.
export function parseHelsinki(text, now) {
  const match = /^(?:(\d{4})-(\d\d)-(\d\d)T)?(\d\d):(\d\d)$/.exec(text ?? "");
  if (!match) return null;
  const [year, month, day, h, m] = match.slice(1).map(Number);
  if (h > 23 || m > 59) return null;
  const date = match[1] ? { year, month: month - 1, day } : helsinkiDate(now);
  if (match[1]) {
    const check = new Date(Date.UTC(year, month - 1, day));
    if (check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return null;
  }
  // Not midnight plus the hours: on two days a year an hour is missing or
  // comes twice. The first of the two counts then.
  const clock = Date.UTC(date.year, date.month, date.day, h, m);
  const early = clock - 3 * hour;
  return helsinkiOffset(early) === 3 * hour ? early : clock - 2 * hour;
}
