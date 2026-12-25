import { currentReport } from "../domain/service.js";
import { idleFleet, outsideIdleView } from "../idle-fleet.js";

// Only a bus without reports or late after an outage has to go round others,
// so that part arrives with the first of them.
let passBy, asked;
function around(stream, pose, vehicles) {
  if (passBy) return passBy(stream, pose, vehicles);
  asked ??= import("../simulation/pass-by.js").then((part) => { passBy = part.passBy; }, () => { asked = undefined; });
}

// The city index is refreshed on each full sweep. Between sweeps, the
// local streams update their existing poses in place. Draw poses may coast
// after a dropout. Only current observations may drive street activity.
// All three arrays are borrowed until the next sample.
export function createFleetSampler(observe) {
  const nearby = idleFleet();
  const vehicles = [],
    actors = [],
    visible = [];
  const expired = new Set();

  return function sample(streams, frame, view) {
    const { x, z, distance = 0, moving, planes } = view;
    const local = nearby.begin(
      streams,
      frame.time,
      x,
      z,
      distance,
      moving,
      frame.batch,
    );
    let active = 0,
      fresh = 0,
      drawn = 0;
    for (const stream of local ?? streams.values()) {
      const pose = observe(stream, frame);
      if (!pose) {
        if (local) expired.add(stream.pose);
        continue;
      }
      if (pose.mode === "bus" && stream.shown && (stream.shown.aside || stream.shown.late > 0 || stream.cursor === stream.points.length - 1)) around(stream, pose, vehicles);
      if (!local) {
        vehicles[active++] = pose;
        if (distance && !nearby.add(stream, pose)) continue;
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
