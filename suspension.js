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
  const lifetime = new AbortController();
  function listen(target, name, handler) {
    target.addEventListener(name, handler, { signal: lifetime.signal });
  }
  listen(doc, "visibilitychange", update);
  listen(doc, "freeze", () => {
    frozen = true;
    update();
  });
  listen(doc, "resume", () => {
    frozen = false;
    update();
  });
  listen(win, "pagehide", () => {
    away = true;
    update();
  });
  listen(win, "pageshow", () => {
    away = false;
    update();
  });
  update();
  return () => lifetime.abort();
}

export function onSuspension(pause, resume, doc, win) {
  let paused = false;
  return pageActivity(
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
