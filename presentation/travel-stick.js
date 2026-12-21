// The pad reports a unit-disc direction. Simulation time and speed belong
// to the same travel controller used by the keyboard.
export function installStick(parent) {
  const doc = parent.ownerDocument;
  const host = doc.defaultView;
  const pad = doc.createElement("div");
  const knob = doc.createElement("span");
  pad.id = "walk-stick";
  pad.append(knob);
  let pointer,
    cx,
    cy,
    dx = 0,
    dy = 0;
  function reset() {
    const id = pointer;
    pointer = undefined;
    dx = dy = 0;
    knob.style.transform = "";
    if (id !== undefined && pad.hasPointerCapture(id))
      pad.releasePointerCapture(id);
  }
  function drag(e) {
    if (e.pointerId !== pointer) return;
    const a = e.clientX - cx,
      b = e.clientY - cy;
    const amount = 1 / Math.max(28, Math.hypot(a, b));
    dx = a * amount;
    dy = b * amount;
    knob.style.transform = "translate(" + 23 * dx + "px," + 23 * dy + "px)";
  }
  function press(e) {
    if (pointer !== undefined) return;
    const r = pad.getBoundingClientRect();
    cx = r.left + r.width / 2;
    cy = r.top + r.height / 2;
    pad.setPointerCapture(e.pointerId);
    pointer = e.pointerId;
    drag(e);
  }
  function release(e) {
    if (e.pointerId === pointer) reset();
  }
  parent.append(pad);
  pad.addEventListener("pointerdown", press);
  pad.addEventListener("pointermove", drag);
  const ends = ["lostpointercapture", "pointerup", "pointercancel"];
  for (const name of ends) pad.addEventListener(name, release);
  host.addEventListener("blur", reset);
  return {
    reset,
    get active() {
      return pointer !== undefined;
    },
    get right() {
      return dx;
    },
    get back() {
      return dy;
    },
    dispose() {
      reset();
      host.removeEventListener("blur", reset);
      pad.removeEventListener("pointerdown", press);
      pad.removeEventListener("pointermove", drag);
      for (const name of ends) pad.removeEventListener(name, release);
      pad.remove();
    },
  };
}
