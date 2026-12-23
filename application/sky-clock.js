import { helsinkiDate, helsinkiMidnight } from "../domain/helsinki-day.js";

const day = 86400000;
const liveInterval = 5000;
const sweepTime = 1500;
const crossTime = 2200;
// A full day in 48 seconds.
const playbackRate = day / 48000;

// Owns the time of the sky, separately from the transit clock. The two
// fixed rigs have no time; `live` follows the wall clock.
export function createSkyClock({ now, fixed, place, cross, changed = () => {} }) {
  let mode = "night", at = now(), next = -Infinity;
  let sweep, crossing, playing = false, previous;

  function commit(kind) {
    mode = kind;
    changed();
  }
  function halt() {
    sweep = crossing = undefined;
    playing = false;
  }
  function show(ms) {
    at = ms;
    return place(ms);
  }
  return {
    get mode() { return mode; },
    get time() { return at; },
    get playing() { return playing; },
    get moving() { return playing || !!sweep || !!crossing; },
    get dated() { return mode === "live" || mode === "set"; },
    fixed(isDay) {
      halt();
      at = now();
      fixed(isDay);
      commit(isDay ? "day" : "night");
    },
    // Set or raise the sun on the way to a fixed rig.
    cross(isDay, frame) {
      halt();
      crossing = { day: isDay, start: frame, step: cross(isDay) };
      commit(isDay ? "day" : "night");
    },
    live() {
      halt();
      next = -Infinity;
      show(now());
      commit("live");
    },
    set(ms) {
      halt();
      show(ms);
      commit("set");
    },
    // Travel through the hours in between when the calendar day matches.
    sweep(ms, frame) {
      const near = this.dated && Math.abs(ms - at) < day;
      if (!near) return this.set(ms);
      halt();
      sweep = { from: at, to: ms, start: frame };
      commit("set");
    },
    play(on = !playing) {
      halt();
      if (on && !this.dated) show(now());
      playing = on;
      previous = undefined;
      commit(on || mode === "set" ? "set" : mode);
    },
    // Returns true if this frame should repaint cached scenery.
    sample(frame) {
      if (crossing) {
        const t = Math.min(1, Math.max(0, (frame - crossing.start) / crossTime));
        if (t < 1) return crossing.step(t * t * (3 - 2 * t));
        this.fixed(crossing.day);
        return true;
      }
      if (sweep) {
        const t = Math.min(1, Math.max(0, (frame - sweep.start) / sweepTime));
        const { from, to } = sweep;
        if (t === 1) sweep = undefined;
        const result = show(from + (to - from) * t * t * (3 - 2 * t));
        changed();
        return result;
      }
      if (playing) {
        const elapsed = Math.min(100, Math.max(0, frame - (previous ?? frame)));
        previous = frame;
        // Stay on one calendar day so the season does not drift.
        const start = helsinkiMidnight(helsinkiDate(at));
        const result = show(start + ((at - start + elapsed * playbackRate) % day));
        changed();
        return result;
      }
      if (mode === "live" && frame >= next) {
        next = frame + liveInterval;
        return show(now());
      }
      return false;
    },
  };
}
