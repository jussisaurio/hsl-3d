import { stopReference } from "./domain/stop-reference.js";
import { createDepartureFeed } from "./application/departure-feed.js";
import {
  boardSelection,
  departureSelection,
  scheduledTime,
  visitKey,
} from "./domain/departure-board.js";
import { walkDepartures } from "./application/walk-departures.js";
import { streetRegister } from "./street-register.js";
import { boardContexts } from "./domain/notices.js";
import { attachNotices } from "./service-notices.js";
import { apiPost } from "./api-client.js";
import { endpoint } from "./transit-endpoint.js";
import { refreshStopBoard } from "./stops.js";
import { departureSigns } from "./application/departure-signs.js";
import { loadStops } from "./stop-register.js";
const clock = new Intl.DateTimeFormat("fi-FI", {
  timeZone: "Europe/Helsinki",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const hhmm = (ms) => clock.format(ms).replace(".", ":");
const feed = createDepartureFeed({
  document,
  format: hhmm,
  request: (id, signal) => apiPost(endpoint, "departures", id, signal),
  display(ref, lines, next) {
    if (departureSigns.update(ref, lines, next)) refreshStopBoard(ref);
  },
});

export function watchBoard(stop, node, filter) {
  if (!endpoint || !stop.id) return () => {};
  let services = [],
    frame,
    disposed = false;
  const host = document.createElement("aside");
  node.after(host);
  const notices = attachNotices(host, endpoint, (now) =>
    boardContexts(stop.id, services, now),
  );
  let selected = filter.boarding,
    planned = !!selected;
  function select(row, replace = false) {
    if (disposed || !frame) return;
    const previous = selected;
    planned = false;
    selected =
      row && (!selected || replace) ? departureSelection(row) : undefined;
    filter.change(selected?.line || "", selected?.to || "");
    draw(frame);
    if (selected) filter.clear.focus({ preventScroll: true });
    else {
      const buttons = Array.from(node.querySelectorAll("[data-watch-line]"));
      (
        buttons.find(
          (b) => previous && b.dataset.visit === visitKey(previous),
        ) || buttons[0]
      )?.focus({ preventScroll: true });
    }
  }
  filter.clear.onclick = () => select(null);
  if (selected) filter.change(selected.line, selected.to || "");

  function draw(entry) {
    frame = entry;
    const current = entry.time !== undefined,
      minimum = entry.minimum;
    const watched = selected?.line;
    const title = document.createElement("small");
    title.textContent = current
      ? "Departures · © Digitransit " + hhmm(entry.time) + " · Helsinki"
      : entry.message;
    const focused = node.contains(document.activeElement)
      ? document.activeElement.dataset
      : null;
    node.replaceChildren(title);
    if (minimum) {
      const reload = document.createElement("button");
      reload.textContent = "Update app";
      reload.onclick = () => {
        const url = new URL(location.href);
        url.searchParams.set("stop", stopReference(stop));
        url.searchParams.set("appUpdate", crypto.randomUUID());
        location.replace(url);
      };
      node.append(reload);
    }
    const { shown, later, missing, conflict } = boardSelection(
      entry,
      selected,
      planned,
    );
    if (planned && Number.isFinite(selected.scheduledAt))
      title.textContent =
        "Planned " +
        hhmm(selected.scheduledAt * 1000) +
        " · " +
        (current ? "© Digitransit · Helsinki" : title.textContent);
    else if (
      current &&
      !conflict &&
      selected &&
      (missing || shown[0]?.cancelled)
    )
      title.textContent =
        hhmm(selected.scheduledAt * 1000) +
        (missing ? " missing from board" : " departure") +
        " · © Digitransit";
    services = shown;
    notices.refresh();
    if (current && !shown.length)
      node.append(
        conflict
          ? "Conflicting departure reports"
          : planned
            ? "Planned departure not on this board"
            : watched
              ? "No matching departure on board"
              : entry.message,
      );
    if (shown.length && !watched)
      title.textContent =
        "Departures · © Digitransit " + hhmm(entry.time);
    for (const row of shown) {
      const alternative = row === later;
      if (alternative) {
        const label = document.createElement("small");
        label.textContent = "Later departure · tap to watch";
        node.append(label);
      }
      const line = document.createElement("button");
      line.classList.toggle("live", !!row.live && !row.cancelled);
      line.disabled = !row.line || row.cancelled;
      if (!line.disabled) {
        line.dataset.watchLine = row.line;
        line.dataset.at = scheduledTime(row);
        line.dataset.visit = visitKey(row);
        line.setAttribute(
          "aria-label",
          "Watch line " + row.line + " · " + row.to + " · " + row.when,
        );
        line.setAttribute(
          "aria-pressed",
          String(!alternative && watched === String(row.line)),
        );
        line.onclick = () => {
          if (node.contains(line)) select(row, alternative);
        };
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

    if (!planned && watched && shown[0]?.cancelled && !later) {
      const none = document.createElement("small");
      none.textContent = "No later match on this board";
      node.append(none);
    }
    if (focused?.watchLine) {
      const sameVisit = Array.from(
        node.querySelectorAll("[data-watch-line]"),
      ).find((button) => button.dataset.visit === focused.visit);
      sameVisit?.focus({ preventScroll: true });
    }
  }
  let release;
  try {
    release = feed.watch(stop, draw);
    return close;
  } catch (error) {
    close();
    throw error;
  }
  function close() {
    if (disposed) return;
    disposed = true;
    filter.clear.onclick = null;
    try {
      release?.();
    } finally {
      notices.dispose();
      host.remove();
    }
  }
}

const reader = walkDepartures({
  nearby: (x, z) => streetRegister.nearby(x, z),
  loadStops,
  watch: (stop, draw) =>
    feed.watch(stop, (frame) => draw(frame.rows, frame.message)),
});
// A camera near a display reads it like a walker does. Both use one feed, so
// a stop is never asked for twice.
export function cameraBoards(position) {
  if (!endpoint) return;
  walkDepartures({
    nearby: (x, z) => streetRegister.nearest(x, z),
    loadStops,
    watch: (stop, draw) => feed.watch(stop, (frame) => draw(frame.rows, frame.message)),
  }).start(position);
}
export const readWalkTimes = reader.select;
export function walkBoards(position) {
  return endpoint ? reader.start(position) : () => {};
}
