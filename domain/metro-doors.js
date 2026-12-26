import { way, wayAt } from "./metro-line.js";

// The doors of a metro at its stops. When it stands and when it leaves follows from
// the reports, see metro-plan.js. What the doors do in between is our estimate: after
// a second they open, the warning sounds, they close, and a moment later it leaves.
// The leaves take 1.5 s either way, as long as they slide in presentation/metro-sound.js.
export const course = { waits: 1, opens: 1.5, warns: 2.4, closes: 1.5, rests: 1.2 };
const ending = course.warns + course.closes + course.rests;
// Live nobody knows that a train leaves before it has left. It then closes after the
// time that most of the recorded trains stood, except at the end of the line.
export const usual = 19;
// Not worth opening for less. The outer doors are this far from the middle of a train,
// and all of them have to be at the platform.
const least = course.waits + course.opens + ending + 1, reach = 30;

// The side of the platform at a place where a train stands, 1 right and -1 left in the
// direction of travel, or 0 without one. `halls` are those of metro-ride.js. In the
// rock there is a platform only in them.
export function platformSide(track, s, halls = []) {
  const stop = track.stations.find((one) => s > one.from + reach && s < one.to - reach);
  if (!stop) return 0;
  const kind = wayAt(track, stop.s), open = kind === way.ground || kind === way.raised;
  return open && stop.far || halls.some(({ spans }) => spans.some((span) => span.track === track && stop.s > span.from && stop.s < span.to)) ? Math.sign(stop.side) : 0;
}
const isEnd = (track, s) => s < track.stations[0].to || s > track.stations.at(-1).from;

// Keeps v.doorsOpen from 0 to 1, v.doorsClosing from the warning until they are shut,
// v.doorsReleased while they open or are open, and v.doorsSide. `state` belongs to the
// train. Its clock may jump.
export function moveDoors(v, state, track, s, halls) {
  const time = v.clock ?? 0, step = time - (state.time ?? -Infinity), steady = step >= 0 && step < 1;
  state.time = time;
  if (!steady) Object.assign(state, { open: 0, done: false, side: 0 });
  const stands = v.stood !== undefined && Math.abs(v.pace) < 0.05, moves = Math.abs(v.pace) > 0.3;
  if (moves) state.done = false;
  if (stands && !state.open) state.side = platformSide(track, s, halls);
  const left = v.goes ?? (isEnd(track, s) ? Infinity : usual - (v.stood ?? 0));
  // Once they have closed for the way on they stay shut, whatever is known by then.
  if (stands && left < ending) state.done = true;
  const wanted = stands && !!state.side && !state.done && v.stood > course.waits && (state.open > 0 || v.stood + left > least);
  // They wait for the warning, but not if the train has left without telling.
  const shuts = !wanted && (!stands || left < ending - course.warns);
  if (!steady) state.open = stands && state.side && v.stood + left > least ? Math.max(0, Math.min(1, (v.stood - course.waits) / course.opens, (left - course.rests) / course.closes)) : 0;
  else if (wanted) state.open = Math.min(1, state.open + step / course.opens);
  else if (shuts) state.open = Math.max(0, state.open - step / (moves ? 0.6 : course.closes));
  v.doorsOpen = state.open;
  v.doorsReleased = state.open > 0 && !shuts;
  v.doorsClosing = state.open > 0 && !wanted;
  v.doorsSide = state.side;
}
