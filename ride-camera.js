import { postcardRequest, postcardState } from "./application/ride-view.js";
import "./ride-camera.css";

export function rideCamera(state) {
  const info = document.querySelector("#info");
  const fold = document.createElement("button"),
    photo = document.createElement("button");
  fold.id = "ride-fold";
  photo.id = "ride-photo";
  photo.title = "Take a postcard · P";
  photo.setAttribute("aria-label", "Take a postcard");
  photo.setAttribute("aria-keyshortcuts", "P");
  fold.setAttribute("aria-keyshortcuts", "H");
  fold.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg><span>Controls</span>';
  photo.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7h4l2-3h6l2 3h4q1 0 1 1v11q0 1-1 1H3q-1 0-1-1V8q0-1 1-1Z"/><circle cx="12" cy="13" r="4"/></svg>';
  document.querySelector("#punch").before(photo, fold);
  function compact(on) {
    info.classList.toggle("ride-mini", on);
    fold.title =
      (on ? "Show ride controls" : "Collapse ride controls") + " · H";
    fold.setAttribute(
      "aria-label",
      on ? "Show ride controls" : "Collapse ride controls",
    );
    fold.setAttribute("aria-expanded", String(!on));
    if (on) document.querySelector("#ride-stops").open = false;
  }
  compact(false);
  fold.onclick = () => compact(!info.classList.contains("ride-mini"));
  let busy = false;
  const controller = {
    control(action) {
      if (info.hidden) return false;
      const button = { fold, photo }[action];
      if (!button || button.disabled) return false;
      button.click();
      return true;
    },
    reset() {
      cancelAnimationFrame(shutter);
      if (info.classList.contains("ride-mini")) compact(false);
    },
    capture(source, { v, time, online }, ticket) {
      busy = true;
      photo.disabled = true;
      // WebGL discards the buffer after presentation. Copy this one frame
      // before returning to the browser. No readback on ordinary frames.
      const copy = document.createElement("canvas");
      try {
        const scale = Math.min(1, 2400 / Math.max(source.width, source.height));
        copy.width = Math.round(source.width * scale);
        copy.height = Math.round(source.height * scale);
        copy
          .getContext("2d", { alpha: false })
          .drawImage(source, 0, 0, copy.width, copy.height);
        const { mode, line, to } = v;
        import("./ride-postcard.js")
          .then(({ preview }) =>
            preview(
              copy,
              { mode, line, to, time, online },
              () => postcardState(ticket, state()) === "capture",
            ),
          )
          .catch(failed)
          .finally(done);
      } catch (error) {
        failed(error);
        done();
      }
      function done() {
        copy.width = copy.height = 0;
        busy = false;
        photo.disabled = false;
      }
    },
  };
  function failed(error) {
    console.warn("Postcard unavailable", error);
    const note = document.createElement("div");
    note.setAttribute("role", "status");
    note.textContent = "Couldn’t save this view. Try again.";
    info.append(note);
    setTimeout(() => note.remove(), 3500);
  }
  let shutter;
  photo.onclick = () => {
    if (busy) return;
    cancelAnimationFrame(shutter);
    const ticket = postcardRequest(state());
    if (!ticket) return;
    // The animation loop has already queued its next callback. Run immediately
    // after it, waiting through any ticks skipped by the frame rate limiter.
    function afterRender() {
      const current = state();
      const action = postcardState(ticket, current);
      if (action === "cancel") return;
      if (action === "wait") {
        shutter = requestAnimationFrame(afterRender);
        return;
      }
      controller.capture(document.querySelector("#city"), current, ticket);
    }
    shutter = requestAnimationFrame(afterRender);
  };
  return controller;
}
