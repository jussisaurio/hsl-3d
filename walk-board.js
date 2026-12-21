import { laterDeparture, visitKey } from "./domain/departure-board.js";
import { boardContexts } from "./domain/notices.js";
import { attachNotices } from "./service-notices.js";
import { terminus } from "./domain/gtfs.js";

function forecast(row) {
  return row.cancelled
    ? "Cancelled " + row.cancelledAt
    : (row.live ? "Live " : "Sched. ") + row.when;
}

// Only collapse a board with one unambiguous direction. A later short
// turn isn't a replacement for a cancelled through service.
function waitPreview(matches, next) {
  const first = matches[0];
  const end = terminus(first?.to);
  if (!end || matches.some((row) => terminus(row.to) !== end)) return "";
  const name = first.to.split(/\s+via\s+/i, 1)[0];
  if (!first.cancelled) return name + " · " + forecast(first);

  return (
    name +
    " · " +
    forecast(first) +
    " · " +
    (next ? "Next " + forecast(next) : "No later departure listed")
  );
}

// Keep one timetable reader while changing direction. The public feed
// doesn't consistently identify a trip, so a pick follows the destination.
export function walkBoard(host, endpoint, initial, choose) {
  const pick = { wanted: initial.wanted, to: initial.to };
  let closed = false,
    noticeStop;
  const list = document.createElement("div");
  const hint = document.createElement("small");
  const reset = document.createElement("button");
  reset.className = "all-headsigns";
  reset.hidden = true;
  reset.onclick = () => {
    pick.to = "";
    choose({ ...pick });
    render(...frame);
    list.querySelector("button:enabled")?.focus({ preventScroll: true });
  };
  // Inspect the rest of the same pole's board without dropping the
  // requested ride. Change boarding preference only on an explicit pick.
  const others = document.createElement("button");
  others.className = "other-lines";
  let browsing = false;
  others.onclick = () => {
    browsing = !browsing;
    render(...frame);
    host.scrollTop = 0;
    (list.querySelector("button:enabled") || others).focus({
      preventScroll: true,
    });
  };
  const toggle = document.createElement("button");
  toggle.className = "wait-preview";
  toggle.setAttribute("aria-live", "polite");
  const details = document.createElement("div");
  details.className = "wait-details";
  details.append(reset, list, others);
  let expanded = !pick.wanted;
  toggle.onclick = () => {
    expanded = !expanded;
    render(...frame);
    host.scrollTop = 0;
  };
  host.replaceChildren(toggle, details, hint);
  let frame,
    notices,
    shown = [];
  function render(rows, message, stop) {
    if (closed) return;
    frame = [rows, message, stop];
    const destination = terminus(pick.to);
    const different = rows.filter(
      (row) =>
        row.line &&
        !row.cancelled &&
        String(row.line) !== pick.wanted &&
        terminus(row.to),
    );
    if (!pick.wanted || !different.length) browsing = false;
    others.hidden = !pick.wanted || !different.length;
    others.textContent = browsing
      ? "← Back to " + pick.wanted
      : "Other lines here";
    others.setAttribute("aria-expanded", String(browsing));
    reset.hidden = browsing || !destination;
    reset.textContent = destination ? "← All directions on " + pick.wanted : "";
    const matches = rows.filter(
      (row) =>
        (!pick.wanted || String(row.line) === pick.wanted) &&
        (!destination || terminus(row.to) === destination),
    );
    const next =
      !browsing &&
      pick.wanted &&
      matches[0]?.cancelled &&
      laterDeparture(matches, matches[0], terminus);
    const preview = !browsing && pick.wanted && waitPreview(matches, next);
    toggle.hidden = !preview;
    details.hidden = !!preview && !expanded;
    toggle.setAttribute("aria-expanded", String(!details.hidden));
    toggle.textContent = details.hidden ? preview + "  ›" : "Hide timetable";
    toggle.classList.toggle(
      "interrupted",
      !!matches[0]?.cancelled && details.hidden,
    );
    shown = browsing ? different : pick.wanted ? matches : matches.slice(0, 3);
    const focus =
      list.contains(document.activeElement) &&
      document.activeElement.dataset.service;
    list.replaceChildren();
    for (const row of shown) {
      const button = document.createElement("button");
      const when = forecast(row);
      for (const text of [row.line, row.to || "—", when]) {
        const cell = document.createElement("span");
        cell.textContent = text;
        button.append(cell);
      }
      button.dataset.state = row.cancelled
        ? "cancelled"
        : row.live
          ? "live"
          : "scheduled";
      button.dataset.service = visitKey(row);
      button.disabled =
        (!browsing && !!destination) ||
        !!row.cancelled ||
        !row.line ||
        !terminus(row.to);
      if (!button.disabled) {
        const label = row.line + " → " + row.to;
        button.title = "Wait for " + label;
        button.setAttribute("aria-label", button.title + " · " + when);
        button.onclick = () => {
          if (!button.isConnected) return;
          browsing = false;
          pick.wanted = String(row.line);
          pick.to = row.to;
          expanded = true;
          choose({ ...pick });
          render(...frame);
          reset.focus({ preventScroll: true });
        };
      }
      list.append(button);
      if (button.dataset.service === focus)
        button.focus({ preventScroll: true });
    }
    if (!shown.length)
      list.textContent = rows.length
        ? "No matching departure on this board"
        : message;
    if (browsing) list.prepend("Other lines · check your destination");
    hint.textContent =
      (details.hidden
        ? "Show times · "
        : list.querySelector("button:enabled")
          ? "Tap to wait · "
          : "") + "Helsinki time · © Digitransit";
    if (noticeStop !== stop?.id) {
      notices?.dispose();
      notices = undefined;
      noticeStop = stop?.id;
      if (noticeStop) {
        const alerts = document.createElement("aside");
        host.append(alerts);
        notices = attachNotices(alerts, endpoint, (now) =>
          boardContexts(stop.id, shown, now),
        );
      }
    } else notices?.refresh();
  }
  function close() {
    if (closed) return;
    closed = true;
    notices?.dispose();
    if (toggle.parentNode === host) host.replaceChildren();
  }
  return { render, close };
}
