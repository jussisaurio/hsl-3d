import { doorChange, doorLabel } from "./vehicle-instruments.js";
import { active, match } from "./pulse-data.js";

export const signals = {
  other: "#728ba6",
  up: "#60e9cd",
  down: "#ff806d",
  open: "#ffdb62",
};
export const duration = 36;

export function kind(point) {
  if (point.doors === 1) return "open";
  if (Number.isFinite(point.acceleration)) {
    if (point.acceleration <= -0.65 && point.speed >= 0.7) return "down";
    if (point.acceleration >= 0.65) return "up";
  }
  return "other";
}
export function instruments(v) {
  const acceleration = Number.isFinite(v.acceleration)
    ? (v.acceleration > 0 ? "+" : "") + v.acceleration.toFixed(2) + " m/s²"
    : "";
  return (
    [doorLabel(v.doors), acceleration].filter(Boolean).join(" · ") ||
    "No instrument data"
  );
}

// A retained old report can arrive when a subscription starts. Offer
// only the contiguous part of the window with fresh reports. The age of
// an individual vehicle is always checked independently at display time.
export function available(state, history) {
  const end = Math.floor(state.time);
  const seen = new Uint8Array(duration + 4);
  for (const v of state.vehicles) {
    const points = history(v.id, true)?.points;
    if (!points) continue;
    for (let i = points.length - 1; i >= 0; i--) {
      const age = end - points[i].time;
      if (age >= seen.length) break;
      if (age >= 0) seen[age] = 1;
    }
  }
  for (let i = 0; i <= duration; i++) {
    if (!(seen[i] || seen[i + 1] || seen[i + 2] || seen[i + 3]))
      return Math.max(0, i - 1);
  }
  return duration;
}
// Only freeze on the first scrub. Live queues shift, but the original fixes
// are immutable. Never change a stream cursor or retain its mutable pose.
export function freeze(state, history) {
  const end = Math.floor(state.time),
    streams = [];
  for (const v of state.vehicles) {
    const points = history(v.id, true)?.points.filter(
      (p) => p.time <= end && p.time > end - duration - 4,
    );
    if (points?.length) streams.push({ id: v.id, mode: v.mode, points });
  }
  return { end, streams, length: available(state, history) };
}

export function activity(state, history, view, mode, clip, offset) {
  const time = clip ? clip.end - offset : state.time;
  const rows = [],
    groups = { open: [], up: [], down: [], other: [] };
  for (const v of clip?.streams ?? state.vehicles) {
    if (mode && v.mode !== mode) continue;
    const points = clip ? v.points : history(v.id, true)?.points;
    if (!points) continue;
    let i = points.length - 1;
    while (i >= 0 && points[i].time > time) i--;
    const p = points[i];
    if (!p || time - p.time >= 4) continue;
    const row = {
      id: v.id,
      mode: v.mode,
      time: p.time,
      line: p.line,
      to: p.to,
      x: p.x,
      z: p.z,
      doors: p.doors,
      speed: p.speed,
      acceleration: p.acceleration,
      kind: kind(p),
      opened: null,
    };
    if (!active(row, time, view, mode)) continue;
    if (row.kind === "open") {
      for (; i > 0 && time - points[i].time < 4; i--) {
        const before = points[i - 1],
          after = points[i];
        if (doorChange(before, after) === "open") {
          row.opened = after.time;
          break;
        }
        if (
          before.doors !== 1 ||
          before.line !== p.line ||
          before.to !== p.to ||
          after.time - before.time > 3
        )
          break;
      }
    }
    rows.push(row);
    groups[row.kind].push(row);
  }
  rows.sort((a, b) => a.id.localeCompare(b.id));
  return { rows, groups, time };
}
export function cycle(group, pick) {
  if (!group?.length) return;
  const i = group.findIndex((v) => match(v, pick));
  return group[(i + 1) % group.length];
}
