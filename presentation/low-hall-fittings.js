import { post } from "../domain/metro-hall.js";
import { levels } from "../domain/metro-way.js";
import { finish } from "../metro-way-meshes.js";

// What stands on and hangs over the platforms right under the street (low-hall-meshes.js).
// `columns` are round ones of concrete, whose lower half is in a sleeve of steel. `hung` is
// how high over the platform a dark ceiling hangs, with a line of light along both edges.
const { lamp, steel, column, ribbed, stone } = finish, { platform } = levels, sleeve = 1.75;
// The ceiling ends this far within the edge of the platform.
export const inset = 0.4;

export function postsOf({ columns, hung, vault }, { solid }) {
  const top = platform + (hung ?? vault.spring);
  for (const [u, w] of columns) {
    const ring = (h, r) => Array.from({ length: 17 }, (_, i) => { const a = Math.PI * i / 8, n = [Math.cos(a), 0, Math.sin(a)]; return [[u + r * n[0], h, w + r * n[2]], n]; });
    solid.strip([ring(platform + sleeve, post - 0.03), ring(top, post - 0.03)], column);
    solid.strip([ring(platform, post), ring(platform + sleeve, post)], steel);
  }
}

export function hungCeiling(plan, { sheetOf, steps, lamps, faces: { box } }) {
  const { ends, hung, vault } = plan, us = steps(ends.west, ends.east, 3), y = platform + hung, edge = (k, d) => (u) => plan.edges(u)[k] + (k ? -d : d), row = (w, h) => us.map((u) => [u, h, w(u)]);
  const [n, s] = [edge(0, inset), edge(1, inset)];
  sheetOf([row(n, y), row((u) => (n(u) + s(u)) / 2, y), row(s, y)], [0, -1, 0], ribbed);
  for (const [k, w] of [n, s].entries()) {
    sheetOf([row(w, y), row(w, platform + vault.spring)], [0, 0, k ? 1 : -1], stone);
    const line = edge(k, inset - 0.18);
    for (let i = 1; i < us.length; i++) {
      const [a, b] = [us[i - 1], us[i]], w = line((a + b) / 2);
      box(a + 0.08, b - 0.08, y + 0.02, y + 0.1, w - 0.1, w + 0.1, lamp);
      for (const t of [0.25, 0.75]) lamps.push([a + (b - a) * t, y - 0.03, w, 1.7, 0, -1]);
    }
  }
  // Small round lamps in the ceiling, only their light.
  for (let u = ends.west + 3; u < ends.east; u += 4.5) lamps.push([u, y - 0.05, 0, 1.2, 0, -1]);
}
