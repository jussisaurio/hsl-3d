import { X, Z, nx, nz, piers } from "../domain/bookshop.js";

export const bookshopFrame = `
const vec2 shopAxis = vec2(${nx},${nz});
vec2 shopCoords(vec2 at) {
  vec2 rel = at - vec2(${X},${Z});
  return vec2(dot(rel,vec2(shopAxis.y,-shopAxis.x)),dot(rel,shopAxis));
}
float shopPierDistance(float x) {
  return ${piers.map((p) => "abs(x-" + p + ")").reduce((a, b) => "min(" + a + "," + b + ")")};
}
`;
