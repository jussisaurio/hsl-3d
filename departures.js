import { streetRegister } from "./street-register.js";
import { boardContexts } from "./alert-match.js";
import { attachNotices } from "./service-notices.js";
import { apiPost } from "./api-client.js";
import { endpoint } from "./transit-endpoint.js";
import { setStopBoard } from "./stops.js";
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
function paint(key, code, lines, next) {
  if (displayed && (code !== displayed || !lines.length)) {
    setStopBoard(displayed);
    displayed = null;
  }
  if (lines.length) {
    owner = key;
    displayed = code;
    setStopBoard(code, lines, next);
  }
}
export function watchBoard(stop, node, filter, onDraw) {
  const key = {},
    controller = new AbortController();
  const id = stop.id;
  let next = 0,
    pending = false,
    last,
    drawnAt = 0,
    redrawAt = 0,
    minimum;
  if (!endpoint || !id) return () => {};
  let notices,
    services = [];
  if (node) {
    const host = document.createElement("aside");
    node.after(host);
    notices = attachNotices(host, endpoint, (now) =>
      boardContexts(id, services, now),
    );
  }
  let boarding = filter?.boarding,
    watched = boarding?.line || "",
    destination = boarding?.to || "",
    selectedTime = boarding?.scheduledAt,
    selectedTrip,
    lastLed = "";
  function select(row, replace = false) {
    const previous = selectedTime,
      previousLine = watched;
    boarding = null;
    watched = row && (!watched || replace) ? String(row.line) : "";
    selectedTrip = watched ? row.tripId : undefined;
    destination = watched ? row.to || "" : "";
    selectedTime = watched ? (row.scheduledAt ?? row.at) : undefined;
    filter.change(watched, destination);
    redrawAt = 0;
    draw();
    if (watched) filter.clear.focus({ preventScroll: true });
    else {
      const buttons = Array.from(node.querySelectorAll("[data-watch-line]"));
      (
        buttons.find(
          (b) =>
            b.dataset.at === String(previous) &&
            b.dataset.watchLine === previousLine,
        ) || buttons[0]
      )?.focus({ preventScroll: true });
    }
  }
  if (filter) filter.clear.onclick = () => select(null);
  if (boarding) filter.change(watched, destination);
  function draw() {
    const now = Date.now(),
      entry = cache.get(id);
    const current =
      entry && entry.time <= now + 10000 && now - entry.time < 90000;
    // Cache entries are replaced, never mutated. Skip formatting and DOM
    // work until a countdown, departure expiry or board status can change.
    const state = current ? entry : minimum || pending;
    if (state === last && now >= drawnAt && now < redrawAt) return;
    last = state;
    drawnAt = now;
    redrawAt = current ? entry.time + 90000 : Infinity;
    const values = [];
    if (current)
      for (const r of entry.rows) {
        const ms = r.at * 1000;
        if (ms + 15000 < now) continue;
        redrawAt = Math.min(redrawAt, ms + 15001);
        const minutes = Math.max(0, Math.ceil((ms - now) / 60000));
        if (r.live && !r.cancelled && minutes)
          redrawAt = Math.min(redrawAt, ms - (minutes - 1) * 60000);
        values.push({
          ...r,
          minutes,
          cancelledAt: r.cancelled
            ? hhmm((r.scheduledAt ?? r.at) * 1000)
            : undefined,
          when: r.cancelled
            ? "Cancelled"
            : r.live
              ? minutes + " min"
              : hhmm(ms),
        });
      }
    onDraw?.(
      values,
      current
        ? "No upcoming departures"
        : minimum
          ? "Update app to see departures"
          : pending
            ? "Checking departures…"
            : "Departures unavailable",
    );
    if (node) {
      const title = document.createElement("small");
      title.textContent = current
        ? "Departures · © Digitransit " + hhmm(entry.time) + " · Helsinki"
        : minimum
          ? "Update app to see departures"
          : pending
            ? "Checking departures…"
            : "Departures unavailable";
      const focused = node.contains(document.activeElement)
        ? document.activeElement.dataset
        : null;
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
      let shown, later;
      if (boarding) {
        // Even a later train with an identical headsign is a different
        // departure. Keep the planner time visible outside the board window.
        shown = values
          .filter(
            (row) =>
              (boarding.tripId
                ? row.tripId === boarding.tripId
                : String(row.line) === watched &&
                  (!destination || !row.to || row.to === destination)) &&
              (row.scheduledAt ?? row.at) === selectedTime,
          )
          .slice(0, 1);
        if (Number.isFinite(selectedTime))
          title.textContent =
            "Planned " +
            hhmm(selectedTime * 1000) +
            " · " +
            (current ? "© Digitransit · Helsinki" : title.textContent);
      } else if (watched) {
        const choices = values.filter(
          (row) =>
            String(row.line) === watched && (row.to || "") === destination,
        );
        // A live estimate can change. Identify a cancelled departure by its
        // trip and timetable time, never by its current row on the board.
        const exact = choices.find(
          (row) =>
            (row.scheduledAt ?? row.at) === selectedTime &&
            (!selectedTrip || row.tripId === selectedTrip),
        );
        shown = exact ? [exact] : [];
        if (current && (!exact || exact.cancelled)) {
          title.textContent =
            hhmm(selectedTime * 1000) +
            (exact ? " departure" : " missing from board") +
            " · © Digitransit";
          later = choices.find(
            (row) =>
              !row.cancelled &&
              (row.scheduledAt ?? row.at) > selectedTime &&
              (!selectedTrip || row.tripId !== selectedTrip),
          );
          if (later) shown.push(later);
        }
      } else shown = values.slice(0, 3);
      services = shown;
      notices.refresh();
      if (current && !shown.length)
        node.append(
          boarding
            ? "Planned departure not on this board"
            : watched
              ? "No matching departure on board"
              : "No upcoming departures",
        );
      if (shown.length && !watched)
        title.textContent =
          "Tap a line · © Digitransit " + hhmm(entry.time) + " Helsinki";
      for (const row of shown) {
        const alternative = row === later;
        if (alternative) {
          const label = document.createElement("small");
          label.textContent = "Later departure · tap to watch";
          node.append(label);
        }
        const line = document.createElement("button");
        line.disabled = !row.line || row.cancelled;
        if (!line.disabled) {
          line.dataset.watchLine = row.line;
          line.dataset.at = row.scheduledAt ?? row.at;
          line.setAttribute(
            "aria-label",
            "Watch line " + row.line + " · " + row.to + " · " + row.when,
          );
          line.setAttribute(
            "aria-pressed",
            String(!alternative && watched === String(row.line)),
          );
          line.onclick = () => select(row, alternative);
        }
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

      if (!boarding && watched && shown[0]?.cancelled && !later) {
        const none = document.createElement("small");
        none.textContent = "No later match on this board";
        node.append(none);
      }
      if (focused?.watchLine) {
        const buttons = Array.from(
          node.querySelectorAll("[data-watch-line]"),
        ).filter((b) => b.dataset.watchLine === focused.watchLine);
        (buttons.find((b) => b.dataset.at === focused.at) || buttons[0])?.focus(
          { preventScroll: true },
        );
      }
    }
    const departures = values
      .slice(0, 3)
      .filter((r) => !r.cancelled)
      .slice(0, 2);
    const led = departures.map(
      (r) => r.line + " " + (r.live ? r.minutes + " MIN" : r.when),
    );
    const text = led.join("|");
    if (text !== lastLed && (led.length || owner === key))
      paint(key, stop.code, led, departures[0]);
    lastLed = text;
  }
  async function tick() {
    if (document.hidden) return;
    const now = Date.now();
    if (
      !pending &&
      !minimum &&
      (now >= next || next > now + 40000) &&
      (!cache.has(id) ||
        cache.get(id).time > now + 10000 ||
        now - cache.get(id).time >= 35000)
    ) {
      pending = true;
      next = now + 40000;
      draw();
      try {
        const data = await apiPost(
          endpoint, "departures",
          id,
          controller.signal,
        );
        if (controller.signal.aborted) return;
        if (
          data.code === stop.code &&
          Number.isFinite(data.time) &&
          data.time <= Date.now() + 10000 &&
          data.time > Date.now() - 90000 &&
          Array.isArray(data.rows)
        ) {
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
    notices?.dispose();
    controller.abort();
    document.removeEventListener("visibilitychange", tick);
    if (owner === key) paint(key, stop.code, []);
  };
}

// A manually selected pole and the automatic electronic sign share one
// reader, including an in-flight request if the same sign is already nearby.
let endWalk, checkWalk, walkPick, walkFrame;
export function readWalkTimes(code, show) {
  const pick = (walkPick = { code, show });
  checkWalk?.();
  if (walkFrame?.code === code)
    show(walkFrame.rows, walkFrame.message, walkFrame.stop);
  return () => {
    if (walkPick !== pick) return;
    walkPick = null;
    checkWalk?.();
  };
}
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
      if (walkPick) nearest = walkPick.code;
      else
        for (const row of streetRegister.nearby(here.x, here.z)) {
          if (!row.shelter?.display) continue;
          const d = (row.x - here.x) ** 2 + (row.z - here.z) ** 2;
          if (d < range) {
            range = d;
            nearest = row.code;
          }
        }
    }
    if (nearest === selected) return;
    selected = nearest;
    walkFrame = null;
    close?.();
    close = null;
    const token = ++revision;
    if (nearest)
      loadStops()
        .then((stops) => {
          if (revision !== token) return;
          const s = stops.find((s) => s.code === nearest);
          if (s?.id)
            close = watchBoard(s, null, null, (rows, message) => {
              if (revision !== token) return;
              walkFrame = { code: nearest, rows, message, stop: s };
              if (walkPick?.code === nearest) walkPick.show(rows, message, s);
            });
          else {
            walkFrame = {
              code: nearest,
              rows: [],
              message: "No timetable for this pole",
            };
            if (walkPick?.code === nearest)
              walkPick.show([], walkFrame.message);
          }
        })
        .catch(() => {
          if (revision === token) {
            selected = null;
            if (walkPick?.code === nearest)
              walkPick.show([], "Departures unavailable");
          }
        });
  }
  checkWalk = check;
  const timer = setInterval(check, 3000);
  if (walkPick) check();
  endWalk = () => {
    clearInterval(timer);
    revision++;
    close?.();
    checkWalk = walkFrame = null;
    endWalk = null;
  };
}
