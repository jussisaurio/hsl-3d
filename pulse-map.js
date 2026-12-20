import { regionalMap } from "./domain/map-frame.js";
import { signals } from "./pulse-activity.js";
import { width, height, colours, heat, timing, trace } from "./pulse-data.js";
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
  const [x, z, span] = view,
    scale = width / span;
  ctx.fillStyle = "#071a2c";
  ctx.fillRect(0, 0, width, height);
  if (image?.width)
    ctx.drawImage(
      image,
      regionalMap.u(x - span / 2) * image.width,
      regionalMap.v(z - height / (2 * scale)) * image.height,
      span / regionalMap.width * image.width,
      height / scale / regionalMap.height * image.height,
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
  for (let i = -7; i <= 7; i++) {
    const u = (i * unit - x) * scale + width / 2,
      v = (i * unit - z) * scale + height / 2;
    ctx.moveTo(u, 0);
    ctx.lineTo(u, height);
    ctx.moveTo(0, v);
    ctx.lineTo(width, v);
  }
  ctx.stroke();
  const sz = small ? 17 : 13;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  const occupied = [];
  for (const [name, a, b] of labels) {
    const u = (a - x) * scale + width / 2,
      origin = (b - z) * scale + height / 2;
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
                Math.abs((dot.x - x) * scale + width / 2 - u) < reach &&
                Math.abs((dot.z - z) * scale + height / 2 - candidate) < sz * 0.72,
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
  ctx.moveTo(14, 374);
  ctx.lineTo(14, 381);
  ctx.lineTo(14 + unit * scale, 381);
  ctx.lineTo(14 + unit * scale, 374);
  ctx.stroke();
  ctx.fillStyle = "#e0f6ff";
  ctx.font = "bold " + sz + "px Arial";
  ctx.fillText(unit / 1000 + " km", 14 + (unit * scale) / 2, 363);
  ctx.fillText("N ↑", 565, 375);
}
export function tails(ctx, rows, view, state, history, delays, Path = Path2D) {
  const [x, z, span] = view,
    scale = width / span;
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
  const [x, z, span] = view,
    scale = width / span;
  const r = (small ? 1.26 : 1) * (span > 30000 ? 2.05 : 2.9);
  const palette = activity ? signals : delays ? heat : colours;
  ctx.clearRect(0, 0, width, height);
  if (pair) ctx.globalAlpha = 0.38;
  for (const key in palette) {
    ctx.beginPath();
    for (const v of activity ? activity.groups[key] : rows) {
      if (!activity && (delays ? timing(v) : v.mode) !== key) continue;
      const a = (v.x - x) * scale + width / 2,
        b = (v.z - z) * scale + height / 2;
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
      ctx.arc(
        (v.x - x) * scale + width / 2,
        (v.z - z) * scale + height / 2,
        r + 3 + 16 * t,
        0,
        Math.PI * 2,
      );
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
      const u = (v.x - x) * scale + width / 2,
        t = (v.z - z) * scale + height / 2;
      const cx = Math.max(
        size + 2,
        Math.min(598 - size, u + ((k === "a") === left ? -1 : 1) * size * 2.35),
      );
      const cy = Math.max(
        size + 2,
        Math.min(398 - size, t + (k === "a" ? -1 : 1) * size * 1.65),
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
  const a = (chosen.x - x) * scale + width / 2,
    b = (chosen.z - z) * scale + height / 2;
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
