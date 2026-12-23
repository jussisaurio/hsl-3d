// Mesh tags shared across families. The coach and train programs use
// separate namespaces for their own fittings, even where numbers coincide.
export const vehicleFinish = Object.freeze({
  window: 1,
  lamp: 2,
  rubber: 10,
  brakeLamp: 38,
  glazing: 13,
  matte: 15,
});
export const coachFinish = Object.freeze({
  frontDisplay: 12,
  wheel: 14,
  diffuser: 16,
  upholstery: 17,
  sideDisplay: 18,
  passenger: 19,
  badge: 20,
  fleetNumber: 21,
  hand: 26,
  spoke: 27,
  sleeve: 28,
  moulding: 29,
  floor: 30,
  grip: 31,
  pad: 32,
  // Fittings only drawn by the furnished cabin, see interior-finish.js.
  pole: 50,
  ceiling: 51,
  strap: 52,
  signal: 53,
  poster: 54,
  screen: 55,
  gloss: 56,
  key: 57,
  dash: 58,
  hide: 59,
  paper: 60,
});

// The bounds worker encloses the same vertices that rotate in the shader.
export const steeringParts = Object.freeze([
  coachFinish.hand,
  coachFinish.spoke,
  coachFinish.sleeve,
]);
