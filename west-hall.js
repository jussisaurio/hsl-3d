import {
  hall,
  hallCorners,
  hallPosition,
  officeTop,
  soffit,
} from "./domain/station-hall.js";

// The survey models the office block above tracks 12–19 as a solid prism.
// Raise the foot of the north and east faces in place. Retain all triangle
// ranges for replacement pages, and preserve the original UV scale.
export function openWestHall(data) {
  let faces = 0;
  for (let i = 0; i < data.length; i += 15) {
    if (
      data[i] < hallCorners[0][0] - 0.1 ||
      data[i] > hallCorners[2][0] + 0.1 ||
      data[i + 2] < hall.z - 0.1 ||
      data[i + 2] > hallCorners[2][1] + 0.1
    )
      continue;
    let mask = 0,
      lo = -1,
      hi = -1;
    for (let j = i; j < i + 15; j += 5) {
      const n = hallCorners.findIndex(
        ([x, z]) =>
          Math.abs(data[j] - x) < 0.03 && Math.abs(data[j + 2] - z) < 0.03,
      );
      if (n < 0) {
        mask = 0;
        break;
      }
      mask |= 1 << n;
      for (let k = i; k < i + 15; k += 5) {
        if (
          data[j + 1] < 4 &&
          Math.abs(data[k + 1] - officeTop) < 0.05 &&
          Math.abs(data[j] - data[k]) < 0.01 &&
          Math.abs(data[j + 2] - data[k + 2]) < 0.01
        ) {
          lo = j;
          hi = k;
        }
      }
    }
    if ((mask !== 3 && mask !== 6) || lo < 0) continue;
    const du = (data[hi + 3] - data[lo + 3]) / (data[hi + 1] - data[lo + 1]);
    const dv = (data[hi + 4] - data[lo + 4]) / (data[hi + 1] - data[lo + 1]);
    for (let j = i; j < i + 15; j += 5) {
      if (data[j + 1] >= 4) continue;
      data[j + 3] += du * (soffit - data[j + 1]);
      data[j + 4] += dv * (soffit - data[j + 1]);
      data[j + 1] = soffit;
    }
    faces++;
  }
  return faces;
}

// Both the near room detector and its distant night batch saw parts
// of the projected rooftop as windows. Keep the underlying files intact.
export function excludeOfficeWindows(records, xyzOffset) {
  let next = 0;
  for (let i = 0; i < records.length; i += 8) {
    const k = i + xyzOffset,
      x = records[k],
      z = records[k + 2];
    const local = hallPosition(x, z);
    if (
      local.x >= -hall.width - 0.03 &&
      local.x <= 0.04 &&
      Math.abs(local.z) < 0.095
    )
      continue;
    if (i !== next) records.copyWithin(next, i, i + 8);
    next += 8;
  }
  return records.subarray(0, next);
}
