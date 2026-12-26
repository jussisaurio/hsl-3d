import { floor as street, toLocal, toWorld, well } from "./great-hall.js";
import { stands } from "./indoors.js";
import { cityEnds, flight, levels, passage, rails } from "./metro-way.js";

// The stairs and the escalators from the great hall down to the passage under it, exit J.
// They run south, so they have a frame of their own, a quarter turn from that of
// domain/great-hall.js: `x` runs north, against w, and `z` east, along u.
//
// Mapped (OpenStreetMap, ways 18379252 and 1266803796): stairs and one escalator beside
// each other, the escalator to the west, both from w -8.8 in the hall to w 4 below, and
// the passage that they meet. A photograph of April 2024 shows more than the map: an
// escalator on each side of the stairs, the western one running down and the eastern one up.
//
// Our estimate: how wide they are, the heights and all that is drawn. 19 steps are mapped,
// ours are 22, for our passage lies 3.82 m under the hall. A slope of 30 degrees takes
// 6.6 m of the mapped 12.8, so the floor below begins sooner.
export const toOwn = (u, w) => [-w, u], toHall = (x, z) => [z, -x];
export const top = -well.north, bottom = -passage.north, edge = -well.south;
export const side = [well.west, well.east];
export const { tunnel } = levels;
export const ceilings = { low: passage.ceiling, high: street - 0.32, from: 2.6 };
const lane = (w, way) => flight(8.8, 8.8 - (street - tunnel) / Math.tan(Math.PI / 6) - 2, street, tunnel, 0.65, [{ w, way }]);
export const lifts = [lane(well.west + 0.95, 1), lane(well.east - 0.95, -1)];
const [lift] = lifts;
// The stairs lie between them.
export const split = lifts[0].lanes[0].w + lift.half + 0.25, far = lifts[1].lanes[0].w - lift.half - 0.25;
export const steps = { from: lift.begin, to: lift.begin - 22 * 0.3, high: street, low: tunnel, steps: 22, tread: 0.3, north: split, south: far };
export const stairAt = (x) => street - (street - tunnel) * Math.max(0, Math.min(1, (steps.from - x) / (steps.from - steps.to)));
export { street };

const room = 0.36, rail = 0.2;
const flat = (y) => () => y;
const under = (x) => ceilings.low + (ceilings.high - ceilings.low) * Math.max(0, Math.min(1, (x - ceilings.from) / (edge - ceilings.from)));
const over = (x) => (x < edge ? under(x) : Infinity);
// The end of the handrail stands out into the hall and into the room below.
const ends = [lift.to - rails - 0.15, lift.from + rails + 0.15];
const areas = [
  { area: [bottom - 0.8, steps.to + 0.1, side[0] + room, side[1] - room], floor: flat(tunnel) },
  { area: [steps.to - 0.2, top + 0.6, split + rail, far - rail], floor: stairAt },
  ...lifts.map((one) => { const { w, way } = one.lanes[0]; return { area: [lift.to - 1.2, top + 0.6, w - lift.half + 0.2, w + lift.half - 0.2], floor: lift.height, carry: -way }; }),
];
const holds = ([a, b, c, d], x, z) => x >= a && x <= b && z >= c && z <= d;
// Nobody walks through the side of the escalator.
const beside = (x, z) => x > ends[0] && x < ends[1] && lifts.some(({ lanes: [{ w }] }) => Math.abs(z - w) < lift.half + 0.45 && Math.abs(z - w) > lift.half - 0.2);
export function find(wx, wz, eye) {
  const [x, z] = toOwn(...toLocal(wx, wz));
  if (beside(x, z)) return;
  for (const one of areas) if (holds(one.area, x, z)) { const floor = one.floor(x); if (stands(floor, eye)) return { x, floor, ceiling: over(x), carry: one.carry }; }
}
// From below the hall and the city can only be seen through the well.
export const wellEdge = [[well.west, well.north], [well.east, well.north], [well.east, well.south], [well.west, well.south]].map(([u, w]) => { const [x, z] = toWorld(u, w); return [x, street, z]; });
export function underFloor(x, z, eye) {
  const [u, w] = toLocal(x, z);
  return eye < street && u > well.west && u < well.east && w > well.north && w < cityEnds + 0.1;
}
// Whether something stands in the rooms down there, with its feet at `low`.
export function isBelow(x, z, low) {
  const [u, w] = toLocal(x, z);
  return low < street - 0.25 && u > passage.west - 1 && u < passage.east + 1 && w > well.north - 1 && w < passage.south + 1;
}
const corners = [[bottom - 0.8, side[0]], [bottom - 0.8, side[1]], [top + 0.6, side[0]], [top + 0.6, side[1]]].map(([x, z]) => toWorld(...toHall(x, z)));
const [ox, oz] = toWorld(0, 0), [nx, nz] = toWorld(0, -1);
export const stairRoom = {
  box: [0, 1].flatMap((i) => [Math.min(...corners.map((c) => c[i])), Math.max(...corners.map((c) => c[i]))]), deep: true,
  floor: (x, z, eye) => find(x, z, eye)?.floor ?? -Infinity,
  ceiling(x, z, eye) { const at = find(x, z, eye); return at ? Math.min(at.ceiling - 0.2, at.floor + 2.3) : -Infinity; },
  carry(x, z, eye) {
    const at = find(x, z, eye);
    if (at?.carry && at.x < lift.from && at.x > lift.to) return [(nx - ox) * lift.speed * at.carry, (nz - oz) * lift.speed * at.carry];
  },
};
