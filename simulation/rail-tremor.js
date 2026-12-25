// What the track does to a car body, by the metres driven. Both are between
// -1 and 1. The track is welded, so a joint every so many metres is a guess at
// welds and points, not a survey of this line.
const joints = { tram: 18, train: 36, metro: 36 }, wheelbase = 1.9;
// The slow rolling from side to side.
export const roll = (way, pace) => Math.min(1, pace / 14) * (0.6 * Math.sin(way * 0.27) + 0.4 * Math.sin(way * 0.65 + 2));
// One knock for each of the two axles of a bogie, gone within half a second.
const knock = (way, pace) => {
  const t = way / Math.max(1, pace);
  return Math.exp(-11 * t) * Math.sin(42 * t);
};
export function jolt(mode, way, pace) {
  const every = joints[mode];
  if (!every || pace < 0.5) return 0;
  return 0.8 * Math.min(1, pace / 12) * (knock(way % every, pace) + knock((way + every - wheelbase) % every, pace));
}
