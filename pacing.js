// Adapt to sustained missed refreshes, not a single shader compile. Stay
// within the compact device budget even after long stretches of empty sea.
export function pacing(compact, opening = []) {
  const ceiling = compact ? 0.77 : 1;
  let quality = ceiling,
    good = 0,
    drops = 0,
    count = 0,
    elapsed = 0,
    previous;
  let recover = 12000;
  // A slow renderer can miss every other tick at 60 Hz. Only infer a
  // 30 Hz browser limit from intervals with no city draw in between.
  let capped = false, regular = 0, lastTick, skipped = false;
  function tick(now, idle) {
    const dt = now - lastTick;
    lastTick = now;
    if (dt > 0 && dt < 25) {
      regular = 0;
      capped = false;
    } else if (skipped) {
      if (dt >= 32 && dt <= 35) {
        if (++regular >= 6) capped = true;
      } else regular = 0;
    }
    skipped = idle;
  }
  for (const now of opening) tick(now, true);
  skipped = false;
  return {
    ceiling,
    tick,
    sample(now, hidden = false) {
      const dt = now - previous;
      previous = now;
      if (hidden || !(dt > 0) || dt > 350) {
        count = drops = good = elapsed = 0;
        return quality;
      }
      elapsed += dt;
      count++;
      // A 60 FPS target on 90 Hz alternates between 11 and 22 ms.
      if (dt > (capped ? 42 : 25)) drops++;
      if (elapsed < 850) return quality;
      if (drops >= Math.max(4, count * 0.09)) {
        quality = Math.max(
          0.55,
          quality - (drops > count * 0.35 ? 0.15 : 0.08),
        );
        if (good < 3000) recover = Math.min(45000, recover * 1.5);
        good = 0;
      } else {
        good = drops <= 1 ? good + elapsed : 0;
        if (good >= recover && quality < ceiling) {
          quality = Math.min(ceiling, quality + 0.05);
          good = 0;
        }
      }
      count = drops = elapsed = 0;
      return quality;
    },
  };
}

// A flyover is a camera animation, independent of the live vehicle clock.
// Ease into flight after scene startup and avoid jumping across a long task.
export function flightClock() {
  let previous,
    running = 0,
    period = 1000 / 60;
  return (now, moving) => {
    const dt = now - previous;
    previous = now;
    if (!moving || !(dt > 0) || dt > 250) {
      running = 0;
      return 0;
    }
    period += 0.1 * (Math.min(dt, 40) - period);
    running += Math.min(dt, 20);
    const t = Math.min(1, running / 650);
    return 0.001 * period * t * t * (3 - 2 * t);
  };
}

// Frame skipping happens before feed sampling, scene updates and draws.
// Keep listening on every animation tick so input can wake the next frame.
export function cadence(compact) {
  let awakeUntil = 0,
    due = 0,
    previousTick,
    prior = 0;
  return {
    wake(now) {
      awakeUntil = now + 1300;
      if (prior < 30) due = 0;
    },
    rate(now, moving, distance) {
      if (moving || now < awakeUntil) return 60;
      if (distance > 3900) return 8;
      if (!compact && distance < 110) return 60;
      if (distance < 500) return 30;
      return compact ? 10 : 12;
    },
    ready(now, rate) {
      const interval = 1000 / rate;
      const tick = now - previousTick;
      previousTick = now;
      if (prior !== rate) due = 0;
      prior = rate;
      // A nominal 60 Hz clock can run a fraction fast. Follow native
      // ticks rather than accumulating that drift into a skipped frame.
      // Measure every callback so a 120 Hz pair never looks like 60 Hz.
      if (rate === 60 && Math.abs(tick - interval) < 0.16 && due > now)
        due = now;
      if (now + 1 < due) return false;
      // Preserve fractional phase on 90/120/144 Hz displays, but never
      // try to catch up a backlog after a stall or backgrounding.
      due = (now - due > interval ? now : due) + interval;
      return true;
    },
  };
}
