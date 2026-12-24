import { createWalkTimetable } from "./application/walk-timetable.js";
import { guideStep } from "./application/travel.js";
import { streetOffer, matchesStreetOffer } from "./domain/street-boarding.js";
import { supportsRide } from "./domain/fleet-assets.js";
import { arrivalMetres } from "./domain/footpath.js";
import { Coffee, createElement } from "lucide";
// Original low-resolution commuter portrait. A secret: Walk opens with a free
// view, and pressing Walk again brings the dashboard out. Whoever strolls for
// a while gets a coffee cup on the button as a hint. Leaving Walk forgets it.
const hud = document.createElement("button");
hud.id = "walk-hud";
hud.title = "Back to the view";
hud.hidden = true;
hud.style.cssText =
  "position:absolute;height:auto;z-index:2;background:#171420;bottom:110px;left:50%;transform:translateX(-50%);padding:0;box-shadow:0 8px 30px #02060f59;border-radius:8px;overflow:hidden";
const canvas = document.createElement("canvas");
canvas.height = 40;
canvas.style.cssText =
  "position:static;image-rendering:pixelated;width:100%;height:auto";
hud.append(canvas);
const ctx = canvas.getContext("2d");
const dark = "#171420",
  light = "#f4e3ba";
let sisu = false,
  pass = false,
  active = false;
let last,
  prevX,
  prevZ,
  angle,
  speed = 0,
  gaze = 0,
  centre = 0;
let message = "",
  until = 0,
  code = "",
  expiry = 0,
  dirty = true;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function box(x, y, w, h, c) {
  ctx.fillStyle = c;
  ctx.fillRect(x, y, w, h);
}
function panel(x, w) {
  box(x, 0, w, 40, dark);
  box(x + 1, 1, w - 2, 37, "#ada99a");
  box(x + 2, 2, w - 3, 37, "#423d40");
  box(x + 2, 2, w - 4, 36, "#686464");
  let seed = 41;
  for (let i = 0; i < w * 6; i++) {
    seed = (seed * 16807) % 2147483647;
    box(
      x + 2 + (seed % (w - 4)),
      2 + ((seed >> 10) % 36),
      1,
      1,
      seed & 1 ? "#ffffff14" : "#170f1630",
    );
  }
  for (const a of [x + 3, x + w - 5])
    for (const y of [3, 34]) {
      box(a, y, 2, 3, dark);
      box(a, y, 2, 1, "#ccbda8");
    }
  box(x + 6, 5, w - 12, 21, "#aaa195");
  box(x + 5, 4, w - 11, 21, "#302b33");
  box(x + 6, 5, w - 12, 20, "#211e28");
}
const digits = {
  0: "75557",
  1: "26227",
  2: "71747",
  3: "71717",
  4: "55711",
  5: "74717",
  6: "74757",
  7: "71111",
  8: "75757",
  9: "75717",
  X: "55255",
  "%": "51245",
  "°": "66000",
};
function number(x, value, gold = false) {
  const step = value.length === 4 ? 10 : 12;
  let a = x - ((value.length - 1) * step) / 2 - 4;
  for (const c of value) {
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 3; j++)
        if (digits[c][i] & (4 >> j)) {
          box(a + j * 3, 8 + i * 3, 3, 3, gold ? "#fcad28" : "#e34226");
          box(a + j * 3, 8 + i * 3, 3, 1, gold ? "#fff191" : "#ff8b56");
        }
    a += step;
  }
}
function label(x, t, y = 34, color = light) {
  ctx.font = "bold 9px monospace";
  ctx.textAlign = "center";
  ctx.fillStyle = dark;
  ctx.fillText(t, x + 1, y + 1);
  ctx.fillStyle = color;
  ctx.fillText(t, x, y);
}
const palette = {
  "#": dark,
  B: "#15305b",
  b: "#205590",
  c: "#478bc1",
  w: "#f1eee0",
  g: "#acbdc0",
  a: "#7e3e32",
  s: "#c16b46",
  t: "#e9975f",
  p: "#ffbe80",
  l: "#ffda99",
  h: "#6c402b",
  m: "#a96631",
  y: "#e2a247",
  r: "#a73731",
};
const portrait = [
  "..........#####..........",
  ".........#cwcbb#.........",
  ".........#bcbBB#.........",
  "......####BBBBB####......",
  "....##ccbccbccbbbbb##....",
  "...#ccbccbccbccbbBbBB#...",
  "...#wwwwwwbbwwwwwwwgg#...",
  "..#gggggggbbgggggggggg#..",
  "..#bbbbbbbbbbbbbbBBBBB#..",
  "..#wwwwwwwbbwwwwwwwggg#..",
  ".#######################.",
  ".#ccbbbbbbbbbbbbbbbbBBB#.",
  ".#cbbcbcbcbcbcbcbcbBbBB#.",
  ".#bbbbbbbbbbbbbbbbbBBBB#.",
  ".#######################.",
  "..#hymasssssssssssshmh#..",
  "..#hmstpppplllpppttssh#..",
  "..#hhsttppptttpppttsha#..",
  "..#hhahhhhhstshhhhhaah#..",
  ".#sahssaaahhthhaaasshaa#.",
  ".#tsassssssptpssssssasat#",
  ".#psatttttptltpttttsasa#.",
  ".#tsatppptptltptppttsas#.",
  "..#aastttstplptstttssa#..",
  "...#hssttsstttssttssh#...",
  "...#hmsssahaaaahsssmh#...",
  "...#hmshhmyymyymhhsmh#...",
  "...#hhmyymmmmmmmmyyhh#...",
  "....#hmh#########hmh#....",
  "....#hhsstttttttsshh#....",
  "...##hmhssssssssshmh##...",
  "..#bB#hmmhhhhhmmmhh#Bb#..",
  ".#cbBB#hmmmyymmhhh#BBbc#.",
  "#ccbBBa##hhhhhhh##aBBbcc#",
  "bbbBBBsa#########asBBBbbb",
  "BBBBBBBsstppppptssBBBBBBB",
];
function face(x, blink) {
  box(x + 2, 1, 36, 38, sisu ? "#bc7122" : "#171623");
  for (let i = 0; i < portrait.length; i++) {
    const row = portrait[i];
    for (let j = 0; j < row.length; j++)
      if (palette[row[j]]) box(x + 7 + j, 2 + i, 1, 1, palette[row[j]]);
  }
  for (const a of [x + 12, x + 22]) {
    box(a, 22, 5, 2, blink ? "#783931" : sisu ? "#ffcd32" : "#fff7dd");
    if (!blink) box(a + 2 + gaze, 22, 2, 2, sisu ? "#fffad1" : "#19314c");
  }
  if (speed > 10) box(x + 18, 30, 3, 2, dark);
  if (pass) {
    box(x + 27, 30, 10, 7, dark);
    box(x + 28, 31, 8, 5, "#32bfda");
    box(x + 28, 32, 8, 1, "white");
    box(x + 29, 34, 2, 1, "#ffee72");
  }
}
function draw(blink) {
  if (canvas.width !== 260) {
    canvas.width = 260;
    // Beside the camera rail, unless a phone is too narrow for that.
    hud.style.width = "min(780px, 85vw, 91vh, max(100vw - 128px, 331px))";
  }
  panel(0, 55);
  panel(55, 55);
  panel(150, 55);
  panel(205, 55);
  number(27, "6X");
  label(27, "KAHVI");
  if (sisu) label(82, "INF", 18, "#ffe065");
  else number(82, "100%");
  label(82, "SISU");
  number(177, "90°", true);
  label(177, "SAUNA");
  if (pass) {
    number(232, "365", true);
    label(232, "HSL*");
  } else {
    number(232, String(speed));
    label(232, "KM/H");
  }
  if (message) {
    box(2, 2, 106, 36, dark);
    box(152, 2, 106, 36, dark);
    label(55, message, 17, "#ffda56");
    label(
      55,
      message === "HSL 365"
        ? "ABCD"
        : message === "PASS RETURNED"
          ? "KIITOS"
          : "SISU",
      29,
    );
    label(205, message === "HSL 365" ? "GAME ONLY" : "PERKELE", 17);
    label(205, message === "HSL 365" ? "NOT A TICKET" : "", 29);
  }
  face(110, blink);
}
function show(on) {
  offerCoffee(false);
  hud.hidden = !on;
  hud.style.display = on ? "flex" : "none";
  message = "";
  dirty = true;
}
export function toggleDashboard() {
  if (active) show(hud.hidden);
}
hud.onclick = () => {
  show(false);
  walkButton?.focus({ preventScroll: true });
};
// The hint comes once in a walk, after this many metres.
const stroll = 250;
let walked = 0, walkButton, cup, plainTitle;
function offerCoffee(on) {
  if (!!cup === on || !walkButton) return;
  if (on) {
    plainTitle = walkButton.title;
    walkButton.title = "Coffee break?";
    cup = createElement(Coffee, { width: 15, height: 15, style: "margin-left:6px;color:var(--accent)" });
    walkButton.append(cup);
  } else {
    walkButton.title = plainTitle;
    cup.remove();
    cup = undefined;
  }
}
const walkCodes = new Map([
  ["iddqd", () => {
    sisu = !sisu;
    return sisu ? "INFINITE" : "NORMAL";
  }],
  ["idkfa", () => {
    pass = !pass;
    return pass ? "HSL 365" : "PASS RETURNED";
  }],
]);

export function enterCode(key) {
  if (!active) return false;
  const now = performance.now();
  if (now > expiry) code = "";
  const next = code + key;
  expiry = now + 1800;
  const run = walkCodes.get(next);
  if (run) {
    show(true);
    message = run();
    until = now + 3000;
    dirty = true;
    code = "";
    return true;
  }
  for (const sequence of walkCodes.keys()) {
    if (sequence.startsWith(next)) {
      code = next;
      return true;
    }
  }
  code = "";
  return false;
}
let closed = false;
import "./boarding.css";
import { replayWindow, watchArrival } from "./feed.js";
import { labels } from "./presentation/transit-modes.js";
import { recordedConnection } from "./application/recorded-connection.js";
import { sightings } from "./stop-search.js";
import { streetTarget, bearing } from "./walk-guide.js";
import { departureSigns } from "./application/departure-signs.js";
import { boardingDoors } from "./walk-doors.js";
import { watchDeparture } from "./walk-departure.js";
import { endpoint } from "./transit-endpoint.js";
const departure = watchDeparture();
const prompt = document.createElement("div");
prompt.id = "boarding";
prompt.setAttribute("role", "group");
prompt.setAttribute("aria-label", "Stopped services nearby");
let lastSignal, nextScan = 0,
  nearest;
const cards = new Map();
const shortcut = document.createElement("kbd");
shortcut.textContent = "E";
function clearOptions() {
  nearest = undefined;
  shortcut.remove();
  cards.clear();
  prompt.replaceChildren();
}
function showOptions(options, getOn, history, { online, time }) {
  // Keep the pointer target and keyboard focus while reports change.
  // Existing services keep their slots even when their distances swap.
  for (const [id, card] of cards) {
    if (!options.some((option) => matchesStreetOffer(card.offer, option, online))) {
      card.button.remove();
      cards.delete(id);
    }
  }
  nearest = undefined;
  for (const option of options) {
    const { v, stop, requested } = option;
    const { id, line, to, mode } = v;
    let card = cards.get(id);
    if (!card) {
      const button = document.createElement("button");
      button.dataset.mode = mode;
      button.dataset.vehicle = id;
      const badge = document.createElement("b");
      badge.textContent = line;
      const label = document.createElement("span");
      label.textContent = to || mode;
      const where = document.createElement("small");
      const status = document.createElement("small");
      status.className = "door-status";
      label.append(where, status);
      const action = document.createElement("strong");
      action.textContent = supportsRide(mode) ? "Board" : "Follow";
      button.append(badge, label, action);
      const offer = streetOffer(option, online);
      card = { button, where, status, action, offer };
      button.onclick = () => getOn(offer);
      cards.set(id, card);
      prompt.append(button);
    }
    const doors = boardingDoors(
      v,
      v.doors != null && history?.(id, true),
      time,
    );
    if (card.requested !== !!requested) {
      card.requested = !!requested;
      card.button.toggleAttribute("data-requested", !!requested);
    }
    write(card.where, requested ? "Your line · " + stop : stop);
    write(card.status, doors);
    const state =
      v.doors === 1 ? "open" : doors === "Just closed" ? "closing" : "";
    if (card.state !== state) {
      card.state = state;
      card.button.dataset.doors = state;
    }
    if (!nearest) {
      nearest = card.button;
      if (shortcut.parentNode !== card.action) card.action.prepend(shortcut);
    }
  }
}
export function boardNearest() {
  if (!nearest) return false;
  nearest.click();
  return true;
}
const guide = document.createElement("button");
guide.id = "walk-bearing";
guide.hidden = true;
guide.innerHTML = `<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1 22 22 12 17 2 22Z"/></svg>
<span><b></b><small></small></span><em></em>`;
const sign = document.createElement("div");
sign.id = "walk-sign";
sign.hidden = true;
const pathButton = document.createElement("button");
pathButton.id = "walk-path";
pathButton.textContent = "Path";
const times = document.createElement("section");
times.id = "walk-times";
times.hidden = true;
const skip = document.createElement("button");
let canSkip = false;
skip.id = "walk-skip";
skip.textContent = "Skip wait";
skip.title = "Jump to the approaching service in this replay";
skip.hidden = true;
skip.onclick = () => {
  if (active && !skip.hidden && wanted?.arrived && target === wanted) {
    wanted.connection?.skip(watchArrival);
    skip.hidden = true;
  }
};
sign.append(guide, skip, pathButton, times);
const timetable = createWalkTimetable({
  async load() {
    const [{ readWalkTimes }, { walkBoard }] = await Promise.all([
      import("./departures.js"),
      import("./walk-board.js"),
    ]);
    return {
      watch: readWalkTimes,
      mount: (pick, choose) => walkBoard(times, endpoint, pick, choose),
    };
  },
  state(phase) {
    nextScan = 0;
    times.hidden = phase === "closed";
    times.textContent =
      phase === "loading"
        ? "Checking departures…"
        : phase === "failed"
          ? "Departures unavailable"
          : "";
  },
  choose(service) {
    wanted = service;
    nextScan = 0;
  },
});
const { open: openTimes, close: hideTimes } = timetable;
let world,
  trails,
  trail,
  noticeCode,
  notice,
  noticeUntil = 0,
  request = 0,
  walkX,
  walkZ,
  walkYaw;
export function mountWalkHud(viewport, { scene, ground, roof }) {
  viewport.append(prompt, sign, hud);
  walkButton = viewport.querySelector("#mode-walk");
  walked = 0;
  world = { scene, ground, roof };
  return close;
}
function endTrail(text = "") {
  releaseGuide();
  request++;
  if (destination && text && text !== "At stop") {
    trail?.close?.();
    const row = destination;
    trail = {
      row,
      x: row.x,
      z: row.z,
      text: "Bearing only",
      update(x, z) {
        this.distance = Math.round(Math.hypot(x - this.x, z - this.z));
        if (this.distance < arrivalMetres) endTrail("At stop");
      },
    };
    nextScan = 0;
    return;
  }
  if (text === "At stop" && wanted) {
    wanted.arrived = true;
  } else wanted = null;
  destination = null;
  noticeCode = trail?.row.code;
  trail?.close?.();
  trail = null;
  nextScan = 0;
  notice = text;
  noticeUntil = performance.now() + 3200;
}
pathButton.onclick = () => {
  if (wanted?.arrived) {
    wanted = null;
    hideTimes();
    return;
  }
  if (timetable.pinned) return hideTimes();
  if (trail) return endTrail();
  if (target?.times) return openTimes(target);
  if (target) startPath(target.row);
};
// A rider may still be beside the vehicle they just left. Keep their chosen
// path visible until they can board at the requested pole or cancel it.
let destination, wanted;
export let incoming;
export function guidance(filter) {
  return { wanted, destination, filter };
}

function applyGuidance(result) {
  if (result.cancel) {
    hideTimes();
    endTrail();
  } else if (result.arrived) endTrail(wanted ? "At stop" : "");
  const first = result.options[0];
  if (first?.requested) incoming = first.v.id;
}
export function walkTo(row, line, online) {
  hideTimes();
  endTrail();
  if (line) {
    wanted = {
      row,
      line,
      online,
      mode: row.mode,
      x: row.x,
      z: row.z,
    };
    if (Math.hypot(walkX - row.x, walkZ - row.z) < 10) {
      wanted.arrived = true;
      return;
    }
  }
  destination = row;
  startPath(row);
}
async function startPath(row) {
  const token = ++request;
  const angle = walkYaw;
  trail = { row, x: row.x, z: row.z, text: "Finding path…" };
  nextScan = 0;
  try {
    const { createTrails } = await import("./walk-trail.js");
    if (token !== request) return;
    trails ??= createTrails(world);
    trail = trails.begin(row, walkX, walkZ, endTrail);
    trail.aim = angle;
  } catch {
    if (token === request) endTrail("Path unavailable");
  }
}
const arrow = guide.firstChild,
  heading = guide.querySelector("b"),
  detail = guide.querySelector("small"),
  range = guide.lastChild;
let target, current, direction, degrees, faceGuide;
// A second thumb does not reliably produce a click while the movement
// stick holds the primary touch. Handle that pointer directly, retaining
// native activation for mouse, keyboard and ordinary one-finger taps.
function faceTarget() {
  if (target && !guide.hidden) faceGuide(direction, !!trail);
}
export let heldPointer;
let pressedAt, consumed;
export let holdingGuide = false;
export function releaseGuide() {
  if (heldPointer == null) return;
  const id = heldPointer;
  heldPointer = undefined;
  if (guide.hasPointerCapture(id)) guide.releasePointerCapture(id);
  holdingGuide = false;
  guide.classList.remove("following");
}
guide.onpointerdown = (event) => {
  if (event.button !== 0 || heldPointer != null) return;
  consumed = false;
  if (event.pointerType === "touch" && !event.isPrimary) {
    event.preventDefault();
    consumed = true;
    faceTarget();
  } else if (target === trail && trail?.progress != null) {
    guide.setPointerCapture(event.pointerId);
    heldPointer = event.pointerId;
    pressedAt = performance.now();
  }
};
guide.onpointerup =
  guide.onpointercancel =
  guide.onlostpointercapture =
    (event) => {
      if (event.pointerId === heldPointer) releaseGuide();
    };
guide.onclick = (event) => {
  if (!event.detail || !consumed) faceTarget();
};
guide.oncontextmenu = (event) => {
  if (heldPointer != null) event.preventDefault();
};
export function followGuide(now, elapsed, move, blocked) {
  if (heldPointer == null) return;
  if (
    blocked ||
    !trail ||
    target !== trail ||
    guide.hidden ||
    !guide.hasPointerCapture(heldPointer)
  ) {
    releaseGuide();
    return;
  }
  if (now - pressedAt < 300) return;
  if (!holdingGuide) {
    holdingGuide = true;
    consumed = true;
    guide.classList.add("following");
  }
  guideStep(elapsed, direction, faceGuide, move);
}
function write(el, value) {
  if (el.textContent !== value) el.textContent = value;
}
function scan(
  { rows, filter, lastExit, blocked },
  { actors, vehicles, time, online, connected },
  x, z, history,
) {
  if (!online || !connected) departure.clear();
  if (
    timetable.pinned &&
    (!online ||
      Math.hypot(timetable.pinned.x - x, timetable.pinned.z - z) > 100)
  )
    hideTimes();
  if (trail) {
    trail.update?.(x, z);
    if (trail) {
      current = trail;
      write(heading, (wanted ? wanted.line + " · " : "") + trail.row.name);
      const cue =
        trail.text === "Est. walk" && !holdingGuide
          ? "Hold to follow"
          : trail.text;
      write(detail, cue + " · " + trail.row.code);
      write(range, trail.distance != null ? "≈" + trail.distance + " m" : "");
      guide.title =
        (trail.text === "Bearing only"
          ? "Face the stop at "
          : "Face the path to ") +
        trail.row.name +
        (trail.progress != null ? " · Hold to follow estimated path" : "");
      if (guide.getAttribute("aria-label") !== guide.title)
        guide.setAttribute("aria-label", guide.title);
      return;
    }
  }
  if (wanted?.arrived) {
    current = wanted;
    const { row, line } = wanted;
    if (!timetable.pinned && online && endpoint) openTimes(wanted, line);
    // Keep an observed vehicle separate from the departure estimate.
    // The line may have multiple trips or directions, even at one pole.
    const nearest =
      online &&
      timetable.pinned?.stop &&
      sightings(
        timetable.pinned.stop,
        { vehicles: actors, time, online, connected, history },
        line,
        wanted.to,
      )[0];
    let arrival;
    if (!online) {
      const window = replayWindow();
      if (wanted.connection?.window !== window)
        wanted.connection = recordedConnection(wanted, rows, window);
      arrival = wanted.connection?.read(time, vehicles);
      canSkip = !!arrival?.canSkip;
    }
    const wait = arrival?.seconds;
    const vehicle = nearest?.next ? nearest.v : arrival?.vehicle;
    incoming = vehicle?.id;
    wanted.x = vehicle?.x ?? row.x;
    wanted.z = vehicle?.z ?? row.z;
    if (arrival?.face) {
      // Leave room on the track side as the vehicle draws alongside.
      faceGuide(bearing(wanted.x - x, wanted.z - z, walkYaw) + 0.16, false);
    }
    const mode = labels[wanted.mode];
    const destinationName = vehicle?.to || wanted.to || row.name;
    write(
      detail,
      nearest?.next
        ? mode + " · " + row.code + " next"
        : (online ? "Waiting · " : "Replay · ") + row.code,
    );
    write(heading, line + " · " + destinationName);
    write(
      range,
      wait == null
        ? Math.round(Math.hypot(wanted.x - x, wanted.z - z)) + " m"
        : wait >= 120 ? "≈" + Math.round(wait / 60) + " min" : "≈" + wait + " s",
    );
    const title = vehicle
      ? "Face " + mode + " " + line + (online
        ? " · Reports " + row.code + " next"
        : " · Replay stop at " + row.code + " in about " + wait + " seconds")
      : "Face " +
        row.name +
        " · Waiting for " +
        line +
        (wait == null ? "" : " · Replay stop in about " + wait + " seconds");
    if (guide.title !== title) {
      guide.title = title;
      guide.setAttribute("aria-label", title);
    }
    return;
  }
  const moved =
    online && departure.read(actors, time, x, z, filter, lastExit);
  current =
    timetable.pinned ||
    moved ||
    streetTarget(actors, time, x, z, rows, filter, target, lastExit, blocked);
  if (!current) return;
  const { row, id, mode, line, to } = current;
  const { code, name, lines } = row;
  if (online && id && time - current.time < 4) departure.remember(current, row);
  current.times = !!(
    online &&
    endpoint &&
    (current.departedLine || Math.hypot(row.x - x, row.z - z) < 10)
  );
  const next = !id && online && departureSigns.read(row)?.next;
  const title = id ? line + " · " + (to || name) : name;
  const subtitle = id
    ? (boardingDoors(current, online ? history(id, true) : null, time) ||
        "Stopped") +
      " · " +
      name
    : next
      ? next.line + (next.live ? " · Live " : " · Scheduled ") + next.when
      : labels[mode] + " " + code + " · " + lines;
  write(heading, title);
  const feedback =
    notice && noticeCode === code && performance.now() < noticeUntil;
  const caption = timetable.pinned
    ? "Departures · " + code
    : current.departedLine
      ? current.departedLine + " pulled away · " + code
      : feedback
        ? notice === "At stop" && id
          ? "To " + labels[mode].toLowerCase() + " · " + code
          : notice
        : current.obscured
          ? "Out of sight · " + code
          : subtitle;
  write(detail, caption);
  const hint =
    "Look toward " +
    title +
    " · " +
    caption +
    (next && caption === subtitle ? " · © Digitransit" : "");
  if (guide.title !== hint) {
    guide.title = hint;
    guide.setAttribute("aria-label", hint);
  }
  write(
    range,
    Math.max(1, Math.round(Math.hypot(current.x - x, current.z - z))) + " m",
  );
}

function close() {
  nextScan = 0;
  endTrail();
  departure.clear();
  hideTimes();
  sign.hidden = guide.hidden = true;
  incoming = undefined;
  target = current = null;
  clearOptions();
  active = false;
  show(false);
  walkButton = undefined;
  code = "";
  trails?.close();
  trails = world = faceGuide = undefined;
  prompt.remove();
  sign.remove();
  hud.remove();
}

export function update(
  now,
  x,
  z,
  yaw,
  survey,
  getOn,
  faceStop,
  history,
  feed,
) {
  walkX = x;
  walkZ = z;
  walkYaw = yaw;
  const signal = feed.online ? feed.connected : undefined;
  if (signal !== lastSignal || now >= nextScan) {
    lastSignal = signal;
    nextScan = now + 180;
    current = null;
    incoming = undefined;
    canSkip = false;
    const result = survey(feed);
    const options = result?.options ?? [];
    if (result) {
      applyGuidance(result);
      if (!options.length) scan(result, feed, x, z, history);
    }
    if (skip.hidden === canSkip) skip.hidden = !canSkip;
    if (!current && timetable.pinned) hideTimes();
    if (options.length) {
      if (feed.online && feed.time - options[0].v.time < 4)
        departure.remember(options[0].v, options[0].pole);
      else departure.clear();
    }
    showOptions(options, getOn, feed.online ? history : null, feed);
    target = current;
    if (guide.hidden === !!target) sign.hidden = guide.hidden = !target;

    if (target) {
      const { x: a, z: b } = target.row;
      const hidden =
        !wanted && !trail && !target.times && Math.hypot(a - x, b - z) < 10;
      if (pathButton.hidden !== hidden) pathButton.hidden = hidden;
      write(
        pathButton,
        wanted || timetable.pinned || trail ? "×" : target.times ? "Times" : "Path",
      );
      const action = wanted?.arrived
        ? "Stop waiting for " + wanted.line
        : timetable.pinned
          ? "Close departures"
          : target.times
            ? "Show departures at " + target.row.code
            : trail
              ? "Cancel walking path"
              : "Show estimated walking path to " + target.row.name;
      if (pathButton.title !== action) {
        pathButton.title = action;
        pathButton.setAttribute("aria-label", action);
      }
    }
    faceGuide = faceStop;
  }
  if (target) {
    direction = bearing(target.x - x, target.z - z, yaw);
    if (trail?.aim != null && trail.distance != null) {
      if (Math.abs(yaw - trail.aim) < 0.03) faceStop(direction, true);
      trail.aim = null;
    }
    const turn = Math.round((direction * 180) / Math.PI);
    if (turn !== degrees) {
      degrees = turn;
      arrow.style.transform = "rotate(" + turn + "deg)";
    }
  }
  if (!active) {
    active = dirty = true;
    prevX = x;
    prevZ = z;
    angle = yaw;
    last = now;
    gaze = 0;
  }
  const step = Math.hypot(x - prevX, z - prevZ);
  // A jump to another place is no walk.
  if (step < 2 && walked < stroll && (walked += step) >= stroll && hud.hidden) offerCoffee(true);
  const kmh = Math.min(18, Math.round((3600 * step) / Math.max(1, now - last)));
  const blink = !reduced.matches && now % 4900 < 135;
  const look = reduced.matches
    ? 0
    : Math.abs(angle - yaw) > 0.002
      ? Math.sign(angle - yaw)
      : now < centre
        ? gaze
        : 0;
  if (Math.abs(angle - yaw) > 0.002) centre = now + 300;
  if (message && now >= until) {
    message = "";
    dirty = true;
  }
  if (!hud.hidden && (dirty || kmh !== speed || look !== gaze || blink !== closed)) {
    speed = kmh;
    gaze = look;
    closed = blink;
    if (dirty)
      hud.setAttribute(
        "aria-label",
        "Walk dashboard. Coffee, sauna, " +
          (sisu ? "infinite" : "100 percent") +
          " sisu. " +
          (pass ? "Fictional annual HSL pass. Not a ticket. " : "") +
          "Back to the view",
      );
    draw(blink);
    dirty = false;
  }
  last = now;
  prevX = x;
  prevZ = z;
  angle = yaw;
}
hud.style.display = "none";
