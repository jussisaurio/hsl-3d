import { stopReference } from "../domain/stop-reference.js";
import { currentBoard, departureFrame } from "../domain/departure-board.js";

const refreshAfter = 35000;
const retryAfter = 40000;
const cacheLimit = 64;

// One polling lifetime per stop ID. The walking HUD and stop inspector can
// overlap while changing cameras. Only the last release retires the sign.
export function createDepartureFeed({
  request,
  display,
  format,
  document,
  report = (error) => console.warn("Departure subscriber failed", error),
  clock = globalThis,
  now = Date.now,
}) {
  const active = new Map(),
    cache = new Map();

  function watch(stop, receive) {
    const { id, code } = stop;
    let source = active.get(id);
    if (!source) {
      source = open(id, code, stopReference(stop));
      active.set(id, source);
    }
    // Reserve ownership before tick can synchronously notify existing views.
    // Deliver the initial frame once, with setup errors visible to the caller.
    const listener = { release };
    source.listeners.add(listener);
    function release() {
      if (!source.listeners.delete(listener) || source.listeners.size) return;
      active.delete(id);
      source.close();
    }
    try {
      if (document.hidden) source.draw(now());
      else source.tick();
      listener.receive = receive;
      if (source.frame) receive(source.frame);
      return release;
    } catch (error) {
      release();
      throw error;
    }
  }

  function open(id, code, ref) {
    const controller = new AbortController();
    const { signal } = controller;
    const source = { listeners: new Set(), tick, draw, close };
    let next = 0,
      pending = false,
      minimum,
      previous,
      drawnAt,
      painted = false;

    function draw(time) {
      if (signal.aborted) return;
      const board = cache.get(id);
      const current = currentBoard(board, code, time);
      const state = current ? board : minimum || pending;
      if (
        source.frame &&
        state === previous &&
        time >= drawnAt &&
        time < source.frame.redrawAt
      )
        return;
      previous = state;
      drawnAt = time;
      const frame = current
        ? departureFrame(board, time, format)
        : { rows: [], conflicts: [], led: [], redrawAt: Infinity };
      frame.minimum = minimum;
      frame.message = current
        ? frame.conflicts.length && !frame.rows.length
          ? "Conflicting departure reports"
          : "No upcoming departures"
        : minimum
          ? "Update app to see departures"
          : pending
            ? "Checking departures…"
            : "Departures unavailable";
      source.frame = frame;
      if (frame.led.length) {
        painted = true;
        display(ref, frame.led, frame.next);
      } else if (painted) {
        painted = false;
        display(ref);
      }
      for (const listener of [...source.listeners]) {
        if (!source.listeners.has(listener)) continue;
        try {
          listener.receive?.(frame);
        } catch (error) {
          listener.release();
          report(error);
        }
      }
    }

    async function tick() {
      if (document.hidden || signal.aborted) return;
      const time = now(),
        cached = cache.get(id);
      if (
        !pending &&
        !minimum &&
        (time >= next || next > time + retryAfter) &&
        (!currentBoard(cached, code, time) ||
          time - cached.time >= refreshAfter)
      ) {
        pending = true;
        next = time + retryAfter;
        draw(time);
        if (signal.aborted) return;
        try {
          const data = await request(id, signal);
          if (signal.aborted) return;
          const received = now();
          if (
            currentBoard(data, code, received) &&
            (!currentBoard(cached, code, received) || data.time >= cached.time)
          ) {
            cache.delete(id);
            if (cache.size >= cacheLimit)
              cache.delete(cache.keys().next().value);
            cache.set(id, data);
          }
        } catch (error) {
          minimum = error.minimum;
        } finally {
          pending = false;
        }
      }
      draw(now());
    }

    const timer = clock.setInterval(tick, 2000);
    document.addEventListener("visibilitychange", tick);
    function close() {
      clock.clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
      controller.abort();
      if (painted) display(ref);
    }
    return source;
  }
  return { watch };
}
