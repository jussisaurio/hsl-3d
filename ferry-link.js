import { publicFerry } from "./ais-motion.js";
// The same ferry can change its HSL trip while tied up. Require agreement
// on two independent samples before accepting a short terminal handover.
// Only compare original HSL fixes, never the positions we supplied.
export function ferryLink(tracks, project) {
  const terminals = [project(60.16725, 24.95579), project(60.14927, 24.98389)];
  const states = new WeakMap();
  return function link(stream, now) {
    const hsl = stream.hfp;
    if (!hsl || hsl.line !== "19" || now - hsl.time > 240) return;
    let state = states.get(stream);
    if (!state || now < state.checked || now - state.checked > 35) {
      state = { checked: -Infinity, matched: -Infinity };
      states.set(stream, state);
    }
    if (now - state.checked < 0.25) return;
    state.checked = now;
    if (now - state.matched > 240) state.id = undefined;
    // The operator's fleet includes other hulls. Suomenlinna II has a
    // verified MMSI even if metadata is still waiting for its request slot.
    if (state.report !== hsl && now - hsl.time < 16) {
      for (const [id, t] of tracks) {
        const f = t.fix;
        if (!f || Math.abs(f.time - hsl.time) > 0.75 || t.interrupted) continue;
        if (id !== 230985490 && !publicFerry(t.meta?.name)) continue;
        if (Math.hypot(t.gpsX - hsl.x, t.gpsZ - hsl.z) > 4) {
          if (state.id === id) state.id = undefined;
          continue;
        }
        state.report = hsl;
        if (state.id !== id || hsl.time - state.matched > 35) {
          state.id = id;
          state.confirmed = false;
        } else if (hsl.time - state.matched >= 2) state.confirmed = true;
        state.matched = hsl.time;
        break;
      }
    }
    if (!state.id || !state.confirmed) return;
    const track = tracks.get(state.id),
      f = track?.fix;
    if (
      !f ||
      track.interrupted ||
      f.heading == null ||
      f.speed == null ||
      f.speed > 3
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
    const berth =
      hsl.to === "Kauppatori"
        ? terminals[0]
        : hsl.to?.startsWith("Suomenlinna")
          ? terminals[1]
          : null;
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
