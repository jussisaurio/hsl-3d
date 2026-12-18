import { deadline } from "./deadline.mjs";
import { suggestions } from "./meeting.mjs";
import { endpoint } from "../transit-endpoint.js";
import { destinationSearch, boardingGap, interval } from "./destination.mjs";
import shoreURL from "./shore.pack?url";
import schedule from "./network.pack?url";
import "./reach.css";
import mapURL from "../pulse-map.webp";
const date = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  day: "numeric",
  month: "short",
});
const tile = 1216;
const xOf = (lon) => ((lon * 16384) / 360 + 8192 - 9327) * tile;
const yOf = (lat) =>
  (8192 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) - 4742) *
  tile;

const time = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const mode = { 0: "Tram", 1: "Metro", 3: "Bus", 4: "Ferry", 109: "Train" };
const labels = ["10", "20", "30", "60"],
  colors = ["#9affb6", "#55e4f2", "#ffc967", "#ec89cb"];
const hubs = [
  1020501, 4530501, 4610501, 2211601, 1453601, 1174501, 2111502, 2611502,
  9040501, 1541603, 1040601, 1520702,
];
function locationOf({ x, z, name }) {
  return {
    lat:
      (Math.atan(Math.sinh(Math.PI * (1 - (4742 + z / 1216) / 8192))) * 180) /
      Math.PI,
    lon: ((x / 1216 + 9327 - 8192) * 360) / 16384,
    name,
  };
}
export function reach(api, { page, button }) {
  let origin = locationOf(api.myLocation()),
    reverse = false,
    friend = -1,
    choosing = false,
    pair,
    choices,
    preference,
    otherPath,
    expiry,
    minutes = 30,
    delay = 0,
    stops,
    first,
    last,
    mapScale,
    ox,
    oy,
    arrivals,
    offshore,
    at,
    revision = 0,
    id = 0,
    selected = -1,
    reveal = false,
    destination = -1,
    lookup,
    legs = null,
    approach,
    scale,
    cx,
    cy,
    frame = 0,
    drag,
    closed = false;
  let landmarks = [];
  function other() {
    const [, code, name, lat, lon] = stops[friend];
    return { lat, lon, name: name + " " + code };
  }
  function meetAt(key) {
    const i = choices[key];
    if (i < 0) return;
    reveal = false;
    pick(i, key);
    canvas.scrollIntoView({ block: "nearest" });
  }
  const actions = {
    reverse() {
      reverse = !reverse;
      preference = null;
      friend = destination = -1;
      delay = 0;
      if (reverse) minutes = 60;
      search();
    },
    midnight() {
      by.value = "00:00";
      search();
    },
    apply() {
      search();
    },
    meet() {
      if (friend >= 0) {
        friend = destination = -1;
        search(at);
      } else {
        choosing = !choosing;
        resetField();
        press();
        if (choosing) field.focus();
      }
    },
    earliest() {
      meetAt("earliest");
    },
    balanced() {
      meetAt("balanced");
    },
    liveB(b) {
      return actions.live(b, other());
    },
    reset() {
      origin = locationOf(api.myLocation());
      search();
    },
    async live(b, from = origin) {
      if (selected < 0 || !endpoint) return;
      const i = selected,
        request = id;
      const current = () => !closed && request === id && selected === i;
      const [, code, name, lat, lon] = stops[i];
      const label = b.textContent;
      b.disabled = true;
      b.textContent = "Opening…";
      try {
        const fixed = { x: xOf(from.lon), z: yOf(from.lat), name: from.name };
        const stop = { x: xOf(lon), z: yOf(lat), name, code };
        await api.checkJourney({
          start: reverse ? stop : fixed,
          destination: reverse ? fixed : stop,
          leaveNow: true,
          current,
        });
        if (current()) b.textContent = label;
      } catch {
        if (current()) b.textContent = "Retry planner";
      } finally {
        if (current()) b.disabled = false;
      }
    },
    start() {
      if (selected < 0) return;
      const s = stops[selected];
      friend = destination = -1;
      origin = { lat: s[3], lon: s[4], name: s[2] + " " + s[1] };
      search();
    },
    plus() {
      zoom(1.7);
    },
    minus() {
      zoom(1 / 1.7);
    },
    fit() {
      if (arrivals) fit();
    },
    previous() {
      step(-1);
    },
    next() {
      step(1);
    },
  };
  for (const m of labels)
    actions["m" + m] = () => {
      minutes = Number(m);
      if (arrivals) filter();
    };
  for (const d of [0, 30, 60])
    actions["d" + d] = () => {
      delay = d;
      search();
    };
  page(
    "How far can I get?",
    `
 <div class="reach-intro"><div class="reach-origin"></div>${button("reverse", "Arrive here by")}${button("meet", "Meet a friend")}</div>
 <div class="reach-row reach-by" hidden><label>By <input type="time" aria-label="Arrive by in Helsinki" value="00:00" required></label>${button("apply", "Set time")}${button("midnight", "Midnight")}</div>
 <div class="reach-hint" hidden>Next Helsinki time. Dots show starting stops in the selected window before your deadline. Scheduled trips only. Allow extra time to board.</div>
 <div class="reach-row">${button("reset", "Map origin")}${button("d0", "Now")}${button("d30", "+30m")}${button("d60", "+1h")}</div>
 <div class="reach-status" role="status">Reading HSL timetables…</div>
 <div class="reach-search">
   <input type="search" placeholder="Find a stop or code" aria-label="Destination name or stop code" autocomplete="off" maxlength="80" disabled>
   <div class="reach-hits" aria-live="polite"></div>
 </div>
 <div class="reach-meeting" hidden><div class="reach-row">${button("earliest", "Earliest meeting")}${button("balanced", "Least waiting")}</div>Least waiting compares stops within five minutes of the earliest meeting in this window. Dots show when both can arrive.<b></b></div>
 <div class="reach-chart">
 <canvas width="720" height="580" role="img" aria-label="Reachable stop points, north up. Use the arrows below to browse."></canvas>
 <div>${button("plus", "+")}${button("minus", "−")}${button("fit", "Fit")}</div>
 </div>
 <div class="reach-row">${labels.map((m, i) => button("m" + m, '<i style="background:' + colors[i] + '"></i>' + m + " min")).join("")}</div>
 <div class="reach-row reach-picker">${button("previous", "‹")}<div aria-live="polite"></div>${button("next", "›")}</div>
 <div class="reach-row reach-actions" hidden>
 ${button("start", "Start from here")}${endpoint ? button("live", "Check live now") + button("liveB", "Live from B") : ""}
 </div>
 <div class="reach-options" hidden><div>Leave origin → arrive · timetable</div><div class="reach-row"></div></div>
 <div class="reach-route"></div>
 <p>Helsinki timetable snapshot. Dashes estimate walks up to 850 m at the map end or 350 m to transfer, plus a minute to change. Mapped shorelines and bridges guide walks in the Helsinki area. Elsewhere walks are straight-line estimates. Other barriers and live delays are ignored.</p>
 <p>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> via OpenFreeMap · Adapted from <a href="https://www.hsl.fi/en/opendata" target="_blank" rel="noopener">Helsingin seudun liikenne (HSL)</a> GTFS · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> · <span class="reach-date"></span></p>`,
    actions,
    "reach",
  );
  const el = (q) => document.querySelector("#excursion.reach " + q),
    go = (k) => el('[data-go="' + k + '"]');
  const status = el(".reach-status"),
    picker = el(".reach-picker div"),
    options = el(".reach-options"),
    route = el(".reach-route"),
    canvas = el("canvas"),
    ctx = canvas.getContext("2d"),
    actionsRow = el(".reach-actions");
  if (endpoint)
    go("live").title =
      "Check departures now with Digitransit using these two map positions";
  const by = el(".reach-by input");
  by.onkeydown = (e) => {
    if (e.key === "Enter") search();
  };
  const field = el(".reach-search input"),
    hits = el(".reach-hits");
  function resetField() {
    field.value = "";
    hits.replaceChildren();
  }
  field.oninput = () => {
    hits.replaceChildren();
    if (!arrivals || field.value.trim().length < 2) return;
    lookup ??= destinationSearch(stops);
    const matches = lookup(field.value, arrivals);
    if (!matches.length)
      hits.textContent = "No matching stop in this timetable.";
    for (const i of matches) {
      const s = stops[i],
        row = document.createElement("button"),
        name = document.createElement("span"),
        duration = document.createElement("b");
      name.textContent =
        s[2] + " · " + s[1] + (mode[s[5]] ? " · " + mode[s[5]] : "");
      duration.textContent =
        arrivals[i] < 0 ? "None in 1 h" : Math.ceil(arrivals[i] / 60) + " min";
      if (reverse && arrivals[i] >= 0)
        duration.textContent =
          at - arrivals[i] * 1000 < Date.now()
            ? "Passed"
            : time.format(at - arrivals[i] * 1000);
      if (choosing) duration.textContent = "Start B";
      row.append(name, duration);
      row.onclick = () => {
        if (choosing) {
          field.blur();
          friend = i;
          preference = "earliest";
          destination = -1;
          search(at);
          return;
        }
        reveal = true;
        preference = null;
        field.blur();
        resetField();
        if (arrivals[i] > minutes * 60) {
          minutes = Number(labels.find((m) => arrivals[i] <= m * 60));
          destination = i;
          filter();
        } else pick(i);
        picker.scrollIntoView({ block: "nearest" });
      };
      hits.append(row);
    }
  };
  el(".reach-search").onkeydown = (e) => {
    if (e.isComposing) return;
    const rows = [...hits.children],
      index = rows.indexOf(e.target);
    if (e.key === "Escape" && choosing && !field.value) {
      actions.meet();
      go("meet").focus();
    } else if (e.key === "Escape" && field.value) {
      resetField();
      field.focus();
    } else if (e.key === "Enter" && e.target === field) rows[0]?.click();
    else if (e.key === "ArrowDown" && rows.length)
      rows[Math.min(index + 1, rows.length - 1)].focus();
    else if (e.key === "ArrowUp" && index >= 0)
      (rows[index - 1] || field).focus();
    else return;
    e.preventDefault();
    e.stopPropagation();
  };
  const worker = new Worker(new URL("./reach.worker.mjs", import.meta.url), {
    type: "module",
  });
  const map = new Image();
  map.onload = draw;
  map.src = mapURL;
  let list = [],
    x,
    y;
  actionsRow.hidden = true;
  go("plus").ariaLabel = "Zoom in";
  go("minus").ariaLabel = "Zoom out";
  go("previous").ariaLabel = "Previous stop";
  go("next").ariaLabel = "Next stop";
  function press() {
    go("reverse").hidden = choosing || friend >= 0;
    go("reverse").textContent = reverse ? "Depart from here" : "Arrive here by";
    el(".reach-by").hidden = el(".reach-hint").hidden = !reverse;
    go("meet").hidden = reverse;
    go("reset").textContent = reverse ? "Use map as destination" : "Map origin";
    go("start").textContent = reverse ? "Make destination" : "Start from here";
    for (const d of [0, 30, 60]) go("d" + d).hidden = reverse;
    el(".reach-origin").textContent = reverse
      ? "To · " + origin.name
      : friend >= 0
        ? "A · " + origin.name + " / B · " + other().name
        : origin.name;
    go("meet").textContent =
      friend >= 0 ? "End meetup" : choosing ? "Cancel" : "Meet a friend";
    go("meet").disabled = !arrivals && friend < 0;
    field.placeholder = reverse
      ? "Starting stop or code"
      : choosing
        ? "Friend’s starting stop or code"
        : friend >= 0
          ? "Find a meeting stop"
          : "Find a stop or code";
    field.setAttribute(
      "aria-label",
      reverse
        ? "Starting stop or code"
        : choosing
          ? "Friend’s starting stop"
          : friend >= 0
            ? "Meeting stop"
            : "Destination name or stop code",
    );
    el(".reach-options > div").textContent =
      friend >= 0
        ? "Leave together → both arrive · timetable"
        : "Leave origin → arrive · timetable";
    go("start").hidden = friend >= 0;
    if (endpoint) go("liveB").hidden = friend < 0;
    for (const d of [0, 30, 60])
      go("d" + d).setAttribute("aria-pressed", delay === d);
    for (const m of labels)
      go("m" + m).setAttribute("aria-pressed", minutes === Number(m));
  }
  press();
  function error(message) {
    status.textContent = message;
    if (!stops) worker.terminate();
  }
  worker.onerror = () => {
    if (!closed) error("Schedule unavailable. Reopen to retry.");
  };
  worker.onmessage = ({ data }) => {
    if (closed || data.id !== id) return;
    if (data.error) {
      error(data.error);
      return;
    }
    if (data.action === "init") {
      stops = data.stops;
      first = data.first;
      last = data.last;
      el(".reach-date").textContent = "issued " + data.version.slice(0, 10);
      landmarks = hubs
        .map((id) => stops.findIndex((s) => s[0] === id))
        .filter((i) => i >= 0);
      x = new Float32Array(stops.length);
      y = new Float32Array(stops.length);
      search();
    } else if (data.action === "search") {
      arrivals = data.arrivals;
      pair = data.pair;
      offshore = data.offshore;
      filter();
    } else if (data.action === "route") {
      if (!reverse) showOptions(data.times);
      if (arrivals[selected] < 0 || arrivals[selected] > minutes * 60) {
        revealRoute();
        return;
      }
      legs = data.legs;
      approach = data.approach;
      otherPath = data.friend;
      route.replaceChildren();
      if (pair) {
        const wait = document.createElement("b");
        wait.className = "reach-wait";
        const a = pair[0][selected],
          b = pair[1][selected];
        wait.textContent =
          "Meet ≈ " +
          meetingClock(at + Math.max(a, b) * 1000) +
          " · " +
          (a === b
            ? "Arrive together"
            : (a < b ? "A" : "B") + " waits " + interval(Math.abs(a - b)));
        route.append(wait);
        el(".reach-meeting b").textContent =
          stops[selected][2] +
          " " +
          stops[selected][1] +
          " · " +
          wait.textContent;
      }
      showPath(legs, pair ? pair[0][selected] : arrivals[selected], 0);
      if (otherPath) showPath(otherPath.legs, pair[1][selected], 1);
      revealRoute();
      draw();
    }
  };
  function showPath(legs, seconds, side) {
    if (pair) {
      const name = document.createElement("div");
      name.className = "reach-from " + (side ? "b" : "a");
      name.textContent =
        (side ? "B · " + other().name : "A · " + origin.name) +
        " · " +
        interval(seconds);
      route.append(name);
    }
    let previous = reverse ? at - seconds * 1000 : at;
    if (reverse) {
      const summary = document.createElement("b");
      summary.className = "reach-wait";
      const arrival = legs?.at(-1)?.arrival ?? at;
      summary.textContent =
        (previous < Date.now() ? "Scheduled " : "Leave by ") +
        meetingClock(previous) +
        " · Arrive ≈ " +
        meetingClock(arrival) +
        (previous < Date.now() ? " · Already passed" : "");
      if (arrival < at)
        summary.textContent +=
          " · " + interval((at - arrival) / 1000) + " early";
      route.append(summary);
      if (previous >= Date.now()) {
        expiry = setTimeout(
          () => {
            summary.textContent =
              "Departure time passed · " + meetingClock(previous);
            picker.textContent =
              stops[selected][2] + " " + stops[selected][1] + " · Passed";
          },
          Math.max(0, previous - Date.now() + 1),
        );
      }
    }
    if (!legs?.length)
      route.append(
        seconds
          ? "Walk ≈ " +
              interval(seconds) +
              " · Arrive " +
              clock(reverse ? at : at + seconds * 1000)
          : "Already there",
      );
    else
      for (const l of legs) {
        if (l.finish) {
          const final = document.createElement("div");
          if (reverse) {
            final.textContent =
              "Walk ≈ " + interval(l.walkSeconds) + " to " + origin.name;
            route.append(final);
            continue;
          }
          final.textContent =
            "Walk + change allowance ≈ " +
            interval(l.walkSeconds) +
            " → " +
            meetingClock(l.arrival) +
            " " +
            stops[l.to][2] +
            " " +
            stops[l.to][1];
          route.append(final);
          continue;
        }
        if (l.walkSeconds) {
          const walk = document.createElement("div");
          walk.textContent =
            "Walk ≈ " +
            interval(l.walkSeconds) +
            " to " +
            stops[l.from][2] +
            " " +
            stops[l.from][1];
          route.append(walk);
        }
        const wait = boardingGap(previous, l);
        const gap = document.createElement("div");
        gap.className = "reach-gap";
        gap.textContent =
          (previous === at ? "Wait ≈ " : "Wait to transfer ≈ ") +
          interval(wait);
        if (!reverse || previous !== at - seconds * 1000) route.append(gap);
        previous = l.arrival;
        const row = document.createElement("div"),
          badge = document.createElement("strong");
        badge.textContent = [mode[stops[l.from][5]], l.line]
          .filter(Boolean)
          .join(" ");
        row.append(
          badge,
          (reverse ? meetingClock(l.departure) : clock(l.departure)) +
            " " +
            stops[l.from][2] +
            " " +
            stops[l.from][1] +
            " → " +
            meetingClock(l.arrival) +
            " " +
            stops[l.to][2] +
            " " +
            stops[l.to][1],
        );
        route.append(row);
      }
  }
  function revealRoute() {
    if (reveal) {
      reveal = false;
      route.scrollIntoView({ block: pair ? "start" : "nearest" });
    }
  }
  function showOptions(times) {
    options.hidden = false;
    const row = options.querySelector(".reach-row");
    row.replaceChildren();
    for (const [i, d] of [0, 30, 60].entries()) {
      const seconds = d === delay ? arrivals[selected] : times[i];
      const leave = at + (d - delay) * 60000;
      const b = document.createElement("button"),
        label = document.createElement("span"),
        duration = document.createElement("b");
      const end =
        seconds >= 0 && seconds !== null
          ? time.format(leave + seconds * 1000)
          : "—";
      label.textContent = time.format(leave) + " → " + end;
      if (
        seconds !== null &&
        seconds >= 0 &&
        date.format(leave) !== date.format(leave + seconds * 1000)
      )
        label.textContent += "⁺¹";
      duration.textContent =
        seconds === null
          ? "No data"
          : seconds < 0
            ? "None in 1 h"
            : Math.ceil(seconds / 60) + " min";
      b.disabled = seconds === null || seconds < 0;
      b.setAttribute("aria-pressed", d === delay);
      b.setAttribute(
        "aria-label",
        clock(leave) +
          (b.disabled
            ? " · " + duration.textContent
            : " to " +
              clock(leave + seconds * 1000) +
              " · " +
              duration.textContent),
      );
      b.append(label, duration);
      b.onclick = () => {
        if (seconds > minutes * 60)
          minutes = Number(labels.find((m) => seconds <= m * 60));
        reveal = true;
        delay = d;
        preference = null;
        search(leave);
      };
      row.append(b);
    }
  }
  worker.postMessage({
    id,
    action: "init",
    shore: new URL(shoreURL, location.href).href,
    url: new URL(schedule, location.href).href,
  });
  function clear() {
    clearTimeout(expiry);
    el(".reach-meeting b").textContent = "";
    selected = -1;
    legs = otherPath = null;
    approach = undefined;
    route.replaceChildren();
    options.hidden = true;
    actionsRow.hidden = true;
    picker.textContent = "";
  }
  function meetingClock(t) {
    const seconds = Math.floor(t / 1000) % 60;
    return clock(t) + (seconds ? ":" + String(seconds).padStart(2, "0") : "");
  }
  function clock(t) {
    return (
      (date.format(t) === date.format(at) ? "" : date.format(t) + " ") +
      time.format(t)
    );
  }
  function search(snapshot) {
    choosing = false;
    pair = arrivals = null;
    el(".reach-meeting").hidden = true;
    press();
    if (!stops) return;
    at = reverse
      ? deadline(by.value, Date.now())
      : (snapshot ?? Math.ceil(Date.now() / 1000) * 1000 + delay * 60000);
    field.disabled = true;
    resetField();
    status.textContent = "Checking departures…";
    clear();
    list = [];
    arrivals = null;
    draw();
    revision = ++id;
    if (!Number.isFinite(at)) {
      status.textContent = "Enter a Helsinki time and choose Set time.";
      return;
    }
    const offset = reverse ? 3600000 : 0;
    if (at - offset < first || at - offset >= last) {
      status.textContent =
        "Outside this timetable. Searches available from " +
        date.format(first + offset) +
        " " +
        time.format(first + offset) +
        " until " +
        date.format(last + offset) +
        " " +
        time.format(last + offset) +
        " Helsinki time.";
      return;
    }
    worker.postMessage({
      action: "search",
      reverse,
      delay,
      id,
      at,
      lat: origin.lat,
      lon: origin.lon,
      friend: friend >= 0 ? other() : null,
      minutes: 60,
    });
  }
  function filter() {
    ++id; // Ignore an itinerary still on its way from the old view.
    press();
    clear();
    list = [];
    ox = xOf(origin.lon);
    oy = yOf(origin.lat);
    mapScale =
      (360 * 111.32 * Math.cos((origin.lat * Math.PI) / 180)) / (16384 * tile);
    const now = Date.now();
    for (let i = 0; i < stops.length; i++) {
      x[i] = (xOf(stops[i][4]) - ox) * mapScale;
      y[i] = (yOf(stops[i][3]) - oy) * mapScale;
      if (
        arrivals[i] >= 0 &&
        arrivals[i] <= minutes * 60 &&
        (!reverse || at - arrivals[i] * 1000 >= now)
      )
        list.push(i);
    }
    list.sort((a, b) => arrivals[a] - arrivals[b] || a - b);
    el(".reach-meeting").hidden = !pair;
    if (pair) {
      choices = suggestions(arrivals, pair[0], pair[1], minutes * 60);
      go("earliest").disabled = go("balanced").disabled = !list.length;
      el(".reach-meeting b").textContent = list.length
        ? ""
        : minutes < 60
          ? "No shared stop yet. Try a longer window."
          : "No common stop within an hour.";
      if (preference) destination = choices[preference];
      else if (destination < 0) destination = choices.earliest;
    }
    status.textContent = reverse
      ? "By " +
        date.format(at) +
        " " +
        time.format(at) +
        " · " +
        list.length.toLocaleString("en-GB") +
        " starting stops"
      : date.format(at) +
        " " +
        time.format(at) +
        " → " +
        clock(at + minutes * 60000) +
        " · " +
        list.length.toLocaleString("en-GB") +
        (pair ? " shared stop points" : " stop points");
    picker.textContent = list.length
      ? reverse
        ? "Tap a starting stop to see when to leave"
        : "Tap a dot for its itinerary"
      : offshore
        ? "Offshore · Move the map point to land"
        : pair
          ? "Try another departure time"
          : "Try a busier starting point";
    field.disabled = false;
    resetField();
    fit();
    if (destination >= 0) pick(destination, preference);
  }
  function fit() {
    let l = 0,
      r = 0,
      t = 0,
      b = 0;
    for (const i of friend >= 0 ? [friend, ...list] : list) {
      l = Math.min(l, x[i]);
      r = Math.max(r, x[i]);
      t = Math.min(t, y[i]);
      b = Math.max(b, y[i]);
    }
    scale = Math.min(100, 300 / (r - l), 218 / (b - t));
    cx = (l + r) / 2;
    cy = (t + b) / 2;
    draw();
  }
  function zoom(factor) {
    if (!arrivals) return;
    if (selected >= 0) {
      cx = x[selected];
      cy = y[selected];
    }
    scale = Math.max(2, Math.min(700, scale * factor));
    draw();
  }
  function step(delta) {
    if (!list.length) return;
    const n = list.indexOf(selected);
    pick(
      list[((n < 0 && delta < 0 ? 0 : n) + delta + list.length) % list.length],
    );
  }
  function pick(i, key = null) {
    preference = pair ? key : null;
    for (const k of ["earliest", "balanced"])
      go(k).setAttribute("aria-pressed", k === preference);
    clear();
    destination = selected = i;
    if (endpoint) {
      go("live").disabled = false;
      go("live").textContent = reverse
        ? "Live · leave now"
        : friend >= 0
          ? "Live from A"
          : "Check live now";
      go("liveB").disabled = false;
      go("liveB").textContent = "Live from B";
    }
    resetField();
    if (arrivals[i] < 0 || arrivals[i] > minutes * 60) {
      if (pair && list.length)
        el(".reach-meeting b").textContent =
          "Selected stop outside this window.";
      picker.textContent = stops[i][2] + " " + stops[i][1];
      route.textContent =
        arrivals[i] < 0
          ? pair
            ? "At least one person cannot reach this stop in an hour."
            : reverse
              ? "No route found from this stop in the last hour before the deadline."
              : "No route within 60 minutes from this origin at this time."
          : "Outside this window · " +
            Math.ceil(arrivals[i] / 60) +
            " min. Choose a longer duration.";
      actionsRow.hidden = false;
      worker.postMessage({
        action: "route",
        id: ++id,
        index: i,
        revision,
        hidden: true,
      });
      draw();
      return;
    }
    picker.textContent =
      stops[i][2] +
      " " +
      stops[i][1] +
      " · " +
      (reverse
        ? (at - arrivals[i] * 1000 < Date.now() ? "Passed · " : "Leave ") +
          meetingClock(at - arrivals[i] * 1000)
        : Math.ceil(arrivals[i] / 60) + " min");
    actionsRow.hidden = false;
    if (Math.abs(X(i) - 180) > 165 || Math.abs(Y(i) - 145) > 130) {
      cx = x[i];
      cy = y[i];
    }
    draw();
    worker.postMessage({ action: "route", id: ++id, index: i, revision });
  }
  const X = (i) => 180 + ((i < 0 ? 0 : x[i]) - cx) * scale,
    Y = (i) => 145 + ((i < 0 ? 0 : y[i]) - cy) * scale;
  function point(e) {
    const b = canvas.getBoundingClientRect();
    return [
      ((e.clientX - b.left) * 360) / b.width,
      ((e.clientY - b.top) * 290) / b.height,
    ];
  }
  canvas.onpointerdown = (e) => {
    if (!arrivals || drag) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, p: point(e), cx, cy };
  };
  canvas.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    const [u, v] = point(e),
      a = drag.p[0] - u,
      b = drag.p[1] - v;
    if (!drag.moved && a * a + b * b < 16) return;
    drag.moved = true;
    cx = drag.cx + a / scale;
    cy = drag.cy + b / scale;
    draw();
  };
  canvas.onpointerup = (e) => {
    if (drag?.id !== e.pointerId || drag.moved || !list.length) return;
    const [u, v] = point(e);
    let nearest = -1,
      d = 18 ** 2;
    for (const i of list) {
      const ds = (X(i) - u) ** 2 + (Y(i) - v) ** 2;
      if (ds < d) {
        nearest = i;
        d = ds;
      }
    }
    if (nearest >= 0) {
      reveal = true;
      pick(nearest);
    }
  };
  canvas.onlostpointercapture = () => {
    drag = null;
  };
  function draw() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function paint() {
    frame = 0;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 360, 290);
    if (!arrivals) return;
    // Same OSM raster and georeference as City pulse. The network extends
    // beyond its edges. Keep the distance grid and stops everywhere.
    if (map.naturalWidth) {
      const px = scale * mapScale;
      ctx.globalAlpha = 0.72;
      ctx.drawImage(
        map,
        X(-1) - (27968 + ox) * px,
        Y(-1) - (26752 + oy) * px,
        map.naturalWidth * 30.4 * px,
        map.naturalHeight * 30.4 * px,
      );
      ctx.globalAlpha = 1;
    }
    const grid = [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20].find(
        (n) => n * scale >= 30,
      ),
      delta = grid * scale;
    ctx.fillStyle = "#ffffff12";
    for (let u = X(-1) % delta; u < 360; u += delta)
      ctx.fillRect(u, 0, 0.7, 290);
    for (let v = Y(-1) % delta; v < 290; v += delta)
      ctx.fillRect(0, v, 360, 0.7);
    const size = Math.max(2.1, Math.min(5, scale * 0.14));
    if (pair && otherPath) ctx.globalAlpha = 0.48;
    let color;
    for (let j = list.length - 1; j >= 0; j--) {
      const i = list[j],
        s = arrivals[i],
        u = X(i),
        v = Y(i);
      if (u < -5 || u > 365 || v < -5 || v > 295) continue;
      const c = colors[s <= 600 ? 0 : s <= 1200 ? 1 : s <= 1800 ? 2 : 3];
      if (c !== color) ctx.fillStyle = color = c;
      ctx.fillRect(u - size / 2, v - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
    ctx.lineWidth = pair ? 2.6 : 1.6;
    ctx.strokeStyle = pair ? "#81dfff" : "white";
    let prev = reverse ? selected : -1;
    function link(i, dash, points) {
      ctx.setLineDash(dash ? [3, 3] : []);
      ctx.beginPath();
      ctx.moveTo(X(prev), Y(prev));
      if (points)
        for (const [lat, lon] of points) {
          ctx.lineTo(
            X(-1) + (xOf(lon) - ox) * mapScale * scale,
            Y(-1) + (yOf(lat) - oy) * mapScale * scale,
          );
        }
      ctx.lineTo(X(i), Y(i));
      if (pair) {
        ctx.save();
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#07182a";
        ctx.stroke();
        ctx.restore();
      }
      ctx.stroke();
      prev = i;
    }
    function path(legs, approach) {
      if (legs?.length)
        for (const leg of legs) {
          if (leg.finish) {
            link(leg.to, true, leg.points);
            continue;
          }
          link(leg.from, true, leg.points);
          link(leg.to, false);
        }
      else if (selected >= 0 && approach) {
        prev = -1;
        link(selected, true, approach);
      }
    }
    path(legs, approach);
    if (otherPath) {
      prev = friend;
      ctx.strokeStyle = "#ffb5ce";
      path(otherPath.legs, otherPath.approach);
    }
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = "white";
    ctx.setLineDash([]);
    function ring(i, r, fill) {
      ctx.beginPath();
      ctx.arc(X(i), Y(i), r, 0, 2 * Math.PI);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      ctx.stroke();
    }
    ring(-1, 4.6, "#0073d0");
    if (pair) {
      ctx.font = "bold 12px system-ui";
      for (const i of [-1, friend]) {
        ring(i, 9, i < 0 ? "#81dfff" : "#ffb5ce");
        ctx.fillStyle = "#091a2b";
        ctx.fillText(i < 0 ? "A" : "B", X(i) - 4.5, Y(i) + 4);
      }
    }
    if (
      selected >= 0 &&
      arrivals[selected] >= 0 &&
      arrivals[selected] <= minutes * 60
    )
      ring(selected, pair ? 11 : 7);
    if (
      pair &&
      selected >= 0 &&
      arrivals[selected] >= 0 &&
      arrivals[selected] <= minutes * 60
    ) {
      ctx.strokeStyle = "#ffdf85";
      ctx.lineWidth = 3;
      ring(selected, 13);
    }
    ctx.font = "bold 11px system-ui";
    const placed = [];
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = "#091a2b";
    ctx.lineJoin = "round";
    ctx.fillStyle = "#d6e5f4";
    for (const i of landmarks) {
      const u = X(i),
        v = Y(i) + 19,
        label = stops[i][2].split(",")[0],
        width = ctx.measureText(label).width + 8;
      if (
        u < width / 2 ||
        u > 360 - width / 2 ||
        v < 22 ||
        v > 276 ||
        (v > 248 && u < delta + 20 + width / 2)
      )
        continue;
      if (
        placed.some(
          ([a, b, w]) =>
            Math.abs(v - b) < 16 && Math.abs(u - a) < (w + width) / 2,
        )
      )
        continue;
      placed.push([u, v, width]);
      ctx.strokeText(label, u - width / 2 + 4, v);
      ctx.fillText(label, u - width / 2 + 4, v);
    }
    ctx.fillStyle = "#0a1c30";
    ctx.fillRect(0, 254, delta + 20, 36);
    ctx.fillStyle = "white";
    ctx.fillRect(9, 280, delta, 2);
    ctx.fillText(grid < 1 ? grid * 1000 + " m" : grid + " km", 9, 275);
    ctx.fillText("N ↑", 10, 18);
  }
  return {
    dispose() {
      closed = true;
      clearTimeout(expiry);
      cancelAnimationFrame(frame);
      map.onload = null;
      worker.terminate();
    },
  };
}
