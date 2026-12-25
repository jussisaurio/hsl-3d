import { onSuspension } from "../suspension.js";
import { freshInput } from "./fresh-input.js";

// Browser timestamps stay absolute for service observations. Only visible,
// presented frames advance camera and input deltas and the displayed FPS.
export function mountMapLoop({
  host = window,
  page = document,
  clock,
  budget,
  targetRate,
  render,
  idle,
  pause,
  resume,
  behind = freshInput({ host }),
  // Whether the graphics card still works on earlier pictures.
  held = () => false,
}) {
  let started = false,
    suspended = false,
    disposed = false;
  let request,
    afterFirst,
    previous,
    since,
    frames = 0;

  function schedule() {
    if (started && !suspended && !disposed && request === undefined)
      request = host.requestAnimationFrame(tick);
  }
  function cancel() {
    if (request !== undefined) host.cancelAnimationFrame(request);
    request = undefined;
    previous = since = undefined;
    frames = 0;
  }
  function tick(now) {
    request = undefined;
    if (suspended || disposed) return;
    // The next draw covers the time of this one, so nothing jumps.
    if (behind(now) || held()) {
      budget.tick(now, true);
      return schedule();
    }
    const rate = targetRate(now);
    const ready = clock.ready(now, rate);
    budget.tick(now, !ready);
    if (!ready) {
      idle();
      schedule();
      return;
    }
    const elapsed = previous === undefined ? 0 : now - previous;
    previous = now;
    since ??= now;
    let fps;
    if (now - since > 1000) {
      fps = Math.round(((frames + 1) * 1000) / (now - since));
      since = now;
      frames = 0;
    } else if (elapsed > 0) frames++;
    render(now, elapsed, rate, fps);
    schedule();
    if (afterFirst) {
      const start = afterFirst;
      afterFirst = undefined;
      start();
    }
  }

  // The release probe times the entire callback, including skipped draws.
  // Its identity must survive minification and changes to the HUD.
  tick[Symbol.for("hsl.mapFrame")] = true;

  const detach = onSuspension(
    () => {
      suspended = true;
      cancel();
      pause();
    },
    () => {
      suspended = false;
      resume();
      schedule();
    },
    page,
    host,
  );
  return {
    start(ready) {
      if (started || disposed) return;
      started = true;
      afterFirst = ready;
      schedule();
    },
    dispose() {
      disposed = true;
      detach();
      cancel();
      afterFirst = undefined;
    },
  };
}
