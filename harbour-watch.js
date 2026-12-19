import { shipCamera, shipViewpoint } from "./ship-camera.js";
import { revealSpot } from "./trip-reveal.js";
import { portPanel } from "./port-panel.js";
import { harbourLayer } from "./harbour-layer.js";
import { portInfo, shipFacts } from "./ship-details.js";
import "./harbour-watch.css";

export function watch(api, { page, button, markers, close }) {
  const layer = api.sea.enable(harbourLayer);
  const { ships } = layer;
  let id = layer.id,
    berth,
    next = 0,
    visible = [];
  const quay = () => api.view(1230, 1150, 1150, 0.68, 0.68, 8);
  function viewBerth(spot) {
    berth = spot;
    api.view(
      spot.x,
      spot.z,
      360 * Math.max(1, innerHeight / innerWidth),
      spot.yaw,
      0.72,
      5,
    );
    next = 0;
    revealSpot("Show harbour", controls[1]);
  }
  function centre(track) {
    if (!track) return;
    berth = undefined;
    api.view(...shipViewpoint(track));
  }
  function step(d) {
    if (!visible.length) return;
    const i = visible.findIndex((v) => v.fix.mmsi === id);
    const v = visible[i < 0 ? 0 : (i + d + visible.length) % visible.length];
    id = v.fix.mmsi;
    centre(v);
    if (chartPanel.open) chart?.update(Date.now() / 1000, id);
    next = 0;
  }
  page(
    "Harbour watch",
    `
    <div class="trip-kicker" id="ais-status"></div>
    <h3 id="ais-name">Listening for ships…</h3>
    <div id="ais-facts"></div>
    <div class="trip-actions">${button("prev", "‹", "secondary")}${button("centre", "Find ship", "primary")}${button("next", "›", "secondary")}</div>
    ${button("trackShip", "Follow ship", "secondary")}
    <details class="vessel-call" hidden><summary>Helsinki port call</summary><div role="status"></div></details>
    <details class="ais-chart"><summary>Ship tracks &amp; berth visits</summary><div></div></details>
    <details class="port-board"><summary>Helsinki arrivals &amp; departures</summary>
      <div role="status"></div>
      <ol class="port-list"></ol>
      <small>Helsinki time · Recent port calls and estimates for the next six hours. Find ship uses a current AIS match. View berth shows an approximate quay location. Ports may report late. Check your ferry operator for boarding.</small>
    </details>
    <div class="ais-credit">${button("quay", "Overview")}<a href="https://www.digitraffic.fi/en/marine-traffic/" target="_blank" rel="noopener noreferrer">Fintraffic / Digitraffic</a> <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></div>
    <small>AIS reports are current even in replay. Positions smoothed. Hulls and wakes simulated. For observation only. Tap a ship in 3D to identify it.</small>
    ${button("stopShips", "Turn off ships", "secondary")}`,
    {
      prev: () => step(-1),
      next: () => step(1),
      centre(trigger) {
        if (berth) return viewBerth(berth);
        const track = visible.find((t) => t.fix.mmsi === id);
        if (!track) return;
        centre(track);
        revealSpot("Show harbour", trigger);
      },
      trackShip() {
        const track = ships.tracks.get(id);
        if (!track?.visible || berth) return;
        centre(track);
        close();
        api.sea.track(shipCamera, track, ships.tracks);
      },
      quay,
      stopShips() {
        close();
        api.sea.leaveShip();
        api.sea.off();
      },
    },
    "harbour-watch",
  );
  const el = (q) => document.querySelector("#excursion " + q);
  const pin = document.createElement("div");
  const projectPin = api.sea.pin ?? api.project;
  // Use the scaled geometry's mast/funnel height. When looking down the
  // vessel's length, its far end can project above even that centre point.
  function placePin(v) {
    const height = v.airDraft + 0.18;
    const centre = projectPin(v.x, v.z, height);
    if (!centre.visible) return;
    const x = centre.x,
      angle = (v.angle * Math.PI) / 180;
    const c = Math.cos(angle) * 0.5,
      s = Math.sin(angle) * 0.5;
    let y = centre.y;
    for (let i = 0; i < 4; i++) {
      const beam = i & 1 ? v.width : -v.width;
      const length = i & 2 ? v.length : -v.length;
      const p = projectPin(
        v.x + c * beam - s * length,
        v.z + s * beam + c * length,
        height,
      );
      if (p.visible) y = Math.min(y, p.y);
    }
    return position(x, y);
  }
  function position(x, y) {
    const px = Math.round(x),
      py = Math.round(y);
    if (px !== pinX || py !== pinY) {
      pin.style.transform =
        "translate(" + px + "px," + py + "px) translate(-50%,-100%)";
      pinX = px;
      pinY = py;
    }
    return true;
  }
  let pinX, pinY;
  pin.className = "race-pin";
  pin.style.setProperty("--ink", "#90efe7");
  pin.hidden = true;
  markers.append(pin);
  el('[data-go="prev"]').setAttribute("aria-label", "Previous vessel");
  el('[data-go="next"]').setAttribute("aria-label", "Next vessel");
  const controls = [...el(".trip-actions").children];
  controls.forEach((b) => (b.disabled = true));
  const followButton = el('[data-go="trackShip"]');
  followButton.disabled = true;
  const chartPanel = el(".ais-chart");
  const content = chartPanel.querySelector("div");
  let chart,
    loading = false,
    disposed = false;
  chartPanel.ontoggle = async () => {
    if (disposed) return;
    ports.update();
    if (!chartPanel.open) layer.priority = null;
    if (!chartPanel.open || loading) return;
    if (!chart) {
      loading = true;
      content.textContent = "Opening chart…";
      try {
        const { harbourChart } = await import("./harbour-chart.js");
        if (disposed || !chartPanel.open) return;
        chart = harbourChart(
          content,
          ships.tracks,
          (track) => {
            id = track.fix.mmsi;
            centre(track);
            chartPanel.open = false;
            next = 0;
            revealSpot("Show harbour", controls[1]);
          },
          ports,
          (quay) => {
            chartPanel.open = false;
            viewBerth(quay);
          },
          (mmsi) => {
            if (chartPanel.open && !disposed) layer.priority = mmsi;
          },
        );
      } catch {
        content.textContent = "Chart unavailable. Reopen to retry.";
        return;
      } finally {
        loading = false;
      }
    }
    chart.update(Date.now() / 1000, id);
    chartPanel.scrollIntoView({ block: "start" });
  };
  const callPanel = el(".vessel-call");
  const callText = callPanel.querySelector("div");
  const ports = portPanel(
    el(".port-board"),
    () => visible,
    (track) => {
      id = track.fix.mmsi;
      centre(track);
      revealSpot("Show harbour", controls[1]);
      next = 0;
    },
    viewBerth,
    chartPanel,
    callPanel,
  );
  callPanel.ontoggle = () => {
    if (disposed) return;
    next = 0;
    ports.update();
  };
  layer.selectHull = (track) => {
    id = track.fix.mmsi;
    berth = undefined;
    document.getElementById("excursion").classList.add("hull-selected");
    document.getElementById("excursion").scrollTop = 0;
    next = 0;
    if (chartPanel.open) chart?.update(Date.now() / 1000, id);
    update(performance.now());
  };
  function visibility() {
    if (document.hidden) ports.pause();
    next = 0;
  }
  function refresh(time) {
    const { status } = layer;
    visible = [...ships.tracks.values()]
      .filter((t) => t.visible)
      .sort((a, b) => a.fix.mmsi - b.fix.mmsi);
    if (!id && visible.length)
      id = visible.reduce((a, b) => (a.length > b.length ? a : b)).fix.mmsi;
    const v = !berth && visible.find((t) => t.fix.mmsi === id);
    const offline = status === "offline";
    el("#ais-status").textContent =
      (offline
        ? "Offline"
        : status === "stream"
          ? "AIS stream"
          : status === "snapshot"
            ? "AIS snapshot"
            : "AIS") +
      " · " +
      visible.length +
      " modelled";
    controls[0].disabled = controls[2].disabled =
      !visible.length || (!!v && visible.length === 1);
    controls[1].disabled = !v && !berth;
    followButton.disabled = !v;
    followButton.hidden = !!berth;
    const label = berth ? "View berth" : "Find ship";
    if (controls[1].textContent !== label) controls[1].textContent = label;
    if (chartPanel.open && !document.hidden) chart?.update(time);
    callPanel.hidden = !v;
    if (!v) callPanel.open = false;
    ports.update();
    if (callPanel.open && v) {
      const now = Date.now(),
        board = ports.current(now);
      const text = board
        ? portInfo(board, v, now)
        : ports.loading
          ? "Checking port calls…"
          : "Port information unavailable";
      if (callText.textContent !== text) callText.textContent = text;
    }
    if (berth) {
      el("#ais-name").textContent = pin.textContent = "Berth " + berth.code;
      el("#ais-facts").textContent =
        "Approximate quay location · Occupancy unknown";
      return;
    }
    el("#ais-name").textContent = v
      ? v.meta.name || "Vessel " + id
      : offline
        ? "No signal from port"
        : id
          ? "Vessel out of range"
          : status === "empty"
            ? "No recent positions"
            : "Listening for ships…";
    const facts = v && shipFacts(v, api.sea.eye);
    el("#ais-facts").textContent = v
      ? facts.size + " · " + facts.line
      : visible.length
        ? "Use the arrows to choose another ship."
        : offline
          ? "Reconnecting automatically."
          : "Waiting for recent positions, headings and dimensions.";
    if (v) pin.textContent = v.meta.name || "AIS";
  }
  function update(now) {
    const time = Date.now() / 1000;
    if (now >= next) {
      next = now + 1000;
      refresh(time);
    }
    const p = berth && projectPin(berth.x, berth.z, 5);
    const v = !berth && ships.tracks.get(id);
    const hidden = berth
      ? !(p.visible && position(p.x, p.y))
      : !(v?.visible && placePin(v));
    if (pin.hidden !== hidden) pin.hidden = hidden;
  }
  if (!id || !ships.tracks.get(id)?.visible) {
    id = null;
    quay();
  }
  document.addEventListener("visibilitychange", visibility);
  return {
    update,
    dispose() {
      document.removeEventListener("visibilitychange", visibility);
      disposed = true;
      layer.selectHull = null;
      callPanel.ontoggle = chartPanel.ontoggle = null;
      chart?.dispose();
      layer.priority = null;
      layer.id = id;
      layer.panel = false;
      ports.dispose();
    },
  };
}
