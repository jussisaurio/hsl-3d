// A metro sends no reports while it stands at a platform. The last one comes
// some sixty metres before the stopping point and the next one as far past
// it. Taken literally the train would wait short of the station and then
// leap over it. Between those reports the drawn body brakes to the platform,
// waits there and then catches up. The reported position is never changed.
const approach = 130, brake = 0.9, response = 1.3, fastest = 23, lost = 260;

export function stationCall() {
  return { track: null, s: 0, speed: 0, pace: 0, seen: 0, time: -Infinity, fresh: true };
}

export function advanceCall(call, track, s, speed, time) {
  const dt = time - call.time;
  if (call.track !== track || !(dt >= 0 && dt < 2) || Math.abs(s - call.s) > lost) {
    call.track = track;
    call.s = call.seen = s;
    call.speed = call.pace = Math.min(fastest, speed || 0);
    call.time = time;
    call.fresh = true;
    return s;
  }
  if (!dt) return call.s;
  const held = s - call.seen < 0.5 * dt;
  const stop = held ? track.stops.find((at) => at - s > 3 && at - s < approach) : undefined;
  // First seen while its reports are silent: it already stands there.
  if (call.fresh && stop) {
    call.s = stop;
    call.speed = 0;
  }
  call.fresh = false;
  // Reports come every few seconds and some repeat. Average the pace.
  const pace = Math.min(fastest, Math.max(0, (s - call.seen) / dt));
  call.pace = stop ? 0 : call.pace + (pace - call.pace) * (1 - Math.exp(-dt / 3));
  const gap = (stop ?? s) - call.s;
  // Close the gap at a speed from which the brakes can still stop.
  const wanted = Math.min(fastest, Math.max(0, call.pace + Math.sign(gap) * Math.sqrt(2 * brake * Math.abs(gap))));
  const before = call.speed;
  const firm = stop && gap > 0 ? Math.max(response, before * before / (2 * gap)) : response;
  call.speed += Math.min(response * dt, Math.max(-firm * dt, wanted - before));
  const step = (call.speed + before) / 2 * dt;
  if (stop && step >= gap) {
    call.s = Math.max(call.s, stop);
    call.speed = 0;
  } else call.s += step;
  call.seen = s;
  call.time = time;
  return call.s;
}
