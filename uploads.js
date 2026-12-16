// A camera jump can finish three tile workers, an orthophoto and several
// façade decodes in the same frame. Admit one large scene change per
// animation frame. Keep the producer slot occupied to bound decoded memory.
const waiting = [];
let busyUntil = -Infinity,
  last = -Infinity,
  nextDetail = -Infinity;
export function gestureWork(now) {
  busyUntil = now + 85;
}
export function navigating(now = performance.now()) {
  return now < busyUntil;
}
// Even continuous gestures refresh detailed imagery three times a second.
export function deferDetail(now = performance.now()) {
  if (zooming(now) || (navigating(now) && now < nextDetail)) return true;
  nextDetail = now + 330;
  return false;
}
function admit(now) {
  // Leave the active part of a gesture to camera updates. Still let one
  // producer through every 125 ms so a sustained pan cannot starve the map.
  // Small foreground sheets can overlap program linking every three frames.
  const next = waiting[0];
  if ((!next.opening && zooming(now)) ||
      (navigating(now) && now - last < next.interval)) {
    requestAnimationFrame(admit);
    return;
  }
  last = now;

  waiting.shift().resolve();
  if (waiting.length) requestAnimationFrame(admit);
}
export function uploadSlot(interval = 125, opening = false) {
  if (typeof requestAnimationFrame !== "function") return Promise.resolve();
  return new Promise((resolve) => {
    // Only the first desktop tile can jump the queue. Its sheets arrive
    // serially, so it can have at most one outstanding transfer. Keep the
    // same single-frame gate even if a background request is already queued.
    const job = {resolve, interval, opening};
    if (opening) waiting.unshift(job);
    else waiting.push(job);
    if (waiting.length === 1) requestAnimationFrame(admit);
  });
}

// Keep a short, bounded window for a fast scale change. Let streaming
// catch up even when a user continuously scrubs through zoom levels.
let zoomStart = -Infinity,
  zoomLast = -Infinity;
export function zoomWork(now) {
  gestureWork(now);
  if (now - zoomLast > 120) zoomStart = now;
  zoomLast = now;
}
export function zooming(now = performance.now()) {
  return now - zoomLast < 100 && now - zoomStart < 720;
}

// A pinch often reverses before a full-resolution upload could finish.
// Keep only existing detail near the same target during that interval.
// Ordinary panning, regional eviction and tile disposal still take priority.
export function retainZoom(now = performance.now()) {
  return now - zoomLast < 2800;
}
export function settlingZoom(now = performance.now()) {
  return now - zoomLast < 620 && now - zoomStart < 1450;
}
