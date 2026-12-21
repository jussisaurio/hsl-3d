// Visibility alone cannot distinguish a quick tab switch from a frozen
// document or a page entering the back-forward cache. Events may arrive
// in either order. Only resume after every suspension reason clears.
export function pageActivity(change, doc = document, win = window) {
  let frozen = false,
    away = false,
    state;
  function update() {
    const next =
      frozen || away ? "suspended" : doc.hidden ? "hidden" : "active";
    if (state === next) return;
    state = next;
    change(state);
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

export function onSuspension(pause, resume, doc, win) {
  let paused = false;
  pageActivity(
    (state) => {
      const next = state !== "active";
      if (paused === next) return;
      paused = next;
      if (paused) pause();
      else resume?.();
    },
    doc,
    win,
  );
}
