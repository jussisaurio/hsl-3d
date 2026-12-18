import { freshAIS } from "./ais-data.js";

// One pass over reports already filtered by region, mode and age.
export function highlights(rows) {
  let express, late;
  for (const v of rows) {
    if (
      Number.isFinite(v.speed) &&
      v.speed >= 1 &&
      (!express || v.speed > express.speed)
    )
      express = v;
    if (
      Number.isFinite(v.delay) &&
      v.delay <= -120 &&
      (!late || v.delay < late.delay)
    )
      late = v;
  }
  return { express, late };
}

export function marineLabel(snapshot, now) {
  if (!snapshot || snapshot.at > now || now - snapshot.at >= 90) return null;
  let count = 0;
  for (const fix of snapshot.rows) if (freshAIS(fix, now)) count++;
  return count
    ? count + " fresh AIS " + (count === 1 ? "report" : "reports")
    : "No fresh AIS reports";
}

export function temperatureLabel(station, now) {
  if (
    !station ||
    !Number.isFinite(station.t2m) ||
    !(station.time <= now && now - station.time <= 1800000)
  )
    return null;
  return station.t2m.toFixed(1) + " °C";
}
