import { zoomTarget } from "../application/camera-lens.js";
import {
  trackpadZoom,
  twoFingerMotion,
  wheelInput,
} from "../application/gestures.js";

// The canvas owns contacts until up, cancellation, capture loss or suspension.
// WebKit can also emit native gestures for the same two fingers.
export function installMapGestures(canvas, { mac, session, view, targets, actions }) {
  const doc = canvas.ownerDocument;
  const host = doc.defaultView;
  const listeners = [];
  const pointers = new Map();
  const magnify = trackpadZoom(actions.pinch);
  let classify = wheelInput(mac);
  let gesture = null,
    tapTarget,
    tapDistance = 0,
    owner = cameraOwner();
  function listen(target, name, handle, capture = false, passive = false) {
    const options = { capture, passive };
    target.addEventListener(name, handle, options);
    listeners.push(() => target.removeEventListener(name, handle, options));
  }
  function reset() {
    tapTarget = undefined;
    gesture = null;
    for (const id of pointers.keys())
      if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    pointers.clear();
    magnify.cancel();
    classify = wheelInput(mac);
    owner = cameraOwner();
  }
  function cameraOwner() {
    // Releasing Follow during a pan keeps the same orbit controls.
    return session.steering || session.chasing ? session.view : "map";
  }
  function sync() {
    if (owner !== cameraOwner()) reset();
  }
  function flush() {
    sync();
    magnify.flush();
  }
  function queueScale(logScale, x, y) {
    const target = zoomTarget(session, targets);
    magnify.push(logScale, x, y, target.value, target.limits);
  }
  for (const name of ["pointerdown", "keydown", "gesturestart"])
    listen(host, name, flush, true, true);
  listen(canvas, "wheel", (e) => {
    e.preventDefault();
    sync();
    if (gesture) return;
    const mode = classify(e, session.steering);
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? view.height : 1;
    const dx = e.deltaX * unit,
      dy = e.deltaY * unit;
    if (session.chasing) {
      if (e.ctrlKey || e.metaKey) actions.pinch(Math.exp(dy * 0.01), e.clientX, e.clientY);
      else actions.look(-dx * 0.004, -dy * 0.004);
      return;
    }
    if (mode === "pinch") return queueScale(dy * 0.01, e.clientX, e.clientY);
    magnify.flush();
    if (mode === "look" || (session.steering && mode === "orbit"))
      actions.turn(dx * 0.008, -dy * 0.003);
    else if (mode === "orbit") actions.orbit(dx * 0.004, -dy * 0.003);
    else if (mode === "pan") actions.drag(e.clientX, e.clientY, e.clientX - dx, e.clientY - dy);
    else actions.zoom(Math.exp(dy * 0.0018), e.clientX, e.clientY);
  });

  listen(
    host,
    "gesturestart",
    (e) => {
      if (e.target !== canvas && e.target !== doc && e.target !== doc.body)
        return;
      e.preventDefault();
      if (pointers.size >= 2) return;
      for (const p of pointers.values()) if (p.pointerType === "touch") return;
      gesture = {
        scale: 1,
        rotation: 0,
        x: e.clientX ?? view.left + view.width / 2,
        y: e.clientY ?? view.top + view.height / 2,
      };
    },
    true,
  );
  listen(
    host,
    "gesturechange",
    (e) => {
      sync();
      if (!gesture) return;
      e.preventDefault();
      const scale =
        Number.isFinite(e.scale) && e.scale > 0 ? e.scale : gesture.scale;
      const rotation = Number.isFinite(e.rotation)
        ? e.rotation
        : gesture.rotation;
      if (scale !== gesture.scale)
        queueScale(Math.log(gesture.scale / scale), gesture.x, gesture.y);
      if (rotation !== gesture.rotation)
        actions.pinch(
          1,
          gesture.x,
          gesture.y,
          ((rotation - gesture.rotation) * Math.PI) / 180,
        );
      gesture.scale = scale;
      gesture.rotation = rotation;
    },
    true,
  );
  listen(
    host,
    "gestureend",
    () => {
      gesture = null;
    },
    true,
    true,
  );
  listen(host, "gesturecancel", reset, true, true);
  listen(canvas, "contextmenu", (e) => e.preventDefault());
  // Avoid blocking Chromium's compositor on every touch when CSS already
  // disables native pan and overscroll. WebKit needs explicit cancellation.
  if (
    "GestureEvent" in host ||
    !host.CSS.supports("touch-action", "none") ||
    !host.CSS.supports("overscroll-behavior", "none")
  ) {
    listen(canvas, "touchmove", (e) => {
      if (e.cancelable) e.preventDefault();
    });
    listen(canvas, "touchstart", (e) => {
      if (e.touches.length > 1 && e.cancelable) e.preventDefault();
    });
  }

  listen(canvas, "pointerdown", (e) => {
    sync();
    if (canvas.title) canvas.title = "";
    if (e.pointerType === "touch") gesture = null;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, e);
    tapDistance = pointers.size === 1 ? 0 : Infinity;
    // A redraw can put an unrelated marker under the finger before up.
    tapTarget = pointers.size === 1 && !e.button ? actions.captureTap(e) : undefined;
    actions.start();
  });
  listen(canvas, "pointermove", (e) => {
    sync();
    const old = pointers.get(e.pointerId);
    if (!old) {
      if (e.pointerType !== "touch") actions.hover(e);
      return;
    }
    const dx = e.clientX - old.clientX,
      dy = e.clientY - old.clientY;
    tapDistance += Math.abs(dx) + Math.abs(dy);
    pointers.set(e.pointerId, e);
    if (pointers.size > 1) {
      if (pointers.size !== 2 || gesture) return;
      for (const other of pointers.values()) {
        if (other.pointerId === e.pointerId) continue;
        const motion = twoFingerMotion(old, other, e, other);
        if (motion)
          actions.pinch(
            motion.scale,
            motion.startX,
            motion.startY,
            motion.rotation,
            motion.endX,
            motion.endY,
          );
        break;
      }
    } else if (session.chasing) actions.look(dx * 0.005, dy * 0.005);
    else if (session.steering) actions.turn(-dx * 0.005, dy * 0.005);
    else if (e.pointerType !== "touch" && (e.buttons === 2 || e.shiftKey))
      actions.orbit(-dx * 0.006, dy * 0.005);
    else actions.drag(old.clientX, old.clientY, e.clientX, e.clientY);
  });
  listen(canvas, "pointerup", (e) => {
    sync();
    const last = pointers.get(e.pointerId);
    if (!last) return;
    pointers.delete(e.pointerId);
    tapDistance +=
      Math.abs(e.clientX - last.clientX) + Math.abs(e.clientY - last.clientY);
    const captured = tapTarget;
    tapTarget = undefined;
    if (tapDistance < 6 && !e.button) actions.tap(e, captured);
  });
  function cancel(e) {
    if (pointers.delete(e.pointerId)) {
      tapTarget = undefined;
      tapDistance = Infinity;
    }
  }
  listen(canvas, "lostpointercapture", cancel);
  listen(canvas, "pointercancel", cancel);
  return {
    reset,
    step(ms) {
      sync();
      magnify.step(ms);
    },
    get held() {
      return pointers.size > 0;
    },
    get active() {
      return pointers.size > 0 || gesture !== null || magnify.pending;
    },
    dispose() {
      for (const remove of listeners) remove();
      listeners.length = 0;
      reset();
    },
  };
}
