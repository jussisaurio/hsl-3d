// Kerbside parking in metres. The bake lays rows of equal bays, and both the
// bake and its test measure these clearances from the middle of a car.
export const bay = Object.freeze({ pitch: 5.7, inset: 1.02 });
export const clearances = Object.freeze({
  crossing: 9, stop: 15, junction: 5, track: 3.3, route: 4.3, lane: 2.25,
});
// Rows are [x, z, angle, count] in decimetres and milliradians. A negative
// count means the cars face against the row.
export function* baysOf([x, z, angle, count]) {
  const dx = Math.cos(angle / 1000), dz = Math.sin(angle / 1000), facing = count < 0 ? -1 : 1;
  for (let i = 0; i < Math.abs(count); i++)
    yield { x: x / 10 + dx * bay.pitch * i, z: z / 10 + dz * bay.pitch * i, dx: dx * facing, dz: dz * facing };
}
