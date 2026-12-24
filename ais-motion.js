import { publicFerry } from "./domain/ferry-services.js";
import { previousFix } from "./ais-trail.js";
const rad = Math.PI / 180;
export function shipClass(meta, mmsi = meta.mmsi) {
  const { length: L, width: W, type } = meta;
  if (publicFerry(mmsi, meta.name)) return;
  if (
    !L ||
    !W ||
    L < 7 ||
    L > 400 ||
    W < 2 ||
    W > 64 ||
    L / W < 1.6 ||
    L / W > 12
  )
    return;
  // Car ferries are short for their beam. A cruise ship is longer or slimmer.
  if (type >= 60 && type <= 69) return L < 80 ? "boat" : L > 235 || L / W > 7.8 ? "liner" : "ropax";
  if (type >= 70 && type <= 89) return type >= 80 ? "tanker" : L < 125 ? "coaster" : "cargo";
  if (type === 52 || type === 31 || type === 32) return "tug";
  if (type === 36) return "sail";
  if (type >= 40 && type <= 49) return "fast";
  if (L < 40 && ((type >= 50 && type <= 59) || type === 33 || type === 34)) return "pilot";
  return L >= 55 ? "utility" : "launch";
}
export function nearFerry(track, ferries) {
  if (track.length > 55) return false;
  for (const v of ferries) {
    const dx = v.x - track.x,
      dz = v.z - track.z;
    if (dx * dx + dz * dz < 45 * 45) return true;
  }
  return false;
}
export function shipFix(track, fix, project) {
  if (track.fix && track.fix.time >= fix.time) return;
  const [x, z] = project(fix.lat, fix.lon);
  if (!Number.isFinite(x) || !Number.isFinite(z)) return;
  if (track.fix) previousFix(track);
  track.gpsX = x;
  track.gpsZ = z;
  track.fix = fix;
  track.changed = true;
}
// +x is starboard and -z is the bow. Translate from the antenna to the
// geometric centre before smoothing. Never use a stopped course as heading.
export function shipPose(t, now) {
  const f = t.fix,
    m = t.meta;
  const heading = f.heading ?? (f.speed > 0.6 ? f.course : null) ?? t.bearing;
  if (!Number.isFinite(heading)) return false;
  t.bearing = heading;
  const sin = Math.sin(heading * rad),
    cos = Math.cos(heading * rad);
  const ahead = (m.a - m.b) * 0.5,
    side = (m.d - m.c) * 0.5;
  const seconds = Math.max(0, now - f.time);
  const moving =
    f.course !== null &&
    f.speed > 0.3 &&
    f.speed <= 25 &&
    f.status !== 5 &&
    f.status !== 1;
  const travel = moving ? f.speed * Math.min(seconds, 8) : 0;
  const x =
    t.gpsX + ahead * sin + side * cos + travel * Math.sin(f.course * rad);
  const z =
    t.gpsZ - ahead * cos + side * sin - travel * Math.cos(f.course * rad);
  if (t.changed) {
    t.changed = false;
    const smooth =
      now - t.updated < 0.6 &&
      now >= t.updated &&
      Math.hypot(t.x - x, t.z - z) < 80;
    t.dx = smooth ? t.x - x : 0;
    t.dz = smooth ? t.z - z : 0;
    t.turn = smooth ? ((t.angle - heading + 540) % 360) - 180 : 0;
    t.start = now;
  }
  const blend = Math.max(0, 1 - (now - t.start) / 2);
  t.x = x + t.dx * blend * blend;
  t.z = z + t.dz * blend * blend;
  t.angle = (heading + t.turn * blend * blend + 360) % 360;
  t.speed = moving ? f.speed * Math.min(1, Math.max(0, 8 - seconds)) : 0;
  t.updated = now;
  return true;
}
