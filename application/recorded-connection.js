import { servedStop, stationary } from "../domain/boarding.js";
import { terminus } from "../domain/gtfs.js";
import { maxPoseAge } from "../domain/observation.js";
import { sameService, serviceIdentity } from "../domain/service.js";
import { arrivalSkip } from "../domain/replay.js";

// A recorded stationary fix at a served pole is a replay cue. It does
// not establish a timetable departure or an open door.
export function recordedConnection(target, poles, window) {
  const { row, mode, line } = target;
  const { streams, from, until, crossing } = window;
  if (!(until > from) || !poles.some((p) => p.code === row.code)) return;
  const direction = terminus(target.to);
  const hits = [];
  for (const stream of streams.values()) {
    if (stream.mode !== mode) continue;
    let previous, runStart;
    for (const p of stream.points) {
      // A fleet number can change trips and return to the same line.
      if (
        !previous ||
        previous.line !== p.line ||
        previous.to !== p.to ||
        p.time - previous.time > maxPoseAge
      )
        runStart = p.time;
      previous = p;
      if (
        p.time < from ||
        p.time >= until ||
        p.line !== line ||
        !stationary(p, p.time) ||
        Math.hypot(p.x - row.x, p.z - row.z) > 15 ||
        (direction && terminus(p.to) !== direction)
      )
        continue;
      if (servedStop({ ...p, mode }, poles, () => null)?.row?.code !== row.code)
        continue;
      const service = serviceIdentity({ id: stream.id, mode, line, to: p.to });
      hits.push({ time: p.time, runStart, service });
    }
  }
  hits.sort((a, b) => a.time - b.time);
  let cue, framing;
  return {
    window,
    skip(seek) {
      const shown = cue;
      cue = undefined;
      if (!shown || !seek(shown)) return false;
      framing = shown.hit;
      return true;
    },
    read(time, vehicles) {
      cue = undefined;
      if (!hits.length || !(time >= from && time < until)) return;
      const index = hits.findIndex((hit) => hit.time >= time);
      const wrapped = index < 0;
      const i = wrapped ? 0 : index;
      const hit = hits[i];
      const due = hit.time + (wrapped ? until - from : 0);
      const remaining = due - time;
      // Concurrent calls give a valid countdown but no unique vehicle.
      const unique = hits[i + 1]?.time !== hit.time;
      const vehicle =
        unique && !wrapped && remaining <= arrivalSkip.approach
          ? vehicles.find(
              (v) =>
                sameService(v, hit.service) &&
                v.time >= hit.runStart &&
                v.time <= time &&
                time - v.time <= maxPoseAge,
            )
          : undefined;
      if (unique && crossing && remaining > arrivalSkip.minimumWait)
        cue = { window, hit, due, observed: time };
      // Only centre once, and only on the approach selected before seeking.
      const face = !!vehicle && framing === hit;
      if (face || framing !== hit) framing = undefined;
      return { seconds: Math.ceil(remaining), vehicle, canSkip: !!cue, face };
    },
  };
}
