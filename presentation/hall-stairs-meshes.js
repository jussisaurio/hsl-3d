import { bottom, ceilings, edge, lift, side, split, stairAt, steps, street, top, tunnel } from "../domain/hall-stairs.js";
import { light, pack, planes, sheet } from "../indoor-sheets.js";
import { finish, stairKit } from "../metro-way-meshes.js";

// The stairs from the great hall down to the passage as triangles, in the frame and the
// heights of domain/hall-stairs.js: x north, z east.
const { floor, wall, ceiling, steel, stone, dark, edge: bright, tread } = finish;
const texel = { [finish.lamp]: 1e9, [bright]: 0.5, [finish.rubber]: 0.6 };

export function hallStairsMeshes() {
  const solid = sheet(texel, 0.2), lamps = [], treads = [], signs = [], { quad } = solid;
  const { up, down, north, south, east, west, box } = planes(quad), { movingStairs, tube, bar } = stairKit(solid, treads, lamps);
  const [a, b] = side, { low, high, from } = ceilings, newel = 0.355;

  // The room below, from the wall of the passage to the lowest steps.
  up(bottom, steps.to, split, b, tunnel, floor); up(bottom, lift.to, a, split, tunnel, floor);
  down(bottom, from, a, b, low, ceiling);
  quad([from, low, a], [edge, high, a], [edge, high, b], [from, low, b], ceiling);
  // Its walls go up as far as the ceiling, and in the well to the floor of the hall.
  south(bottom, from, tunnel, low, a, wall); north(bottom, from, tunnel, low, b, wall);
  quad([from, tunnel, a], [edge, tunnel, a], [edge, high, a], [from, low, a], wall); quad([edge, tunnel, b], [from, tunnel, b], [from, low, b], [edge, high, b], wall);
  south(edge, top, tunnel, street, a, wall); north(edge, top, tunnel, street, b, wall);
  east(a, b, high, street, edge, wall);
  // The floor of the hall as far as the first step and the comb.
  up(steps.from, top, split, b, street, stone); up(lift.from, top, a, split, street, stone);

  lift.walls = [a, split];
  movingStairs([lift]);
  // The side of the escalator beside the stairs.
  for (const [p, q, y] of [[lift.from + newel, lift.from, street], [lift.from, lift.begin, tunnel], [lift.begin, lift.end, tunnel], [lift.end, lift.to - newel, tunnel]])
    quad([p, y, split], [q, y, split], [q, lift.height(q) + 0.9, split], [p, lift.height(p) + 0.9, split], steel);
  const { steps: count, tread: deep } = steps, rise = (street - tunnel) / count, lip = 0.05;
  for (let i = 0; i < count; i++) {
    const x = steps.from - i * deep, y = street - (i + 1) * rise;
    west(split, b, y, y + rise, x, stone);
    if (i < count - 1) { up(x - deep + lip, x, split, b, y, stone); up(x - deep, x - deep + lip, split, b, y, bright); }
  }
  up(steps.to, steps.to + deep, split, b, tunnel, stone);
  for (const z of [split + 0.09, steps.rail, b - 0.09]) {
    for (const [p, q] of [[steps.from + 0.3, steps.from], [steps.from, steps.to], [steps.to, steps.to - 0.3]]) bar([p, stairAt(p) + 0.92, z], [q, stairAt(q) + 0.92, z], 0.022, steel);
    if (z === steps.rail) for (let i = 1; i < count; i += 5) { const x = steps.from - (i + 0.5) * deep, y = stairAt(x) - rise / 2; bar([x, y, z], [x, y + 0.95, z], 0.018, steel); }
  }
  for (const z of [a + 1.4, b - 1.4]) for (const x of [bottom + 0.6, bottom + 3.7]) tube(x, x + 2.5, z - 0.07, z + 0.07, low - 0.03, 1.15);
  // What falls in from the lamps of the hall.
  for (const x of [4.2, 5.8, 7.4, 9]) for (const z of [-1, 1, 3]) lamps.push([x, street + 4, z, 3.2, 0, -1]);
  // "Metro" over the way down, seen from the hall, and the way out seen from below.
  signs.push({ at: [edge + 0.04, street + 0.12, 3.2], way: [0, -1], size: [4.4, 0.55], row: 1 }, { at: [bottom + 0.12, low - 0.62, -1], way: [0, 1], size: [4, 0.5], row: 3 });
  box(edge - 0.02, edge + 0.034, street + 0.09, street + 0.7, -1.23, 3.23, dark);
  const ramp = (three) => solid.ids[three[0]] === tread, sized = light(solid);
  return { ...sized, solid: pack(solid, ramp), lamps, signs, treads: treads.map((t) => ({ ...t, chart: solid.charts[t.chart] })) };
}
