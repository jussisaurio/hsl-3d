// Bind pose in metres, shared by inverse kinematics and both vertex shaders.
export const thigh = 0.441,
  shin = 0.411,
  hipHeight = 0.948;
export const kneeHeight = 0.507,
  ankleHeight = 0.096;
// Counter-rotation of the shoulders in radians and the sideways shift onto
// the planted foot. An umbrella follows its carrying hand by the same amounts.
export const shoulderTwist = 0.105,
  weightShift = 0.021;
const joints = ["hip", "knee", "ankle"];
export const legs = [0, 1].map((side) =>
  Object.fromEntries(joints.map((name, i) => [name, side * joints.length + i])),
);
export const angleCount = legs.length * joints.length;
export function setLeg(angles, side, hip, knee, ankle) {
  const leg = legs[side];
  angles[leg.hip] = hip;
  angles[leg.knee] = knee;
  angles[leg.ankle] = ankle;
}
