import { lorry } from "./road-car.js";

// Lamps and outline of the two other things that cast a road card, in the
// same terms as a design: a lorry and a bicycle with its rider.
export const footings = Object.freeze([
  { half: 3.7, width: 1.04, radius: 0.44, front: lorry.front, rear: lorry.rear, belt: [1.2, 1.2], top: [0, 0, 0, [0, 2.95]], lamps: [0.6, 0.95, 0.68, 0.84, 0.64, 0.95, 0.78, 0.9] },
  { half: 0.93, width: 0.3, radius: 0.335, front: 0.53, rear: -0.53, belt: [1.0, 1.0], top: [0, 0, 0, [0, 1.7]], lamps: [0, 0.02, 0.87, 0.93, 0, 0.02, 0.66, 0.72] },
]);
export const footing = Object.freeze({ lorry: 6, cycle: 7 });
