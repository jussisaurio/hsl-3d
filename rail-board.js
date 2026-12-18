import { clock, platformView } from "./rail-data.js";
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
  <div><h2 id="rb-title">Helsinki Central</h2><span>Lähtevät · Avgående · Departures</span></div>
  <span class="rb-time"></span><button aria-label="Close train departures" autofocus>×</button>
 </div>
 <div class="rb-tools"><div role="group" aria-label="Filter departures"></div><span class="rb-stamp" role="status">Connecting…</span></div>
 <div class="rb-grid rb-key"><span>Time</span><span>Train</span><span>Destination</span><span>Track</span></div>
 <div class="rb-list"></div>
 <div class="rb-foot">Helsinki time · Real timetable, independent of replay. Times are scheduled unless marked EST. Confirm tracks at the station.
 <div>Summarised from <a href="https://www.digitraffic.fi/en/railway-traffic/" target="_blank" rel="noopener noreferrer">Fintraffic / digitraffic.fi</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></div></div>`;
  const $ = (q) => modal.querySelector(q);
  const list = $(".rb-list"),
    stamp = $(".rb-stamp"),
    time = $(".rb-time"),
    filters = $(".rb-tools div");
  let filter = "",
    snapshot,
    chosen,
    boardRequest,
    stockRequest,
    tick,
    poll,
    retry,
    expiry;
  const changed = new Set();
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
  function details(row) {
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
        modal.close();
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
      const stock = el("div", "rb-stock", "Checking formation…");
      box.append(stock);
      loadStock(row, stock);
      if (row.calls.length)
        box.append(el("div", "rb-calls", "Calls · " + row.calls.join(" › ")));
    } else
      box.append(
        el("div", "rb-warning", "Departure cancelled at Helsinki Central"),
      );
    return box;
  }
  function render() {
    stopStock();
    const active = document.activeElement?.dataset.focus;
    const scroll = list.scrollTop;
    const now = Date.now();
    const rows =
      snapshot?.rows.filter(
        (r) =>
          (!filter || r.category === filter) &&
          r.at >= now - (r.cancelled ? 180000 : 60000),
      ) || [];
    if (!rows.some((r) => r.key === chosen)) chosen = null;
    const frag = document.createDocumentFragment();
    for (const row of rows) {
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
      if (row.cancelled) {
        b.classList.add("rb-cancel");
        dest.append(el("small", "rb-warning", "CANCELLED"));
      } else {
        if (row.via) dest.append(el("small", "", "via " + row.via));
        if (row.change)
          dest.append(el("small", "rb-warning", "Stops cancelled"));
        if (changed.has(row.key))
          dest.append(el("small", "rb-warning", "Track changed"));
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
        frag.append(details(row));
      }
    }
    if (!rows.length)
      frag.append(
        el(
          "div",
          "rb-empty",
          snapshot
            ? "No matching departures in the next 16 trains."
            : "Waiting for departure information…",
        ),
      );
    list.replaceChildren(frag);
    list.scrollTop = scroll;
    if (active) {
      const target = [...list.querySelectorAll("button")].find(
        (b) => b.dataset.focus === active,
      );
      (target || $(".rb-head button")).focus({ preventScroll: true });
    }
  }
  function stale() {
    snapshot = null;
    changed.clear();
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
      if (fresh !== snapshot) {
        changed.clear();
        for (const row of fresh.rows) {
          const old = snapshot?.rows.find((r) => r.key === row.key);
          if (old?.track && row.track && row.track !== old.track)
            changed.add(row.key);
        }
      }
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
    const sync = () => (time.textContent = wall.format(Date.now()));
    sync();
    tick = setInterval(sync, 1000);
    update();
  }
  $(".rb-head button").onclick = () => modal.close();
  modal.onkeydown = (e) => e.stopPropagation();
  modal.onclick = (e) => {
    if (e.target === modal) modal.close();
  };
  modal.onclose = () => {
    clearTimeout(expiry);
    stop();
    document.removeEventListener("visibilitychange", visibility);
    modal.remove();
  };
  document.body.append(modal);
  modal.showModal();
  document.addEventListener("visibilitychange", visibility);
  visibility();
}
