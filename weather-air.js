// Weather that has a place: a bank of fog with a top, and showers with an edge.
// fog-air.js draws them once either is there.
export const placed = {
  // Fog for each metre, its top in metres above the sea where it is highest, how
  // soft that is, and how far its billows rise and fall.
  fogBank: { value: new Float32Array([0, 34, 5, 9]) },
  // How far the wind has carried it.
  fogDrift: { value: new Float32Array(2) },
  // What the water mirrors from inside it: colour, and share of the sky it hides.
  bankTone: { value: new Float32Array(4) },
  // Two showers: middle in metres, radius, what falls hides for each metre.
  showerA: { value: new Float32Array(4) },
  showerB: { value: new Float32Array(4) },
  // How far a flake drifts for each metre it falls, and how high the cloud is.
  showerFall: { value: new Float32Array([0, 0, 1100]) },
  // Whether this screen has the passes that draw them. Without, fog is an even haze.
  drawn: false,
};
export const showery = () => placed.showerA.value[3] > 0 || placed.showerB.value[3] > 0;
export const foggy = () => placed.fogBank.value[0] > 0;

// Fog for each metre at a height above the sea.
export function fogAt(y) {
  const [density, top, soft] = placed.fogBank.value;
  return density / (1 + Math.exp(Math.min(40, (y - top) / soft)));
}
