import { ferryServices, publicFerry } from "../domain/ferry-services.js";

// Compare only original HSL fixes. Two hulls near the same ramp are
// inconclusive even when one already has a history with this service.
function match(state, tracks, hsl) {
  let candidate, id;
  for (const [key, track] of tracks) {
    const fix = track.fix;
    if (
      !fix ||
      track.interrupted ||
      !(Math.abs(fix.time - hsl.time) <= 0.75) ||
      !publicFerry(key, track.meta?.name)
    )
      continue;
    if (!(Math.hypot(track.gpsX - hsl.x, track.gpsZ - hsl.z) <= 4)) {
      if (state.track === track) state.track = undefined;
      continue;
    }
    state.report = hsl;
    if (candidate) {
      state.track = undefined;
      return;
    }
    candidate = track;
    id = key;
  }
  if (!candidate) return;
  if (state.track !== candidate || hsl.time - state.matched > 35) {
    state.track = candidate;
    state.id = id;
    state.confirmed = false;
    state.first = hsl.time;
  } else if (hsl.time - state.first >= 2) state.confirmed = true;
  state.matched = hsl.time;
}

export function ferryLink(tracks, project) {
  const terminals = new Map();
  for (const [line, service] of ferryServices)
    terminals.set(
      line,
      service.berths.map(({ destination, lat, lon }) => ({
        destination,
        position: project(lat, lon),
      })),
    );
  const states = new WeakMap();
  return function link(stream, now) {
    const hsl = stream.hfp;
    const berths = terminals.get(hsl?.line);
    if (!berths || now - hsl.time > 240) {
      states.delete(stream);
      return;
    }
    let state = states.get(stream);
    if (
      !state ||
      state.line !== hsl.line ||
      now < state.checked ||
      now - state.checked > 35
    ) {
      state = { line: hsl.line, checked: -Infinity, matched: -Infinity };
      states.set(stream, state);
    }
    if (
      state.track &&
      (state.track.interrupted ||
        tracks.get(state.id) !== state.track ||
        now - state.matched > 240 ||
        !publicFerry(state.id, state.track.meta?.name))
    )
      state.track = undefined;
    if (now - state.checked < 0.25) return;
    state.checked = now;
    if (state.report !== hsl && now - hsl.time < 16) match(state, tracks, hsl);
    const track = state.track;
    if (!track || !state.confirmed) return;
    const f = track.fix;
    if (
      !f ||
      !Number.isFinite(f.time) ||
      !Number.isFinite(f.heading) ||
      !Number.isFinite(f.speed) ||
      f.speed < 0 ||
      f.speed > 3 ||
      !Number.isFinite(track.gpsX) ||
      !Number.isFinite(track.gpsZ)
    )
      return;
    const last = stream.points.at(-1),
      age = now - f.time;
    // At the pier AIS can publish between consecutive HFP reports. Wait
    // two typical 3–4 second intervals before taking over. Once the feed
    // is missing, collect each fix immediately into the display buffer.
    if (
      now - hsl.time < 8 ||
      age < 0 ||
      age > 12 ||
      f.time <= last.time ||
      f.time - last.time > 25
    )
      return;
    // At departure HFP is already reporting the next trip. Ignore extra
    // AIS samples there or the source badge can oscillate at the gate.
    const berth = berths.find((b) => b.destination.test(hsl.to))?.position;
    if (!berth) return;
    const [a, b] = berth,
      x = track.gpsX,
      z = track.gpsZ;
    if (
      Math.hypot(a - x, b - z) >= 50 ||
      Math.hypot(a - hsl.x, b - hsl.z) >= 65
    )
      return;
    if (Math.hypot(last.x - x, last.z - z) > 4 * (f.time - last.time) + 4)
      return;
    return f;
  };
}
