import { streetMode } from "./domain/transit-modes.js";
// A moving report is evidence that the vehicle moved, not confirmation
// that the scheduled trip departed or that anyone missed it.
export function watchDeparture() {
  let watched;
  return {
    clear() {
      watched = null;
    },
    remember(v, row) {
      if (!row || !v || !streetMode(v.mode)) return;
      if (
        watched?.id === v.id &&
        watched.time === v.time &&
        watched.row === row &&
        watched.line === v.line &&
        watched.to === v.to
      )
        return;
      const { id, line, to, x, z, time, mode } = v;
      watched = { id, line, to, x, z, time, mode, row };
    },
    read(vehicles, time, x, z, filter, lastExit) {
      const w = watched;
      if (!w) return;
      const age = time - w.time;
      if (
        age < 0 ||
        age > 20 ||
        w.id === lastExit ||
        (filter && filter !== w.mode) ||
        Math.hypot(w.row.x - x, w.row.z - z) > 100
      ) {
        watched = null;
        return;
      }
      if (!w.left) {
        const v = vehicles.find((a) => a.id === w.id);
        if (
          !v ||
          v.line !== w.line ||
          v.mode !== w.mode ||
          v.to !== w.to ||
          time - v.time >= 4 ||
          v.time > time ||
          age > 8
        ) {
          watched = null;
          return;
        }
        const distance = Math.hypot(v.x - w.x, v.z - w.z);
        const elapsed = v.time - w.time;
        if (!Number.isFinite(distance) || distance > elapsed * 20 + 3) {
          watched = null;
          return;
        }
        if (
          v.speed < 1.5 ||
          !Number.isFinite(v.speed) ||
          elapsed <= 0 ||
          distance < 5
        )
          return;
        w.left = true;
      }
      return {
        row: w.row,
        mode: w.mode,
        x: w.row.x,
        z: w.row.z,
        departedLine: w.line,
      };
    },
  };
}
