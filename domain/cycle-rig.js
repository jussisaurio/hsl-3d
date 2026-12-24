// Where a city bicycle and a kick scooter hold their rider, in metres with +Z
// forward and the ground at zero. The models, the solver of the legs and the
// figure shader all measure from here.
export const bike = Object.freeze({
  wheel: 0.335, axle: 0.53, hub: 0.355, crank: [0.3, -0.06], step: 0.105, steering: 0.33,
});
// Height and place of the hip, how far the back leans, and the grip of a hand.
export const seats = Object.freeze({
  bicycle: { hip: [1.02, -0.2], lean: 0.36, grip: [0.262, 1.062, 0.15] },
  scooter: { hip: [undefined, -0.1], lean: 0.08, grip: [0.205, 1.115, 0.255], deck: 0.182, feet: [-0.16, 0.1] },
});
