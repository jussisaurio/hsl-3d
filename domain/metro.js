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

// The tunnel around one track: blasted and sprayed rock over a concrete bed.
// Its course is that of the rails. Its section, the lamps and the cables are
// drawn as such tunnels are built, not from a survey of this one. Metres from
// the middle of the rails and above them.
export const bore = { wall: 2.75, spring: 2.6, crown: 4.9, bed: -0.28, lamp: { every: 24, side: 2.52, height: 3.15 } };
