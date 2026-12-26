import baked from "../domain/metro-stations/routes.json" with { type: "json" };
import { entryWays } from "../domain/metro-stations.js";
import { rounds } from "./rounds.js";

// People in the stations of domain/metro-stations.js, an estimate like everybody else down
// there: in at a door, down, a wait on the platform, and up again, often at another end. They
// take the routes that domain/way-routes.js found.
export function wayFolk(name) {
  const way = entryWays[name], { down, up, spots } = baked[name], half = (u, w) => [-u, -w];
  const laid = way.flights.flatMap((list, group) => list.map((f) => ({ f, k: group ? -1 : 1 })));
  const zone = laid.map(({ f, k }) => { const ws = f.lanes.map(({ w }) => k * w); return [k * f.from, k * f.to].sort((a, b) => a - b).concat(Math.min(...ws) - 1.6, Math.max(...ws) + 1.6); });
  // Everybody keeps a little to one side of the line, where there is room.
  const beside = (line, off) => line.map(([u, w, free], i) => {
    if (!free) return [u, w];
    const [a, b] = [line[i - 1], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [u - off * (b[1] - a[1]) / l, w + off * (b[0] - a[0]) / l];
  });
  // rounds() takes a quarter of every stretch to round its corners. So that nobody cuts
  // through a wall, a corner has short stretches of its own.
  const tight = (line) => line.flatMap((p, i) => {
    const near = (q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = 0.8 / l; return l > 2 ? [[p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]] : []; };
    return i && i < line.length - 1 ? [...near(line[i - 1]), p, ...near(line[i + 1])] : [p];
  });
  const legsOf = (legs, off) => legs.map((leg) => {
    if (leg.walk) return { y: leg.y, walk: beside(leg.walk, off) };
    const [group, index] = leg.ride;
    return { ride: way.flights[group][index], w: leg.w, way: leg.way, ...(group && { lies: half }) };
  });
  function round(i, look) {
    const off = 0.18 * (2 * look() - 1), into = down[i % down.length], out = up[Math.floor(look() * up.length)], { at, turn, lines } = spots[Math.floor(look() * spots.length)], y = way.platform;
    const last = legsOf(into.legs, off), first = legsOf(out.legs, off);
    // From the last step straight on to the place, without a stop at the opening.
    last.push({ y, walk: [...last.pop().walk, ...beside(lines[into.mouth], off).slice(1)] });
    first[0] = { y, walk: [...beside(lines[out.mouth].toReversed(), off).slice(0, -1), ...first[0].walk] };
    for (const leg of [...last, ...first]) if (leg.walk) leg.walk = tight(leg.walk);
    return [{ away: 6 + 50 * look() }, ...last, { y, wait: 15 + 80 * look(), at, turn }, ...first];
  }
  return {
    // On a phone, where a whole train may be in view from the foot of the stairs.
    few: 12,
    folk: (plan, count) => rounds({ count, seed: 2017 + name.length, legs: round, find: () => undefined, height: () => way.platform, toWorld: plan.toWorld }),
    // Whether somebody there can be in sight: on the same floor, or at the same stairs.
    inSight(plan, eye, p) {
      if (Math.abs(eye.y - 1.7 - p.y) < 2.6) return true;
      const [u, w] = plan.toLocal(eye.x, eye.z), [a, b] = plan.toLocal(p.px, p.pz), near = ([l, r, n, s], u, w) => u > l - 6 && u < r + 6 && w > n && w < s;
      return zone.some((one) => near(one, u, w) && near(one, a, b));
    },
  };
}
