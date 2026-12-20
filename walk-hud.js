export { walkObstacles } from "./walk-clearance.js";
// Original low-resolution commuter portrait. Only loaded on foot.
const hud = document.createElement("button");
hud.id = "walk-hud";
hud.title = "Fold or expand the walking dashboard";
hud.style.cssText =
  "position:absolute;height:auto;z-index:2;background:#171420;bottom:110px;left:50%;transform:translateX(-50%);padding:0;box-shadow:0 4px 12px #0009;border-radius:0";
const canvas = document.createElement("canvas");
canvas.height = 40;
canvas.style.cssText =
  "position:static;image-rendering:pixelated;width:100%;height:auto";
hud.append(canvas);
document.querySelector("#viewport").append(hud);
const ctx = canvas.getContext("2d");
const dark = "#171420",
  light = "#f4e3ba";
let folded = matchMedia("(pointer: coarse)").matches,
  sisu = false,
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
  const small = folded && !message;
  const w = small ? 40 : 260;
  if (canvas.width !== w) {
    canvas.width = w;
    hud.style.width = small
      ? "54px"
      : "min(" + w * 3 + "px, 85vw, " + w * 0.35 + "vh)";
  }
  if (!small) {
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
  }
  face(small ? 0 : 110, blink);
}
hud.onclick = () => {
  folded = !folded;
  message = "";
  dirty = true;
};
window.addEventListener(
  "keydown",
  (e) => {
    if (
      !active ||
      e.defaultPrevented ||
      e.isComposing ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.target.isContentEditable ||
      e.target.matches?.("input,textarea,select")
    )
      return;
    const now = performance.now();
    if (now > expiry) code = "";
    if (e.repeat) return;
    const next = code + e.key.toLowerCase();
    if (!["iddqd", "idkfa"].some((c) => c.startsWith(next))) {
      code = e.key.toLowerCase() === "i" ? "i" : "";
      expiry = now + 1800;
      return;
    }
    e.preventDefault();
    expiry = now + 1800;
    code = next;
    if (code.length < 5) return;
    if (code === "iddqd") {
      sisu = !sisu;
      message = sisu ? "INFINITE" : "NORMAL";
    } else {
      pass = !pass;
      message = pass ? "HSL 365" : "PASS RETURNED";
    }
    code = "";
    until = now + 3000;
    dirty = true;
  },
  true,
);
let closed = false;
export { boardingOptions } from "./boarding.js";
import "./boarding.css";
import { replayWindow, watchArrival } from "./feed.js";
import { recordedWait } from "./replay-wait.js";
import { sightings, terminus } from "./stop-search.js";
import { streetTarget, bearing } from "./walk-guide.js";
import { nextDeparture } from "./stops.js";
import { boardingDoors } from "./walk-doors.js";
import { watchDeparture } from "./walk-departure.js";
import { endpoint } from "./transit-endpoint.js";
const departure = watchDeparture();
const prompt = document.createElement("div");
prompt.id = "boarding";
prompt.setAttribute("role", "group");
prompt.setAttribute("aria-label", "Stopped services nearby");
hud.before(prompt);
let nextScan = 0,
  nearest;
const cards = new Map();
const shortcut = document.createElement("kbd");
shortcut.textContent = "E";
function showOptions(options, getOn, history, time) {
  // Keep the pointer target and keyboard focus while reports change.
  // Existing services keep their slots even when their distances swap.
  for (const [id, card] of cards) {
    if (
      !options.some(
        ({ v }) =>
          v.id === id &&
          v.line === card.line &&
          v.to === card.to &&
          v.mode === card.mode,
      )
    ) {
      card.button.remove();
      cards.delete(id);
    }
  }
  nearest = undefined;
  for (const { v, stop, requested } of options) {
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
      action.textContent = mode === "metro" ? "Follow" : "Board";
      button.append(badge, label, action);
      card = { button, where, status, action, line, to, mode };
      button.onclick = () => getOn(id, line, to, mode);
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
    wanted.faceArrival = watchArrival(wanted.wait);
    skip.hidden = true;
  }
};
sign.append(guide, skip, pathButton, times);
let pinned, closeTimes;
function hideTimes() {
  pinned = null;
  closeTimes?.();
  closeTimes = null;
  times.hidden = true;
  times.replaceChildren();
  nextScan = 0;
}
hud.before(sign);
let world,
  trail,
  noticeCode,
  notice,
  noticeUntil = 0,
  request = 0,
  walkX,
  walkZ,
  walkYaw;
export function trailScene(...args) {
  world = args;
}
function endTrail(text = "") {
  releaseGuide();
  request++;
  if (destination && text && text !== "At stop") {
    trail?.close?.();
    const row = destination;
    trail = {
      row,
      x: row[0],
      z: row[1],
      text: "Bearing only",
      update(x, z) {
        this.distance = Math.round(Math.hypot(x - this.x, z - this.z));
        if (this.distance < 5) endTrail("At stop");
      },
    };
    nextScan = 0;
    return;
  }
  if (text === "At stop" && wanted) {
    wanted.arrived = true;
  } else wanted = null;
  destination = null;
  noticeCode = trail?.row[4];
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
  if (pinned) return hideTimes();
  if (trail) return endTrail();
  if (target?.times) return openTimes(target);
  if (target) startPath(target.row);
};
async function openTimes({ row, mode }, line) {
  const pick = (pinned = {
    row,
    mode,
    x: row[0],
    z: row[1],
    wanted: line,
    to: wanted?.to,
  });
  nextScan = 0;
  times.hidden = false;
  times.textContent = "Checking departures…";
  try {
    const [{ readWalkTimes }, { walkBoard }] = await Promise.all([
      import("./departures.js"),
      import("./walk-board.js"),
    ]);
    if (pick !== pinned) return;
    const display = walkBoard(times, endpoint, pick, (service) => {
      if (pick !== pinned) return;
      wanted = {
        row,
        mode,
        online: true,
        arrived: true,
        line: service.wanted,
        to: service.to,
      };
      nextScan = 0;
    });
    const close = readWalkTimes(row[4], display.render);
    closeTimes = () => {
      close();
      display.close();
    };
  } catch {
    if (pick === pinned) times.textContent = "Departures unavailable";
  }
}
// A rider may still be beside the vehicle they just left. Keep their chosen
// path visible until they can board at the requested pole or cancel it.
let destination, wanted;
export let incoming;
export function guidingPast(options, online, filter) {
  if (wanted) {
    const { row, mode, line, arrived } = wanted;
    if (
      online !== wanted.online ||
      (filter && filter !== mode) ||
      (arrived && Math.hypot(walkX - row[0], walkZ - row[1]) > 35)
    ) {
      hideTimes();
      endTrail();
      return false;
    }
    const direction = terminus(wanted.to);
    const match = options.findIndex(
      ({ pole, v }) =>
        pole?.[4] === row[4] &&
        v.mode === mode &&
        v.line === line &&
        (!direction || terminus(v.to) === direction),
    );
    if (match < 0) return true;
    if (!arrived) endTrail("At stop");
    if (match) options.unshift(...options.splice(match, 1));
    options[0].requested = true;
    incoming = options[0].v.id;
    return false;
  }
  if (!destination) return false;
  if (!options.some((o) => o.pole?.[4] === destination[4])) return true;
  endTrail();
  return false;
}
export function walkTo(row, line, online) {
  hideTimes();
  endTrail();
  if (line) {
    wanted = {
      row,
      line,
      online,
      mode: row[3] & 1 ? "tram" : "bus",
      x: row[0],
      z: row[1],
    };
    if (Math.hypot(walkX - row[0], walkZ - row[1]) < 10) {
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
  trail = { row, x: row[0], z: row[1], text: "Finding path…" };
  nextScan = 0;
  try {
    const { beginTrail } = await import("./walk-trail.js");
    if (token !== request) return;
    trail = beginTrail(row, ...world, walkX, walkZ, endTrail);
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
  heldPointer = undefined;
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
  const dt = Math.min(50, elapsed) / 1000;
  // Turn in place before moving behind the player. Keep ordinary sidewalk
  // collision and decelerate through sharp bends.
  const limit = 3.2 * dt;
  faceGuide(Math.max(-limit, Math.min(limit, direction)), true);
  move(0, -5 * dt * Math.max(0, Math.cos(direction)));
}
function write(el, value) {
  if (el.textContent !== value) el.textContent = value;
}
function scan(
  vehicles,
  time,
  x,
  z,
  rows,
  filter,
  online,
  lastExit,
  blocked,
  history,
) {
  if (!online) departure.clear();
  if (
    pinned &&
    (!online ||
      (filter && filter !== pinned.mode) ||
      Math.hypot(pinned.x - x, pinned.z - z) > 100)
  )
    hideTimes();
  if (trail) {
    if (filter && filter !== (trail.row[3] & 1 ? "tram" : "bus")) endTrail();
    else trail.update?.(x, z);
    if (trail) {
      current = trail;
      write(heading, (wanted ? wanted.line + " · " : "") + trail.row[5]);
      const cue =
        trail.text === "Est. walk" && !holdingGuide
          ? "Hold to follow"
          : trail.text;
      write(detail, cue + " · " + trail.row[4]);
      write(range, trail.distance != null ? "≈" + trail.distance + " m" : "");
      guide.title =
        (trail.text === "Bearing only"
          ? "Face the stop at "
          : "Face the path to ") +
        trail.row[5] +
        (trail.progress != null ? " · Hold to follow estimated path" : "");
      if (guide.getAttribute("aria-label") !== guide.title)
        guide.setAttribute("aria-label", guide.title);
      guide.removeAttribute("aria-label");
      return;
    }
  }
  if (wanted?.arrived) {
    current = wanted;
    const { row, line } = wanted;
    if (!pinned && online && endpoint) openTimes(wanted, line);
    // Keep an observed vehicle separate from the departure estimate.
    // The line may have multiple trips or directions, even at one pole.
    const nearest =
      online &&
      pinned?.stop &&
      sightings(
        pinned.stop,
        { vehicles, time, online, history },
        line,
        wanted.to,
      )[0];
    const vehicle = nearest?.next ? nearest.v : null;
    incoming = vehicle?.id;
    wanted.x = vehicle?.x ?? row[0];
    wanted.z = vehicle?.z ?? row[1];
    const mode = wanted.mode === "tram" ? "Tram" : "Bus";
    let destinationName = vehicle?.to || wanted.to || row[5];
    write(
      detail,
      vehicle
        ? mode + " · " + row[4] + " next"
        : (online ? "Waiting · " : "Replay · ") + row[4],
    );
    let wait;
    if (!online) {
      const window = replayWindow();
      if (wanted.until !== window.until && rows.some((p) => p[4] === row[4])) {
        wanted.until = window.until;
        wanted.wait = recordedWait(wanted, rows, window);
      }
      wait = wanted.wait?.(time);
      canSkip = window.crossing && wait > 60;
      // The crossing has a single connecting tram. Point the guide at
      // its actual approach instead of the pole behind the shelter.
      if (window.crossing && wait <= 40) {
        const tram = vehicles.find(v => v.mode === "tram" && v.line === line);
        if (tram) {
          wanted.x = tram.x;
          wanted.z = tram.z;
          destinationName = tram.to;
          if (wanted.faceArrival) {
            // Leave room on the track side as the tram draws alongside.
            faceGuide(bearing(tram.x - x, tram.z - z, walkYaw) + 0.16, false);
            wanted.faceArrival = false;
          }
        }
      }
    }
    write(heading, line + " · " + destinationName);
    write(
      range,
      wait == null
        ? Math.round(Math.hypot(wanted.x - x, wanted.z - z)) + " m"
        : wait >= 120 ? "≈" + Math.round(wait / 60) + " min" : "≈" + wait + " s",
    );
    const title = vehicle
      ? "Face " + mode + " " + line + " · Reports " + row[4] + " next"
      : "Face " +
        row[5] +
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
    online && departure.read(vehicles, time, x, z, filter, lastExit);
  current =
    pinned ||
    moved ||
    streetTarget(vehicles, time, x, z, rows, filter, target, lastExit, blocked);
  if (!current) return;
  const { row, id, mode, line, to } = current;
  const [, , , , code, name, lines] = row;
  if (online && id && time - current.time < 4) departure.remember(current, row);
  current.times = !!(
    online &&
    endpoint &&
    (current.departedLine || Math.hypot(row[0] - x, row[1] - z) < 10)
  );
  const next = !id && online && nextDeparture(code);
  const title = id ? line + " · " + (to || name) : name;
  const subtitle = id
    ? (boardingDoors(current, online ? history(id, true) : null, time) ||
        "Stopped") +
      " · " +
      name
    : next
      ? next.line + (next.live ? " · Live " : " · Scheduled ") + next.when
      : (mode === "tram" ? "Tram " : "Bus ") + code + " · " + lines;
  write(heading, title);
  const feedback =
    notice && noticeCode === code && performance.now() < noticeUntil;
  const caption = pinned
    ? "Departures · " + code
    : current.departedLine
      ? current.departedLine + " pulled away · " + code
      : feedback
        ? notice === "At stop" && id
          ? (mode === "tram" ? "To tram · " : "To bus · ") + code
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

export function update(
  now,
  x,
  z,
  yaw,
  choices,
  getOn,
  faceStop,
  history,
  time,
) {
  if (now === undefined) {
    nextScan = 0;
    endTrail();
    departure.clear();
    hideTimes();
    sign.hidden = guide.hidden = true;
    incoming = undefined;
    target = current = null;
    showOptions([]);
    active = false;
    hud.hidden = true;
    hud.style.display = "none";
    code = message = "";
    return;
  }
  walkX = x;
  walkZ = z;
  walkYaw = yaw;
  if (now >= nextScan) {
    nextScan = now + 180;
    current = null;
    incoming = undefined;
    canSkip = false;
    const options = choices(scan);
    if (skip.hidden === canSkip) skip.hidden = !canSkip;
    if (!current && pinned) hideTimes();
    if (options.length) {
      if (history && time - options[0].v.time < 4)
        departure.remember(options[0].v, options[0].pole);
      else departure.clear();
    }
    showOptions(options, getOn, history, time);
    target = current;
    if (guide.hidden === !!target) sign.hidden = guide.hidden = !target;

    if (target) {
      const [a, b] = target.row;
      const hidden =
        !wanted && !trail && !target.times && Math.hypot(a - x, b - z) < 10;
      if (pathButton.hidden !== hidden) pathButton.hidden = hidden;
      write(
        pathButton,
        wanted || pinned || trail ? "×" : target.times ? "Times" : "Path",
      );
      const action = wanted?.arrived
        ? "Stop waiting for " + wanted.line
        : pinned
          ? "Close departures"
          : target.times
            ? "Show departures at " + target.row[4]
            : trail
              ? "Cancel walking path"
              : "Show estimated walking path to " + target.row[5];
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
    hud.hidden = false;
    hud.style.display = "flex";
    prevX = x;
    prevZ = z;
    angle = yaw;
    last = now;
    gaze = 0;
  }
  const kmh = Math.min(
    18,
    Math.round(
      (3600 * Math.hypot(x - prevX, z - prevZ)) / Math.max(1, now - last),
    ),
  );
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
  if (dirty || kmh !== speed || look !== gaze || blink !== closed) {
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
          (folded ? "Expand" : "Fold"),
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
