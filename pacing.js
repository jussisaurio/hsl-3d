// Adapt to sustained missed refreshes, not a single shader compile. Stay
// within the compact device budget even after long stretches of empty sea.
export function pacing(compact) {
  const ceiling = compact ? 0.77 : 1;
  let quality = ceiling,
    good = 0,
    drops = 0,
    count = 0,
    elapsed = 0,
    previous;
  let recover = 12000;
  return {
    ceiling,
    sample(now, hidden = false) {
      const dt = now - previous;
      previous = now;
      if (hidden || !(dt > 0) || dt > 350) {
        count = drops = good = elapsed = 0;
        return quality;
      }
      elapsed += dt;
      count++;
      if (dt > 22) drops++;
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
