import { apiPost } from "./api-client.js";
import { endpoint } from "./transit-endpoint.js";
import { setStopBoard, nearbyStops } from "./stops.js";
import { loadStops } from "./stop-register.js";
const clock = new Intl.DateTimeFormat("fi-FI", {
  timeZone: "Europe/Helsinki",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const hhmm = (ms) => clock.format(ms).replace(".", ":");
const cache = new Map();
let displayed, owner;
function paint(key, code, lines) {
  if (displayed && (code !== displayed || !lines.length)) {
    setStopBoard(displayed);
    displayed = null;
  }
  if (lines.length) {
    owner = key;
    displayed = code;
    setStopBoard(code, lines);
  }
}
export function watchBoard(stop, node) {
  const key = {},
    controller = new AbortController();
  const id = stop.id;
  let next = 0,
    pending = false,
    last = "",
    minimum;
  if (!endpoint || !id) return () => {};
  function draw() {
    const now = Date.now(),
      entry = cache.get(id);
    const current = entry && now - entry.time < 90000;
    const rows = current
      ? entry.rows.filter((r) => r.at >= now / 1000 - 15).slice(0, 3)
      : [];
    const values = rows.map((r) => ({
      ...r,
      minutes: Math.max(0, Math.ceil((r.at - now / 1000) / 60)),
      when: r.cancelled
        ? "Cancelled"
        : r.live
          ? Math.max(0, Math.ceil((r.at - now / 1000) / 60)) + " min"
          : hhmm(r.at * 1000),
    }));
    const signature = JSON.stringify([
      current ? entry.time : 0,
      values,
      minimum,
      pending && !current,
    ]);
    if (signature === last) return;
    last = signature;
    if (node) {
      const title = document.createElement("small");
      title.textContent = current
        ? "Departures · © Digitransit " + hhmm(entry.time) + " · Helsinki"
        : minimum
          ? "Update app to see departures"
          : pending
            ? "Checking departures…"
            : "Departures unavailable";
      node.replaceChildren(title);
      if (minimum) {
        const reload = document.createElement("button");
        reload.textContent = "Update app";
        reload.onclick = () => {
          const url = new URL(location.href);
          url.searchParams.set("stop", stop.ref || stop.code);
          url.searchParams.set("appUpdate", crypto.randomUUID());
          location.replace(url);
        };
        node.append(reload);
      }
      if (current && !values.length) node.append("No upcoming departures");
      for (const row of values) {
        const line = document.createElement("div");
        for (const text of [
          row.line,
          row.to,
          row.when,
          row.cancelled ? "" : row.live ? "Live" : "Sched.",
        ]) {
          const field = document.createElement("span");
          field.textContent = text;
          line.append(field);
        }
        node.append(line);
      }
    }
    const led = values
      .filter((r) => !r.cancelled)
      .slice(0, 2)
      .map((r) => r.line + " " + (r.live ? r.minutes + " MIN" : r.when));
    if (led.length || owner === key) paint(key, stop.code, led);
  }
  async function tick() {
    if (document.hidden) return;
    const now = Date.now();
    if (
      !pending &&
      !minimum &&
      now >= next &&
      now - (cache.get(id)?.time || 0) >= 35000
    ) {
      pending = true;
      next = now + 40000;
      draw();
      try {
        const data = await apiPost(
          endpoint.replace(/journey$/, "departures"),
          id,
          controller.signal,
        );
        if (controller.signal.aborted) return;
        if (data.code === stop.code) {
          if (cache.size >= 64) cache.delete(cache.keys().next().value);
          cache.set(id, data);
        }
      } catch (e) {
        minimum = e.minimum;
      } finally {
        pending = false;
      }
    }
    if (!controller.signal.aborted) draw();
  }
  tick();
  const timer = setInterval(tick, 2000);
  document.addEventListener("visibilitychange", tick);
  return () => {
    clearInterval(timer);
    controller.abort();
    document.removeEventListener("visibilitychange", tick);
    if (owner === key) paint(key, stop.code, []);
  };
}

// Walkers only request one nearby electronic sign at a time, never in replay.
let endWalk;
export function walkBoards(position) {
  endWalk?.();
  if (!endpoint || !position) return;
  let selected,
    close,
    revision = 0;
  function check() {
    const here = !document.hidden && position();
    let nearest,
      range = 32 * 32;
    if (here && !document.getElementById("stop-watch")) {
      for (const row of nearbyStops) {
        if (!(row[3] & 8)) continue;
        const d = (row[0] - here.x) ** 2 + (row[1] - here.z) ** 2;
        if (d < range) {
          range = d;
          nearest = row[4];
        }
      }
    }
    if (nearest === selected) return;
    selected = nearest;
    close?.();
    close = null;
    const token = ++revision;
    if (nearest)
      loadStops()
        .then((stops) => {
          if (revision !== token) return;
          const s = stops.find((s) => s.code === nearest);
          if (s) close = watchBoard(s);
        })
        .catch(() => {
          if (revision === token) selected = null;
        });
  }
  const timer = setInterval(check, 3000);
  endWalk = () => {
    clearInterval(timer);
    revision++;
    close?.();
    endWalk = null;
  };
}
