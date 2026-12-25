import { surveyLandmarks } from "./survey-landmarks.js";
import { indoorCeiling } from "./indoors.js";
// The surveyed recess starts at the north face. The arch lining and
// municipal shader cut two more openings along the same local axis.
export const gate = surveyLandmarks.jetty;
export const gateOrigin = [gate.x, gate.z],
  gateAngle = Math.atan2(gate.south, gate.east);
const c = Math.cos(gateAngle),
  s = Math.sin(gateAngle);

// The edge of the opening, from the western foot over the arch to the eastern
// one: across and up in metres. The lining and the wall share it.
export const passageRadius = 2.45, passageSpring = 6.04;
export const passageOutline = [[-passageRadius, 1.58]];
for (let i = 0; i <= 32; i++) {
  const a = Math.PI * (1 - i / 32);
  passageOutline.push([passageRadius * Math.cos(a), passageSpring + passageRadius * Math.sin(a)]);
}
passageOutline.push([passageRadius, 1.58]);

// Maximum safe eye elevation in a verified opening. Test the eye centre
// once, before the conservative nine-sample roof footprint. The roof
// itself remains intact for viewpoints above the arch and for shadows.
// A map tunnel alone is insufficient evidence of an open rendered path.
// Several floors can lie under a roof, so a walker says how high the eye is.
export function passageCeiling(x, z, eye) {
  return Math.max(indoorCeiling(x, z, eye), archCeiling(x, z));
}
function archCeiling(x, z) {
  const dx = x - gateOrigin[0],
    dz = z - gateOrigin[1];
  if (Math.abs(dx) > 6 || dz < -5 || dz > 24) return -Infinity;
  const across = Math.abs(dx * c + dz * s),
    along = dz * c - dx * s;
  if (along < -4 || along > 23.2 || across > 3.42) return -Infinity;

  // Clear the 2 m roof raster and its neighbouring samples just outside
  // each portal. Stay 40 cm away from walls and the raised stone trim.
  if (along < -0.4 || along > 19.85) return Infinity;
  if (along < 6.13) return 9.5;
  const radius = passageRadius - 0.4;
  return across < radius
    ? passageSpring + Math.sqrt(radius * radius - across * across)
    : -Infinity;
}
