import {
  freshNotices,
  nextNoticeChange,
  validNotices,
} from "../domain/notices.js";

// Poll just after the server's one-minute cache rolls over. Bound retries
// for cached, throttled and failed responses independently of viewer count.
const maxInterval = 65000;
const retryDelay = 30000;
function refreshAt(time, now) {
  return Math.min(now + maxInterval, Math.max(now + 15000, time + 62000));
}

// One instance per language. Keep one idle source warm for navigation
// between a notice, a pole and its itinerary. Inactive sources own no work.
export function createNoticeFeed({
  request,
  document,
  clock = globalThis,
  now = () => Date.now(),
}) {
  const sources = new Map();
  let idle;
  function open(endpoint) {
    const viewers = new Set();
    let pending, timer;
    const cache = idle?.endpoint === endpoint ? idle : { endpoint, next: 0 };
    if (idle === cache) idle = undefined;

    function suspend() {
      clock.clearTimeout(timer);
      const old = pending;
      pending = undefined;
      old?.abort();
    }

    async function load(job) {
      try {
        const data = await request(endpoint, job.signal);
        if (job !== pending) return;
        const time = now();
        if (
          !validNotices(data, time) ||
          (freshNotices(cache.data, time) && cache.data.time > data.time)
        )
          throw Error("Invalid or older notices");
        cache.data = data;
        cache.failure = undefined;
        cache.next = refreshAt(data.time, time);
      } catch (error) {
        if (job !== pending) return;
        cache.failure = error?.minimum ? "update" : "unavailable";
        cache.next = now() + (error?.message === "429" ? 60000 : retryDelay);
      } finally {
        if (job === pending) {
          pending = undefined;
          tick();
        }
      }
    }

    function tick() {
      if (!viewers.size || document.hidden) return suspend();
      clock.clearTimeout(timer);
      const time = now();
      if (cache.next > time + maxInterval) cache.next = 0;
      if (!pending && time >= cache.next) {
        pending = new AbortController();
        void load(pending);
      }
      const data = freshNotices(cache.data, time) ? cache.data : null;
      let wake = pending ? Infinity : cache.next;
      if (data) wake = Math.min(wake, nextNoticeChange(data, time));
      for (const viewer of viewers) {
        const end = viewer.paint(data, time, cache.failure);
        if (end > time) wake = Math.min(wake, end);
      }
      if (viewers.size && Number.isFinite(wake))
        timer = clock.setTimeout(tick, Math.max(100, wake - time + 20));
    }

    document.addEventListener("visibilitychange", tick);
    return function subscribe(paint) {
      const viewer = { paint };
      viewers.add(viewer);
      function dispose() {
        if (!viewers.delete(viewer) || viewers.size) return;
        document.removeEventListener("visibilitychange", tick);
        sources.delete(endpoint);
        idle = cache;
        suspend();
      }
      function refresh() {
        if (viewers.has(viewer)) tick();
      }
      try {
        refresh();
      } catch (error) {
        dispose();
        throw error;
      }
      return { refresh, dispose };
    };
  }
  return function watch(endpoint, paint) {
    if (!sources.has(endpoint)) sources.set(endpoint, open(endpoint));
    return sources.get(endpoint)(paint);
  };
}
