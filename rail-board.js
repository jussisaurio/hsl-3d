import { central, airport, destinationLabel } from "./domain/rail-network.js";
import { createDialog } from "./presentation/dialog.js";
import { clock, compareArrivals, platformView } from "./rail-data.js";
import { createRailFeed, refreshMs, expireMs } from "./rail-feed.js";
import "./rail-board.css";
const feed = createRailFeed();
const wall = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  timeStyle: "medium",
  hourCycle: "h23",
});
const el = (tag, cls = "", label = "") => {
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = label;
  return node;
};
function describeStock(host, train) {
  if (!train) {
    host.textContent = "No formation published for this departure.";
    return;
  }
  const specs = [
    train.types.join(" / "),
    train.length && train.length + " m",
    train.speed && "max " + train.speed + " km/h",
  ].filter(Boolean);
  host.textContent = "Reported formation · " + specs.join(" · ");
  if (!train.stock.length) return;
  const strip = el("div", "rb-strip");
  for (const car of train.stock) {
    const cell = el("span", "", car.number ? "No. " + car.number : car.type);
    if (car.services.length)
      cell.append(el("small", "", car.services.join(" · ")));
    strip.append(cell);
  }
  host.append(strip);
}
export function openRailBoard(showTrack) {
  if (document.getElementById("rail-board")) return;
  const modal = el("dialog");
  modal.id = "rail-board";
  modal.setAttribute("aria-labelledby", "rb-title");
  // Only static strings go through HTML. All upstream fields use textContent.
  modal.innerHTML = `
 <div class="rb-head">
  <div><h2 id="rb-title">${central.label}</h2><span>Lähtevät · Avgående · Departures</span></div>
  <span class="rb-time"></span><button aria-label="Close train departures" autofocus>×</button>
 </div>
 <div class="rb-tools"><div role="group" aria-label="Filter departures"></div><span class="rb-stamp" role="status">Connecting…</span></div>
 <div class="rb-compare">
 <select aria-label="Compare direct arrivals at"><option value="">Compare arrivals at…</option></select>
 <select aria-label="Time needed to reach the train" hidden><option value="0">Leave now</option><option value="3">In 3+ min</option><option value="5">In 5+ min</option><option value="10">In 10+ min</option></select>
 </div>
 <div class="rb-grid rb-key"><span>Depart</span><span>Train</span><span>Destination</span><span>Track</span></div>
 <div class="rb-list"></div>
 <div class="rb-foot">Helsinki time · Next 16 trains, independent of replay. Scheduled unless marked EST. Check tracks and tickets at the station.
 <div>Summarised from <a href="https://www.digitraffic.fi/en/railway-traffic/" target="_blank" rel="noopener noreferrer">Fintraffic / digitraffic.fi</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></div></div>`;
  const $ = (q) => modal.querySelector(q);
  const list = $(".rb-list"),
    stamp = $(".rb-stamp"),
    time = $(".rb-time"),
    filters = $(".rb-tools div"),
    destination = $(".rb-compare select"),
    margin = $(".rb-compare select:last-child");
  let nextCutoff = Infinity;
  function refreshChoices(rows) {
    const code = destination.value;
    const stops = new Map();
    for (const row of rows)
      for (const call of row.arrivals)
        if (call.code !== central.code)
          stops.set(
            call.code,
            call.code === airport.code ? destinationLabel(airport) : call.name,
          );
    // Keep a selected station through feed outages and rolling departures.
    if (code && !stops.has(code))
      stops.set(code, destination.selectedOptions[0].textContent);
    destination.replaceChildren(new Option("Compare arrivals at…", ""));
    for (const [id, name] of [...stops].sort((a, b) =>
      a[1].localeCompare(b[1], "fi"),
    ))
      destination.add(new Option(name, id));
    destination.value = code;
  }
  destination.onchange = margin.onchange = () => {
    chosen = null;
    list.scrollTop = 0;
    render();
  };
  let filter = "",
    snapshot,
    chosen,
    boardRequest,
    stockRequest,
    tick,
    poll,
    retry,
    expiry;

  for (const [key, name] of [
    ["", "All"],
    ["Commuter", "Local"],
    ["Long-distance", "Long distance"],
  ]) {
    const b = el("button", "", name);
    b.setAttribute("aria-pressed", String(key === filter));
    b.onclick = () => {
      if (filter === key) return;
      filter = key;
      for (const c of filters.children)
        c.setAttribute("aria-pressed", String(c === b));
      chosen = null;
      list.scrollTop = 0;
      render();
    };
    filters.append(b);
  }
  function stopStock() {
    clearTimeout(retry);
    stockRequest?.abort();
    stockRequest = null;
  }
  async function loadStock(row, host) {
    if (!modal.open || document.hidden || row.cancelled) return;
    const ctrl = (stockRequest = new AbortController());
    try {
      const train = await feed.composition(row, ctrl.signal);
      if (!ctrl.signal.aborted) describeStock(host, train);
    } catch (error) {
      if (ctrl.signal.aborted) return;
      if (error.retry && error.retry <= 3000)
        retry = setTimeout(() => loadStock(row, host), error.retry + 20);
      else host.textContent = "Formation unavailable.";
    }
  }
  function details(row, call) {
    const box = el("div", "rb-detail");
    box.id = "rb-details";
    const top = el(
      "div",
      "rb-train",
      "Train " +
        row.number +
        " · " +
        clock(row.scheduled, Date.now()) +
        " scheduled",
    );
    const view = platformView(row.track);
    if (view) {
      const map = el("button", "", "View track " + row.track + " ↗");
      map.dataset.focus = "map";
      map.onclick = () => {
        dialog.close();
        showTrack(...view);
      };
      top.append(map);
    }
    box.append(top);
    if (!row.cancelled) {
      if (row.skipped.length)
        box.append(
          el(
            "div",
            "rb-warning",
            "Cancelled stops · " + row.skipped.join(", "),
          ),
        );
      if (call && !call.skipped && call.track)
        box.append(
          el(
            "div",
            "rb-arrival-track",
            call.name + " · Arrival track " + call.track,
          ),
        );
      const stock = el("div", "rb-stock", "Checking formation…");
      box.append(stock);
      loadStock(row, stock);
      if (row.arrivals.length) {
        const route = el("div", "rb-calls");
        const header = el("div", "rb-call rb-legend");
        for (const name of ["Arrival", "Compare at", "Track"])
          header.append(el("span", "", name));
        route.append(header);
        const now = Date.now();
        for (const [i, visit] of row.arrivals.entries()) {
          const compare = visit.code !== central.code;
          const line = el(compare ? "button" : "div", "rb-call");
          if (compare) {
            line.dataset.focus = row.key + "/" + i + "/" + visit.code;
            line.title = "Compare arrivals at " + visit.name;
            line.onclick = () => {
              destination.value = visit.code;
              destination.focus({ preventScroll: true });
              destination.onchange();
            };
          }
          if (visit === call) line.classList.add("rb-selected");
          const when = el(
            "span",
            visit.estimated ? "rb-forecast" : "",
            visit.skipped
              ? "Cancelled"
              : visit.at === null
                ? "Unknown"
                : clock(visit.at, now),
          );
          if (visit.estimated) {
            when.append(el("small", "", " EST"));
            if (
              visit.scheduled !== null &&
              Math.floor(visit.scheduled / 60000) !==
                Math.floor(visit.at / 60000)
            )
              when.append(el("s", "", clock(visit.scheduled, now)));
          }
          if (visit.skipped) line.classList.add("rb-warning");
          const title = el("span", "rb-stop", visit.name);
          const track = el(
            "span",
            visit.was ? "rb-warning" : "",
            visit.was ? visit.was + " → " + visit.track : visit.track || "–",
          );
          if (compare) title.append(el("span", "rb-chevron", " ›"));
          track.setAttribute(
            "aria-label",
            visit.track
              ? "Arrival track " + track.textContent
              : "No arrival track",
          );
          line.append(when, title, track);
          route.append(line);
        }
        box.append(route);
      }
    } else
      box.append(
        el("div", "rb-warning", "Departure cancelled at " + central.label),
      );
    return box;
  }
  function render() {
    stopStock();
    const active = document.activeElement?.dataset.focus;
    const scroll = list.scrollTop;
    const anchor = list.querySelector('[aria-expanded="true"]');
    const before = anchor?.getBoundingClientRect().top;
    const now = Date.now();
    const available =
      snapshot?.rows.filter(
        (r) =>
          (!filter || r.category === filter) &&
          r.at >= now - (r.cancelled ? 180000 : 60000),
      ) || [];
    const code = destination.value;
    const buffer = Number(margin.value) * 60000;
    margin.hidden = !code;
    $(".rb-key span:nth-child(3)").textContent = code
      ? "Arrival ↑"
      : "Destination";
    const rows = code
      ? compareArrivals(available, code, now + buffer)
      : available.map((row) => ({ row }));
    nextCutoff = code
      ? Math.min(...rows.map(({ row }) => row.at - buffer))
      : Infinity;
    if (!rows.some(({ row }) => row.key === chosen)) chosen = null;
    const frag = document.createDocumentFragment();
    for (const { row, call } of rows) {
      const b = el("button", "rb-grid rb-row");
      b.dataset.focus = row.key;
      b.setAttribute("aria-expanded", String(row.key === chosen));
      const timeLabel = el("span", "", clock(row.at, now));
      if (row.estimate !== null) {
        timeLabel.classList.add("rb-forecast");
        timeLabel.append(
          el(
            "small",
            "",
            "EST" +
              (row.delay
                ? " " + (row.delay > 0 ? "+" : "") + row.delay + " min"
                : ""),
          ),
        );
      }
      const label = el("span", "rb-line", row.label);
      const dest = el("span", "rb-dest", row.destination);
      if (call && !row.cancelled) {
        const via = row.via
          ? (code === airport.code ? "via " : "toward ") + row.via
          : "→ " + row.destination;
        dest.textContent = "";
        if (call.skipped)
          dest.append(el("small", "rb-warning", "Stop cancelled"));
        else if (call.at === null) dest.append(el("small", "", "Time unknown"));
        else {
          const arrival = el(
            "strong",
            call.estimated ? "rb-forecast" : "",
            clock(call.at, now) + (call.estimated ? " EST" : ""),
          );
          dest.append(arrival);
          const first = rows[0].call.at;
          // Compare the visible minutes. Timetable seconds are hidden.
          const difference =
            Math.floor(call.at / 60000) - Math.floor(first / 60000);
          if (!stamp.classList.contains("rb-warning"))
            dest.append(
              difference === 0
                ? el("small", "rb-first", "Earliest listed")
                : el("small", "", difference + " min later"),
            );
        }
        const repeated = row.arrivals.find((c) => c.code === code) !== call;
        dest.append(el("small", "", via));
        if (repeated && !call.skipped)
          dest.append(el("small", "rb-warning", "Earlier call cancelled"));
      }
      if (row.cancelled) {
        b.classList.add("rb-cancel");
        dest.append(el("small", "rb-warning", "CANCELLED"));
      } else {
        if (!call && row.via) dest.append(el("small", "", "via " + row.via));
        if (
          row.change &&
          !call?.skipped &&
          (!call || row.arrivals.find((c) => c.code === code) === call)
        )
          dest.append(el("small", "rb-warning", "Stops cancelled"));
        if (row.was)
          dest.append(
            el(
              "small",
              "rb-warning",
              "Departure track " + row.was + " → " + row.track,
            ),
          );
        if (call?.was)
          dest.append(
            el(
              "small",
              "rb-warning",
              "Arrival track " + call.was + " → " + call.track,
            ),
          );
      }
      const track = el("span", "rb-track", row.track || "–");
      if (row.track) track.setAttribute("aria-label", "Track " + row.track);
      if (row.sector) track.append(el("small", "", row.sector));
      b.append(timeLabel, label, dest, track);
      b.onclick = () => {
        chosen = chosen === row.key ? null : row.key;
        render();
        const box = $("#rb-details");
        if (box) {
          const line = box.previousElementSibling;
          if (
            box.getBoundingClientRect().bottom >
            list.getBoundingClientRect().bottom
          )
            list.scrollTop +=
              line.getBoundingClientRect().top -
              list.getBoundingClientRect().top;
        }
      };
      frag.append(b);
      if (row.key === chosen) {
        b.setAttribute("aria-controls", "rb-details");
        frag.append(details(row, call));
      }
    }
    if (!rows.length)
      frag.append(
        el(
          "div",
          "rb-empty",
          snapshot
            ? code
              ? "No matches in the next 16 departures. Try another station, train type or time allowance."
              : "No matching departures in the next 16 trains."
            : "Waiting for departure information…",
        ),
      );
    list.replaceChildren(frag);
    const after = list.querySelector('[aria-expanded="true"]');
    list.scrollTop = scroll;
    if (after && anchor?.dataset.focus === after.dataset.focus)
      list.scrollTop += after.getBoundingClientRect().top - before;
    if (active) {
      const target = [...list.querySelectorAll("button")].find(
        (b) => b.dataset.focus === active,
      );
      (target || $(".rb-head button")).focus({ preventScroll: true });
    }
  }
  function stale() {
    snapshot = null;
    stamp.textContent = "Updates unavailable";
    stamp.classList.add("rb-warning");
    render();
  }
  async function update() {
    if (!modal.open || document.hidden || boardRequest) return;
    if (snapshot && Date.now() - snapshot.received >= expireMs) stale();
    const ctrl = (boardRequest = new AbortController());
    let next = refreshMs;
    try {
      const fresh = await feed.board(ctrl.signal);
      if (ctrl.signal.aborted) return;
      if (fresh !== snapshot) refreshChoices(fresh.rows);
      snapshot = fresh;
      next = Math.max(1000, snapshot.received + refreshMs - Date.now());
      clearTimeout(expiry);
      expiry = setTimeout(
        stale,
        Math.max(0, snapshot.received + expireMs - Date.now()),
      );
      stamp.classList.remove("rb-warning");
      stamp.textContent = "Checked " + wall.format(snapshot.received);
      render();
    } catch (error) {
      if (ctrl.signal.aborted) return;
      next = error.retry || refreshMs;
      if (!snapshot) stale();
      else {
        stamp.textContent = "Stale · " + wall.format(snapshot.received);
        stamp.classList.add("rb-warning");
        render();
      }
    } finally {
      if (boardRequest === ctrl) {
        boardRequest = null;
        poll = setTimeout(update, next + 30);
      }
    }
  }
  function stop() {
    clearInterval(tick);
    clearTimeout(poll);
    boardRequest?.abort();
    boardRequest = null;
    stopStock();
  }
  function visibility() {
    stop();
    if (document.hidden || !modal.open) return;
    const sync = () => {
      const now = Date.now();
      time.textContent = wall.format(now);
      if (now > nextCutoff && !document.hidden) render();
    };
    sync();
    tick = setInterval(sync, 1000);
    update();
  }
  const dialog = createDialog(modal, {
    closeButton: $(".rb-head button"),
    backdrop: true,
    dispose() {
      clearTimeout(expiry);
      stop();
      document.removeEventListener("visibilitychange", visibility);
    },
  });
  dialog.open();
  document.addEventListener("visibilitychange", visibility);
  visibility();
}
