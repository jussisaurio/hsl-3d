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
  seatback: 61,
});

// The bounds worker encloses the same vertices that rotate in the shader.
export const steeringParts = Object.freeze([
  coachFinish.hand,
  coachFinish.spoke,
  coachFinish.sleeve,
]);

// What a rider wears or holds, in the whole part of V. The fraction runs along
// the garment and U runs around it. The first four are the outerwear sheet.
export const clothKind = Object.freeze({
  puffer: 0, shell: 1, fleece: 2, wool: 3, trousers: 4, knit: 5, bag: 6, phone: 7, book: 8, skin: 9, boot: 10, plastic: 11,
  // Added to outerwear where it covers an arm.
  sleeve: 12,
});
