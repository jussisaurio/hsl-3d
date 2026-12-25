// The older metros run as two units, one behind the other, and each of them
// reports by itself, some fifty metres apart or less. That is one train.
const joins = 110, parts = 220, settles = 150;

// Finds the other half of each train among { v, track, s }, and `at`, the middle
// of the two. Reports come at different times, so that place is corrected little
// by little while the train runs, and never while it stands at a platform. Who
// loses the other half keeps the distance: they are still coupled. One of the
// two is `drawn`: the one with the seat, or always the same.
export function coupleMetros(spots, seat) {
  for (const one of spots) {
    const { twin } = one;
    if (twin && !(spots.includes(twin) && belongs(one, twin, parts))) one.twin = twin.twin = undefined;
  }
  for (let i = 0; i < spots.length; i++) for (let k = i + 1; k < spots.length && !spots[i].twin; k++)
    if (!spots[k].twin && belongs(spots[i], spots[k], joins)) {
      spots[i].twin = spots[k];
      spots[k].twin = spots[i];
    }
  for (const one of spots) {
    const { v, twin, s, was, on } = one, ran = Math.abs(s - was);
    // New here, or after a jump in time, it may stand in the right place at once.
    const fresh = on !== one.track || !(ran < parts), aim = twin ? (twin.s - s) / 2 : fresh ? 0 : one.shift;
    one.shift = fresh ? aim : one.shift + (aim - one.shift) * -Math.expm1(-ran / settles);
    one.was = s;
    one.on = one.track;
    one.at = s + one.shift;
    one.drawn = !twin || v === seat || twin.v !== seat && v.id < twin.v.id;
  }
}
const belongs = (a, b, most) => a.track === b.track && a.v.line === b.v.line && a.v.to === b.v.to && Math.abs(a.s - b.s) < most;
