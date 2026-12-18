import { revealSpot } from "./trip-reveal.js";
import { kaisaniemi } from "./station-cache.mjs";
import { marineSnapshot } from "./ais-feed.js";
import { fetchStation } from "./fmi-weather.mjs";
import { highlights, marineLabel, temperatureLabel } from "./pulse-insights.js";
import { apiPost } from "./api-client.js";
import { endpoint } from "./transit-endpoint.js";
import { reportedStop } from "./stop-search.js";
import { offsetText } from "./ride.js";
import {
  summary,
  views,
  match,
  nearest,
  headway,
  colours,
  heat,
  active,
} from "./pulse-data.js";
import { background, tails, markers } from "./pulse-map.js";
import "./city-pulse.css";
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  timeStyle: "medium",
});
const txt = (el, value) => {
  if (el.textContent !== value) el.textContent = value;
};
const span = (seconds) =>
  seconds < 60
    ? seconds + " s"
    : Math.floor(seconds / 60) +
      " min" +
      (seconds % 60 ? " " + (seconds % 60) + " s" : "");

let nextWeather = 0;
export function pulse(
  api,
  { page, button, labels, ride, speed, weatherRoom, harbourWatch },
) {
  const life = new AbortController();
  let marine,
    nextSea = 0;
  function refreshCity(now) {
    if (now >= nextSea) {
      nextSea = now + 60000;
      marineSnapshot(life.signal)
        .then((result) => {
          marine = result;
        })
        .catch(() => {});
    }
    const ticket = now >= nextWeather && kaisaniemi.reserve(now);
    if (ticket) {
      nextWeather = now + 60000;
      fetchStation({
        signal: AbortSignal.any([life.signal, AbortSignal.timeout(10000)]),
      })
        .then((result) => {
          kaisaniemi.finish(ticket, result, Date.now());
        })
        .catch(() => {
          kaisaniemi.finish(ticket, null, Date.now());
          if (life.signal.aborted)
            nextWeather = Math.min(nextWeather, now + 5000);
        });
    }
    txt(
      el(".pulse-sea small"),
      marineLabel(marine, now / 1000) || "Open live AIS",
    );
    const station = kaisaniemi.read(now);
    const temperature = temperatureLabel(station, now);
    txt(
      el(".pulse-air small"),
      temperature
        ? temperature + " · " + clock.format(station.time).slice(0, 5)
        : "Open FMI radar",
    );
  }
  function focusReport(key) {
    const state = api.state();
    if (source === state.online)
      choose(highlights(summary(state, views[scope], mode).rows)[key]);
    refresh();
  }
  let source,
    previousTime,
    disposed = false,
    delays = false,
    mode = "",
    scope = "city",
    pick,
    selected,
    rows = [],
    last = -Infinity,
    lastScan = -Infinity,
    pending,
    stopId,
    validUntil = 0,
    nextRequest = 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const image = new Image(),
    layout = new Map();
  let streetLife, notices;
  const actions = {
    async streets() {
      streetLife?.abort();
      notices = undefined;
      streetLife = streetLife ? undefined : new AbortController();
      root.classList.toggle("streets", !!streetLife);
      control("streets").textContent = streetLife ? "Transit" : "Streets";
      dots.setAttribute(
        "aria-label",
        streetLife
          ? "Current road notices. Tap a dot or use the previous and next buttons."
          : transitLabel,
      );
      layout.clear();
      if (!streetLife) return refresh();
      cancel();
      const { signal } = streetLife;
      overlay.clearRect(0, 0, 600, 400);
      el(".notice-name").textContent = "Checking road notices…";
      el(".notice-info").textContent = "";
      refresh();
      try {
        const { streets } = await import("./street-notices.js");
        if (signal.aborted) return;
        notices = streets({ el, control, api, signal, refresh });
        refresh();
      } catch {
        if (!signal.aborted)
          el(".notice-name").textContent =
            "Street notices unavailable. Try again later.";
      }
    },
    earlier: () => notices?.step(-1),
    later: () => notices?.step(1),
    visit(trigger) {
      if (!notices) return;
      notices.visit();
      revealSpot("Show streets", trigger);
    },
    air: weatherRoom,
    sea: harbourWatch,
    express: () => focusReport("express"),
    late: () => focusReport("late"),
    previous: () => step(-1),
    next: () => step(1),
    ride() {
      const state = api.state();
      const found =
        state.online === source &&
        state.vehicles.find(
          (v) => match(v, pick) && active(v, state.time, views[scope], mode),
        );
      if (found) ride(found.id);
      else refresh();
    },
    headway: readBoard,
    colour() {
      delays = !delays;
      refresh();
    },
  };
  const modes = ["", ...Object.keys(colours)];
  const buttons = modes
    .map((key) => {
      actions[key || "all"] = () => {
        mode = key;
        reset();
        refresh();
      };
      return button(
        key || "all",
        key
          ? '<i style="--swatch:' + colours[key] + '"></i>' + labels[key]
          : "All",
      );
    })
    .join("");
  const lenses = Object.keys(views)
    .map((key) => {
      actions[key] = () => {
        scope = key;
        layout.clear();
        refresh();
      };
      return button(
        key,
        { core: "Centre", city: "City", region: "Region" }[key],
      );
    })
    .join("");
  page(
    "City pulse",
    `
   <div class="pulse-meta"><b></b><span></span>${button("streets", "Streets")}</div>
   <div class="notice-counts"><b></b><b></b><b></b></div>
   <div class="pulse-kpis"><div><b></b>Reporting</div><div><b></b>Moving</div><div><b></b>≥2 min late</div></div>
   <div class="pulse-frame">
     <canvas aria-hidden="true"></canvas>
     <canvas role="img" aria-label="Helsinki network, north up. Tap a dot or use the previous and next buttons to explore services."></canvas>
   </div>
   <div class="pulse-nav">${lenses}${button("colour", "Delays")}</div>
   <div class="notice-body">
     <div class="notice-pick">${button("earlier", "‹")}<div><b class="notice-name"></b></div>${button("later", "›")}${button("visit", "View")}</div>
     <p class="notice-info"></p><small class="notice-health"></small>
     <p>Fintraffic / Digitraffic and Helsinki · Selected areas and roads. Works may be intermittent. Permits can cover temporary signs alone. Locations approximate.</p>
   </div>
   <div class="pulse-filter">${buttons}</div>
   <div class="pulse-key" hidden>${Object.keys(heat)
     .map(
       (key, i) =>
         '<span><i style="--swatch:' +
         heat[key] +
         '"></i>' +
         ["≥2 min late", "Within 2 min", "≥2 min early", "Unknown"][i] +
         "</span>",
     )
     .join("")}</div>
   <div class="pulse-pick">${button("previous", "‹")}<div><b></b><span></span></div>${button("next", "›")}${button("ride", "Ride")}</div>
   <div class="pulse-jumps">${button("express", "Fastest report")}${button("late", "Biggest delay")}</div>
   <div class="pulse-gap">${button("headway", "Check headway")}<output></output></div>
   <p class="pulse-current">Current observations · Fintraffic &amp; FMI</p>
   <div class="pulse-jumps pulse-elsewhere">
     ${button("sea", "Harbour ↗<small>Open live AIS</small>", "pulse-sea")}
     ${button("air", "Kaisaniemi ↗<small>Open FMI radar</small>", "pulse-air")}
   </div>
   <details><summary>How to read this map</summary>
   <p>Tap a service to follow its reports. Dots use the app’s interpolated positions. Trails link up to 36 seconds of reported fixes. Faint routes are the network, including inactive lines. Counts describe vehicles. Passenger numbers are unknown. Fastest and biggest delay select the highest reported speed and longest delay of at least two minutes in this view.</p>
   <p>Counts cover the visible area and mode, using reports up to 10 seconds old. Moving means at least 1 m/s. Delays use HSL timetable offsets, where available.</p>
   <p>Headway is the gap between the first two available upcoming departures to the same terminus on that line at the reported next stop. The board contains up to eight departures. Cancelled trips are excluded. This interval uses forecasts or schedules. Your actual wait may differ.</p>
   <p>Harbour and Kaisaniemi use current observations even during transit replay. Fintraffic / Digitraffic reports cover a 3 km radius around the harbour. FMI air temperature uses the latest available Kaisaniemi reading within 30 minutes. Both under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.</p>
   <p>Streets shows present-day notices even during replay. Shapes mark reported road stretches, sites or grouped permit boundaries. Counts use features with a mapped point in view. View centres the camera on the ring. Alerts and works refresh every two minutes, Helsinki permits every 15 minutes. Times are local. Summaries adapted from <a href="https://www.digitraffic.fi/en/road-traffic/" target="_blank" rel="noopener noreferrer">Fintraffic / Digitraffic.fi</a> and <a href="https://kartta.hel.fi/avoindata/dokumentit/HKI_wfs-avoin-data-kuvaus.pdf" target="_blank" rel="noopener noreferrer">City of Helsinki WFS</a> under CC BY 4.0.</p>
   <p>HSL via Digitransit · © OpenStreetMap contributors via OpenFreeMap</p></details>`,
    actions,
    "city-pulse",
  );
  const root = document.querySelector("#excursion");
  const el = (s) => root.querySelector(s),
    control = (k) => el('[data-go="' + k + '"]');
  const status = el(".pulse-meta b"),
    tick = el(".pulse-meta span"),
    tiles = root.querySelectorAll(".pulse-kpis b");
  const title = el(".pulse-pick b"),
    body = el(".pulse-pick span"),
    gap = el(".pulse-gap output"),
    read = control("headway");
  const [land, dots] = root.querySelectorAll(".pulse-frame canvas");
  const transitLabel = dots.getAttribute("aria-label");
  control("earlier").setAttribute("aria-label", "Previous road notice");
  control("later").setAttribute("aria-label", "Next road notice");
  let small;
  function scale() {
    small = land.clientWidth < 460;
    const ratio = Math.max(
      1,
      Math.min(
        2,
        Math.ceil(((land.clientWidth * devicePixelRatio) / 600) * 2) / 2,
      ),
    );
    for (const c of [land, dots]) {
      c.width = 600 * ratio;
      c.height = 400 * ratio;
      c.getContext("2d").scale(ratio, ratio);
    }
    layout.clear();
  }
  scale();
  const base = land.getContext("2d"),
    overlay = dots.getContext("2d");
  const resize = new ResizeObserver(() => {
    if (!disposed) {
      scale();
      refresh();
    }
  });
  resize.observe(land);
  control("previous").setAttribute("aria-label", "Previous service");
  control("next").setAttribute("aria-label", "Next service");
  control("colour").setAttribute("aria-label", "Colour by delay");
  function cancel() {
    pending?.abort();
    pending = null;
    validUntil = 0;
    stopId = undefined;
    gap.textContent = "";
  }
  function reset() {
    cancel();
    pick = selected = null;
  }
  function choose(v) {
    if (!v) return;
    cancel();
    pick = { id: v.id, line: v.line, to: v.to, mode: v.mode };
  }
  function step(d) {
    if (!rows.length) return;
    const i = rows.findIndex((v) => match(v, pick));
    choose(rows[i < 0 ? 0 : (i + d + rows.length) % rows.length]);
    refresh();
  }
  dots.onclick = (e) => {
    const rect = dots.getBoundingClientRect();
    if (streetLife)
      return notices?.tap(
        ((e.clientX - rect.left) * 600) / rect.width,
        ((e.clientY - rect.top) * 400) / rect.height,
      );
    const v = nearest(
      rows,
      views[scope],
      ((e.clientX - rect.left) * 600) / rect.width,
      ((e.clientY - rect.top) * 400) / rect.height,
    );
    if (v) {
      choose(v);
      refresh();
    }
  };
  async function readBoard() {
    if (read.disabled || !stopId || !pick || !source || disposed) return;
    const key = stopId,
      target = pick,
      controller = (pending = new AbortController());
    nextRequest = Date.now() + 5000;
    read.disabled = true;
    txt(gap, "Checking the next stop…");
    try {
      const data = await apiPost(
        endpoint.replace(/journey$/, "departures"),
        key,
        controller.signal,
      );
      if (controller.signal.aborted) return;
      const state = api.state();
      const current = state.vehicles.find((v) => match(v, target));
      if (
        !current ||
        !active(current, state.time, views[scope], mode) ||
        !state.online ||
        reportedStop(current, api.history) !== key
      ) {
        cancel();
        return;
      }
      const result = headway(data, target, Date.now());
      const code = data.code || "Stop " + key;
      txt(
        gap,
        result
          ? code +
              " · " +
              result.source +
              " gap " +
              span(result.seconds) +
              " · " +
              clock.format(result.from * 1000) +
              " → " +
              clock.format(result.to * 1000)
          : code + " · Fewer than two matching departures or no fresh board.",
      );
      validUntil = result
        ? Math.min(data.time + 90000, result.from * 1000)
        : Date.now() + 30000;
    } catch {
      if (!controller.signal.aborted) {
        txt(gap, "Board unavailable. Try again shortly.");
        validUntil = Date.now() + 20000;
      }
    } finally {
      if (pending === controller) pending = null;
    }
  }
  function scan(state) {
    if (state.online !== source || state.time < previousTime) reset();
    source = state.online;
    previousTime = state.time;
    const view = views[scope],
      stats = summary(state, view, mode);
    rows = stats.rows;
    if (!pick && rows.length)
      choose(
        rows.find((v) => v.id === state.selected) ??
          nearest(rows, view, 300, 200, Infinity),
      );
    selected = rows.find((v) => match(v, pick));
    if ((!selected || !source) && stopId) cancel();
    const next =
      selected && source && endpoint
        ? reportedStop(selected, api.history)
        : undefined;
    if (next !== stopId) {
      cancel();
      stopId = next;
    }
    const now = Date.now();
    refreshCity(now);
    const picks = highlights(rows);
    for (const key of ["express", "late"]) control(key).disabled = !picks[key];
    if (validUntil && now >= validUntil) {
      validUntil = 0;
      gap.textContent = "";
    }
    read.disabled = !stopId || !!pending || now < nextRequest;
    if (!validUntil && !pending)
      txt(
        gap,
        !source
          ? "Headways require the live feed."
          : !endpoint
            ? "Boards unavailable here."
            : stopId
              ? "Next stop · " + stopId
              : "No next stop reported.",
      );
    txt(status, source ? "LIVE · HSL" : "REPLAY · HSL");
    status.dataset.live = String(source);
    txt(
      tick,
      Number.isFinite(state.time)
        ? clock.format(state.time * 1000) + " Helsinki"
        : "Waiting for reports",
    );
    txt(tiles[0], String(rows.length));
    txt(tiles[1], String(stats.moving));
    txt(tiles[2], stats.timed ? stats.late + " / " + stats.timed : "—");
    for (const k in views)
      control(k).setAttribute("aria-pressed", String(k === scope));
    for (const k of modes)
      control(k || "all").setAttribute("aria-pressed", String(mode === k));
    control("colour").setAttribute("aria-pressed", String(delays));
    el(".pulse-key").hidden = !delays;
    root.classList.toggle("by-delay", delays);
    for (const k of ["previous", "next"]) control(k).disabled = !rows.length;
    control("ride").disabled = !selected;
    txt(control("ride"), selected?.mode === "metro" ? "Follow" : "Ride");
    txt(
      title,
      selected
        ? labels[selected.mode] +
            " " +
            selected.line +
            " → " +
            (selected.to || "Unknown")
        : pick
          ? "Outside view or no recent report"
          : "No recent reports",
    );
    txt(
      body,
      selected
        ? speed(selected) + " · " + offsetText(selected.delay)
        : "Choose a dot or change the view",
    );
    title.style.color = selected ? colours[selected.mode] : "#c3d6e8";
    background(
      base,
      image.naturalWidth ? image : null,
      view,
      small,
      rows,
      layout,
    );
    tails(base, rows, view, state, api.history, delays);
  }
  function frame(now, force = false) {
    if (
      disposed ||
      document.hidden ||
      root.classList.contains("trip-reveal") ||
      (!force && now - last < (reduce ? 1000 : 160))
    )
      return;
    last = now;
    if (streetLife) {
      if (!force && now - lastScan < 1000) return;
      lastScan = now;
      const time = Date.now();
      refreshCity(time);
      txt(status, "STREETS · NOW");
      status.dataset.live = "true";
      txt(tick, clock.format(time) + " Helsinki");
      for (const k in views)
        control(k).setAttribute("aria-pressed", String(k === scope));
      if (force)
        background(
          base,
          image.naturalWidth ? image : null,
          views[scope],
          small,
          [],
          layout,
        );
      notices?.draw(overlay, views[scope], time, force);
      return;
    }
    const state = api.state();
    if (
      force ||
      now - lastScan >= 960 ||
      state.online !== source ||
      state.time < previousTime
    ) {
      scan(state);
      lastScan = now;
    }
    markers(
      overlay,
      rows,
      views[scope],
      selected,
      delays,
      reduce ? 0 : (now % 2000) / 2000,
      small,
    );
  }
  function refresh() {
    frame(performance.now(), true);
  }
  image.onload = refresh;
  image.src = new URL("./pulse-map.webp", import.meta.url).href;
  refresh();
  return {
    frame,
    dispose() {
      disposed = true;
      streetLife?.abort();
      life.abort();
      resize.disconnect();
      image.onload = null;
      dots.onclick = null;
      cancel();
    },
  };
}
