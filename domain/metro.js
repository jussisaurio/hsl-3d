import { compileTrain, sm5Design } from "./train.js";

// The metro shares the sections and joints of the commuter train. Three doors
// a side, and pairs of seats on both sides of a wide aisle in between. The
// arrangement is an approximation, not a survey of one series.
export const metroDesign = {
  ...sm5Design,
  doors: [-5.4, 0, 5.4],
  doorWidth: 1.5,
  windowPitch: 2.1,
  driving: { pairs: [-2.7, 2.7], monitor: 1.3 },
  middle: { pairs: [-7.75, -2.7, 2.7, 7.75], monitor: 1.3 },
  banks: [
    { x: -1.03, count: 2 },
    { x: 1.03, count: 2 },
  ],
};
export const metro = compileTrain(metroDesign);
