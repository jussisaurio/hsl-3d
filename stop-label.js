import { stopCard } from "./presentation/stop-card.js";
import { printedServices } from "./presentation/stop-guide.js";
import { paintPanel } from "./stop-led.js";
export function printedLines(routes) {
  return printedServices(routes).join(" ");
}
export function paintLabel(ctx, { mode, code, name, lines: routes }) {
  const { width, height, displayStart, headerEnd } = stopCard;
  routes = printedLines(routes);
  ctx.fillStyle = "#faf9ed";
  ctx.fillRect(0, 0, width, displayStart);
  ctx.fillStyle = mode === "tram" ? "#007d59" : "#007ac4";
  ctx.fillRect(0, 0, width, headerEnd);
  ctx.fillStyle = "white";
  ctx.font = "bold 14px Arial";
  ctx.fillText("HSL", 6, 16);
  ctx.fillText(code, 73, 16, 50);
  ctx.fillStyle = "#132b39";
  ctx.font = "bold 13px Arial";
  ctx.fillText(name, 5, 36, 117);
  ctx.font = "bold 18px Arial";
  ctx.fillText(routes, 5, 56, 117);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, displayStart, width, height - displayStart);
  const data = ctx.getImageData(0, 0, width, height).data;
  const words = stopCard.words(data);
  paintPanel(words, name, routes);
  return data;
}
