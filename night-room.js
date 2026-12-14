import { MathUtils } from "three";
const hash = (n) => Math.abs(Math.sin(n) * 43758.5453) % 1;
export function roomVariation(x, y, z) {
  return [
    hash(x * 7 + y * 13 + z * 2),
    0.21 +
      0.65 *
        hash(Math.round(y / 4) * 4 + Math.floor(x / 36) + Math.floor(z / 36)),
    hash(z * 7 + x * 3),
  ];
}
export function nightRoom(x, y, z) {
  const [lit, level, tone] = roomVariation(x, y, z);
  return [
    MathUtils.smoothstep(lit, 0.56, 0.735) * (0.315 + 0.56 * level),
    MathUtils.smoothstep(tone, 0.38, 0.93),
  ];
}
