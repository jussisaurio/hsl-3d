// A place with a direction of its own inside a plan: x along `d` from `at`, z to the right of
// that. `plan` leads from its metres to those of the map and back.
export function frameAt(at, d, plan) {
  const spot = (x, z) => [at[0] + d[0] * x - d[1] * z, at[1] + d[1] * x + d[0] * z];
  const inside = ([u, w]) => { const p = [u - at[0], w - at[1]]; return [p[0] * d[0] + p[1] * d[1], d[0] * p[1] - d[1] * p[0]]; };
  return { at, turn: Math.atan2(-d[1], d[0]), spot, inside, toWorld: (x, z) => plan.toWorld(...spot(x, z)), toLocal: (a, b) => inside(plan.toLocal(a, b)) };
}
