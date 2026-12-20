export const cabinRange = 105;
// A detail threshold is not a visibility threshold. Once a finer model
// is resident, give it extra room before dropping back to the cheaper one.
export function withinDetail(distance, enter, active, margin) {
  return distance < enter + (active ? margin : 0);
}

// Measure apparent size relative to the standard 45-degree lens. The
// target may be a few metres away while the street extends for kilometres.
export function fleetTier(range, previous, cabinAvailable, selected) {
  if (
    cabinAvailable &&
    withinDetail(range, selected ? cabinRange : 63, previous === 2, 14)
  )
    return 2;
  return withinDetail(range, 302, previous > 0, 60) ? 1 : 0;
}
