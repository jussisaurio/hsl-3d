import { plates, signType } from "./transit-modes.js";

// Stops are paper signs with a coloured foot. Vehicles are solid colour,
// so the two never read as the same thing on a busy corner.
export function stopSign(ctx, x, y, code, mode) {
  ctx.fillStyle = plates[mode];
  ctx.beginPath();
  ctx.roundRect(x - 29, y - 11, 58, 24, 6);
  ctx.fill();
  ctx.fillStyle = "#fdfefe";
  ctx.beginPath();
  ctx.roundRect(x - 29, y - 13, 58, 22, 6);
  ctx.fill();
  ctx.fillStyle = "#0c121b";
  ctx.font = "bold 14px " + signType;
  ctx.fillText(code, x, y - 1);
}
