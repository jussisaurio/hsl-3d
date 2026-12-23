// After one long frame Chrome can keep a finished picture in hand from then
// on. Every scroll then reaches the map a whole refresh later, for as long as
// the map moves. Leaving out a single draw empties that queue.
export function freshInput({ host = window, clock = () => performance.now() } = {}) {
  const ages = [];
  let refresh = Infinity, last, fresh = false, seen = -Infinity,
    skipped = -Infinity, retry = 1000;
  host.addEventListener("wheel", (e) => {
    const age = clock() - e.timeStamp;
    if (!(age >= 0)) return;
    ages.push(age);
    if (ages.length > 8) ages.shift();
    fresh = true;
  }, { capture: true, passive: true });
  // Call once per refresh. True asks to leave this one out.
  return (now) => {
    const dt = now - last, moved = fresh;
    last = now;
    fresh = false;
    if (dt > 0) refresh = Math.max(4, Math.min(dt, refresh * 1.02));
    if (moved) seen = now;
    else if (now - seen > 150) ages.length = 0;
    // A scroll normally waits for the next refresh, so it is at most two old
    // and often much less. If even the freshest took longer, there is a queue.
    if (ages.length < (moved ? 8 : 4)) return false;
    if (Math.min(...ages) < 1.75 * refresh) {
      if (ages.length === 8) retry = 1000;
      return false;
    }
    if (now - skipped < retry) return false;
    skipped = now;
    // If it does not help, the wait has another cause. Ask less often.
    retry *= 2;
    ages.length = 0;
    return true;
  };
}
