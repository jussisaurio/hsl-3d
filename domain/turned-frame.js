// A place with a direction of its own inside a plan: x along `d` from `at`, z to the right of
// that. `plan` leads from its metres to those of the map and back.
export function frameAt(at, d, plan) {
  const spot = (x, z) => [at[0] + d[0] * x - d[1] * z, at[1] + d[1] * x + d[0] * z];
  const inside = ([u, w]) => { const p = [u - at[0], w - at[1]]; return [p[0] * d[0] + p[1] * d[1], d[0] * p[1] - d[1] * p[0]]; };
  return { at, turn: Math.atan2(-d[1], d[0]), spot, inside, toWorld: (x, z) => plan.toWorld(...spot(x, z)), toLocal: (a, b) => inside(plan.toLocal(a, b)) };
}
// The plan of a part that has its place in the city as { x, z, yaw }: from its metres to those of
// the map and back.
export function planAt(site) {
  const c = Math.cos(site.yaw), s = Math.sin(site.yaw);
  return { site, toWorld: (u, w) => [site.x + c * u + s * w, site.z - s * u + c * w], toLocal: (x, z) => [c * (x - site.x) - s * (z - site.z), s * (x - site.x) + c * (z - site.z)] };
}
