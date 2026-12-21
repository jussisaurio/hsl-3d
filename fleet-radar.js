import { supportsRide } from "./domain/fleet-assets.js";
import { sameService } from "./domain/service.js";
import { modes } from "./domain/transit-modes.js";
import { transitModes, colors, labels } from "./presentation/transit-modes.js";
import { scan, trail, direction } from "./radar-scan.js";
import "./fleet-radar.css";

const ranges = [500, 2000, 10000];
const units = (m) =>
  m >= 1000 ? +(m / 1000).toFixed(1) + " km" : Math.round(m) + " m";
const tau = 2 * Math.PI;
export function radar(api, { page, button, ride, speed, icon }) {
  let radius = 2000,
    dots = [],
    choice,
    mode = "all",
    source,
    last = -Infinity;
  const actions = {
    previous: () => step(-1),
    next: () => step(1),
    board() {
      const state = api.state();
      const dot =
        state.online === source &&
        scan(state, api.myLocation(), radius).find(matches);
      if (dot) ride(dot, source);
      else refresh();
    },
  };
  ranges.forEach(
    (r) =>
      (actions[r] = () => {
        radius = r;
        choice = undefined;
        refresh();
      }),
  );
  const filters = ["all", ...modes];
  for (const name of filters)
    actions[name] = () => {
      mode = name;
      choice = undefined;
      refresh();
    };
  page(
    "Fleet radar",
    `
    <div class="trip-kicker radar-status"></div>
    <canvas width="640" height="640" role="img" aria-label="Nearby vehicles, north up. Use previous and next to select a service."></canvas>
    <div class="radar-ranges">${ranges.map((r) => button(r, units(r))).join("")}</div>
    <div class="radar-modes">${filters.map(name => button(name, name === "all" ? "All" : icon(transitModes[name].icon))).join("")}</div>
    <div class="radar-picker">${button("previous", "‹")}<div><b></b><small aria-live="polite"></small></div>${button("next", "›")}</div>
    ${button("board", "Ride", "primary")}
    <p>Tap a dot or use the arrows. Trails show the last 20 seconds around your map position.</p>`,
    actions,
    "fleet-radar",
  );
  const el = (q) => document.querySelector("#excursion " + q);
  const canvas = el("canvas"),
    c = canvas.getContext("2d"),
    board = el('[data-go="board"]');
  const prev = el('[data-go="previous"]'),
    next = el('[data-go="next"]');
  prev.setAttribute("aria-label", "Previous vehicle");
  next.setAttribute("aria-label", "Next vehicle");
  for (const name of filters) {
    const b = el('[data-go="' + name + '"]');
    b.title = labels[name] || "All modes";
    b.setAttribute("aria-label", b.title);
    b.style.color = colors[name] || "white";
  }
  c.setTransform(2, 0, 0, 2, 320, 320);
  const matches = (d) =>
    choice && sameService(d, choice);
  function step(direction) {
    if (!dots.length) return;
    const i = dots.findIndex(matches);
    choice = dots[i < 0 ? 0 : (i + direction + dots.length) % dots.length];
    refresh();
  }
  canvas.onclick = (e) => {
    const rect = canvas.getBoundingClientRect();
    const x =
      ((e.clientX - rect.left - rect.width / 2) * radius * 320) /
      (137 * rect.width);
    const z =
      ((e.clientY - rect.top - rect.height / 2) * radius * 320) /
      (137 * rect.height);
    let nearest = (radius * 20) / 137,
      hit;
    for (const d of dots) {
      const dist = Math.hypot(d.dx - x, d.dz - z);
      if (dist < nearest) {
        nearest = dist;
        hit = d;
      }
    }
    if (hit) {
      choice = hit;
      refresh();
    }
  };
  function text(node, value) {
    if (node.textContent !== value) node.textContent = value;
  }
  function refresh() {
    const state = api.state(),
      origin = api.myLocation();
    if (source !== state.online) choice = undefined;
    source = state.online;
    dots = scan(state, origin, radius, mode === "all" ? null : mode);
    for (const name of filters)
      el('[data-go="' + name + '"]').setAttribute(
        "aria-pressed",
        String(name === mode),
      );
    choice ??= dots[0];
    const current = dots.find(matches);
    text(
      el(".radar-status"),
      (source ? "Live" : "Replay") +
        " · " +
        dots.length +
        " in range · North up",
    );
    for (const r of ranges)
      el('[data-go="' + r + '"]').setAttribute(
        "aria-pressed",
        String(radius === r),
      );
    prev.disabled = next.disabled =
      !dots.length || (dots.length === 1 && !!current);
    board.disabled = !current;
    text(
      el(".radar-picker b"),
      current
        ? labels[current.mode] +
            " " +
            current.line +
            " · " +
            units(current.distance) +
            " " +
            direction(current)
        : choice
          ? "Signal lost"
          : "No reports in range",
    );
    text(
      el(".radar-picker small"),
      current
        ? current.to || "Destination unknown"
        : dots.length
          ? "Choose another dot"
          : "Try a wider radius",
    );
    text(
      board,
      current
        ? (supportsRide(current.mode) ? "Ride" : "Follow") +
            " " +
            current.line +
            " · " +
            speed(current)
        : "Waiting for a signal",
    );
    draw(state, origin, current);
  }
  function draw(state, origin, current) {
    const scale = 137 / radius;
    c.clearRect(-160, -160, 320, 320);
    function circle(x, y, r) {
      c.beginPath();
      c.arc(x, y, r, 0, tau);
    }
    c.strokeStyle = "#44838188";
    c.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      circle(0, 0, (i * 137) / 4);
      c.stroke();
    }
    for (let i = 0; i < 60; i++) {
      const a = (i * tau) / 60,
        r = i % 5 ? 140 : 145;
      c.beginPath();
      c.moveTo(137 * Math.cos(a), 137 * Math.sin(a));
      c.lineTo(r * Math.cos(a), r * Math.sin(a));
      c.stroke();
    }
    c.fillStyle = "#a6e8df";
    c.font = "bold 11px system-ui";
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (const [name, x, y] of [
      ["N", 0, -152],
      ["S", 0, 152],
      ["W", -153, 0],
      ["E", 153, 0],
    ])
      c.fillText(name, x, y);
    c.save();
    circle(0, 0, 137);
    c.clip();
    for (const d of dots) {
      const x = d.dx * scale,
        y = d.dz * scale;
      const color = colors[d.mode];
      c.strokeStyle = c.fillStyle = color;
      c.beginPath();
      c.moveTo(x, y);
      for (const p of trail(api.history(d.id, source), state.time, d, origin))
        c.lineTo(p.dx * scale, p.dz * scale);
      c.globalAlpha = d === current ? 1 : 0.48;
      c.lineWidth = d === current ? 2.5 : 1.5;
      c.stroke();
      c.globalAlpha = 1;
      circle(x, y, radius === 10000 ? 2.4 : 3.6);
      c.fill();
    }
    c.restore();
    c.fillStyle = "#fff";
    circle(0, 0, 3);
    c.fill();
    if (!current) return;
    const x = current.dx * scale,
      y = current.dz * scale;
    c.strokeStyle = "#ffda7c";
    c.lineWidth = 1.6;
    circle(x, y, 9);
    c.stroke();
    c.font = "bold 13px system-ui";
    const line = String(current.line),
      w = Math.min(98, c.measureText(line).width + 14);
    const left = Math.max(-144, Math.min(144 - w, x - w / 2)),
      top = y > 96 ? y - 35 : y + 13;
    c.fillStyle = "#ffda7c";
    c.beginPath();
    c.roundRect(left, top, w, 21, 6);
    c.fill();
    c.fillStyle = "#11243b";
    c.fillText(line, left + w / 2, top + 11, w - 8);
  }
  refresh();
  return (now) => {
    if (now - last >= 1000) {
      last = now;
      refresh();
    }
  };
}
