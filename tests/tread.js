import { ball, heel, hipHeight, instep, runningShare, shin, stanceShare, thigh } from "../domain/pedestrian-rig.js";

// Reconstruct a shoe from exactly the angles sent to the GPU: the round of the
// heel and the ball that it rolls over, ahead of the hip and above the paving.
export function shoe(out, side) {
  const [hip, knee, ankle] = out.angles.subarray(3 * side, 3 * side + 3), pitch = hip + knee + ankle;
  const y = hipHeight + out.lift - thigh * Math.cos(hip) - shin * Math.cos(hip + knee) - 0.018;
  const z = -thigh * Math.sin(hip) - shin * Math.sin(hip + knee);
  const s = Math.sin(pitch), c = Math.cos(pitch);
  const at = (along) => [z + along * c - instep * s, y - instep * c - along * s];
  return { knee, pitch, heel: at(-heel), ball: at(ball) };
}
// Where a walker's foot carries, on the map, and whether it is on the ground.
// The place is given for the ankle of a flat sole, whatever part bears.
export function tread(p, out, side) {
  const { pitch, heel: rear, ball: front } = shoe(out, side);
  const z = p.size * (pitch > 0 ? front[0] - ball : rear[0] + heel), yaw = p.dir + p.lean;
  const down = (p.phase + 0.5 * side) % 1 < stanceShare - runningShare * (p.run || 0);
  return [p.px + Math.sin(yaw) * z, p.pz + Math.cos(yaw) * z, down];
}
