import { stopReference } from "./domain/stop-reference.js";
import { serviceLabel } from "./platform-search.js";
// Only the nearest 48 poles can receive markers. Bound the scratch space
// even at regional zoom and reuse it across pans.
export function nearestPoles() {
  const best = [];
  return function update(index, x, z) {
    let count = 0;
    for (const s of index) {
      const d = (s.x - x) ** 2 + (s.z - z) ** 2;
      if (count === 48 && d >= best[47].d) continue;
      const slot = count < 48 ? count++ : 47;
      const item = best[slot] ?? {};
      let at = slot;
      while (at && d < best[at - 1].d) {
        best[at] = best[at - 1];
        at--;
      }
      item.d = d;
      item.s = s;
      best[at] = item;
    }
    best.length = count;
    return best;
  };
}

// Keep a full touch target clear around each badge. Try a second row
// for the other side of a narrow street before dropping a label.
export function badgeY(pins, x, y, w, h) {
  const right = w - (h <= 640 ? 115 : 80);
  if (x < 40 || x > w - 40 || y < 0 || y > h) return;
  for (let offset = 31; offset >= -31; offset -= 62) {
    const top = y - offset;
    if (top < (w <= 650 ? 94 : 112) || top > h - 130) continue;
    if (Math.abs(x - w / 2) < 40 && Math.abs(top - h / 2) < 23) continue;
    if (x > right - 36 && Math.abs(top - h / 2) < 240) continue;
    if (x < 348 && top > h - (h <= 520 ? 235 : 320)) continue;
    let blocked = false;
    for (const p of pins)
      if (
        (Math.abs(p.x - x) < 78 && Math.abs(p.y - top) < 46) ||
        (Math.abs(p.x - x) < 40 &&
          (Math.abs(p.y - y) < 20 || Math.abs(p.anchor - top) < 20))
      ) {
        blocked = true;
        break;
      }
    if (!blocked) return top;
  }
}

export function poleMap({ index, colors, goToPlace, open, clear, x, z, w, h }) {
  const nearest = nearestPoles();
  let candidates = nearest(index, x, z);
  const reach = Math.sqrt(candidates[2]?.d ?? 0);
  // At a 45° vertical field of view, usable width shrinks dramatically on
  // a portrait phone. Allow for the controls on the right and list below.
  const scale = Math.max(4, (4.9 * h) / w);
  goToPlace(
    x,
    z,
    Math.min(2750, Math.max(100, reach) * scale),
    undefined,
    1.31,
  );

  const card = document.createElement("section");
  card.className = "glass";
  card.id = "nearby-poles";
  card.setAttribute("aria-label", "Stops near map centre");
  const heading = document.createElement("strong");
  heading.textContent = "Stops near map centre";
  const close = document.createElement("button");
  close.textContent = "×";
  close.setAttribute("aria-label", "Close nearby stops");
  close.onclick = clear;
  card.append(close, heading);
  const rows = candidates.slice(0, 3).map(() => {
    const row = document.createElement("button");
    const code = document.createElement("b"),
      name = document.createElement("span"),
      routes = document.createElement("small"),
      distance = document.createElement("small");
    row.append(code, name, distance);
    card.append(row);
    return { row, code, name, routes, distance };
  });
  document.querySelector("#viewport").append(card);
  function refresh() {
    for (let i = 0; i < rows.length; i++) {
      const { s, d } = candidates[i];
      const { row, code, name, routes, distance } = rows[i];
      const ref = stopReference(s);
      if (row.dataset.stop !== ref) {
        row.dataset.stop = ref;
        row.title = serviceLabel(s);
        row.onclick = () => open(s);
        code.style.color = colors[s.mode];
        code.textContent = s.code;
        name.textContent = s.name;
        routes.textContent = row.title;
        name.append(routes);
      }
      const metres = Math.sqrt(d);
      const text =
        metres < 1000
          ? Math.round(metres) + " m"
          : (metres / 1000).toFixed(1) + " km";
      if (distance.textContent !== text) distance.textContent = text;
    }
  }
  refresh();
  let cx = x,
    cz = z;
  const pos = {};
  function draw(ctx, screen, stopLift, w, h, x, z, targets) {
    const pins = targets.poles;
    if ((cx - x) ** 2 + (cz - z) ** 2 > 4) {
      candidates = nearest(index, x, z);
      cx = x;
      cz = z;
      refresh();
    }
    ctx.save();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 5, 0, Math.PI * 2);
    ctx.strokeStyle = "#091728";
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.fill();

    ctx.font = "bold 12px Arial";
    for (const { s } of candidates) {
      screen(s.x, s.z, 3 + stopLift(s.x, s.z), pos);
      if (!pos.visible) continue;
      const px = Math.round(pos.x),
        py = Math.round(pos.y);
      const y = badgeY(pins, px, py, w, h);
      if (y === undefined) continue;
      targets.pole(px, y, py, s);
      ctx.fillStyle = colors[s.mode];
      ctx.fillRect(px - 1, y, 2, py - y);
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const p of pins) {
      ctx.beginPath();
      ctx.roundRect(p.x - 33, p.y - 14, 66, 28, 8);
      ctx.fillStyle = "#091728";
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = colors[p.pole.mode];
      ctx.stroke();
      ctx.fillStyle = "white";
      ctx.fillText(p.pole.code, p.x, p.y);
    }
    ctx.restore();
  }
  return { draw, card };
}
