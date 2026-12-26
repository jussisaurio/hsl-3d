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
// A ride cut uploads and links a new set of visible geometry. Keep the
// transfer queue clear during that burst, then pace it as during a pan.
// Repeated vehicle changes must still let queued scenery make progress.
let cutAt = -Infinity;
export function rideUploadCut(now) {
  cutAt = now;
}
function admit(now) {
  // Leave the active part of a gesture to camera updates. Still let one
  // producer through every 125 ms so a sustained pan cannot starve the map.
  // Small foreground sheets can overlap program linking every three frames.
  const next = waiting[0];
  const sinceCut = now - cutAt;
  const paced = navigating(now) || sinceCut < 550;
  next.waitingSince ??= now;
  const boarding = sinceCut < 180 && now - next.waitingSince < 360;
  if (
    (!next.opening && (zooming(now) || boarding)) ||
    (paced && now - last < next.interval)
  ) {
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

// As long as the scale changes, however long that is.
export const scaling = (now = performance.now()) => now - zoomLast < 100;
export function settlingZoom(now = performance.now()) {
  return now - zoomLast < 620 && now - zoomStart < 1450;
}
// Long work written as a generator: a few milliseconds of it between two pictures.
// Resolves to what it returns.
export async function inPieces(steps, share = 4) {
  for (;;) {
    const start = performance.now();
    while (performance.now() - start < share) {
      const { done, value } = steps.next();
      if (done) return value;
    }
    await new Promise((next) => setTimeout(next));
  }
}
