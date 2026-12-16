// Original low-resolution commuter portrait. Only loaded on foot.
const hud = document.createElement("button");
hud.id = "walk-hud";
hud.title = "Fold or expand the walking dashboard";
hud.style.cssText =
  "position:absolute;height:auto;z-index:2;background:#171420;bottom:48px;left:50%;transform:translateX(-50%);padding:0;box-shadow:0 4px 12px #0009;border-radius:0";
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
  let a = x - value.length * 6 + 1;
  for (const c of value) {
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 3; j++)
        if (digits[c][i] & (4 >> j)) {
          box(a + j * 3, 8 + i * 3, 3, 3, gold ? "#fcad28" : "#e34226");
          box(a + j * 3, 8 + i * 3, 3, 1, gold ? "#fff191" : "#ff8b56");
        }
    a += 12;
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
    hud.style.width = small ? "54px" : "min(" + w * 3 + "px, 85vw, " + w * 0.35 + "vh)";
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
const pad = document.createElement("div");
pad.id = "walk-stick";
pad.innerHTML = "<span></span>";
pad.hidden = true;
hud.before(pad);
let pointer,
  cx,
  cy,
  dx = 0,
  dy = 0;
function releasePad() {
  pointer = undefined;
  dx = dy = 0;
  pad.firstChild.style.transform = "";
}
pad.onpointerdown = (e) => {
  if (pointer !== undefined) return;
  const r = pad.getBoundingClientRect();
  cx = r.left + r.width / 2;
  cy = r.top + r.height / 2;
  pointer = e.pointerId;
  pad.setPointerCapture(pointer);
  pad.onpointermove(e);
};
pad.onpointermove = (e) => {
  if (e.pointerId !== pointer) return;
  const a = e.clientX - cx,
    b = e.clientY - cy;
  const amount = 1 / Math.max(28, Math.hypot(a, b));
  dx = a * amount;
  dy = b * amount;
  pad.firstChild.style.transform =
    "translate(" + 23 * dx + "px," + 23 * dy + "px)";
};
pad.onlostpointercapture =
  pad.onpointerup =
  pad.onpointercancel =
    (e) => {
      if (e.pointerId === pointer) releasePad();
    };
window.addEventListener("blur", releasePad);
document.addEventListener("visibilitychange", releasePad);
export const stick = {
  get active() {
    return pointer !== undefined;
  },
  move(ms, step) {
    const scale = ms * (Math.hypot(dx, dy) > 0.94 ? 0.005 : 0.0019);
    step(dx * scale, dy * scale);
  },
};
export { boardingOptions } from "./boarding.js";
import "./boarding.css";
const prompt = document.createElement("div");
prompt.id = "boarding";
prompt.setAttribute("role", "group");
prompt.setAttribute("aria-label", "Stopped services nearby");
hud.before(prompt);
let nextScan = 0,
  signature = "";
function showOptions(options, getOn) {
  const key = options
    .map(({ v, stop }) => [v.id, v.line, v.to, stop].join("|"))
    .join(";");
  if (signature === key) return;
  signature = key;
  prompt.replaceChildren();
  for (const { v, stop } of options) {
    const b = document.createElement("button");
    const id = v.id;
    b.dataset.mode = v.mode;
    b.dataset.vehicle = id;
    const line = document.createElement("b");
    line.textContent = v.line;
    const label = document.createElement("span");
    label.textContent = v.to || v.mode;
    const where = document.createElement("small");
    where.textContent = stop;
    label.append(where);
    const action = document.createElement("strong");
    action.textContent = v.mode === "metro" ? "Follow" : "Board";
    if (!prompt.childElementCount) {
      const shortcut = document.createElement("kbd");
      shortcut.textContent = "E";
      action.prepend(shortcut);
    }
    b.append(line, label, action);
    b.onclick = () => getOn(id);
    prompt.append(b);
  }
  prompt.scrollTop = 0;
}
export function boardNearest() {
  if (!prompt.firstElementChild) return false;
  prompt.firstElementChild.click();
  return true;
}
export function update(now, x, z, yaw, choices, getOn) {
  if (now === undefined) {
    pad.hidden = true;
    releasePad();
    nextScan = 0;
    showOptions([]);
    active = false;
    hud.hidden = true;
    hud.style.display = "none";
    code = message = "";
    return;
  }
  if (now >= nextScan) {
    nextScan = now + 180;
    showOptions(choices(), getOn);
  }
  if (!active) {
    pad.hidden = false;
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
