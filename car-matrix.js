import { roadCar, lengthScale } from "./domain/road-car.js";
// YXZ basis from the unit road tangent and wheel contact slopes.
// Write columns directly, without Euler, quaternion and matrix conversions.
export function carMatrix(out, i, position, car, rise, bank) {
  const pitch = 1 / Math.sqrt(roadCar.supportLength * roadCar.supportLength + rise * rise);
  const roll = 1 / Math.sqrt(roadCar.supportWidth * roadCar.supportWidth + bank * bank);
  const a = roadCar.supportLength * pitch, b = rise * pitch;
  const c = car.dz, d = car.dx;
  const e = roadCar.supportWidth * roll, f = bank * roll;
  const length = lengthScale(car.shape);
  out[i] = (c * e + d * f * b) * roadCar.widthScale;
  out[i + 1] = a * f * roadCar.widthScale;
  out[i + 2] = (c * f * b - d * e) * roadCar.widthScale;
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
