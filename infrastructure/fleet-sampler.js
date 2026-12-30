import { prepareRecordedStretch } from "../domain/motion-plan.js";
import { currentReport } from "../domain/service.js";
import { idleFleet, outsideIdleView } from "../idle-fleet.js";
import { stopRefreshDistance } from "../domain/street.js";
import { streetRegister } from "../street-register.js";

// A bus near the eye comes to the kerb of its stop, and one that is late after
// an outage or without reports goes round others. That part arrives with the
// first bus.
const near = 420, nobody = [];
let passBy, asked;
function around(stream, pose, vehicles, stops) {
  if (passBy) return passBy(stream, pose, vehicles, stops);
  asked ??= import("../simulation/pass-by.js").then((part) => { passBy = part.passBy; }, () => { asked = undefined; });
}

// The city index is refreshed on each full sweep. Between sweeps, the
// local streams update their existing poses in place. Draw poses may coast
// after a dropout. Only current observations may drive street activity.
// All three arrays are borrowed until the next sample.
export function createFleetSampler(observe, register = streetRegister) {
  const nearby = idleFleet();
  let poles = nobody, polesX, polesZ, polesAt;
  function polesNear(x, z) {
    const { revision } = register;
    if (revision !== polesAt || !(Math.hypot(x - polesX, z - polesZ) < stopRefreshDistance)) {
      poles = register.nearest(x, z);
      polesAt = revision;
      polesX = x;
      polesZ = z;
    }
    return poles;
  }
  const vehicles = [],
    actors = [],
    visible = [];
  const expired = new Set();
  // The streams behind `vehicles`, as of the last full sweep.
  const indexed = new Set();
  let replay, ahead;

  return function sample(streams, frame, view) {
    const { x, z, distance = 0, moving, planes } = view;
    // No distance stands for the whole fleet, also while somebody rides.
    const stops = distance < near && Number.isFinite(x) ? polesNear(x, z) : nobody;
    // Live reports come some sixteen times a second, each for a few vehicles. They
    // alone are looked at then, for one may stand somewhere else than before. A
    // vehicle that the index does not have asks for the whole city.
    const { reported } = frame;
    let told = !!distance && !!reported;
    if (told) for (const stream of reported) if (!indexed.has(stream)) { told = false; break; }
    const local = nearby.begin(
      streams,
      frame.time,
      x,
      z,
      distance,
      moving,
      frame.batch,
      told,
    );
    if (local && told) for (const stream of reported) {
      if (local.includes(stream)) continue;
      const pose = observe(stream, frame);
      if (pose) nearby.add(stream, pose);
      else expired.add(stream.pose);
    }
    // A whole-city view invalidates the local disk. Only live local views
    // can reuse its membership when a new batch arrives.
    if (!local && indexed.size) indexed.clear();
    let active = 0,
      fresh = 0,
      drawn = 0;
    for (const stream of local ?? streams.values()) {
      const pose = observe(stream, frame);
      if (!pose) {
        if (local) expired.add(stream.pose);
        continue;
      }
      if (pose.mode === "bus" && stream.shown) {
        const close = distance < near && Math.abs(pose.x - x) + Math.abs(pose.z - z) < near + distance;
        if (close || stream.shown.aside || stream.shown.late > 0 || stream.cursor === stream.points.length - 1) around(stream, pose, vehicles, close ? stops : nobody);
      }
      if (!local) {
        vehicles[active++] = pose;
        if (distance) {
          if (frame.online) indexed.add(stream);
          if (!nearby.add(stream, pose)) continue;
        }
      }
      if (currentReport(frame, pose)) actors[fresh++] = pose;
      // Frustum rejection affects drawing only. A less frequent idle
      // redraw must not change who is at a stop or driving past it.
      if (distance && !(local && planes && outsideIdleView(pose, x, z, planes)))
        visible[drawn++] = pose;
    }
    if (!local) vehicles.length = active;
    else if (expired.size) {
      // Remove a vanished stream from the city index in this frame.
      // Rebuild membership on the next frame in case it resumes.
      let count = 0;
      for (const pose of vehicles)
        if (!expired.has(pose)) vehicles[count++] = pose;
      vehicles.length = count;
      expired.clear();
      nearby.invalidate();
    }
    // Between city sweeps, spread upcoming recording changes across pictures,
    // including vehicles outside the local disk. Keep no separate plan list.
    const recording = frame.online ? undefined : streams;
    if (recording !== replay) {
      replay = recording;
      ahead = undefined;
    }
    if (local && replay) {
      ahead ??= replay.values();
      for (let i = 0; i < 16; i++) {
        const { done, value } = ahead.next();
        if (done) {
          ahead = undefined;
          break;
        }
        prepareRecordedStretch(value, frame.time);
      }
    }
    visible.length = drawn;
    actors.length = fresh;
    return {
      online: frame.online,
      connected: frame.connected,
      time: frame.time,
      vehicles,
      actors,
      draw: distance ? visible : vehicles,
    };
  };
}
