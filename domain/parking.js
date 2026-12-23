// Kerbside parking in metres. The bake lays rows of equal bays, and both the
// bake and its test measure these clearances from the middle of a car.
export const bay = Object.freeze({ pitch: 5.7, inset: 1.02 });
// Bicycle stands along the kerb in the place of one car. The slant leaves every
// bicycle 0.7 m of its own and keeps it inside the parking lane. The frame
// covers the bicycles themselves, whose wheels reach past their stands.
export const cycleStand = Object.freeze({ length: 1.75, bars: 0.56, jitter: 0.22 });
export const rack = Object.freeze({ stands: 4, pitch: 0.88, slant: 0.66 });
const reach = (long, wide) => ((cycleStand.length + cycleStand.jitter) * long + cycleStand.bars * wide) / 2;
export const rackFrame = Object.freeze({
  halfLength: ((rack.stands - 1) * rack.pitch) / 2 + reach(Math.sin(rack.slant), Math.cos(rack.slant)),
  halfDepth: reach(Math.cos(rack.slant), Math.sin(rack.slant)),
});
// Clear road between a rack and the bumper of the next car.
export const rackRoom = 0.6;
// A shared scooter at the kerb, square to the street.
export const scooterGroup = Object.freeze({ pitch: 0.62, halfLength: 0.62, halfDepth: 0.3 });
export const clearances = Object.freeze({
  crossing: 9, stop: 15, junction: 5, track: 3.3, route: 4.3, lane: 2.25,
});
// Rows are [x, z, angle, count] in decimetres and milliradians. A negative
// count means the cars face against the row. A fifth number marks a taxi rank.
export function* baysOf([x, z, angle, count]) {
  const dx = Math.cos(angle / 1000), dz = Math.sin(angle / 1000), facing = count < 0 ? -1 : 1;
  for (let i = 0; i < Math.abs(count); i++)
    yield { x: x / 10 + dx * bay.pitch * i, z: z / 10 + dz * bay.pitch * i, dx: dx * facing, dz: dz * facing };
}
