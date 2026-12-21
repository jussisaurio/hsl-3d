const day = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Helsinki",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
export function visible(rows, view, now) {
  const today = day.format(now);
  const result = [];
  for (const item of rows) {
    if (
      item.window === "calendar"
        ? today < item.start || today > item.end
        : now < item.start || now >= item.end
    )
      continue;
    let anchor;
    for (const line of item.lines) {
      for (const p of line)
        if (view.contains(p[0], p[1])) {
          anchor = p;
          break;
        }
      if (anchor) break;
    }
    if (anchor) result.push({ ...item, anchor });
  }
  return result;
}

// Pick along the visible stroke. A reported feature may have several
// disconnected lines. Never bridge two sections or snap across a courtyard.
export function pickStreetNotice(rows, view, u, v, radius = 24) {
  let best = radius * radius,
    hit;
  for (const item of rows)
    for (const line of item.lines) {
      let previous = line[0];
      for (const point of line) {
        const x = view.screenX(previous[0]),
          y = view.screenY(previous[1]);
        const dx = view.screenX(point[0]) - x,
          dy = view.screenY(point[1]) - y;
        const length2 = dx * dx + dy * dy;
        const t = length2
          ? Math.max(0, Math.min(1, ((u - x) * dx + (v - y) * dy) / length2))
          : 0;
        const d = (x + dx * t - u) ** 2 + (y + dy * t - v) ** 2;
        if (d < best) {
          const anchor =
            t === 1
              ? point
              : t === 0
                ? previous
                : [
                    previous[0] + t * (point[0] - previous[0]),
                    previous[1] + t * (point[1] - previous[1]),
                  ];
          if (view.contains(...anchor)) {
            best = d;
            hit = { ...item, anchor };
          }
        }
        previous = point;
      }
    }
  return hit;
}
