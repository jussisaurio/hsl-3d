import { onSuspension } from "./suspension.js";
import "./touch-stick.css";
const pad = document.createElement("div");
pad.id = "walk-stick";
pad.innerHTML = "<span></span>";
pad.hidden = true;
document.querySelector("#viewport").append(pad);
let pointer,
  cx,
  cy,
  dx = 0,
  dy = 0;
function releasePad() {
  pointer = undefined;
  dx = dy = 0;
  pad.firstChild.style.transform = "";
}
pad.onpointerdown = (e) => {
  if (pointer !== undefined) return;
  const r = pad.getBoundingClientRect();
  cx = r.left + r.width / 2;
  cy = r.top + r.height / 2;
  pointer = e.pointerId;
  pad.setPointerCapture(pointer);
  pad.onpointermove(e);
};
pad.onpointermove = (e) => {
  if (e.pointerId !== pointer) return;
  const a = e.clientX - cx,
    b = e.clientY - cy;
  const amount = 1 / Math.max(28, Math.hypot(a, b));
  dx = a * amount;
  dy = b * amount;
  pad.firstChild.style.transform =
    "translate(" + 23 * dx + "px," + 23 * dy + "px)";
};
pad.onlostpointercapture =
  pad.onpointerup =
  pad.onpointercancel =
    (e) => {
      if (e.pointerId === pointer) releasePad();
    };
window.addEventListener("blur", releasePad);
onSuspension(releasePad);
export const stick = {
  get active() {
    return pointer !== undefined;
  },
  show(enabled) {
    releasePad();
    pad.hidden = !enabled;
  },
  move(ms, step, walking, distance) {
    const fast = Math.hypot(dx, dy) > 0.94;
    const speed = walking
      ? fast
        ? 5
        : 1.9
      : Math.max(20, distance) * (fast ? 3 : 1);
    const scale = ms * 0.001 * speed;
    step(dx * scale, dy * scale);
  },
};
