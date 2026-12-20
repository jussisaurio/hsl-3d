import { boardContexts } from "./alert-match.js";
import { attachNotices } from "./service-notices.js";
import { terminus } from "./stop-search.js";

// Keep one timetable reader while changing direction. The public feed
// doesn't consistently identify a trip, so a pick follows the destination.
export function walkBoard(host, endpoint, pick, choose) {
  const list = document.createElement("div");
  const hint = document.createElement("small");
  const alerts = document.createElement("aside");
  const reset = document.createElement("button");
  reset.className = "all-headsigns";
  reset.hidden = true;
  reset.onclick = () => {
    pick.to = "";
    choose(pick);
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
  host.replaceChildren(reset, list, others, hint, alerts);
  let frame,
    notices,
    shown = [];
  function render(rows, message, stop) {
    frame = [rows, message, stop];
    pick.stop = stop;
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
    shown = browsing ? different : matches.slice(0, 3);
    const focus =
      list.contains(document.activeElement) &&
      document.activeElement.dataset.service;
    list.replaceChildren();
    for (const row of shown) {
      const button = document.createElement("button");
      const when = row.cancelled
        ? "Cancelled"
        : (row.live ? "Live " : "Sched. ") + row.when;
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
      button.dataset.service = JSON.stringify([
        row.line,
        row.to,
        row.tripId,
        row.scheduledAt ?? row.at,
      ]);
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
          choose(pick);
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
      (list.querySelector("button:enabled") ? "Tap to wait · " : "") +
      "Helsinki time · © Digitransit";
    if (stop?.id) {
      if (!notices)
        notices = attachNotices(alerts, endpoint, (now) =>
          boardContexts(stop.id, shown, now),
        );
      else notices.refresh();
    }
  }
  return { render, close: () => notices?.dispose() };
}
