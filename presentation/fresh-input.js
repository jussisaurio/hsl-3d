// After one long frame Chrome can keep a finished picture in hand from then
// on. Every scroll then reaches the map a whole refresh later, for as long as
// the map moves. Leaving out a single draw empties that queue.
export function freshInput({ host = window, clock = () => performance.now() } = {}) {
  let refresh = Infinity, last, seen, fresh = false, skipped = -Infinity, retry = 1000;
  // Late scrolls in a row, or below zero the ones on time.
  let late = 0;
  host.addEventListener("wheel", (e) => {
    // One waits for the next refresh, so it is at most two old and often much
    // less. If they all took longer, there is a queue.
    const behind = clock() - e.timeStamp > 1.8 * refresh;
    late = behind ? Math.max(0, late) + 1 : Math.min(0, late) - 1;
    fresh = true;
  }, { capture: true, passive: true });
  // Call once per refresh. True asks to leave this one out.
  return (now) => {
    const dt = now - last;
    last = now;
    if (dt > 0) refresh = Math.max(4, Math.min(dt, refresh * 1.02));
    if (fresh) seen = now;
    fresh = false;
    if (late < -8) retry = 1000;
    // Best between two strokes, where nobody can see it. In a long one a
    // single frame is a fair price for answering sooner from then on.
    if (late < (now - seen > 2.5 * refresh ? 4 : 40) || now - skipped < retry) return false;
    skipped = now;
    late = 0;
    // If it does not help, the wait has another cause. Ask less often.
    retry *= 2;
    return true;
  };
}
