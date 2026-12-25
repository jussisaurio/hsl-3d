import { regionalStart } from "./domain/projection.js";
import { glideRange } from "./application/street-frame.js";

// Adapt to sustained missed refreshes, not a single shader compile. Stay
// within the compact device budget even after long stretches of empty sea.
export function pacing(compact, opening = []) {
  const most = compact ? 0.77 : 1;
  let ceiling = most;
  let quality = ceiling,
    good = 0,
    drops = 0,
    count = 0,
    elapsed = 0,
    previous, aim;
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
    get ceiling() {
      return ceiling;
    },
    most,
    // What the device turned out to afford. It never goes above that.
    limit(affordable) {
      if (!affordable) return;
      ceiling = Math.max(0.55, Math.min(most, affordable));
      quality = Math.min(quality, ceiling);
    },
    tick,
    // `interval` is the time the limiter leaves between two draws. `ease`
    // gives up a fast refresh rate, which is worth less than the picture.
    sample(now, hidden = false, interval = 1000 / 60, ease) {
      const dt = now - previous;
      previous = now;
      // Frames that were meant to come at another rate say nothing about this one.
      const other = aim !== interval;
      aim = interval;
      if (hidden || other || !(dt > 0) || dt > 350) {
        count = drops = good = elapsed = 0;
        return quality;
      }
      elapsed += dt;
      count++;
      if (dt > (capped ? 42 : 1.4 * interval)) drops++;
      if (elapsed < 850) return quality;
      // Half of 90 Hz has no late frame by that measure, only too few of them.
      const slow = drops >= Math.max(4, count * 0.09) ||
        (!capped && elapsed > 1.25 * interval * count);
      if (slow && ease?.()) {
        good = 0;
      } else if (slow) {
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

// Frame skipping happens before feed sampling, scene updates and draws.
// Keep listening on every animation tick so input can wake the next frame.
//
// Draws at full speed fall on every tick, every second tick and so on, so that
// each picture stays up equally long: 75 a second at 75 Hz, 72 at 144 Hz. A
// moving view takes every tick until the graphics card shows that it cannot.
export function cadence(compact) {
  const intervals = [];
  let awakeUntil = 0,
    due = 0,
    previousTick,
    prior = 0;
  // Refresh interval of the screen, once known, and the tick last drawn.
  let beat, drawn;
  let brisk = false, share = 0, eased = 0, retry = Infinity, patience = 60000;
  function measure(tick) {
    if (!(tick > 3 && tick < 40)) return;
    intervals.push(tick);
    if (intervals.length < 24) return;
    // Missed refreshes only ever lengthen an interval. A screen slower than
    // 60 Hz looks the same as an overloaded one, which pacing() tells apart.
    intervals.sort((a, b) => a - b);
    // A warm phone that misses every second refresh still has the same screen.
    const missed = compact && beat ? intervals[6] / beat : 1;
    if (!(missed > 1.5 && Math.abs(missed - Math.round(missed)) < 0.06)) beat = Math.min(intervals[6], 1000 / 60);
    intervals.length = 0;
  }
  function stride() {
    if (!beat) return 0;
    const calm = Math.max(1, Math.floor(1000 / 60 / beat + 0.1));
    if (brisk && !eased) return 1;
    if (calm * beat > 12.5) return calm;
    // A phone at 90 Hz takes every refresh if that still leaves a third of the
    // time free, or every second one. Anything between would be uneven.
    if (compact) return !eased && share * share * beat >= 1000 / 60 ? calm : calm + 1;
    // 60 draws on a 90 Hz screen are uneven, but two thirds of the work.
    return eased > 1 ? 0 : calm;
  }
  return {
    wake(now) {
      awakeUntil = now + 1300;
      if (prior < 30) due = 0;
    },
    // How much finer than needed a phone could draw 60 times a second, along an edge.
    afford(found) { share = found || 0; },
    // Nobody has touched the view for a while and nothing carries it.
    rests: (now, moving = false) => !moving && now >= awakeUntil,
    rate(now, moving, distance) {
      brisk = moving && !compact;
      if (now > retry) {
        eased = 0;
        retry = Infinity;
      }
      if (moving || now < awakeUntil) return 60;
      if (distance > regionalStart) return 8;
      // Vehicles have to glide past a view at rest, while the scenery comes
      // from its cache. Farther up a car moves by half a CSS pixel in 1/15 s,
      // and every drawing costs the card a pass over the whole picture.
      return distance < glideRange ? (compact ? 30 : 60) : 15;
    },
    get interval() {
      return stride() * beat || 1000 / 60;
    },
    // Time between two pictures at the rate that was asked for.
    spacing(rate) { return rate === 60 ? this.interval : 1000 / rate; },
    // Fewer draws, if that is still possible above 60 a second.
    ease(now) {
      const before = stride();
      if (!before || before * beat > 12.5) return false;
      eased++;
      if (stride() === before) eased++;
      retry = now + patience;
      patience *= 4;
      return stride() !== before;
    },
    ready(now, rate) {
      const interval = 1000 / rate;
      const tick = now - previousTick;
      previousTick = now;
      measure(tick);
      if (prior !== rate) due = 0;
      prior = rate;
      const step = rate === 60 && stride();
      if (step) {
        if (now - drawn < (step - 0.5) * beat) return false;
        drawn = now;
        due = now + interval;
        return true;
      }
      // A nominal 60 Hz clock can run a fraction fast. Follow native
      // ticks rather than accumulating that drift into a skipped frame.
      // Measure every callback so a 120 Hz pair never looks like 60 Hz.
      if (rate === 60 && Math.abs(tick - interval) < 0.16 && due > now)
        due = now;
      if (now + 1 < due) return false;
      // Preserve fractional phase on 90/120/144 Hz displays, but never
      // try to catch up a backlog after a stall or backgrounding.
      due = (now - due > interval ? now : due) + interval;
      drawn = now;
      return true;
    },
  };
}
