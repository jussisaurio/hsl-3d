// North-west, north-east and south-east corners of the municipal office
// mesh above the west platforms. Coordinates are local tile metres.
export const hallCorners = [
  [9.71, 172],
  [92.72, 167.45],
  [94.76, 204.78],
];
export const coveredWidth = 64;
export const soffit = 10.68;
export const officeTop = 25.86;
export const hallLamps = {
  firstX: -4.63,
  firstZ: 3.12,
  across: 8,
  along: 6.04,
  columns: 8,
  rows: 6,
  falloff: 0.082,
};
export const bufferBody = {
  shoe: { centre: 2.25, length: 4.14, width: 0.25 },
  beam: { centre: 0.524, length: 0.216, width: 2.3 },
};

// Origin at the north-east corner. Local +Z points into the terminus.
export function hallFrame([west, [x, z], south]) {
  const dx = x - west[0],
    dz = west[1] - z;
  const width = Math.hypot(dx, dz);
  const c = dx / width,
    s = dz / width;
  const depth = (south[0] - x) * s + (south[1] - z) * c;
  if (!(width > 0 && depth > 0)) throw Error("Invalid station hall survey");
  return { x, z, c, s, width, depth };
}
export const hall = hallFrame(hallCorners);
export function hallPosition(x, z, frame = hall) {
  const dx = x - frame.x,
    dz = z - frame.z;
  return { x: dx * frame.c - dz * frame.s, z: dx * frame.s + dz * frame.c };
}
