import { textType } from "./transit-modes.js";

export const stopFont = "600 12px " + textType;
function strokeRoute(ctx) {
  // A translucent casing keeps the route visible over busy aerial tiles
  // without filtering a full-screen shadow for every camera movement.
  const alpha = ctx.globalAlpha;
  ctx.globalAlpha = alpha * 0.2;
  ctx.lineWidth = 12;
  ctx.stroke();
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 4;
  ctx.stroke();
}
const projected = {};
export function trace(
  ctx,
  screen,
  path,
  color,
  dist,
  ribbon = false,
  width,
  height,
  mark,
) {
  if (!path) return;
  ctx.save();
  ctx.lineJoin = ctx.lineCap = "round";
  if (!ribbon) {
    let pen = false;
    ctx.beginPath();
    for (const point of path.line) {
      const s = screen(point[0], point[1], 1, projected);
      if (s.visible) ctx[pen ? "lineTo" : "moveTo"](s.x, s.y);
      pen = s.visible;
    }
    ctx.strokeStyle = "#04142baf";
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.strokeStyle = color;
    strokeRoute(ctx);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.fillStyle = "white";
  const labels = [];
  ctx.font = stopFont;
  const textStroke = 4;
  const labelOffset = 17;
  for (const stop of path.stops) {
    const [x, z, n] = stop;
    const s = screen(x, z, 1, projected);
    if (
      !s.visible ||
      s.x < -160 ||
      s.x > width + 160 ||
      s.y < -32 ||
      s.y > height + 32
    )
      continue;
    ctx.beginPath();
    ctx.arc(s.x, s.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const labelY = s.y + labelOffset;
    const radius =
      dist <= 800 ? ctx.measureText(n).width / 2 + textStroke / 2 : 0;
    const label =
      radius &&
      !labels.some(
        (p) =>
          Math.abs(p.x - s.x) < p.radius + radius + 8 &&
          Math.abs(p.y - labelY) < 25,
      );
    mark?.(s.x, s.y, stop, labelY, label ? radius : 0);
    if (!label) continue;
    labels.push({ x: s.x, y: labelY, radius });
    ctx.save();
    ctx.lineWidth = textStroke;
    ctx.strokeStyle = "#091322";
    ctx.strokeText(n, s.x, labelY);
    ctx.fillText(n, s.x, labelY);
    ctx.restore();
  }
  ctx.restore();
}
