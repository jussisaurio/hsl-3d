import { Quaternion, Vector3 } from "three";

// Puts the head of a seated rider where the sway has it. It moves by a few
// centimetres and tips by a degree at most.
const ahead = new Vector3(), right = new Vector3(), tip = new Quaternion();
export function tilt(camera, { side, along, roll, heave, heading }) {
  if (!(side || along || roll || heave)) return;
  // In the frame of the vehicle, so a look out of the side window feels a
  // right-hand bend as a pull backwards and not as a tilt.
  const s = Math.sin(heading), c = Math.cos(heading);
  ahead.set(s, 0, -c);
  right.set(c, 0, s);
  camera.position.addScaledVector(right, -0.13 * side + 0.004 * roll).addScaledVector(ahead, -0.16 * along);
  camera.position.y += 0.0015 * heave;
  camera.quaternion.premultiply(tip.setFromAxisAngle(right, 0.045 * along + 0.0008 * heave))
    .premultiply(tip.setFromAxisAngle(ahead, -0.055 * side + 0.0012 * roll));
  camera.updateMatrixWorld();
}
