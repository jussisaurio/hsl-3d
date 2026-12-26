import { bottom, edge, far, lifts, split, stairAt, steps, street, toHall, tunnel } from "../domain/hall-stairs.js";
import { toWorld } from "../domain/great-hall.js";
import { rounds } from "./rounds.js";

// People between the great hall and the passage under it, an estimate like everybody
// else: down by the stairs or the western escalator, a wait below, up by the eastern one, a wait in the hall. Places
// are in the frame of domain/hall-stairs.js: x north, z east.
const count = 12, [lift] = lifts, [sinks, rises] = lifts.map((one) => one.lanes[0].w), middle = (split + far) / 2;
const above = [[13.2, -4.4], [12.2, 5.6], [16.5, -2.6], [15.4, 3.4]], below = [[-11, -4.8], [-7.6, 7.2], [-11.2, 8.4], [-7.5, -6.2]];
function round(i, look) {
  const near = ([x, z]) => [x + look() - 0.5, z + look() - 0.5], home = near(above[i % 4]), spot = near(below[(i >> 1) % 4]), side = middle + (i % 2 ? 0.55 : -0.55) + 0.3 * (look() - 0.5), rides = i % 3 === 0;
  return [
    { wait: 6 + 30 * look(), at: home, turn: 6 * look() },
    ...rides ? [
      { walk: [home, [11, sinks + 0.4], [10.4, sinks], [lift.from + 0.1, sinks]] },
      { ride: lift, w: sinks, way: 1 },
      { walk: [[lift.to - 0.1, sinks], [-2.6, sinks], [-5.5, 0.8], [-8.8, 0.8], spot] },
    ] : [{ walk: [home, [11, side + 0.4], [10, side], [steps.from + 0.2, side], [steps.to - 0.2, side], [-1.5, side], [-5.5, 0.8], [-8.8, 0.8], spot] }],
    { wait: 5 + 25 * look(), at: spot, turn: 6 * look() },
    { walk: [spot, [-9.4, -0.6], [-6, -0.8], [-2.6, rises], [lift.to - 0.1, rises]] },
    { ride: lift, w: rises, way: -1 },
    { walk: [[lift.from + 0.1, rises], [10.4, rises], home] },
  ];
}
const flight = { p: steps.to, q: steps.from, low: tunnel, high: street, count: steps.steps, first: 0 };
const people = rounds({
  count, seed: 1919, legs: round, toWorld: (x, z) => toWorld(...toHall(x, z)),
  find: ([x, z]) => (z > split && z < far && x > bottom && x < 9.4 ? { flight, a: x } : undefined),
  height: ([x]) => (x > (steps.from + steps.to) / 2 ? street : tunnel),
});
// Their feet are seen from the hall as long as they are on the stairs.
export const hallStairsFolk = (time, level, inHall) => {
  const all = people(time, level);
  return inHall ? all.filter((p) => p.y > stairAt(edge - 2.5)) : all;
};
