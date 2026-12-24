import feet from "./survey-feet.json" with { type: "json" };

// The survey left some buildings without their lower storeys, so that they
// hung in the air. bake-survey-feet.js found them, with the ground below each
// of their lowest corners. Lower those corners, and the walls grow to the
// ground. The order of the triangles stays.
const place = (x, z) => Math.round(x * 50) + "," + Math.round(z * 50);
export function footSurvey(v, path, list = feet[path]) {
  if (!list) return 0;
  const grounds = new Map();
  for (const { below, corners } of list)
    for (let i = 0; i < corners.length; i += 3) grounds.set(place(corners[i], corners[i + 1]), [corners[i + 2], below]);
  let moved = 0;
  for (let i = 0; i < v.length; i += 5) {
    const foot = grounds.get(place(v[i], v[i + 2]));
    if (!foot || v[i + 1] > foot[1] || v[i + 1] <= foot[0]) continue;
    v[i + 1] = foot[0];
    moved++;
  }
  return moved;
}
