// The older metros run as two units, one behind the other, and each of them
// reports by itself, some fifty metres apart or less. That is one train.
const joins = 110, parts = 220, settles = 1.5;

// Finds the other half of each train among { v, track, s }, and `at`, the middle
// of the two. Its way there is smooth when one of them comes late or falls
// silent. One of the two is `drawn`: the one with the seat, or always the same.
export function coupleMetros(spots, seat, time) {
  for (const one of spots) {
    const { twin } = one;
    if (twin && !(spots.includes(twin) && belongs(one, twin, parts))) one.twin = undefined;
  }
  for (let i = 0; i < spots.length; i++) for (let k = i + 1; k < spots.length && !spots[i].twin; k++)
    if (!spots[k].twin && belongs(spots[i], spots[k], joins)) {
      spots[i].twin = spots[k];
      spots[k].twin = spots[i];
    }
  const share = -Math.expm1(-time / settles);
  for (const one of spots) {
    const { v, twin } = one, aim = twin ? (twin.s - one.s) / 2 : 0;
    one.shift = one.shift === undefined ? aim : one.shift + (aim - one.shift) * share;
    one.at = one.s + one.shift;
    one.drawn = !twin || v === seat || twin.v !== seat && v.id < twin.v.id;
  }
}
const belongs = (a, b, most) => a.track === b.track && a.v.line === b.v.line && a.v.to === b.v.to && Math.abs(a.s - b.s) < most;
