import { radar, palette } from "./radar-map.mjs";
import { roadReader } from "./road-station.mjs";
import { strongest } from "./weather-state.mjs";
import { createWeather } from "./weather-controller.mjs";
import "./atmosphere.css";
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Helsinki",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const metric = (x, s = "", d = 0) =>
  Number.isFinite(x) ? x.toFixed(d) + s : "—";
function weatherWithBadge(options) {
  const badge = document.createElement("small");
  badge.className = "wx-badge";
  document.querySelector("#trips").append(badge);
  return createWeather(options, {
    status({ mode, online, station, grid }, pending, error) {
      const text =
        mode === "off"
          ? ""
          : error
            ? "Weather error"
            : mode === "rain"
              ? "Rain preview"
              : mode === "snow"
                ? "Snow preview"
                : !online
                  ? "FMI paused"
                  : station && grid
                    ? "FMI live"
                    : pending
                      ? "FMI…"
                      : station || grid
                        ? "FMI partial"
                        : "FMI offline";
      if (badge.textContent !== text) badge.textContent = text;
    },
  });
}
const readRoad = roadReader();
export function atmosphere(api, { page, button, close }) {
  const controller = api.weather(weatherWithBadge),
    modes = ["off", "live", "rain", "snow"],
    actions = {};
  actions.sky = () => api.sky();
  let peak,
    prior = false;
  actions.chase = () => {
    if (!peak || !api.state().online || Date.now() - peak.time > 1200000)
      return;
    api.view(peak.x, peak.z, 128, -0.3, 0.74);
    close();
  };
  let pendingRoad,
    entries = [],
    opened = false;
  function resetRoad() {
    pendingRoad?.abort();
    pendingRoad = null;
    entries = [];
    opened = false;
  }
  actions.road = async (button) => {
    if (pendingRoad || !api.state().online) return;
    opened = true;
    const request = (pendingRoad = new AbortController());
    const timeout = setTimeout(() => request.abort(), 9000);
    button.disabled = true;
    put(".wx-probes", "Reading road sensors…");
    try {
      const result = await readRoad(request.signal);
      if (pendingRoad === request) entries = result;
    } catch {
      if (pendingRoad === request) entries = [];
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
      if (pendingRoad === request) {
        pendingRoad = null;
        showRoad();
      }
    }
  };
  actions.lapinlahti = () => {
    api.view(-2240.71, 823.22, 114, -0.35, 0.72);
    close();
  };
  for (const k of modes) actions[k] = () => controller.select(k);
  page(
    "Weather room",
    `
 <div class="wx-line">${button("off", "Off")}${button("live", "FMI live")}</div>
 <div class="wx-line">${button("rain", "Preview rain")}${button("snow", "Preview snow")}</div>
 <div class="wx-line">${button("sky", "Sun, moon & time of day")}</div>
 <div class="wx-card">
   <div class="wx-source"></div><strong></strong><div class="wx-summary"></div>
 </div>
 <div class="wx-grid" hidden>
   <div class="wx-station"></div>
   <div class="wx-map" hidden>
   <div class="wx-line">${button("region", "Region")}${button("city", "Helsinki")}</div>
   <canvas width="512" height="512" tabindex="0" role="group" aria-label="FMI radar, north up. Ring marks the camera. Arrow keys select a square."></canvas>
   <div class="wx-selection"><div class="wx-pick" role="status"></div>
   ${button("visitCell", "View in 3D", "primary")}</div>
   </div>
   <div class="wx-scale">mm/h ${["<0.1", "0.1+", "1+", "3+", "10+"].map((s, i) => '<span style="color:' + palette[i] + '">● ' + s + "</span>").join("")}</div>
   <div class="wx-radar"></div>
   ${button("chase", "Visit strongest echo", "primary")}
   <div class="wx-line">${button("road", "Read Lapinlahti road sensors")}</div>
   <div class="wx-probes" role="status" style="white-space:pre-line"></div>
   <div class="wx-local" hidden>
     ${button("lapinlahti", "Visit Lapinlahti")}
     <p>Two probes on kt51. Local reports can differ. These readings do not set road wetness in the simulation. Adapted from
     <a target="_blank" rel="noopener noreferrer" href="https://www.digitraffic.fi/en/road-traffic/">Fintraffic / digitraffic.fi</a> ·
     <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
   </div>
 </div>
 <p class="wx-hint"></p>
 <p>Adapted from the <a target="_blank" rel="noopener noreferrer" href="https://en.ilmatieteenlaitos.fi/open-data">Finnish Meteorological Institute</a> · <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>`,
    actions,
    "wx",
  );
  const el = (q) => document.querySelector("#excursion.wx " + q);

  const put = (q, t) => {
    const node = el(q);
    if (node.textContent !== t) node.textContent = t;
  };
  const map = radar(el("canvas"), actions, api, close, el, put);
  let lastMode;
  function showRoad() {
    if (!opened || pendingRoad) return;
    const now = Date.now();
    const rows = entries.filter((r) => r.time <= now && now - r.time <= 900000);
    el(".wx-local").hidden = !rows.length;
    put(
      ".wx-probes",
      rows
        .map(
          (r) =>
            "Probe " +
            r.n +
            " · " +
            clock.format(r.time) +
            " · " +
            r.description +
            (r.temp === null ? "" : " · " + metric(r.temp, " °C", 1)),
        )
        .join("\n") || "No recent road readings. Try again later.",
    );
  }
  const subscription = controller.subscribe((s, pending, error) => {
    const { station, grid, mode, demo, rate, online } = s,
      reading = demo || station;
    if (mode !== lastMode) {
      for (const k of modes)
        el('[data-go="' + k + '"]').setAttribute("aria-pressed", k === mode);
      el(".wx-card").dataset.mode = mode;
      lastMode = mode;
    }
    const live = mode === "live" && online;
    el(".wx-grid").hidden = !live;
    if (!live) map.draw(null);
    if (live) showRoad();
    else if (opened) {
      resetRoad();
      put(".wx-probes", "");
      el(".wx-local").hidden = true;
    }
    put(
      ".wx-source",
      demo
        ? "Simulated · " + mode
        : mode === "off"
          ? "Scene effects off"
          : !online
            ? "Weather paused · Replay"
            : station
              ? "Observed · Kaisaniemi · " + clock.format(station.time)
              : pending
                ? "Reading FMI…"
                : "Kaisaniemi unavailable",
    );
    put(
      ".wx-card strong",
      mode === "off" ? "Helsinki" : metric(reading?.t2m, " °C", 1),
    );
    const speed = reading?.ws_10min;
    const dir = reading?.wd_10min;
    const wind = Number.isFinite(speed)
      ? metric(speed, " m/s", 1) +
        (speed && Number.isFinite(dir) ? " from " + Math.round(dir) + "°" : "")
      : "Wind unavailable";
    const cloud = reading?.n_man;
    if (reading)
      put(
        ".wx-summary",
        wind +
          " · " +
          (cloud === 9
            ? "Sky obscured"
            : Number.isFinite(cloud)
              ? cloud + "/8 cloud"
              : "Cloud unknown"),
      );
    else
      put(
        ".wx-summary",
        mode === "off"
          ? "Choose observations or a preview."
          : "No station data",
      );
    if (live) {
      put(
        ".wx-station",
        station
          ? "Visibility " +
              metric(station.vis / 1000, " km", 1) +
              " · Station " +
              metric(station.ri_10min, " mm/h", 1)
          : "Station measurements unavailable",
      );
      el(".wx-map").hidden = el(".wx-scale").hidden = !grid;
      map.draw(s);
      if (prior !== grid) {
        prior = grid;
        peak = strongest(grid, api.weatherBounds);
        el('[data-go="chase"]').hidden = !peak;
        if (peak)
          put(
            '[data-go="chase"]',
            "Visit strongest city echo · " +
              metric(peak.code / 100, " mm/h", 2),
          );
      }
      put(
        ".wx-radar",
        grid
          ? "Radar " +
              clock.format(grid.time) +
              " · At camera " +
              (rate ? metric(rate, " mm/h", 2) : "no echo or no data")
          : pending
            ? "Loading radar…"
            : "Radar unavailable",
      );
    }
    put(
      ".wx-hint",
      error ||
        (mode === "off"
          ? "FMI live uses a fixed Helsinki region. Your map position stays on this device."
          : demo
            ? "Simulated " +
              rate +
              " mm/h. " +
              (mode === "rain"
                ? "Look for umbrellas and tyre spray. Turn on sound near a shelter to hear rain on its roof. "
                : "") +
              "Close the panel and explore at street level. Select Off to clear."
            : !online
              ? "Current observations resume with live transit. Previews work in replay."
              : "Times in Helsinki. Radar is an estimate at roughly 1 km. Sky, precipitation type, wet roads, umbrellas and tyre spray are simulated. Close this panel to explore. Select Off to stop updates."),
    );
  });
  return {
    dispose() {
      resetRoad();
      map.dispose();
      subscription.dispose();
    },
  };
}
