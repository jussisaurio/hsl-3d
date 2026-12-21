// Low-discrepancy sequence. Neighbours on the same path or bench arrive at
// different hours. No random draws or appearance changes on a density update.
export function attendance(index) {
  return ((index + 0.5) * 0.618033988749895) % 1;
}
