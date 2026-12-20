// Nominal metres in the car mesh, +Z forward. Variants stretch along
// the road tangent. The collision envelope covers the longest variant.
export const roadCar = Object.freeze({
  rear: -1.4,
  front: 1.39,
  hubHeight: 0.338,
  tyreRadius: 0.337,
  tyreWidth: 0.203,
  halfTrack: 0.835,
  widthScale: 0.98,
  halfEnvelope: 2.45,
  // Sample a symmetric terrain footprint independently of mesh stretch.
  supportLength: 2.8,
  supportWidth: 1.76,
});
export const axleStations = Object.freeze([roadCar.rear, roadCar.front]);
export const lengthScale = (shape) => 0.91 + 0.17 * shape;
