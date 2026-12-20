// Pick a mode first so buses don't drown out rarer services. Prefer
// streets with surveyed detail and never board an old or parked report.
export function pickRide(vehicles, time, current, random = Math.random) {
  const groups = new Map();
  for (const v of vehicles) {
    if (v.id === current?.id || v.mode === "metro" || !(v.speed > 1.5) ||
        !(time - v.time >= 0 && time - v.time <= 9)) continue;
    const d = Math.hypot(v.x, v.z);
    if (d > 5500) continue;
    let group = groups.get(v.mode);
    if (!group) groups.set(v.mode, group = []);
    if (d < 2150 && group.length && !group.central) group.length = 0;
    if (d < 2150) group.central = true;
    if (group.central && d >= 2150) continue;
    group.push(v);
  }
  if (groups.size > 1) groups.delete(current?.mode);
  if (!groups.size) return;
  const choose = list => list[Math.floor(random() * list.length)];
  return choose(choose([...groups.values()]));
}
