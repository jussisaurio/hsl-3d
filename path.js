import { matchRoute } from "./route-match.js";
import { routeData } from "./route-data.js";
import { project } from "./domain/grid.js";
const routes = new Map();
export function route(v) {
  if (!v) return;
  const key = v.mode + v.line;
  if (!/^[a-z0-9]+$/i.test(key)) return;
  if (!routes.has(key)) {
    routes.set(key, null);
    routeData(key, project)
      .then((data) => routes.set(key, data))
      .catch(() => routes.set(key, []));
  }
  const patterns = routes.get(key);
  if (!patterns?.length) return;
  return matchRoute(v, key, patterns);
}
function strokeRoute(ctx) {
  // A translucent casing keeps the route visible over busy aerial tiles
  // without filtering a full-screen shadow for every camera movement.
  const alpha = ctx.globalAlpha;
  ctx.globalAlpha = alpha * 0.16;
  ctx.lineWidth = 11;
  ctx.stroke();
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 3.5;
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
    const label =
      dist <= 800 &&
      !labels.some(
        (p) => Math.abs(p.x - s.x) < 138 && Math.abs(p.y - s.y) < 25,
      );
    mark?.(s.x, s.y, stop, label);
    if (!label) continue;
    labels.push({ x: s.x, y: s.y });
    ctx.save();
    ctx.font = "600 12px Arial";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#091322";
    ctx.strokeText(n, s.x, s.y + 17);
    ctx.fillText(n, s.x, s.y + 17);
    ctx.restore();
  }
  ctx.restore();
}
