import { matchRoute } from "./route-match.js";
import { routeData } from "./route-data.js";
import { project } from "./world.js";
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
export function trace(ctx, screen, path, color, dist, ribbon = false) {
  if (!path) return;
  ctx.save();
  ctx.lineJoin = ctx.lineCap = "round";
  if (!ribbon) {
    let pen = false;
    ctx.beginPath();
    for (let [x, z] of path.line) {
      const s = screen(x, z, 1);
      if (s.visible) ctx[pen ? "lineTo" : "moveTo"](s.x, s.y);
      pen = s.visible;
    }
    ctx.strokeStyle = "#04142baf";
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.5;
    ctx.shadowColor = color;
    ctx.shadowBlur = 9;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.fillStyle = "white";
  const labels = [];
  for (let [x, z, n] of path.stops) {
    let s = screen(x, z, 1);
    if (!s.visible) continue;
    ctx.beginPath();
    ctx.arc(s.x, s.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (
      dist > 800 ||
      labels.some((p) => Math.abs(p.x - s.x) < 138 && Math.abs(p.y - s.y) < 25)
    )
      continue;
    labels.push(s);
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
