// Vector tiles can arrive long after the camera leaves the regional map.
// Coalesce their repaint requests until the user returns or the overview
// is idle. MapLibre keeps its normal animation clock in the foreground.
export function scheduleOverview(map, needed, idle) {
  const request = map.triggerRepaint.bind(map);
  let dirty = false,
    queued = false;
  function resume() {
    if (!dirty) return;
    if (needed()) {
      dirty = false;
      request();
    } else if (!queued && idle() && globalThis.requestIdleCallback) {
      queued = true;
      requestIdleCallback(() => {
        queued = false;
        if (!dirty || !idle() || needed()) return;
        dirty = false;
        map.redraw();
      });
    }
  }
  map.triggerRepaint = () => {
    dirty = true;
    resume();
  };
  return resume;
}
