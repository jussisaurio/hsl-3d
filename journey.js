import { createDialog } from "./presentation/dialog.js";
import { createJourneySearch } from "./application/journey-search.js";
import { boardingCheck } from "./presentation/journey-check.js";
import { journeyProgress } from "./application/journey-check.js";
import { stopId } from "./domain/stop-id.js";
import { legContexts } from "./domain/notices.js";
import { attachNotices } from "./service-notices.js";
import { used } from "./metrics.js";
import { apiPost, refreshApp } from "./api-client.js";
import { fold, findStops } from "./stop-search.js";
import {
  boardingVisit,
  tightTransfer,
  transferLabel,
} from "./domain/journey.js";
import "./journey.css";
const clock = new Intl.DateTimeFormat("fi-FI", {
  timeZone: "Europe/Helsinki",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const time = (ms) => clock.format(ms).replace(".", ":");
// Some platform pairs share a code. Keep their track numbers visible
// after selection and when a walk links two platforms at the same station.
function track(s) {
  return s.platform ? " · track " + s.platform : "";
}
function button(label, click) {
  const el = document.createElement("button");
  el.type = "button";
  el.textContent = label;
  el.onclick = click;
  return el;
}
export function journey({
  recovery,
  opener,
  myLocation,
  destination,
  leaveNow,
  start,
  stops,
  aliases,
  inspectStop,
  endpoint,
}) {
  const panel = document.createElement("dialog");
  used("planner");
  panel.id = "journey";
  panel.setAttribute("aria-label", "Journey planner");
  panel.innerHTML = `<div class="journey-title"><strong>Journey planner</strong><button aria-label="Close planner">×</button></div>
  <form><label>From<input name="from" autocomplete="off" placeholder="Stop or station"></label>
  <button type="button" aria-label="Swap stops">⇅</button>
  <label>To<input name="to" autocomplete="off" placeholder="Stop or station"></label>
  <div class="matches"></div><div class="journey-actions"><button type="button" class="locate">◎ My location</button><button type="submit">Leave now</button></div></form>
  <small role="status"></small><div class="options"></div>`;
  const $ = (q) => panel.querySelector(q);
  const search = createJourneySearch({
    start,
    destination,
    recovery,
    request: (data, signal) => apiPost(endpoint, "journey", data, signal),
  });
  const fields = { from: $('input[name="from"]'), to: $('input[name="to"]') },
    matches = $(".matches"),
    note = $("small"),
    output = $(".options"),
    submit = $("[type=submit]");
  let editing, timer;
  const snapshots = [],
    noticeRows = [];
  function pause() {
    for (const plan of snapshots)
      for (const check of plan.checks) check.pause();
    for (const item of noticeRows) {
      item.view?.dispose();
      item.view = null;
    }
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", markTimes);
  }
  // An old plan remains useful on board. Keep it open and let the rider
  // decide whether to request new options.
  function markTimes() {
    clearTimeout(timer);
    if (!panel.open || document.hidden || !snapshots.length) return;
    const now = Date.now();
    let next = Infinity;
    for (const plan of snapshots) {
      const progress = journeyProgress(plan, now);
      next = Math.min(next, progress.next);
      plan.flag.hidden = !progress.message;
      plan.flag.textContent = progress.message;
    }
    if (Number.isFinite(next)) timer = setTimeout(markTimes, next - now + 20);
  }
  function resume() {
    for (const item of noticeRows)
      if (!item.view) {
        const host = document.createElement("aside");
        item.row.append(host);
        item.view = attachNotices(host, endpoint, () => item.contexts);
      }
    document.addEventListener("visibilitychange", markTimes);
    markTimes();
  }
  function reset() {
    pause();
    snapshots.length = noticeRows.length = 0;
    matches.replaceChildren();
    output.replaceChildren();
    submit.disabled = !search.ready();
    note.textContent = "HSL · Current local time in Helsinki, even in replay";
  }
  function syncFields() {
    for (const [side, field] of Object.entries(fields)) {
      const s = search[side];
      field.value = s ? s.name + (s.code ? " · " + s.code : "") + track(s) : "";
    }
    reset();
  }
  syncFields();
  $(".locate").onclick = () => {
    search.select("from", myLocation());
    syncFields();
    note.textContent = "Starting from your current position in the 3D map.";
    (search.to ? submit : fields.to).focus();
  };
  for (const [side, field] of Object.entries(fields)) {
    const other = side === "from" ? "to" : "from";
    field.onfocus = () => {
      if (editing !== field) matches.replaceChildren();
      editing = field;
      field.select();
    };
    field.oninput = () => {
      search.select(side, null);
      reset();
      const term = fold(field.value);
      if (!term) return;
      const { x, z } = search[other] || search.origin;
      for (const s of findStops(stops, term, x, z, aliases).slice(0, 10)) {
        matches.append(
          button(
            [s.name, s.code, s.mode, s.platform && "track " + s.platform]
              .filter(Boolean)
              .join(" · "),
            (event) => {
              if (!matches.contains(event.currentTarget)) return;
              search.select(side, s);
              syncFields();
              (search[other] ? submit : fields[other]).focus();
            },
          ),
        );
      }
      if (!matches.childElementCount)
        note.textContent = "No matching stops in the mapped area.";
    };
    field.onkeydown = (e) => {
      if (
        !matches.firstChild ||
        e.isComposing ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey
      )
        return;
      if (e.key === "Enter") {
        e.preventDefault();
        if (!e.repeat) matches.firstChild.click();
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        (e.key === "ArrowDown"
          ? matches.firstChild
          : matches.lastChild
        ).focus();
      } else if (e.key === "Escape") {
        e.preventDefault();
        matches.replaceChildren();
      }
    };
  }
  matches.onkeydown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
    if (e.key === "Escape") {
      e.preventDefault();
      matches.replaceChildren();
      editing.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const next =
        e.key === "ArrowUp"
          ? e.target.previousElementSibling
          : e.target.nextElementSibling;
      (next || editing).focus();
    }
  };
  $("[aria-label='Swap stops']").onclick = () => {
    search.swap();
    syncFields();
    if (!search.from) fields.from.focus();
  };
  function render(
    { steps, duration, lines, start, end, firstRide },
    i,
    target,
  ) {
    const item = document.createElement("details"),
      summary = document.createElement("summary");
    item.open = i === 0;
    summary.textContent =
      time(start) +
      " – " +
      time(end) +
      " · " +
      Math.round(duration / 60) +
      " min · " +
      (lines.join(" → ") || "Walk");
    const flag = document.createElement("b");
    flag.className = "journey-elapsed";
    summary.append(flag);
    const plan = {
      checks: [],
      flag,
      start,
      board: firstRide?.start ?? Infinity,
    };
    snapshots.push(plan);
    item.append(summary);
    for (const step of steps) {
      const { leg: l, walk, line, change } = step;
      const row = document.createElement("div"),
        title = document.createElement("strong"),
        sub = document.createElement("span");
      row.className = walk ? "journey-walk" : "journey-ride";
      if (change) {
        const margin = document.createElement("div");
        margin.className = "journey-margin";
        if (change.margin < tightTransfer) margin.classList.add("tight");
        margin.textContent = transferLabel(change);
        row.append(margin);
      }
      title.textContent =
        time(step.start) +
        " · " +
        (walk
          ? "Walk " + Math.round(l.distance) + " m"
          : line + " → " + (l.headsign || l.to.name)) +
        (l.start.estimated?.time ? " · estimated" : "");
      sub.textContent =
        (walk ? "" : l.from.name + " → ") +
        (l.to.name === "Destination"
          ? target.name + track(target)
          : l.to.name) +
        " · " +
        time(step.end) +
        (l.end.estimated?.time ? " estimated" : "");
      row.append(title, sub);
      if (!walk) {
        const links = document.createElement("div");
        links.className = "journey-stops";
        for (const [role, place, boarding] of [
          ["Board", l.from, l.route?.shortName ? boardingVisit(l) : null],
          ["Exit", l.to, null],
        ]) {
          const id = stopId(place.stop?.gtfsId);
          const stop = id && stops.find((s) => s.id === id);
          if (!stop) continue;
          const link = button(role + " · " + stop.code + track(stop), () => {
            const scroll = panel.scrollTop;
            dialog.close();
            inspectStop(stop, {
              label: target.name,
              boarding,
              open(button) {
                dialog.open(button);
                resume();
                link.focus({ preventScroll: true });
                panel.scrollTop = scroll;
              },
            });
          });
          link.setAttribute(
            "aria-label",
            "View " +
              place.name +
              " " +
              stop.code +
              track(stop) +
              " in 3D · " +
              role,
          );
          links.append(link);
        }
        const check = boardingCheck({
          leg: l,
          change,
          links,
          row,
          endpoint,
          button,
          format: time,
          refresh: markTimes,
          replan() {
            $("form").requestSubmit();
            panel.scrollTop = 0;
          },
          upgrade: (minimum) => {
            pause();
            offerUpdate(minimum);
          },
        });
        if (check) {
          plan.checks.push(check);
          if (step === firstRide) plan.first = check;
        }
        if (links.childElementCount)
          row.insertBefore(links, row.querySelector("output"));
        noticeRows.push({ row, contexts: legContexts(l) });
      }
      item.append(row);
    }
    output.append(item);
  }
  $("form").onsubmit = async (e) => {
    e.preventDefault();
    if (!search.ready()) return;
    reset();
    submit.disabled = true;
    note.textContent = "Looking up departures…";
    const result = await search.search();
    if (!result || !panel.open) return;
    submit.disabled = !search.ready();
    const { routes, target, failure, minimum } = result;
    if (minimum || failure) {
      used("route_error");
      if (minimum) return offerUpdate(minimum);
      note.textContent = {
        limited: "Too many requests. Please retry shortly.",
        updating: "The planner service is updating. Try again shortly.",
        unavailable: "Journey search unavailable. Please try again later.",
      }[failure];
      return;
    }
    try {
      routes.forEach((route, i) => render(route, i, target));
      if (snapshots.length) resume();
      used(snapshots.length ? "route" : "no_route");
      note.textContent = snapshots.length
        ? "Scheduled unless estimated · © Digitransit · " +
          new Date().toLocaleString("en-GB", { timeZone: "Europe/Helsinki" }) +
          " Helsinki"
        : "No journeys found. Try another stop.";
    } catch (error) {
      reset();
      used("route_error");
      note.textContent = "Journey search unavailable. Please try again later.";
      console.error(error);
    }
  };
  const dialog = createDialog(panel, {
    closeButton: $(".journey-title button"),
    dispose() {
      search.cancel();
      pause();
    },
  });
  dialog.open(opener);
  function offerUpdate(minimum, waiting = false) {
    note.textContent = waiting
      ? "The new app is still rolling out. Your stops are here. Try again shortly."
      : "This planner needs a newer app. Reload to restore both stops and retry.";
    output.replaceChildren(
      button("Update app", () => {
        try {
          refreshApp("journey", minimum, search.recoveryData());
        } catch {
          note.textContent =
            "This browser cannot save your stops for a reload. Refresh manually to update.";
        }
      }),
    );
  }
  if (recovery) {
    if (recovery.ready) $("form").requestSubmit();
    else offerUpdate(recovery.minimum, true);
  } else if (destination) {
    if (leaveNow) return $("form").requestSubmit();
    note.textContent =
      "From your position before opening this stop · Helsinki time";
    submit.focus();
  } else fields.to.focus();
}
