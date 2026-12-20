import { servedStop, stationary } from "./domain/boarding.js";
import { terminus } from "./stop-search.js";

// Project the next recorded stationary fix onto the same loop as feed.read.
// This is a replay cue, never a timetable or a prediction of open doors.
export function recordedWait(target, poles, { streams, from, until }) {
  const { row, mode, line } = target;
  const direction = terminus(target.to);
  const hits = [];
  if (!(until > from) || !poles.some((p) => p.code === row.code)) return;
  for (const stream of streams.values()) {
    if (stream.mode !== mode) continue;
    for (const p of stream.points) {
      if (
        p.time < from ||
        p.time >= until ||
        p.line !== line ||
        !stationary(p, p.time) ||
        Math.hypot(p.x - row.x, p.z - row.z) > 15 ||
        (direction && terminus(p.to) !== direction)
      )
        continue;
      if (servedStop({ ...p, mode }, poles, () => null)?.row?.code === row.code)
        hits.push(p.time);
    }
  }
  if (!hits.length) return;
  hits.sort((a, b) => a - b);
  return (time) => {
    if (!(time >= from && time < until)) return;
    const next = hits.find((t) => t >= time) ?? hits[0] + until - from;
    return Math.ceil(next - time);
  };
}
