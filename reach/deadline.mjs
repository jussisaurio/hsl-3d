import { serviceStart } from "./reach-engine.mjs";
const localDay = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Helsinki",
  dateStyle: "short",
});
const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
// Resolve the next Helsinki wall time, even on a device in another zone.
// Check both occurrences of a repeated hour. Skip nonexistent local times.
export function deadline(value, now) {
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return;
  const [h, m] = value.split(":").map(Number);
  const base = Date.parse(localDay.format(now) + "T00:00:00Z");
  for (let i = 0; i < 3; i++) {
    const day = new Date(base + i * 86400000).toISOString().slice(0, 10);
    const nominal = serviceStart(day) + (h * 60 + m) * 60000;
    for (const delta of [-3600000, 0, 3600000]) {
      const candidate = nominal + delta;
      if (
        candidate > now &&
        localDay.format(candidate) === day &&
        localTime.format(candidate) === value
      )
        return candidate;
    }
  }
}
