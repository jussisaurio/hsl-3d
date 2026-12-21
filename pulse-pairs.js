import { streetMode } from "./domain/transit-modes.js";
// Measure separation only at common HFP seconds. A vehicle's map pose
// may have been interpolated or snapped to a rail and can change in place.
function recent(v, history, now) {
  const points = history(v.id, true)?.points;
  if (!points) return;
  let i = points.length - 1;
  while (i >= 0 && points[i].time > now) i--;
  if (
    i < 0 ||
    now - points[i].time >= 4 ||
    points[i].line !== v.line ||
    points[i].to !== v.to
  )
    return;
  return { v, points, i };
}
function common(a, b, from, series) {
  let i = a.i,
    j = b.i;
  while (i >= 0 && j >= 0) {
    const p = a.points[i],
      q = b.points[j];
    if (
      p.time < from ||
      q.time < from ||
      p.line !== a.v.line ||
      q.line !== b.v.line ||
      p.to !== a.v.to ||
      q.to !== b.v.to
    )
      break;
    if (p.time > q.time) {
      i--;
      continue;
    }
    if (q.time > p.time) {
      j--;
      continue;
    }
    const metres = Math.hypot(p.x - q.x, p.z - q.z);
    if (!Number.isFinite(metres)) break;
    if (!series)
      return {
        time: p.time,
        metres,
        stop: p.nextStop && q.nextStop ? p.nextStop === q.nextStop : null,
      };
    series.push({ time: p.time, metres });
    i--;
    j--;
  }
}
export function closePairs(rows, history, now, pinned) {
  const groups = new Map(),
    pairs = [];
  for (const v of rows) {
    if (!streetMode(v.mode) || !v.to?.trim() || !v.line) continue;
    const key = JSON.stringify([v.mode, v.line, v.to]);
    if (!groups.has(key)) groups.set(key, []);
    const member = recent(v, history, now);
    if (member) groups.get(key).push(member);
  }
  for (const [key, group] of groups) {
    for (let i = 0; i < group.length; i++)
      for (let j = i + 1; j < group.length; j++) {
        const a = group[i],
          b = group[j];
        if (a.v.id === b.v.id) continue;
        const fix = common(a, b, Math.floor(now) - 3);
        if (!fix) continue;
        const id = JSON.stringify([key, a.v.id, b.v.id]);
        if (fix.metres <= 750 || id === pinned)
          pairs.push({ a, b, id, ...fix });
      }
  }
  return pairs.sort((a, b) => a.metres - b.metres);
}
export function distances(pair) {
  const series = [];
  common(pair.a, pair.b, pair.time - 36, series);
  return series.reverse();
}
export function drawGap(canvas, pair) {
  const series = distances(pair);
  const c = canvas.getContext("2d");
  const w = canvas.width,
    h = canvas.height;
  c.clearRect(0, 0, w, h);
  const max = Math.max(100, ...series.map((p) => p.metres));
  c.strokeStyle = "#315168";
  c.lineWidth = 1;
  c.beginPath();
  for (let i = 0; i <= 6; i++) {
    const x = 6 + ((w - 12) * i) / 6;
    c.moveTo(x, 4);
    c.lineTo(x, h - 4);
  }
  c.stroke();
  c.strokeStyle = c.fillStyle = "#78e6da";
  c.lineWidth = 3;
  c.beginPath();
  let prev;
  for (const point of series) {
    const x = w - 6 - ((pair.time - point.time) * (w - 12)) / 36;
    const y = h - 6 - ((h - 12) * point.metres) / max;
    if (prev && point.time - prev.time <= 2) c.lineTo(x, y);
    else c.moveTo(x, y);
    c.fillRect(x - 2, y - 2, 4, 4);
    prev = point;
  }
  c.stroke();
  const then = series.find((p) => p.time === pair.time - 15);
  if (!then) return "Distance · last 36 s";
  const delta = Math.round(pair.metres - then.metres);
  return delta === 0
    ? "Same as 15 s ago"
    : Math.abs(delta) + (delta < 0 ? " m closer" : " m farther") + " in 15 s";
}
