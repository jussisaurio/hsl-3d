import courses from "./beat-courses.json";
import {
  catalog,
  choose,
  heat,
  raceStick,
  reportsCover,
} from "./beat-engine.mjs";
import "./beat.css";
const lanes = catalog(courses);
const label = (c) =>
  (c.online ? "Live" : "Replay") + " · Tram " + c.line + " · " + c.place;
const outcomes = {
  runner: ["You won.", "The tram has requested a rematch in February."],
  tram: ["The tram won.", "It does have its own infrastructure."],
  tie: ["Too close to call.", "Finland has decided to share the sauna."],
  clock: ["No result", "The feed changed or the clock jumped."],
  signal: ["No result", "The tram reports stopped. Nobody gets a free win."],
  diverted: ["No result", "The tram left the course or its position jumped."],
  lane: ["Off course", "Stay on the marked pavement."],
  early: [
    "No contest",
    "The tram sped up during the countdown. Try a fresh start.",
  ],
  loading: ["No contest", "The street or controls were still loading."],
  timeout: ["No result", "Time’s up. Public transport is a patient sport."],
  hidden: ["No result", "You left the tab. The referee went for coffee."],
};
function set(el, value) {
  if (el.textContent !== value) el.textContent = value;
}
function gate(ctx, screen, c, remaining) {
  if (remaining < 0.7) return;
  const mark = (side, h) => screen(c.fx - c.dz * side, c.fz + c.dx * side, h);
  const left = mark(-1.5, 0.1),
    right = mark(1.5, 0.1),
    rail = mark(c.side, 0.18),
    flag = mark(0, 2.7);
  if (!left.visible || !right.visible) return;
  ctx.save();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#ffe192";
  ctx.shadowColor = "#071320";
  ctx.shadowBlur = 4;
  function line(a, b) {
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  line(left, right);
  line(left, mark(-1.5, 2.3));
  line(right, mark(1.5, 2.3));
  if (rail.visible) {
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = "#72f5d2";
    ctx.lineWidth = 2;
    line(c.side > 0 ? right : left, rail);
  }
  if (flag.visible) {
    ctx.fillStyle = "#102438";
    ctx.fillRect(flag.x - 34, flag.y - 11, 68, 22);
    ctx.fillStyle = "#ffe192";
    ctx.font = "bold 12px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("MAALI", flag.x, flag.y);
  }
  ctx.restore();
}
const controlText = () =>
  matchMedia("(pointer: coarse)").matches
    ? "Push the stick fully up"
    : "Hold Shift + W";
function launch(api, c, again) {
  api.walk(c.x, c.z, c.yaw);
  const race = heat(c);
  const root = document.createElement("div");
  root.id = "beat-hud";
  root.className = "glass";
  root.innerHTML = `
 <button class="beat-cancel" aria-label="Close race">×</button>
 <small></small><strong role="status"></strong>
 <div class="beat-score"><span></span><span></span></div>
 <div class="beat-bars" aria-hidden="true"><i></i><i></i></div>
 <div class="beat-note"></div>
 <button class="beat-again" hidden>Find another heat</button>`;
  const el = (q) => root.querySelector(q),
    heading = el("strong"),
    note = el(".beat-note"),
    next = el(".beat-again"),
    score = el(".beat-score");
  const bars = el(".beat-bars");
  const runner = score.firstElementChild,
    tram = score.lastElementChild;
  el("small").textContent = label(c);
  const controls = controlText();
  note.textContent = controls + " · Start on GO";
  document.getElementById("viewport").append(root);
  document.body.classList.add("sprinting");
  let done = false,
    closed = false;
  const pos = { x: c.x, z: c.z };
  function close() {
    if (closed) return;
    closed = true;
    root.remove();
    document.body.classList.remove("sprinting");
    api.sprint(null);
  }
  function result(reason) {
    if (done || closed) return;
    done = true;
    const [title, quip] = outcomes[reason];
    set(heading, title);
    set(note, quip);
    score.hidden = bars.hidden = true;
    next.hidden = false;
  }
  el(".beat-cancel").onclick = close;
  next.onclick = () => {
    const fresh = again();
    if (!fresh) {
      set(next, "No match · Try again");
      return;
    }
    close();
    launch(api, fresh, again);
  };
  api.sprint({
    close,
    pause: () => result(race.suspend()),
    get running() {
      return !done && !closed;
    },
    get locked() {
      return !done && race.locked;
    },
    stick(dx, dy, move) {
      if (done) move(dx, dy);
      else raceStick(dx, dy, move);
    },
    frame(x, z, ctx, screen, ready) {
      if (done || closed) return;
      pos.x = x;
      pos.z = z;
      const state = api.state();
      const evidence = reportsCover(api.history(c.id, c.online), state.time);
      const reason = race.update(state, pos, evidence, ready);
      if (reason) return result(reason);
      const seconds = state.time - race.go;
      set(
        heading,
        seconds < 0
          ? String(Math.ceil(-seconds))
          : race.locked
            ? "Checking reports…"
            : seconds < 1
              ? "GO!"
              : Math.ceil(Math.max(0, race.player)) + " m",
      );
      set(runner, "You · " + Math.ceil(Math.max(0, race.player)) + " m");
      set(tram, "Tram · " + Math.ceil(Math.max(0, race.tram)) + " m");
      if (seconds >= 0) set(note, controls + " · Stay on the pavement");
      // Both marks use the same metre scale, including the runner's head start.
      bars.firstElementChild.style.transform =
        "scaleX(" + Math.max(0, Math.min(1, 1 - race.player / c.tram)) + ")";
      bars.lastElementChild.style.transform =
        "scaleX(" + Math.max(0, Math.min(1, 1 - race.tram / c.tram)) + ")";
      gate(ctx, screen, c, race.player);
    },
  });
}
export function beat(api, { page, button }) {
  function find(limit) {
    return choose(lanes, api.state(), api.myLocation(), limit, api.history);
  }
  function start(limit) {
    const c = find(limit);
    if (c) launch(api, c, () => find(limit));
    else refresh(true);
  }
  page(
    "Beat the tram",
    `
 <div class="beat-ticket">
 <div class="trip-kicker"></div>
 <h3></h3><div class="beat-street"></div>
 </div>
 <p>Race a moving tram in Walk. You get a shorter lane on a parallel pavement. The tram keeps moving during the three-second countdown.</p>
 <p><b>${controlText()}.</b> Run straight through the gold gate on the pavement. We time the tram’s map position where the dotted line crosses the tracks.</p>
 ${button("local", "Race nearby", "primary")}
 ${button("city", "Find a city heat", "secondary")}
 <p class="beat-info" role="status"></p>
 <p class="beat-replay" hidden>No trams? <a href="?recording=1">Reload in replay</a> and reopen Beat the tram.</p>
 <p>Simulation only. Positions are interpolated. No actual tram has agreed to this.</p>`,
    {
      local: () => start(2600),
      city: () => start(Infinity),
    },
    "beat-panel",
  );
  const el = (q) => document.querySelector("#excursion.beat-panel " + q);
  let last = -Infinity;
  function refresh(missed) {
    const c = find(2600),
      state = api.state();
    set(
      el(".trip-kicker"),
      (state.online ? "Live HSL" : "Recorded replay") + " · Within 2.6 km",
    );
    set(
      el("h3"),
      c
        ? "Tram " + c.line + " · " + c.length + " m"
        : "Looking for a fair race…",
    );
    set(
      el(".beat-street"),
      c
        ? "Near " +
            c.place +
            " · " +
            (c.distance / 1000).toFixed(1) +
            " km away"
        : "No nearby match right now.",
    );
    el('[data-go="local"]').disabled = !c;
    el(".beat-replay").hidden = !state.online || !!c;
    set(
      el(".beat-info"),
      missed
        ? "No suitable tram. Try again in a few seconds."
        : "A fresh match is picked when you start. City heats may move you further away.",
    );
  }
  refresh(false);
  return (now) => {
    if (now - last > 1100) {
      last = now;
      refresh(false);
    }
  };
}
