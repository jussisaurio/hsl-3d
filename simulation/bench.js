import { displayedReport } from "../domain/report-window.js";
import {
  instrumentSample,
  sameInstrumentRun,
} from "../domain/vehicle-instruments.js";

// A visual reaction, not an assertion that the person intends to board.
// Re-evaluate the visible side of the feed buffer a few times per second.
function notice(state, p, world) {
  const { row } = state;
  const { mode } = row;
  let best = Infinity;
  const previous = state.target;
  state.target = null;
  state.focus = state.turn = state.open = 0;
  for (const v of world.vehicles) {
    if (v.mode !== mode || !(world.time >= v.time && world.time - v.time < 4))
      continue;
    const dx = v.x - p.px,
      dz = v.z - p.pz;
    const d2 = dx * dx + dz * dz;
    if (d2 > 42 ** 2 || d2 >= best) continue;
    const front = dx * state.s - dz * state.c;
    if (front < 1.5 || front > 11) continue;
    const angle = (v.angle * Math.PI) / 180;
    if (!Number.isFinite(angle)) continue;
    const toward = dz * Math.cos(angle) - dx * Math.sin(angle);
    const stopped =
      Number.isFinite(v.speed) && v.speed >= 0 && v.speed < 0.6 && d2 < 13 ** 2;
    if (!stopped && !(v.speed > 0 && toward > 0 && toward * toward > 0.38 * d2))
      continue;
    if (world.online) {
      const stream = world.history(v.id, true);
      const point = displayedReport(v, stream);
      if (!point) continue;
      // The next-stop field can advance while a bus is still at the pole.
      if (
        !(row.poleId && point.nextStop === row.poleId) &&
        !(
          stopped &&
          v.doors === 1 &&
          previous === v &&
          sameInstrumentRun(state.service, v)
        )
      )
        continue;
    } else if (
      !state.lines.includes(String(v.line)) ||
      d2 > 20 ** 2 ||
      Math.cos(angle) * -state.s + Math.sin(angle) * state.c < 0.8
    )
      continue;
    best = d2;
    state.target = v;
    state.focus = Math.min(1, (42 - Math.sqrt(d2)) / 15);
    state.open = stopped && v.doors === 1 ? 1 : 0;
    state.turn = Math.max(
      -1.17,
      Math.min(1.17, Math.atan2(dx * state.c + dz * state.s, front)),
    );
  }
  if (state.target)
    state.service = instrumentSample(state.target, state.service);
}

export function observeArrival(state, p, world, clock) {
  const dt = clock - state.last;
  const pose = state.pose;
  if (!(dt >= 0 && dt < 1)) pose.turn = pose.focus = pose.open = 0;
  if (
    !(dt >= 0 && dt < 1) ||
    clock >= state.next ||
    state.online !== world.online
  ) {
    if (state.online !== world.online || !(dt >= 0 && dt < 1))
      state.target = null;
    state.online = world.online;
    notice(state, p, world);
    state.next = clock + 0.14 + p.phase * 0.08;
  }
  state.last = clock;
  const blend =
    1 -
    Math.exp(
      -Math.min(0.1, Math.max(0, dt)) * (state.focus ? 4.5 + 2 * p.phase : 2.8),
    );
  pose.turn += (state.turn - pose.turn) * blend;
  pose.focus += (state.focus - pose.focus) * blend;
  pose.open += (state.open - pose.open) * blend;
}
