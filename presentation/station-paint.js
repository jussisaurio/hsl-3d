import { finish } from "../metro-way-meshes.js";

// The colours under the central station, read from photographs: cream floor tiles, white
// slats overhead, the ribs of beige concrete over the compass level, brown granite below
// its galleries, columns between beige and pink, dark cladding round the long escalators,
// brushed steel beside their steps, and the green light between the handrails of the short ones.
export const stationPaint = {
  [finish.floor]: [0.80, 0.765, 0.695], [finish.wall]: [0.73, 0.705, 0.65], [finish.ceiling]: [0.70, 0.70, 0.68], [finish.beam]: [0.50, 0.445, 0.365],
  [finish.column]: [0.60, 0.51, 0.435], [finish.guard]: [0.335, 0.235, 0.185], [finish.ribbed]: [0.19, 0.155, 0.125], [finish.vault]: [0.12, 0.125, 0.135],
  [finish.steel]: [0.66, 0.66, 0.645], [finish.glass]: [0.07, 0.62, 0.27],
};
// The stairs of the great hall have handrails and covers of brass.
export const stairPaint = { ...stationPaint, [finish.steel]: [0.50, 0.37, 0.17] };
// How much of the light each gives back, for the bake.
export const stationAlbedo = Object.fromEntries(Object.entries(stationPaint).map(([id, [r, g, b]]) => [id, 0.8 * (0.3 * r + 0.6 * g + 0.1 * b)]));
