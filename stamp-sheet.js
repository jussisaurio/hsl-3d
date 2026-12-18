import { printShop } from "./souvenir.js";
import { modes, labels, souvenir } from "./trip-book.js";
import "./stamp-sheet.css";

const {
  printTools,
  skyline,
  landVehicle,
  boat,
  inspector,
  grain,
  plates,
  paper,
  ink,
  sun,
} = printShop;
const names = [
  "Bussi · Buss",
  "Raitiovaunu · Spårvagn",
  "Juna · Tåg",
  "Metro · Metro",
  "Lautta · Färja",
  "Lokki · Mås",
];
const stock = "#e8d4a9";
const date = new Intl.DateTimeFormat("fi-FI", {
  timeZone: "Europe/Helsinki",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

// Illustrated settings, independent of the actual service's itinerary.
function setting(tools, mode, sky, random) {
  const { path, box, dot, at, label } = tools;
  if (mode === "tram") return skyline(tools, sky, random);
  const night = mode === "train",
    town = mode === "metro";
  box(night ? "#38526e" : town ? "#f19c70" : sky, 0, 0, 828, 552);
  if (!mode) {
    for (let i = 0; i < 36; i++)
      at(414, 276, () => {
        tools.c.rotate((i * Math.PI) / 18);
        path("#65aeb9", "M0 0L-21 -550H21Z");
      });
    for (let i = 0; i < 4; i++)
      path(ink, "M-60 " + (84 + i * 27) + "q110 -38 220 0t220 0", 6);
    return;
  }
  if (night) {
    path(
      "#559d98",
      "M0 12Q96 100 243 83T522 71Q670 154 828 0V174Q650 260 423 138Q148 172 0 42Z",
    );
    path(
      "#9cd6bc",
      "M0 52Q110 120 265 96T542 123Q660 201 828 51V98Q700 221 542 143Q487 115 452 111Q213 168 0 58Z",
    );
    for (let i = 0; i < 76; i++)
      dot(paper, random() * 828, random() * 185, 1 + random() * 2);
  }
  dot(
    night ? paper : sun,
    town ? 394 : 200,
    night ? 100 : 156,
    night ? 55 : 113,
  );
  if (mode === "bus" || night) {
    for (let j = 0; j < 2; j++) {
      const green = night
        ? j
          ? "#213b53"
          : "#4d768a"
        : j
          ? "#186563"
          : "#528f83";
      for (let x = -10; x < 860; x += 18 + random() * 27) {
        const base = 287 + j * 35;
        at(
          x,
          base,
          () => {
            path(
              green,
              "M0 -187L-23 -105L-11 -110L-36 -53L-18 -60L-48 0H48L18 -60L36 -53L11 -110L23 -105Z",
            );
            if (night) path(paper, "M0 -187L-23 -105L-2 -135L14 -121Z");
          },
          0.3 + random() * (x > 460 && x < 650 ? 1.26 : 0.64),
        );
      }
      box(green, 0, 286 + j * 35, 828, 210);
    }
    box(night ? paper : "#cfbc73", 0, 301, 828, 177);
  } else if (town) {
    // Concrete towers and a water tower above the tree line.
    for (let x = 0; x < 828; x += 102) {
      const y = 95 + Math.floor(random() * 131);
      box("#e6bc89", x, y, 104, 300);
      box("#8f4b47", x + 76, y, 28, 300);
      for (let r = y + 10; r < 360; r += 21)
        for (let k = x + 6; k < x + 70; k += 16) box(ink, k, r, 11, 12);
    }
    path(ink, "M212 327L247 101L152 70V48H374V70L278 101L314 327Z");
    box(paper, 152, 52, 222, 10);
    box(ink, 260, 5, 4, 43);
    for (let x = 0; x < 880; x += 23)
      dot("#375357", x, 308, 34 + random() * 52);
    box(ink, 0, 320, 828, 160);
  } else {
    // Island beacon and skerries.
    path(paper, "M0 152L306 96L0 113ZM361 105L828 175V133Z");
    path(
      ink,
      "M0 333V288L41 278L109 280L222 235L329 220L450 252L526 297L726 273L828 280V339Z",
    );
    path(paper, "M295 247L311 109H354L375 247Z");
    path("#c84c31", "M302 183L308 137H358L365 183Z");
    path(ink, "M298 105H368V116H298ZM306 69L333 45L360 69V105H306Z");
    box(sun, 312, 77, 42, 22);
    for (let i = 0; i < 3; i++) box(ink, 319 + i * 12, 77, 4, 22);
    box("#2a808d", 0, 315, 828, 240);
    for (let i = 0; i < 140; i++)
      box(paper, random() * 828, 320 + random() * 230, 10 + random() * 48, 2);
    for (const [x, y] of [
      [414, 89],
      [482, 71],
      [520, 117],
    ])
      at(x, y, () =>
        path(ink, "M-21 -6Q-8 -10 0 1Q9 -10 24 -6Q4 -6 0 9Q-6 -5 -21 -6"),
      );
  }
  label(night ? paper : ink, "SUOMI · FINLAND", 20, 42, 24, 239, "monospace");
}

function stamp(tools, i, ticket, complete) {
  const { c, box, dot, at, label, path } = tools;
  const mode = modes[i],
    special = i === 5;
  const [paint, accent, sky] = special
    ? ["#b53627", sun, "#90c9cb"]
    : plates[mode];
  const earned = special ? complete : !!ticket;
  box(earned ? paper : "#f3e5c4", 0, 0, 500, 450);
  for (let n = 0; n < 500; n += 20) {
    dot(stock, n + 10, 0, 5);
    dot(stock, n + 10, 450, 5);
  }
  for (let n = 5; n < 450; n += 20) {
    dot(stock, 0, n, 5);
    dot(stock, 500, n, 5);
  }
  const tone = earned ? paint : "#736951";
  label(tone, names[i].toUpperCase(), 24, 47, 24, 370);
  label(
    tone,
    special ? "★" : "0" + (i + 1),
    475,
    48,
    30,
    62,
    "monospace",
    "right",
  );
  if (!earned) {
    box(stock, 22, 65, 456, 304);
    at(250, 217, () => {
      dot("#f3e5c4", 0, 0, 73);
      if (special) {
        path(
          tone,
          "M-36 -30Q-10 -43 0 -12Q10 -43 36 -30Q9 -31 0 2Q-9 -31 -36 -30",
        );
        label(tone, "5 / 5", 0, 36, 23, 100, "monospace", "center");
      } else path(tone, "M-26 0H26M0 -26V26", 8);
    });
    label(
      tone,
      special ? "FIVE MODES REQUIRED" : labels[mode].toUpperCase(),
      250,
      415,
      26,
      430,
      "monospace",
      "center",
    );
    return;
  }
  at(
    22,
    65,
    () => {
      c.beginPath();
      c.rect(0, 0, 828, 552);
      c.clip();
      let seed = (ticket?.serial || 5) * 71;
      setting(
        tools,
        mode,
        sky,
        () =>
          (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
      );
      if (special) {
        at(-930, -72, () => inspector(tools), 2.45);
        at(229, 345, () => {
          c.rotate(-0.16);
          box(ink, -126, -80, 252, 160);
          box(paper, -120, -74, 240, 148);
          path(ink, "M-117 -71L0 19L117 -71M-117 71L-27 0M117 71L27 0", 6);
          dot(paint, 0, 17, 26);
          label(paper, "5", 0, 30, 37, 42, "monospace", "center");
        });
      } else if (mode === "ferry") boat(tools, ticket.line, paint, accent);
      else landVehicle(tools, mode, ticket.line, ticket.to, paint, accent);
    },
    456 / 828,
  );
  box(paint, 22, 369, 456, 57);
  label(
    paper,
    special ? "POSTILOKKI" : ticket.line,
    36,
    408,
    32,
    special ? 256 : 99,
  );
  label(
    paper,
    special ? "POSTMÅS" : ticket.to,
    463,
    406,
    25,
    special ? 165 : 305,
    "Arial",
    "right",
  );
  if (ticket)
    at(414, 125, () => {
      c.rotate(-0.22);
      c.globalAlpha = 0.68;
      dot(paper, 0, 0, 62);
      c.globalAlpha = 0.83;
      path(
        ink,
        "M-62 0A62 62 0 1 1 62 0A62 62 0 1 1 -62 0M-55 0A55 55 0 1 1 55 0A55 55 0 1 1 -55 0",
        3,
      );
      for (const y of [-16, 14]) path(ink, "M-72 " + y + "h144", 3);
      label(
        ink,
        ticket.online ? "LIVE" : "REPLAY",
        0,
        -25,
        17,
        80,
        "monospace",
        "center",
      );
      const d = new Date(ticket.time * 1000);
      label(
        ink,
        Number.isFinite(+d) ? date.format(d) : "–",
        0,
        5,
        17,
        102,
        "monospace",
        "center",
      );
      label(ink, "№" + ticket.serial, 0, 37, 16, 70, "monospace", "center");
    });
}

function draw(canvas, tickets) {
  const c = canvas.getContext("2d");
  const tools = printTools(c),
    { box, label, at } = tools;
  const count = tickets.filter(Boolean).length;
  box(stock, 0, 0, 1680, 1260);
  box(ink, 0, 0, 1680, 172);
  label(paper, "HELSINKI", 60, 117, 105, 535);
  label("#90c9cb", "HELSINGFORS", 602, 117, 73, 650);
  label(sun, count + " / 5", 1612, 114, 71, 255, "monospace", "right");
  for (let i = 0; i < 6; i++)
    at(60 + (i % 3) * 530, 210 + Math.floor(i / 3) * 480, () =>
      stamp(tools, i, tickets[i], count === 5),
    );
  box(ink, 60, 1172, 1560, 3);
  label(ink, "HSL 3D    /    SUOMI · FINLAND", 60, 1226, 32, 710, "monospace");
  label(
    ink,
    "SOUVENIR   ·   NOT VALID FOR POSTAGE OR TRAVEL",
    1620,
    1226,
    27,
    830,
    "monospace",
    "right",
  );
  grain(c, 47, 1680, 1260);
}

export function stampSheet({
  page,
  button,
  book,
  state,
  file,
  view,
  machine,
  saved,
}) {
  const actions = { machine };
  const canvas = document.createElement("canvas");
  canvas.width = 1680;
  canvas.height = 1260;
  const tickets = [];
  for (const [i, mode] of modes.entries())
    actions[mode] = () => {
      if (tickets[i]) return view(tickets[i]);
      const { vehicles, time, online } = state();
      const fresh = vehicles.filter(
        (v) => v.mode === mode && time - v.time >= 0 && time - v.time <= 9,
      );
      if (!fresh.length) {
        status.textContent =
          labels[mode] +
          " · No fresh reports. The stamp office will remain open.";
        if (
          mode === "ferry" &&
          saved() &&
          !new URLSearchParams(location.search).has("crossing")
        ) {
          const link = document.createElement("a");
          link.href = "?crossing=day&sheet=1";
          link.textContent = "Open the recorded ferry crossing →";
          status.append(link);
        }
        return;
      }
      const vehicle = fresh[Math.floor(Math.random() * fresh.length)];
      const ticket = souvenir(vehicle, online, time, book.serial + 1);
      file(ticket);
      // A full book can lose an older mode on eviction.
      update(
        labels[mode] +
          " " +
          ticket.line +
          " · " +
          ticket.to +
          " · " +
          (online ? "Live" : "Replay"),
      );
    };
  actions.download = () => {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "helsinki-stamps.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    });
  };
  page(
    "Stamp sheet",
    '<div class="stamp-grid"></div><div class="stamp-note" role="status"></div><div class="trip-actions">' +
      button("machine", "Ticket machine", "secondary") +
      button("download", "Save PNG", "primary") +
      "</div>",
    actions,
    "print-room stamp-room",
  );
  const grid = document.querySelector("#excursion .stamp-grid");
  const status = document.querySelector("#excursion .stamp-note");
  grid.append(canvas);
  const controls = modes.map((mode, i) => {
    const el = document.createElement("button");
    el.dataset.go = mode;
    el.style.left = (60 + (i % 3) * 530) / 16.8 + "%";
    el.style.top = (210 + Math.floor(i / 3) * 480) / 12.6 + "%";
    grid.append(el);
    return el;
  });
  function update(message) {
    const descriptions = [];
    for (const [i, mode] of modes.entries()) {
      const t = (tickets[i] = book.tickets.find((t) => t.mode === mode));
      const desc = labels[mode] + (t ? " " + t.line + " to " + t.to : "");
      controls[i].title = t
        ? "View " + desc
        : "Print a " + desc.toLowerCase() + " ticket";
      controls[i].setAttribute("aria-label", controls[i].title);
      if (t) descriptions.push(desc);
    }
    const full = descriptions.length === 5;
    canvas.setAttribute(
      "aria-label",
      "Helsinki stamp sheet · " +
        descriptions.length +
        " of 5. " +
        descriptions.join(", ") +
        (full ? ". Bonus gull." : ""),
    );
    status.textContent =
      (message ? message + " · " : "") +
      (full
        ? "All five. The gull has agreed to handle correspondence."
        : "Tap + to print a ticket. Collect all five for the gull.");
    if (!saved())
      status.append(" Temporary collection. Save a PNG before leaving.");
    draw(canvas, tickets);
  }
  update();
}
