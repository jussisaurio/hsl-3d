import { reports, linked } from "./domain/report-window.js";
import { createDialog } from "./presentation/dialog.js";
import { doorLabel, slowing } from "./domain/vehicle-instruments.js";
import { plot, instrumentTrace } from "./recorder-data.js";
import { eventPanel } from "./event-panel.js";
import { watchRadio } from "./vehicle-radio.js";
import "./recorder.css";

export function recorder(stream, now, online, route, color, current) {
  const rows = reports(stream, now);
  if (!rows.length) return;
  const panel = document.createElement("dialog");
  panel.id = "recorder";
  panel.setAttribute("aria-labelledby", "recorder-title");
  panel.style.setProperty("--ink", color);
  panel.innerHTML = `
    <button aria-label="Close trip recorder">×</button>
    <small></small>
    <h2 id="recorder-title"></h2>
    <svg viewBox="0 0 340 206" aria-hidden="true">
      <defs><pattern id="rec-grid" patternUnits="userSpaceOnUse"><path stroke="#375266" fill="none"/></pattern></defs>
      <rect width="340" height="206" fill="url(#rec-grid)"/>
      <g class="track"></g>
      <g class="dots"></g>
      <g class="pin"><circle r="13" fill="var(--ink)" opacity=".4"/><circle r="6" fill="var(--ink)" stroke="white" stroke-width="2.5"/></g>
      <text x="12" y="19">↑ N</text><text x="328" y="195" text-anchor="end"></text>
    </svg>
    <div><strong></strong><span></span></div>
    <div class="scrub"><button class="play">Play 4×</button><input type="range" min="0" aria-label="Vehicle report" autofocus></div>
    <p></p>`;
  const $ = (s) => panel.querySelector(s);
  function shape(parent, tag, props) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(props)) node.setAttribute(k, v);
    parent.append(node);
    return node;
  }
  const { map, step, spacing } = plot(rows);
  const last = rows.at(-1);
  $("small").textContent =
    "Trip recorder · " + (online ? "Live" : "Replay") + " snapshot";
  $("h2").textContent = last.line + " → " + (last.to || stream.mode);
  for (const key of ["width", "height"])
    $("pattern").setAttribute(key, spacing);
  $("pattern path").setAttribute("d", "M0 " + spacing + "V0H" + spacing);
  $("text:last-child").textContent = step + " m grid";
  const xy = rows.map((p) => map(p.x, p.z));
  if (route) {
    shape($(".track"), "polyline", {
      points: route.line.map(([x, z]) => map(x, z).join(",")).join(" "),
      fill: "none",
      stroke: "#47637b",
      "stroke-width": 7,
    });
    let prior = [];
    for (const [x, z, name] of route.stops) {
      const [cx, cy] = map(x, z);
      if (cx < 6 || cx > 334 || cy < 24 || cy > 180) continue;
      shape($(".track"), "circle", {
        cx,
        cy,
        r: 5,
        fill: "#0f2030",
        stroke: "#acc8da",
        "stroke-width": 2,
      });
      const tx = Math.max(76, Math.min(264, cx));
      const ty = [cy - 24, cy + 32].find(
        (t) =>
          t > 25 &&
          t < 180 &&
          !prior.some(
            ([x, y]) => Math.abs(x - tx) < 150 && Math.abs(y - t) < 20,
          ) &&
          !xy.some(
            ([x, y]) => Math.abs(x - tx) < 80 && Math.abs(y - t + 4) < 19,
          ),
      );
      if (ty === undefined) continue;
      prior.push([tx, ty]);
      shape($(".track"), "text", {
        x: tx,
        y: ty,
        "text-anchor": "middle",
      }).textContent = name;
    }
  }

  const path = xy
    .map(
      ([x, y], i) => (linked(rows[i - 1], rows[i]) ? "L" : "M") + x + " " + y,
    )
    .join("");
  shape($(".dots"), "path", {
    d: path,
    stroke: "var(--ink)",
    fill: "none",
    "stroke-width": 3,
  });
  for (const [cx, cy] of xy)
    shape($(".dots"), "circle", { cx, cy, r: 2.5, fill: "#fff" });
  const signals = rows.some((p) => doorLabel(p.doors) || Number.isFinite(p.acceleration));
  let gauge, pointer, chart;
  if (signals) {
    const wrap = document.createElement("div");
    wrap.className = "instruments";
    $(".scrub").before(wrap);
    gauge = document.createElement("output");
    wrap.append(gauge);
    const trace = shape(wrap, "svg", {
      viewBox: "0 0 340 60",
      "aria-hidden": "true",
    });
    chart = instrumentTrace(rows);
    shape(trace, "path", { d: "M10 24H330 M10 51H330", stroke: "#39516a" });
    const line = (d, stroke, width) =>
      shape(trace, "path", {
        d,
        stroke,
        fill: "none",
        "stroke-width": width,
        "stroke-linecap": "round",
      });
    line(chart.acceleration, "#8edfee", 2);
    line(chart.doors, "#ffd478", 5);
    for (const p of rows) {
      if (!slowing(p, stream.mode)) continue;
      shape(trace, "circle", {
        cx: chart.x(p.time),
        cy: chart.y(p.acceleration),
        r: 2.8,
        fill: "#ff786e",
      });
    }
    pointer = shape(trace, "line", { y1: 2, y2: 58, stroke: "white" });
  }
  const slider = $("input");
  slider.max = String(rows.length - 1);
  slider.value = slider.max;
  const time = new Intl.DateTimeFormat("fi-FI", {
    timeZone: "Europe/Helsinki",
    timeStyle: "medium",
  });
  function show() {
    const i = slider.valueAsNumber,
      p = rows[i];
    $(".pin").setAttribute("transform", "translate(" + xy[i].join(" ") + ")");
    const speed =
      Number.isFinite(p.speed) && p.speed >= 0
        ? Math.round(p.speed * 3.6) + " km/h"
        : "No speed";
    const stamp = time.format(p.time * 1000) + " · −" + (now - p.time) + " s";
    $("strong").textContent = speed;
    $("span").textContent = stamp;
    if (signals) {
      const x = chart.x(p.time);
      pointer.setAttribute("x1", x);
      pointer.setAttribute("x2", x);
      const a = p.acceleration;
      const label = Number.isFinite(a)
        ? (a > 0 ? "+" : "") + a.toFixed(2) + " m/s²"
        : "No acceleration data";
      gauge.textContent =
        label + " · " + (doorLabel(p.doors) || "Doors unknown");
    }
    slider.setAttribute(
      "aria-valuetext",
      speed + " at " + stamp + (signals ? " · " + gauge.textContent : ""),
    );
  }
  const play = $(".play");
  let timer;
  function pause() {
    clearTimeout(timer);
    timer = undefined;
    play.textContent = "Play 4×";
  }
  play.disabled = rows.length < 2;
  play.onclick = () => {
    if (timer !== undefined) return pause();
    play.textContent = "Pause";
    let i = slider.valueAsNumber;
    if (i === rows.length - 1) i = 0;
    const origin = performance.now(),
      start = rows[i].time;
    function tick() {
      slider.value = String(i);
      show();
      if (++i === rows.length) return pause();
      timer = setTimeout(
        tick,
        (rows[i].time - start) * 250 - (performance.now() - origin),
      );
    }
    tick();
  };
  slider.onpointerdown = pause;
  slider.oninput = () => {
    pause();
    show();
  };
  show();
  $("p").textContent =
    rows.length +
    " GPS report" +
    (rows.length === 1 ? "" : "s") +
    (route ? " · Grey line shows the matched route" : "") +
    " · Helsinki time" +
    (signals
      ? " · Blue shows acceleration (±3 m/s² scale). Gold marks reports with at least one door open." +
        (rows.some((p) => slowing(p, stream.mode))
          ? " Red dots mark slowing by at least 0.65 m/s²."
          : "") +
        " Brake lights are simulated." +
        (stream.mode === "bus" ? " Individual door movements and indicators are simulated." : "")
      : "");
  const dispose = online && current
    ? eventPanel(panel, stream, last.line, current, watchRadio)
    : null;
  createDialog(panel, {
    closeButton: $("button"),
    dispose() {
      pause();
      dispose?.();
    },
  }).open();
}
