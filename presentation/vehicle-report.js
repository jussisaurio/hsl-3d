import { observedStream } from "../application/recorder-request.js";
import { reports, linked, reportSeconds } from "../domain/report-window.js";
import { doorLabel } from "../domain/vehicle-instruments.js";

export function offsetText(seconds) {
  if (!Number.isFinite(seconds)) return "No timing";
  if (seconds === 0) return "On time";
  const n = Math.abs(seconds);
  return (
    (n < 60 ? n + "s" : Math.floor(n / 60) + "m " + (n % 60) + "s") +
    (seconds < 0 ? " late" : " early")
  );
}

// Use only actual HFP speed samples. Keep holes in sparse histories,
// and never reach into future replay rows or the previous line.
export function speedTrace(rows, now) {
  let path = "",
    last,
    peak = 0;
  for (let i = rows.length - 1; i >= 0; i--) {
    const p = rows[i];
    if (!Number.isFinite(p.speed) || p.speed < 0) continue;
    const x = 120 - (now - p.time) * (120 / reportSeconds);
    const speed = p.speed * 3.6;
    peak = Math.max(peak, speed);
    path += (linked(p, last) ? "L" : "M") + x + " " + speed.toFixed(1) + "h-.1";
    last = p;
  }
  return { path, scale: Math.max(40, Math.ceil(peak / 20) * 20) };
}

// A held pose can locate a camera but has no current speed, doors or delay.
export function telemetry(session, second, history) {
  const v = session.observed;
  if (!v)
    return {
      visible: true,
      path: "",
      scale: 40,
      label: "Last known position",
      detail: session.online
        ? "Waiting for a report"
        : "Between recorded reports",
    };
  const rows = reports(observedStream(session, history), second);
  const chart = speedTrace(rows, second);
  const age = second - v.time;
  return {
    ...chart,
    visible: !!chart.path || Number.isFinite(v.delay),
    label:
      age > 9
        ? "Stale report"
        : age < 0
          ? "Awaiting data"
          : offsetText(v.delay),
    // Colour only what a passenger would act on.
    late: age > 9 || !Number.isFinite(v.delay) ? "" : Math.abs(v.delay) > 60 || (v.delay ? "" : false),
    detail: age > 9 ? age + " s behind" : doorLabel(v.doors) || "vs schedule",
  };
}
