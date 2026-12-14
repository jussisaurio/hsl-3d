// YXZ basis from the unit road tangent and wheel contact slopes.
// Write columns directly, without Euler, quaternion and matrix conversions.
export function carMatrix(out, i, position, car, rise, bank) {
  const pitch = 1 / Math.sqrt(2.8 * 2.8 + rise * rise);
  const roll = 1 / Math.sqrt(1.76 * 1.76 + bank * bank);
  const a = 2.8 * pitch, b = rise * pitch;
  const c = car.dz, d = car.dx;
  const e = 1.76 * roll, f = bank * roll;
  const length = 0.91 + 0.17 * car.shape;
  out[i] = (c * e + d * f * b) * 0.98;
  out[i + 1] = a * f * 0.98;
  out[i + 2] = (c * f * b - d * e) * 0.98;
  out[i + 3] = 0;
  out[i + 4] = d * e * b - c * f;
  out[i + 5] = a * e;
  out[i + 6] = d * f + c * e * b;
  out[i + 7] = 0;
  out[i + 8] = a * d * length;
  out[i + 9] = -b * length;
  out[i + 10] = a * c * length;
  out[i + 11] = 0;
  out[i + 12] = position.x;
  out[i + 13] = position.y;
  out[i + 14] = position.z;
  out[i + 15] = 1;
}
