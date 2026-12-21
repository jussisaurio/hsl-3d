import { pulseColors as colours } from "./presentation/transit-modes.js";
import { regionalMap } from "./domain/map-frame.js";
import { signals } from "./pulse-activity.js";
import { heat, timing, trace } from "./pulse-data.js";
// Label anchors extracted from the project's zoom-11 OSM tiles.
const labels = [
  ["HELSINKI", 254, 855],
  ["ESPOO", -15661, -3413],
  ["VANTAA", 5795, -13229],
  ["Pasila", -370, -2624],
  ["Töölö", -817, -527],
  ["Kallio", 746, -1076],
  ["Itäkeskus", 7816, -4064],
  ["Leppävaara", -6909, -5052],
  ["Lauttasaari", -3710, 1862],
  ["Tapiola", -7514, -259],
  ["Malmi", 3852, -8517],
  ["Katajanokka", 1629, 796],
  ["Herttoniemi", 4999, -2266],
  ["Matinkylä", -10785, 2138],
  ["Myyrmäki", -4802, -9690],
  ["Pitäjänmäki", -4194, -5486],
  ["Kalasatama", 2228, -1263],
  ["Suomenlinna", 2570, 3327],
  ["Käpylä", 853, -4729],
  ["Vuosaari", 11322, -3790],
];
export function background(
  ctx,
  image,
  view,
  small,
  rows = [],
  layout = new Map(),
) {
  const { width, height, span, scale, frame, screenX, screenY } = view;
  ctx.fillStyle = "#071a2c";
  ctx.fillRect(0, 0, width, height);
  if (image?.width)
    ctx.drawImage(
      image,
      regionalMap.u(frame.west) * image.width,
      regionalMap.v(frame.north) * image.height,
      (span / regionalMap.width) * image.width,
      (frame.height / regionalMap.height) * image.height,
      0,
      0,
      width,
      height,
    );
  ctx.fillStyle = "#03122244";
  ctx.fillRect(0, 0, width, height);
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = "#95d7ef14";
  ctx.beginPath();
  const unit = span > 30000 ? 5000 : span > 10000 ? 2000 : 1000;
  for (
    let east = Math.ceil(frame.west / unit) * unit;
    east <= frame.x(1);
    east += unit
  ) {
    ctx.moveTo(screenX(east), 0);
    ctx.lineTo(screenX(east), height);
  }
  for (
    let south = Math.ceil(frame.north / unit) * unit;
    south <= frame.z(1);
    south += unit
  ) {
    ctx.moveTo(0, screenY(south));
    ctx.lineTo(width, screenY(south));
  }
  ctx.stroke();
  const sz = small ? 17 : 13;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  const occupied = [];
  for (const [name, a, b] of labels) {
    const u = screenX(a),
      origin = screenY(b);
    ctx.font =
      (name === name.toUpperCase() ? "700 " : "500 ") + sz + "px Arial";
    const reach = ctx.measureText(name).width * 0.5 + 7;
    if (u < reach || u > width - reach || origin < 0 || origin > height)
      continue;
    if (!layout.has(name)) {
      const y = [0, 19, -19, 32, -32]
        .map((d) => origin + d)
        .find(
          (candidate) =>
            candidate >= 14 &&
            candidate <= height - 40 &&
            !occupied.some(
              ([p, q, r]) =>
                Math.abs(p - u) < reach + r &&
                Math.abs(q - candidate) < sz * 1.6,
            ) &&
            !rows.some(
              (dot) =>
                Math.abs(screenX(dot.x) - u) < reach &&
                Math.abs(screenY(dot.z) - candidate) < sz * 0.72,
            ),
        );
      layout.set(name, y);
    }
    const v = layout.get(name);
    if (v === undefined) continue;
    occupied.push([u, v, reach]);
    ctx.strokeStyle = "#081a2b";
    ctx.lineWidth = 4;
    ctx.strokeText(name, u, v);
    ctx.fillStyle = "#adc2d4";
    ctx.fillText(name, u, v);
  }
  ctx.strokeStyle = "#b6cedb";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(14, height - 26);
  ctx.lineTo(14, height - 19);
  ctx.lineTo(14 + unit * scale, height - 19);
  ctx.lineTo(14 + unit * scale, height - 26);
  ctx.stroke();
  ctx.fillStyle = "#e0f6ff";
  ctx.font = "bold " + sz + "px Arial";
  ctx.fillText(unit / 1000 + " km", 14 + (unit * scale) / 2, height - 37);
  ctx.fillText("N ↑", width - 35, height - 25);
}
export function tails(ctx, rows, view, state, history, delays, Path = Path2D) {
  const { x, z, width, height, scale } = view;
  const palette = delays ? heat : colours;
  const paths = {};
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.scale(scale, scale);
  ctx.translate(-x, -z);
  for (const v of rows) {
    const key = delays ? timing(v) : v.mode;
    trace(
      (paths[key] ??= new Path()),
      history(v.id, state.online),
      v,
      state.time,
    );
  }
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const key in paths) {
    ctx.strokeStyle = palette[key] + "33";
    ctx.lineWidth = 6 / scale;
    ctx.stroke(paths[key]);
    ctx.strokeStyle = palette[key] + "ac";
    ctx.lineWidth = 2.1 / scale;
    ctx.stroke(paths[key]);
  }
  ctx.restore();
}
export function markers(
  ctx,
  rows,
  view,
  chosen,
  delays,
  phase,
  small,
  activity,
  pair,
) {
  const { width, height, span, screenX, screenY } = view;
  const r = (small ? 1.26 : 1) * (span > 30000 ? 2.05 : 2.9);
  const palette = activity ? signals : delays ? heat : colours;
  ctx.clearRect(0, 0, width, height);
  if (pair) ctx.globalAlpha = 0.38;
  for (const key in palette) {
    ctx.beginPath();
    for (const v of activity ? activity.groups[key] : rows) {
      if (!activity && (delays ? timing(v) : v.mode) !== key) continue;
      const a = screenX(v.x),
        b = screenY(v.z);
      ctx.moveTo(a + r, b);
      ctx.arc(a, b, r, 0, Math.PI * 2);
    }
    ctx.lineWidth = r * 2.35;
    ctx.strokeStyle = palette[key] + "28";
    ctx.stroke();
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = "#031624";
    ctx.stroke();
    ctx.fillStyle = palette[key];
    ctx.fill();
  }
  if (activity) {
    for (const v of activity.groups.open) {
      if (v.opened === null) continue;
      const t = ((activity.animationTime ?? activity.time) - v.opened) / 4;
      if (t < 0 || t >= 1) continue;
      ctx.beginPath();
      ctx.arc(screenX(v.x), screenY(v.z), r + 3 + 16 * t, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,215,100," + (0.9 - 0.8 * t) + ")";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  if (pair) {
    ctx.globalAlpha = 1;
    ctx.save();
    const left = pair.a.v.x <= pair.b.v.x;
    const size = small ? 17 : 12;
    ctx.font = "bold " + (size + 3) + "px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const k of ["a", "b"]) {
      const v = pair[k].v;
      const u = screenX(v.x),
        t = screenY(v.z);
      const cx = Math.max(
        size + 2,
        Math.min(
          width - 2 - size,
          u + ((k === "a") === left ? -1 : 1) * size * 2.35,
        ),
      );
      const cy = Math.max(
        size + 2,
        Math.min(height - 2 - size, t + (k === "a" ? -1 : 1) * size * 1.65),
      );
      pair[k].labelX = cx;
      pair[k].labelY = cy;
      const ink = v === chosen ? "#fff" : "#78e6da";
      ctx.beginPath();
      ctx.moveTo(u, t);
      ctx.lineTo(cx, cy);
      ctx.lineWidth = 2;
      ctx.strokeStyle = ink;
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(u, t, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#082038";
      ctx.fillText(k.toUpperCase(), cx, cy + 1);
    }
    ctx.restore();
  }
  if (!chosen) return;
  const a = screenX(chosen.x),
    b = screenY(chosen.z);
  ctx.beginPath();
  ctx.arc(a, b, 10 + phase * 12, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(255,255,255," + (0.8 - phase * 0.75) + ")";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(a, b, 8, 0, Math.PI * 2);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#081a30";
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#fff";
  ctx.stroke();
}
