// Helsinki's present-day offsets and transitions fall on whole UTC hours.
// Key by UTC hour so the two occurrences of 03:xx in autumn stay distinct.
const HOUR = 3600000;
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
let formatter;
const hours = new Map();

export function localHour(ms) {
  const hour = Math.floor(ms / HOUR);
  if (!hours.has(hour)) {
    formatter ??= new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Helsinki",
      weekday: "short",
      hour: "2-digit",
      hourCycle: "h23",
    });
    let day, h;
    for (const part of formatter.formatToParts(hour * HOUR)) {
      if (part.type === "weekday") day = days.indexOf(part.value);
      if (part.type === "hour") h = Number(part.value);
    }
    if (hours.size >= 24) hours.delete(hours.keys().next().value);
    hours.set(hour, { hour, day, h });
  }
  return hours.get(hour);
}

export function timeText(ms) {
  const { h } = localHour(ms);
  const two = (n) => String(n).padStart(2, "0");
  return (
    two(h) +
    ":" +
    two(Math.floor(ms / 60000) % 60) +
    ":" +
    two(Math.floor(ms / 1000) % 60)
  );
}

export function seedHours(items) {
  for (const item of items) hours.set(item.hour, item);
}
