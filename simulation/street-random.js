// Feed integer coordinates in the source precision of the lane.
export function laneSeed(coordinates) {
  let seed = 2166136261;
  for (const coordinate of coordinates)
    seed = Math.imul(seed ^ coordinate, 16777619);
  return seed >>> 0;
}

// Independent streams keep cosmetic variation out of spawn and right-of-way.
export function stream(seed) {
  let state = 1 + ((seed >>> 0) % 2147483646);
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}
