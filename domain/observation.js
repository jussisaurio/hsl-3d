// HFP observations use Unix seconds, WGS84 degrees, metres/second,
// seconds of delay and metres/second². Identifiers remain strings.
// A stream drops out of the timeline after this much silence. Recorded
// chapters must stop before a gap that would leave their rider without a pose.
export const maxPoseAge = 35;
export const modes = ["bus", "tram", "train", "metro", "ferry"];
export const legacyFields = 10, reportFields = 14;

export function reportRow({ time, mode, id, line, to, lat, lon, angle, speed,
  delay, nextStop, doors, acceleration, routeId }) {
  return [time, mode, id, line, to, lat, lon, angle ?? null, speed ?? null,
    delay ?? null, nextStop ?? null, doors ?? null, acceleration ?? null, routeId ?? null];
}

// Never read the next interpolation endpoint for discrete telemetry.
// A stale or missing value is unknown, even when the last value was zero.
export function sampleTelemetry(pose, point, time) {
  const fresh = time >= point.time && time - point.time < 4;
  pose.routeId = point.routeId;
  pose.doors = fresh ? point.doors ?? null : null;
  pose.acceleration = fresh ? point.acceleration ?? null : null;
}
