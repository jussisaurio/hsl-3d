// The first float is a triangle ID for ordinary windows. A complemented
// ID reserves its two low bits for the type of street-level opening.
export const openingStride = 8;
export const display = 0,
  sign = 1,
  door = 2,
  lobby = 3;
export const openingType = (tag) => (tag < 0 ? ~tag & 3 : undefined);
export const openingTriangle = (tag) => (tag < 0 ? ~tag >>> 2 : tag);

export function needsHardware(data, front) {
  if (front?.stationFront || front?.awning) return true;
  for (let i = 0; i < data.length; i += openingStride)
    if (openingType(data[i]) === door) return true;
  return false;
}
