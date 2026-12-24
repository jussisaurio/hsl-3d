// How far a road or a track leans, from the heights of the ground under the
// wheels. The scan holds banks, walls and ramps beside the road, and a point
// past the edge of a bridge lies metres below it. Taken as they are, they
// tipped one tram place in eighty by more than ten degrees.
const degrees = Math.PI / 180;
// Street track and roads are built with a few degrees at most. The climbs
// leave room for the steepest streets of the city.
export const tilts = {
  tram: { across: 3 * degrees, along: 8 * degrees },
  bus: { across: 5 * degrees, along: 11 * degrees },
  car: { across: 6 * degrees },
};
// Follows a gentle cross slope. The steeper the ground, the less it can be the
// road itself: the answer stays below the limit and returns to level.
export function acrossRoad(angle, most) {
  const t = angle / (1.5 * most);
  return angle / (1 + t * t * t * t);
}
// Roads do climb, so this one only levels out at the limit.
export function alongRoad(angle, most) {
  const t = angle / most;
  return angle / Math.sqrt(Math.sqrt(1 + t * t * t * t));
}
