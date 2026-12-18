// Some browsers freeze a page without first blurring it. BFCache and
// visibility events can arrive in either order. Resume only once all
// applicable suspension reasons have cleared.
export function onSuspension(pause, resume, doc = document, win = window) {
  let frozen = false,
    away = false,
    paused = false;
  function update() {
    const next = frozen || away || doc.hidden;
    if (paused === next) return;
    paused = next;
    if (paused) pause();
    else resume?.();
  }
  doc.addEventListener("visibilitychange", update);
  doc.addEventListener("freeze", () => {
    frozen = true;
    update();
  });
  doc.addEventListener("resume", () => {
    frozen = false;
    update();
  });
  win.addEventListener("pagehide", () => {
    away = true;
    update();
  });
  win.addEventListener("pageshow", () => {
    away = false;
    update();
  });
  update();
}
