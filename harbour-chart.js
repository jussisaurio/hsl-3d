import { east, south, span, chartFrame, reports, link } from "./ais-trail.js";
import { quayVisit } from "./quay-visit.js";
import { freshAIS } from "./ais-data.js";

const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  timeStyle: "medium",
});
const labels = [
  ["Helsinki", 180, 610],
  ["Katajanokka", 1640, 810],
  ["Suomenlinna", 2570, 3327],
  ["Kaivopuisto", 870, 1880],
];
const side = 640;
const knots = (speed) =>
  speed == null ? "Speed unknown" : ((speed * 3600) / 1852).toFixed(1) + " kn";
const name = (t) => t.meta?.name || "MMSI " + t.fix.mmsi;
export function harbourChart(root, tracks, find, ports, showQuay, prioritise) {
  root.innerHTML = `
 <select aria-label="AIS vessel"></select>
 <canvas width="640" height="640" aria-label="Reported ship positions north up. Select a ship here or in the vessel list."></canvas>
 <div class="chart-tools"><button class="chart-zoom">Zoom in</button><button class="chart-find">Find in 3D</button></div>
 <output></output>
 <input aria-label="AIS report time" type="range" min="0" step="1">
 <div class="quay-visit"></div>
 <small>Tap a ship. Gold shows up to 10 min of received positions. Drag the slider to inspect earlier reports in white. Hollow dots have no AIS model. Helsinki time · For observation only.</small>
 <small>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> via OpenFreeMap</small>`;
  const el = (q) => root.querySelector(q),
    canvas = el("canvas"),
    ctx = canvas.getContext("2d"),
    list = el("select"),
    range = el("input"),
    zoomButton = el(".chart-zoom"),
    locate = el(".chart-find"),
    label = el("output");
  const image = new Image();
  let id,
    selected,
    zoom = 1,
    when = null,
    points = [],
    targets = [],
    signature,
    contacts = [],
    auto = true,
    lastPriority;
  const visit = quayVisit(
    el(".quay-visit"),
    ports,
    () => update(Date.now() / 1000),
    showQuay,
    find,
  );
  const draw = () => {
    const berth = visit.update(selected, contacts);
    const quay = visit.focus(),
      focus = quay ? visit.model() : selected;
    const priority =
      focus && !focus.meta && (!auto || quay) ? focus.fix.mmsi : null;
    if (priority !== lastPriority) {
      prioritise(priority);
      lastPriority = priority;
    }
    const trail = quay ? [] : points;
    const p = points.find((q) => q.time === when) ?? points.at(-1);
    if (p?.time === points.at(-1)?.time) when = null;
    const { left, top, width } = chartFrame(quay ?? p, zoom),
      scale = side / width;
    const X = (x) => (x - left) * scale,
      Y = (z) => (z - top) * scale;
    ctx.fillStyle = "#081e31";
    ctx.fillRect(0, 0, side, side);
    if (image.naturalWidth) {
      const u = image.naturalWidth / span;
      ctx.drawImage(
        image,
        (left - east + span / 2) * u,
        (top - south + span / 2) * u,
        width * u,
        width * u,
        0,
        0,
        side,
        side,
      );
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#acdceb1c";
    const unit = zoom === 1 ? 1000 : 250;
    ctx.beginPath();
    for (let i = 0; i < side; i += unit * scale) {
      ctx.moveTo(i, 0);
      ctx.lineTo(i, side);
      ctx.moveTo(0, i);
      ctx.lineTo(side, i);
    }
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.font = "600 27px system-ui";
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#081e31";
    ctx.fillStyle = "#bed3df";
    for (const [text, x, z] of labels) {
      const a = X(x),
        b = Y(z);
      const half = ctx.measureText(text).width / 2 + 8;
      if (a < half || a > side - half || b < 64 || b > 550) continue;
      // Keep vessel symbols and their tracks legible at crowded quays.
      const offset = [0, -40, 40].find((dy) => {
        const baseline = b + dy;
        const overlaps = (x, z) =>
          Math.abs(X(x) - a) < half + 14 && Math.abs(Y(z) - baseline + 9) < 32;
        return (
          baseline >= 64 &&
          baseline <= 550 &&
          !contacts.some((t) => overlaps(t.gpsX, t.gpsZ)) &&
          !(berth && overlaps(berth.x, berth.z)) &&
          !trail.some((q) => overlaps(q.x, q.z))
        );
      });
      if (offset === undefined) continue;
      ctx.strokeText(text, a, b + offset);
      ctx.fillText(text, a, b + offset);
    }
    ctx.fillStyle = "#e9f7fe";
    ctx.fillText("N ↑", 44, 42);
    ctx.fillRect(20, 610, unit * scale, 4);
    ctx.fillText(
      unit === 1000 ? "1 km" : "250 m",
      20 + (unit * scale) / 2,
      600,
    );
    const dot = (x, y, r, fill, stroke, w) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.lineWidth = w;
        ctx.strokeStyle = stroke;
        ctx.stroke();
      }
    };
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i < trail.length; i++) {
      const q = trail[i];
      if (i && link(trail[i - 1], q)) ctx.lineTo(X(q.x), Y(q.z));
      else ctx.moveTo(X(q.x), Y(q.z));
    }
    ctx.strokeStyle = "#ffcf66";
    ctx.lineWidth = 4;
    ctx.stroke();
    for (const q of trail) dot(X(q.x), Y(q.z), 4, "#ffcf66");
    if (berth) {
      const x = X(berth.x),
        y = Y(berth.z);
      if (x >= 0 && y >= 0 && x <= side && y <= side) {
        // Keep the label clear of antennas at the berth and adjacent quays.
        let tx = Math.max(52, Math.min(side - 52, x)),
          ty = y < 85 ? y + 55 : y - 48;
        for (const [dx, dy] of [
          [0, -48],
          [0, 55],
          [78, 0],
          [-78, 0],
          [78, -55],
          [-78, 55],
        ]) {
          const a = x + dx,
            b = y + dy;
          if (a < 48 || a > side - 48 || b < 25 || b > side - 25) continue;
          if (
            contacts.some(
              (t) =>
                Math.abs(X(t.gpsX) - a) < 59 && Math.abs(Y(t.gpsZ) - b) < 37,
            )
          )
            continue;
          tx = a;
          ty = b;
          break;
        }
        ctx.strokeStyle = "#ffadc5";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        ctx.strokeRect(x - 16, y - 16, 32, 32);
        ctx.fillStyle = "#ffadc5";
        ctx.fillRect(tx - 41, ty - 19, 82, 38);
        ctx.fillStyle = "#291626";
        ctx.fillText(berth.code, tx, ty + 9);
      }
    }
    targets = [];
    for (const t of contacts) {
      const x = X(t.gpsX),
        y = Y(t.gpsZ),
        f = t.fix;
      if (x < 0 || y < 0 || x > side || y > side) continue;
      targets.push({ x, y, t });
      const colour = t === focus ? "#ffcf66" : "#73e7e0";
      if (f.course !== null && f.speed > 0.6) {
        const a = (f.course * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.sin(a) * 26, y - Math.cos(a) * 26);
        ctx.strokeStyle = colour;
        ctx.lineWidth = 4;
        ctx.stroke();
      }
      dot(x, y, 10, "#031522");
      dot(x, y, 7, t.visible ? colour : null, colour, 3);
    }
    if (focus) dot(X(focus.gpsX), Y(focus.gpsZ), 15, null, "#ffcf66", 3);
    list.hidden = locate.hidden = !!quay;
    if (quay) {
      range.hidden = true;
      label.textContent = "Berth " + quay.code + " · Approximate location";
      return;
    }
    if (p && when !== null) dot(X(p.x), Y(p.z), 13, null, "white", 4);
    locate.disabled = !selected?.visible;
    locate.textContent = selected?.visible ? "Find in 3D" : "No AIS model";
    range.hidden = points.length < 2;
    range.max = String(Math.max(0, points.length - 1));
    range.value = String(points.indexOf(p));
    const stamp = p ? time.format(p.time * 1000) + " · " + knots(p.speed) : "";
    label.textContent = p
      ? stamp +
        " · " +
        (when === null
          ? Math.max(0, Math.floor(Date.now() / 1000 - p.time)) + " s ago"
          : 1 + points.indexOf(p) + " / " + points.length)
      : "Waiting for AIS reports…";
    range.setAttribute("aria-valuetext", stamp);
  };
  function update(now, preferred) {
    if (preferred != null) {
      visit.reset();
      auto = false;
    }
    contacts = [...tracks.values()]
      .filter((t) => t.fix && freshAIS(t.fix, now))
      .sort((a, b) => a.fix.mmsi - b.fix.mmsi);
    const key = contacts.map((t) => t.fix.mmsi + name(t)).join("|");
    if (key !== signature) {
      signature = key;
      list.replaceChildren(
        ...contacts.map((t) => new Option(name(t), String(t.fix.mmsi))),
      );
    }
    list.disabled = !contacts.length;
    selected =
      contacts.find((t) => t.fix.mmsi === (preferred ?? id)) ?? contacts[0];
    if (auto && !visit.focus() && when === null && !selected?.visible)
      selected = contacts.find((t) => t.visible) ?? selected;
    if (selected?.visible) auto = false;
    if (selected?.fix.mmsi !== id) when = null;
    id = selected?.fix.mmsi;
    if (list.value !== String(id ?? "")) list.value = String(id ?? "");
    points = selected ? reports(selected, now) : [];
    if (when !== null && !points.some((q) => q.time === when)) when = null;
    draw();
  }
  list.onchange = () => update(Date.now() / 1000, +list.value);
  canvas.onclick = (e) => {
    const rect = canvas.getBoundingClientRect();
    let best,
      nearest = (22 * side) / rect.width;
    for (const { x, y, t } of targets) {
      const d = Math.hypot(
        ((e.clientX - rect.left) * side) / rect.width - x,
        ((e.clientY - rect.top) * side) / rect.height - y,
      );
      if (d < nearest) {
        nearest = d;
        best = t;
      }
    }
    if (best) update(Date.now() / 1000, best.fix.mmsi);
  };
  range.oninput = () => {
    when = points[range.valueAsNumber]?.time ?? null;
    draw();
  };
  locate.onclick = () => {
    if (selected?.visible) find(selected);
  };
  zoomButton.onclick = () => {
    zoom = zoom === 1 ? 4 : 1;
    zoomButton.textContent = zoom === 1 ? "Zoom in" : "Full chart";
    draw();
  };
  image.onload = draw;
  image.src = new URL("./harbour-map.webp", import.meta.url).href;
  return {
    update,
    dispose() {
      image.onload = null;
    },
  };
}
