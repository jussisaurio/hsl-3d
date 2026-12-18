// Both riders leave at the same instant and must reach the same GTFS stop.
// Never combine opposite poles or silently walk between station platforms.
export function together(a, b) {
  const times = new Int16Array(a.length);
  for (let i = 0; i < a.length; i++)
    times[i] = a[i] < 0 || b[i] < 0 ? -1 : Math.max(a[i], b[i]);
  return times;
}
export function suggestions(times, a, b, limit) {
  let earliest = -1,
    balanced = -1;
  const wait = (i) => Math.abs(a[i] - b[i]);
  for (let i = 0; i < times.length; i++) {
    const t = times[i];
    if (t < 0 || t > limit) continue;
    if (
      earliest < 0 ||
      t < times[earliest] ||
      (t === times[earliest] && wait(i) < wait(earliest))
    )
      earliest = i;
  }
  if (earliest >= 0)
    for (let i = 0; i < times.length; i++) {
      const t = times[i];
      if (t < 0 || t > Math.min(limit, times[earliest] + 300)) continue;
      if (
        balanced < 0 ||
        wait(i) < wait(balanced) ||
        (wait(i) === wait(balanced) && t < times[balanced])
      )
        balanced = i;
    }
  return { earliest, balanced };
}
