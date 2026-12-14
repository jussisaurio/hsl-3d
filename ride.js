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

export function offsetText(seconds) {
  if (!Number.isFinite(seconds)) return "No timing";
  if (seconds === 0) return "On time";
  const n = Math.abs(seconds);
  return (n < 60 ? n + "s" : Math.floor(n / 60) + "m " + n % 60 + "s") +
    (seconds < 0 ? " late" : " early");
}

// Use only actual HFP speed samples. Keep holes in sparse histories,
// and never reach into future replay rows or the previous line.
export function speedTrace(points, cursor, now) {
  const end = points[cursor];
  let path = "", last, peak = 0;
  for (let i = cursor; i >= 0; i--) {
    const p = points[i];
    if (p.time < now - 40 || p.line !== end.line || p.to !== end.to) break;
    if (p.time > now || !Number.isFinite(p.speed) || p.speed < 0) continue;
    const x = 120 - (now - p.time) * 3;
    const speed = p.speed * 3.6;
    peak = Math.max(peak, speed);
    path += (last === undefined || last - p.time > 5 ? "M" : "L") +
      x + " " + speed.toFixed(1) + "h-.1";
    last = p.time;
  }
  return { path, scale: Math.max(40, Math.ceil(peak / 20) * 20) };
}
