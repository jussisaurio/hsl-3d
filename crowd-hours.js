// Artistic estimates of pedestrian activity, expressed as fractions of the
// existing peak population. Keep wall time separate from replay and lighting.
const work = [
  0.19, 0.11, 0.07, 0.05, 0.06, 0.16, 0.42, 0.8, 1, 0.83, 0.73, 0.77, 0.84,
  0.79, 0.78, 0.85, 1, 0.97, 0.82, 0.68, 0.59, 0.49, 0.39, 0.28,
];
const weekend = [
  0.36, 0.29, 0.22, 0.16, 0.11, 0.09, 0.13, 0.21, 0.33, 0.46, 0.61, 0.72, 0.81,
  0.88, 0.9, 0.88, 0.84, 0.8, 0.75, 0.7, 0.65, 0.59, 0.51, 0.43,
];
let clock, previousHour, start, end;
export function crowdLevel(ms = Date.now()) {
  const hour = Math.floor(ms / 3600000);
  // Helsinki's UTC offset is a whole number of hours. Cache both endpoints
  // so daylight saving changes and weekend transitions stay continuous.
  if (hour !== previousHour) {
    clock ??= new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Helsinki",
      weekday: "short",
      hour: "2-digit",
      hourCycle: "h23",
    });
    start = localLevel(hour);
    end = localLevel(hour + 1);
    previousHour = hour;
  }
  return start + (end - start) * (ms / 3600000 - hour);
}

function localLevel(hour) {
  let day, h;
  for (const p of clock.formatToParts(hour * 3600000)) {
    if (p.type === "weekday") day = p.value;
    if (p.type === "hour") h = Number(p.value);
  }
  return (day === "Sat" || day === "Sun" ? weekend : work)[h];
}

// Low-discrepancy sequence. Neighbours on the same path or bench arrive at
// different hours. No random draws or appearance changes on a density update.
export function attendance(index) {
  return ((index + 0.5) * 0.618033988749895) % 1;
}
