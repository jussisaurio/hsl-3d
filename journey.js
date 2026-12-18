import { boardingCheck } from "./journey-check.js";
import { legContexts } from "./alert-match.js";
import { attachNotices } from "./service-notices.js";
import { used } from "./metrics.js";
import { apiPost, refreshApp } from "./api-client.js";
import { fold, findStops } from "./stop-search.js";
import { at, transfers, transferLabel } from "./journey-timing.js";
import "./journey.css";
const clock = new Intl.DateTimeFormat("fi-FI", {
  timeZone: "Europe/Helsinki",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const time = (t) =>
  clock
    .format(new Date(t.estimated?.time || t.scheduledTime))
    .replace(".", ":");
// Some platform pairs share a code. Keep their track numbers visible
// after selection and when a walk links two platforms at the same station.
function track(s) {
  return s.platform ? " · track " + s.platform : "";
}
function coords({ x, z }) {
  return [
    (Math.atan(Math.sinh(Math.PI * (1 - (4742 + z / 1216) / 8192))) * 180) /
      Math.PI,
    ((x / 1216 + 9327 - 8192) * 360) / 16384,
  ];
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
  <form><label>From<input autocomplete="off" placeholder="Stop or station"></label>
  <button type="button" aria-label="Swap stops">⇅</button>
  <label>To<input autocomplete="off" placeholder="Stop or station"></label>
  <div class="matches"></div><div class="journey-actions"><button type="button" class="locate">◎ My location</button><button type="submit">Leave now</button></div></form>
  <small role="status"></small><div class="options"></div>`;
  const $ = (q) => panel.querySelector(q);
  const fields = [...panel.querySelectorAll("input")],
    points = [start, null],
    matches = $(".matches"),
    note = $("small"),
    output = $(".options"),
    submit = $("[type=submit]");
  let pending, editing, timer;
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
    for (const { flag, start, board, checks, first } of snapshots) {
      for (const check of checks) next = Math.min(next, check.tick(now));
      const departure =
        first?.current?.state === "estimated" ? first.current.departure : board;
      const cancelled = checks.find(
        (check) => check.current?.state === "cancelled",
      );
      const missed = checks.find((check) => check.missed);
      const message = cancelled
        ? cancelled.line + " cancelled"
        : missed
          ? "Transfer to " + missed.line + " no longer fits the plan"
          : now >= departure
            ? "Boarding time passed"
            : now >= start
              ? "Start time passed"
              : "";
      flag.hidden = !message;
      flag.textContent = message;
      if (start > now) next = Math.min(next, start);
      if (departure > now) next = Math.min(next, departure);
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
    pending?.abort();
    pending = null;
    pause();
    snapshots.length = noticeRows.length = 0;
    matches.replaceChildren();
    output.replaceChildren();
    submit.disabled = !points.every(Boolean);
    note.textContent = "HSL · Current local time in Helsinki, even in replay";
  }
  function choose(i, s) {
    points[i] = s;
    fields[i].value = s
      ? s.name + (s.code ? " · " + s.code : "") + track(s)
      : "";
    reset();
  }
  choose(0, start);
  $(".locate").onclick = () => {
    choose(0, myLocation());
    note.textContent = "Starting from your current position in the 3D map.";
    (points[1] ? submit : fields[1]).focus();
  };
  fields.forEach((field, i) => {
    field.onfocus = () => {
      if (editing !== field) matches.replaceChildren();
      editing = field;
      field.select();
    };
    field.oninput = () => {
      points[i] = null;
      reset();
      const term = fold(field.value);
      if (!term) return;
      const { x, z } = points[1 - i] || start;
      for (const s of findStops(stops, term, x, z, aliases).slice(0, 10)) {
        matches.append(
          button(
            [s.name, s.code, s.mode, s.platform && "track " + s.platform]
              .filter(Boolean)
              .join(" · "),
            () => {
              choose(i, s);
              (points[1 - i] ? submit : fields[1 - i]).focus();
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
  });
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
    const [a, b] = points;
    choose(0, b);
    choose(1, a);
    if (!b) fields[0].focus();
  };
  function render({ legs, duration }, i) {
    if (!legs.length) return;
    const item = document.createElement("details"),
      summary = document.createElement("summary");
    item.open = i === 0;
    const lines = legs.map((l) => l.route?.shortName).filter(Boolean);
    summary.textContent =
      time(legs[0].start) +
      " – " +
      time(legs.at(-1).end) +
      " · " +
      Math.round(duration / 60) +
      " min · " +
      (lines.join(" → ") || "Walk");
    const flag = document.createElement("b");
    flag.className = "journey-elapsed";
    summary.append(flag);
    const firstRide = legs.find((l) => l.mode !== "WALK");
    const plan = {
      checks: [],
      flag,
      start: at(legs[0].start),
      board: firstRide ? at(firstRide.start) : Infinity,
    };
    snapshots.push(plan);
    const changes = transfers(legs);
    item.append(summary);
    for (const [index, l] of legs.entries()) {
      const row = document.createElement("div"),
        title = document.createElement("strong"),
        sub = document.createElement("span");
      const walk = l.mode === "WALK";
      row.className = walk ? "journey-walk" : "journey-ride";
      const change = changes[index];
      if (change) {
        const margin = document.createElement("div");
        margin.className = "journey-margin";
        if (change.margin < 120000) margin.classList.add("tight");
        margin.textContent = transferLabel(change);
        row.append(margin);
      }
      title.textContent =
        time(l.start) +
        " · " +
        (walk
          ? "Walk " + Math.round(l.distance) + " m"
          : (l.route?.shortName || l.mode) +
            " → " +
            (l.headsign || l.to.name)) +
        (l.start.estimated?.time ? " · estimated" : "");
      sub.textContent =
        (walk ? "" : l.from.name + " → ") +
        (l.to.name === "Destination"
          ? points[1].name + track(points[1])
          : l.to.name) +
        " · " +
        time(l.end) +
        (l.end.estimated?.time ? " estimated" : "");
      row.append(title, sub);
      if (!walk) {
        const links = document.createElement("div");
        links.className = "journey-stops";
        for (const [role, place] of [
          ["Board", l.from],
          ["Exit", l.to],
        ]) {
          const id = place.stop?.gtfsId?.match(/^HSL:(\d+)$/)?.[1];
          const stop = id && stops.find((s) => s.id === Number(id));
          if (!stop) continue;
          const link = button(role + " · " + stop.code + track(stop), () => {
            const scroll = panel.scrollTop;
            panel.close();
            inspectStop(stop, {
              label: points[1].name,
              boarding:
                role === "Board" && l.route?.shortName
                  ? {
                      tripId: l.trip?.gtfsId,
                      line: String(l.route.shortName),
                      to: l.headsign || "",
                      scheduledAt: Date.parse(l.start.scheduledTime) / 1000,
                    }
                  : null,
              open() {
                document.body.append(panel);
                panel.showModal();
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
          format: (ms) => clock.format(ms).replace(".", ":"),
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
          if (l === firstRide) plan.first = check;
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
    if (submit.disabled) return;
    reset();
    const controller = (pending = new AbortController());
    submit.disabled = true;
    note.textContent = "Looking up departures…";
    try {
      const routes = await apiPost(
        endpoint,
        points.flatMap(coords),
        controller.signal,
      );
      if (controller.signal.aborted) return;
      used(routes.length ? "route" : "no_route");
      routes.forEach(render);
      if (snapshots.length) resume();
      note.textContent = routes.length
        ? "Scheduled unless estimated · © Digitransit · " +
          new Date().toLocaleString("en-GB", { timeZone: "Europe/Helsinki" }) +
          " Helsinki"
        : "No journeys found. Try another stop.";
    } catch (error) {
      if (controller.signal.aborted) return;
      used("route_error");
      if (error.minimum) {
        offerUpdate(error.minimum);
        return;
      }
      if (error.message === "update_server") {
        note.textContent =
          "The planner service is updating. Try again shortly.";
        return;
      }
      if (!controller.signal.aborted)
        note.textContent =
          error.message === "429"
            ? "Too many requests. Please retry shortly."
            : "Journey search unavailable. Please try again later.";
    } finally {
      if (!controller.signal.aborted) submit.disabled = false;
    }
  };
  panel.onkeydown = (e) => e.stopPropagation();
  $(".journey-title button").onclick = () => panel.close();
  panel.onclose = () => {
    pending?.abort();
    if (!panel.open) {
      pause();
      panel.remove();
    }
  };
  document.body.append(panel);
  panel.showModal();
  function offerUpdate(minimum, waiting = false) {
    note.textContent = waiting
      ? "The new app is still rolling out. Your stops are here. Try again shortly."
      : "This planner needs a newer app. Reload to restore both stops and retry.";
    output.replaceChildren(
      button("Update app", () => {
        try {
          refreshApp(
            "journey",
            minimum,
            points.map(({ x, z, name, code }) => ({ x, z, name, code })),
          );
        } catch {
          note.textContent =
            "This browser cannot save your stops for a reload. Refresh manually to update.";
        }
      }),
    );
  }
  if (recovery) {
    choose(1, recovery.data[1]);
    if (recovery.ready) $("form").requestSubmit();
    else offerUpdate(recovery.minimum, true);
  } else if (destination) {
    choose(1, destination);
    if (leaveNow) return $("form").requestSubmit();
    note.textContent =
      "From your position before opening this stop · Helsinki time";
    submit.focus();
  } else fields[1].focus();
}
