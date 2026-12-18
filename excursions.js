import { pinMap } from "./pin-map.js";
import "./excursions.css";
import { tripMenu } from "./trip-menu.mjs";
import "./trip-menu.css";
import { cameraFor, platformEye, platforms, spot } from "./tramspotting.js";
import { station, tracks } from "./transit-fm.js";
import { assetURL } from "./asset-url.js";
import { createRace, startRace, updateRace } from "./prediction.js";
import {
  readBook,
  dailySeed,
  course,
  key,
  modes,
  labels,
  souvenir,
  shuffle,
  locate,
  report,
} from "./trip-book.js";
import { offsetText } from "./ride.js";
import { fieldNotes } from "./field-notes.js";
import {
  createElement,
  Trophy,
  Activity,
  Stamp,
  TramFront,
  Tickets,
  Images,
  MapPin,
  Radio,
  Radar,
  Ship,
  Compass,
  Shuffle,
  X,
  ChevronRight,
  ArrowLeft,
  Download,
  AudioLines,
  RotateCcw,
  Target,
} from "lucide";

const $ = (q) => document.querySelector(q);
const icon = (i) => createElement(i).outerHTML;
const esc = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const label = (v) => esc(labels[v.mode] + " " + v.line);
const speed = (v) =>
  Number.isFinite(v.speed) ? Math.round(v.speed * 3.6) + " km/h" : "—";
const feed = (online) => (online ? "Live" : "Replay");
const button = (id, text, css = "") =>
  `<button data-go="${id}" class="${css}">${text}</button>`;
const colours = { a: "#ffda7c", b: "#77e9ed" };
const keys = ["a", "b"];
const headArt = `<svg class="post-city" viewBox="0 0 360 94" aria-hidden="true">
<defs><pattern id="office" width="8" height="8" patternUnits="userSpaceOnUse"><path fill="#94d3d5" d="M1 0h3v4H1z"/></pattern></defs>
<path fill="#9adbd7" d="M0 0H360V94H0z"/><circle cx="266" cy="48" r="37" fill="#ffe080"/>
<g fill="#4a9ea7"><path d="M0 50h20V32h21v12h19V20h28v34h16V38h37v12h15V27h20v24h16V39h24v28h27V46h35V34h18v23h16V31h30v11h18v52H0z"/>
<path d="M65 20V4m106 28V13M333 41V19" stroke="#4a9ea7" stroke-width="2"/></g>
<path fill="url(#office)" d="M15 36h26v26H15zM62 23h21v40H62zM106 42h31v13h-31zM313 34h27v34h-27z"/>
<path fill="#15354b" d="M0 57h22V45h26v18h27V53h31v12h54V53h45v4h17v-6h10V39h6v-8h8v8h6v12h14V40h6V21h22v19h5v19h13V45h16v16h32v33H0z"/>
<g stroke="#fff1bc" fill="none" stroke-width="2"><circle cx="283" cy="30" r="7"/><path d="M283 25v5l4 2"/></g>
<path d="M270 21l5-8h16l5 8M278 13l5-10 5 10" fill="#15354b"/>
<path d="M122 28q6-3 10 2 4-6 10-5m59-11q6-3 10 2 4-6 10-5" fill="none" stroke="#163549" stroke-width="2"/>
<path d="M0 40h360M0 85h360" stroke="#163549"/>
<g class="post-tram"><path d="M113 53l15-12h11l-16 12" stroke="#0a2837" stroke-width="2" fill="none"/>
<g fill="#071624"><circle cx="85" cy="81" r="5"/><circle cx="130" cy="81" r="5"/><circle cx="164" cy="81" r="5"/><circle cx="208" cy="81" r="5"/></g>
<path fill="#ffcf62" d="M66 54q0-4 5-4h143q6 0 9 6l5 13v10H66z"/>
<path fill="#06936e" d="M66 70h162v10H66z"/>
<path fill="#123548" d="M70 55h10v12H70zm14 0h14v12H84zm18 0h15v12h-15zm19 0h14v12h-14zm18 0h10v24h-10zm15 0h16v12h-16zm20 0h15v12h-15zm19 0h10v24h-10zm15 0h10l5 12h-15z"/>
<path d="M73 73h128" stroke="#ffedac"/><circle cx="224" cy="74" r="2" fill="#fff9bd"/></g>
<path d="M0 87h360" stroke="#75bfbc" stroke-width="2"/></svg>`;

export function excursions(api) {
  const root = $("#excursion"),
    toggle = $("#trips");
  let storage;
  try {
    storage = localStorage;
  } catch {}
  const book = readBook(storage);
  function save() {
    try {
      storage.setItem(key, JSON.stringify(book));
    } catch {
      storage = null;
    }
  }
  let player,
    quiet = false,
    onFrame,
    marine,
    lastTrip,
    menuScroll = 0,
    serial = 0;
  const markers = document.createElement("div");
  markers.id = "rivals";
  root.before(markers);
  function clear() {
    serial++;
    player?.dispose();
    player = null;
    quiet = false;
    onFrame = null;
    marine?.dispose();
    marine = null;
    markers.replaceChildren();
    root.onclick = null;
  }
  function close() {
    if (root.hidden) return;
    const focus = root.contains(document.activeElement);
    if (root.classList.contains("trip-menu")) menuScroll = root.scrollTop;
    clear();
    root.hidden = true;
    root.replaceChildren();
    document.body.classList.remove("on-trip");
    toggle.setAttribute("aria-expanded", "false");
    if (focus) toggle.focus({ preventScroll: true });
  }
  function page(title, body, actions = {}, css = "") {
    clear();
    panel(title, body, actions, css);
  }
  function panel(title, body, actions, css = "") {
    root.className = "glass " + css;
    root.innerHTML = `<div class="trip-top">${title ? button("back", icon(ArrowLeft), "trip-icon") : ""}<b>${title || "Side trips"}</b>${css === "trip-menu" ? headArt : ""}${button("close", icon(X), "trip-icon")}</div><div class="trip-body">${body}</div>`;
    root
      .querySelector('[data-go="close"]')
      .setAttribute("aria-label", "Close side trips");
    root
      .querySelector('[data-go="back"]')
      ?.setAttribute("aria-label", "All side trips");
    root.onclick = (e) => {
      const b = e.target.closest("[data-go]");
      if (!b || b.disabled) return;
      const go = b.dataset.go;
      if (go === "close") close();
      else if (go === "back") menu(true);
      else {
        if (css === "trip-menu") {
          lastTrip = go;
          menuScroll = root.scrollTop;
        }
        actions[go]?.(b);
      }
    };
    root.scrollTop = 0;
    root.tabIndex = -1;
    root.focus({ preventScroll: true });
  }
  function menu(back = false) {
    const items = [
      [
        "derby",
        Trophy,
        "The 15-second derby",
        "Pick a winner from two moving services",
      ],
      ["beat", TramFront, "Beat the tram", "A short sprint against a real tram"],
      [
        "spotting",
        TramFront,
        "Tramspotting",
        "Watch the tracks from the platform",
      ],
      ["reach", Compass, "How far can I get?", "Explore the next hour from here"],
      ["pulse", Activity, "City pulse", "Track movement and delays"],
      [
        "radar",
        Radar,
        "Fleet radar",
        "Find a ride around your map position",
      ],
      [
        "ships",
        Ship,
        "Harbour watch",
        "Find real ships · Live AIS",
      ],
      ["weather", Compass, "Weather room", "FMI radar · Preview rain or snow"],
      [
        "lost",
        MapPin,
        "Lost in Helsinki",
        "Daily challenge · Pin three mystery views",
      ],
      [
        "quiz",
        Compass,
        "Field trip",
        book.stamps.length + " / " + fieldNotes.length + " sights stamped",
      ],
      [
        "inspect",
        Stamp,
        "Stamp Duty",
        book.inspection
          ? "Inspect bilingual signs · Best " + book.inspection + " / 7"
          : "Catch the swapped Swedish stop names",
      ],
      [
        "print",
        Tickets,
        "Ticket machine",
        book.tickets.length
          ? book.tickets.length + " souvenirs in your collection"
          : "Print a souvenir from a real service",
      ],
      ["timeMachine", Images, "Time machine", "Match an archive photo to its decade"],
      ["album", Images, "Postcard album", "Collect views · Make a travel print"],
      ["music", AudioLines, "Transit FM", "Make music with the fleet"],
      [
        "radio",
        Radio,
        "Dispatch desk",
        "Minor distinctions in public transport",
      ],
      ["ride", Shuffle, "Surprise ride", "Board a moving service · R"],
    ];
    page(
      "",
      tripMenu(items, { icon, button, esc, book, total: fieldNotes.length, last: lastTrip }),
      {
        derby,
        spotting: () => spotting(),
        lost: () => lost(),
        quiz: () => quiz(),
        inspect: inspection,
        print: () => machine(),
        async timeMachine() {
          page("Time machine", "<h3>Opening the archive…</h3>");
          const token = serial;
          try {
            const { timeMachine } = await import("./history/time-machine.mjs");
            if (serial === token) player = timeMachine(api, { page, button });
          } catch (error) {
            if (serial === token) empty("Archive unavailable", menu);
            console.warn("Time machine unavailable", error);
          }
        },
        async album(b) {
          const token=serial;
          b.disabled=true;
          try{
            const {album}=await import("./postcard-album.js");
            if(serial===token) await album();
          }catch{
            if(serial===token)b.querySelector("small").textContent="Album unavailable · Try again";
          }finally{
            b.disabled=false;
            if(serial===token) b.focus({preventScroll:true});
          }
        },
        async beat() {
          page("Beat the tram", "<h3>Checking the pavements…</h3>");
          const token = serial;
          try {
            const { beat } = await import("./beat/beat.mjs");
            if (serial !== token) return;
            onFrame = beat(api, { page, button });
          } catch (error) {
            if (serial === token) empty("No heats available", menu);
            console.warn("Tram race unavailable", error);
          }
        },
        weather: weatherRoom,
        async reach() {
          page("How far can I get?", "<h3>Opening the timetable…</h3>");
          const token = serial;
          try {
            const { reach } = await import("./reach/reach.mjs");
            if (serial === token) player = reach(api, { page, button });
          } catch (error) {
            if (serial === token || root.classList.contains("reach"))
              empty("Timetable unavailable", menu);
            console.warn("Reach map unavailable", error);
          }
        },
        async pulse() {
          page("City pulse", "<h3>Reading the network…</h3>");
          const token = serial;
          try {
            const { pulse } = await import("./city-pulse.js");
            if (serial !== token) return;
            player = pulse(api, { page, button, labels, ride, speed, weatherRoom, harbourWatch });
            onFrame = player.frame;
          } catch (error) {
            if (serial === token || root.classList.contains("city-pulse"))
              empty("City pulse unavailable", menu);
            console.warn("City pulse unavailable", error);
          }
        },
        async radar() {
          page("Fleet radar", "<h3>Warming up the antenna…</h3>");
          const token = serial;
          try {
            const { radar } = await import("./fleet-radar.js");
            if (serial !== token) return;
            onFrame = radar(api, { page, button, ride, labels, speed, icon });
          } catch (error) {
            if (serial === token) empty("Radar offline", menu);
            console.warn("Radar unavailable", error);
          }
        },
        ships: harbourWatch,
        radio: desk,
        music,
        ride: api.board,
      },
      "trip-menu",
    );
    root.scrollTop = menuScroll;
    const recent = root.querySelector(".trip-recent");
    if (back === true && recent) {
      recent.focus({ preventScroll: true });
      recent.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }
  async function weatherRoom() {
    page("Weather room", "<h3>Opening the weather room…</h3>");
    const token = serial;
    try {
      const { atmosphere } = await import("./atmosphere.mjs");
      if (serial !== token) return;
      player = atmosphere(api, { page, button, close });
    } catch (error) {
      if (serial === token) empty("Weather unavailable", menu);
      console.warn("Weather unavailable", error);
    }
  }
  async function harbourWatch() {
    page("Harbour watch", "<h3>Tuning in to marine traffic…</h3>");
    const token = serial;
    try {
      const {watch} = await import("./harbour-watch.js");
      if (serial !== token) return;
      marine = watch(api, {page,button,markers,close});
    } catch (error) {
      console.warn("Harbour unavailable",error);
      if (serial === token) empty("Port office closed", harbourWatch);
    }
  }
  async function inspection() {
    page("Stamp Duty", "<h3>Sorting the paperwork…</h3>");
    const token = serial;
    try {
      const { shift, inspect } = await import("./inspection.js");
      if (token !== serial) return;
      const cards = await shift();
      if (token !== serial) return;
      inspect(cards, {
        page,
        button,
        esc,
        book,
        save,
        visit(stop) {
          api.view(stop.x, stop.z, 58, -stop.angle - Math.PI / 2, 0.67);
          const pin = document.createElement("div");
          pin.className = "race-pin";
          pin.style.setProperty(
            "--ink",
            stop.mode === "tram" ? "#92e7c6" : "#94d4ff",
          );
          pin.textContent = stop.code;
          markers.append(pin);
          onFrame = () => {
            const p = api.project(stop.x, stop.z);
            pin.hidden = !p.visible;
            pin.style.transform = `translate(${Math.round(p.x)}px,${Math.round(p.y)}px) translate(-50%,-100%)`;
          };
        },
        machine,
        again: inspection,
      });
    } catch (error) {
      if (token === serial) {
        console.warn("Sign inspection unavailable", error);
        empty("Sign office closed", inspection);
      }
    }
  }
  function spotting(index = cameraFor(api.state())) {
    const view = platforms[index];
    let last = -Infinity,
      current,
      previousFeed;
    const frame = () => api.view(...view.slice(2));
    frame();
    page(
      "Tramspotting",
      '<div class="scope-station"><b></b><small></small></div>' +
        '<div class="scope-feed trip-kicker"></div>' +
        '<button class="scope-car" data-go="board"><b></b><span></span><strong>Ride</strong></button>' +
        '<div class="trip-actions">' +
        button("centre", "Recenter", "secondary") +
        button("walk", "Walk here", "secondary") +
        button("next", "Next view →", "secondary") +
        "</div>",
      {
        centre: frame,
        walk: () => api.walk(...platformEye(view)),
        next: () => spotting((index + 1) % platforms.length),
        board: () => {
          const state = api.state();
          if (
            current &&
            state.online === previousFeed &&
            spot(view, state, current)?.id === current
          )
            ride(current);
          else refresh();
        },
      },
      "spotting",
    );
    quiet = true;
    $(".scope-station b").textContent = view[0];
    $(".scope-station small").textContent = view[1];
    const car = $(".scope-car"),
      source = $(".scope-feed");
    const line = car.querySelector("b"),
      dest = car.querySelector("span");
    function write(el, value) {
      if (el.textContent !== value) el.textContent = value;
    }
    function refresh() {
      const state = api.state();
      const next = spot(
        view,
        state,
        state.online === previousFeed ? current : null,
      );
      previousFeed = state.online;
      current = next?.id;
      if (car.disabled !== !next) car.disabled = !next;
      write(line, next?.line || "–");
      write(dest, next ? next.to || "Tram" : "No tram in sight");
      write(
        source,
        feed(state.online) +
          " · " +
          (next
            ? (next.moving ? "Approaching" : "Stopped") +
              " · " +
              next.distance +
              " m away"
            : "A short course in patience"),
      );
    }
    onFrame = (now) => {
      if (now - last < 300) return;
      last = now;
      refresh();
    };
    refresh();
  }
  function empty(title, retry) {
    page(
      title,
      '<h3>No service just yet.</h3><div class="quip">The timetable is having a word with reality.</div>' +
        button("retry", "Try again", "primary"),
      { retry },
    );
  }
  function ride(id) {
    if (api.ride(id)) close();
    else empty("Service departed", menu);
  }
  function music() {
    const actions = {
      play: (b) => {
        const on = player.toggle();
        b.textContent = on ? "Pause" : "Play";
        b.setAttribute("aria-pressed", String(on));
        if (!on && $("#fm-state"))
          $("#fm-state").textContent = feed(api.state().online) + " · Paused";
      },
      remix: () => player.refresh(),
      tempo: () => player.tempo(),
    };
    const rows = tracks
      .map(([mode, name, colour], i) => {
        actions[i] = () => player.mute(i);
        return `<button data-go="${i}" class="channel" style="--ink:${colour}" aria-pressed="true" title="Toggle ${labels[mode]}">
       <span>${name}<small></small></span><span class="steps">${"<span></span>".repeat(8)}</span><em></em></button>`;
      })
      .join("");
    page(
      "Transit FM",
      `<div id="fm-state" class="trip-kicker"></div>
      <div class="quip">Faster services play more notes. Tap a row to mute it. Recast swaps services. The ferry has a horn solo, attendance permitting.</div>${rows}
      <div class="trip-actions">${button("play", "Play", "primary")}${button("tempo", "92 BPM", "secondary")}${button("remix", "Recast", "secondary")}</div>`,
      actions,
      "studio",
    );
    const channels = Array.from(root.querySelectorAll(".channel"));
    player = station(
      api,
      (parts, step, muted, bpm, online) => {
        $("#fm-state").textContent =
          feed(online) + " · " + (step < 0 ? "Five tracks" : "On air");
        root.querySelector('[data-go="tempo"]').textContent = bpm + " BPM";
        for (const [i, p] of parts.entries()) {
          const row = channels[i];
          row.setAttribute("aria-pressed", String(!muted.has(i)));
          row.querySelector("small").textContent =
            labels[tracks[i][0]] + " " + (p.line ?? "–");
          row.querySelector("em").textContent = p.id
            ? p.speed + " km/h"
            : "Rest";
          Array.from(row.querySelector(".steps").children).forEach((el, j) => {
            el.className =
              (p.steps.includes(j) ? "hit" : "") + (j === step ? " beat" : "");
          });
        }
      },
      () => empty("Audio unavailable", music),
    );
  }
  function desk() {
    const { vehicles, time, online } = api.state();
    const cards = report(vehicles, time);
    if (!cards.length) return empty("Dispatch desk", desk);
    const actions = { refresh: desk };
    const body = cards
      .map(({ v, title, note }, i) => {
        actions[i] = () => ride(v.id);
        return button(
          i,
          `<span><small>${title}</small>${label(v)} · ${i === 1 && title.includes("schedule") ? offsetText(v.delay) : speed(v)}<em>${esc(v.to)}</em><small>${note}</small></span>${icon(ChevronRight)}`,
          "trip-row",
        );
      })
      .join("");
    page(
      "Dispatch desk",
      `<div class="trip-kicker">${feed(online)} snapshot · Pick a service</div>` +
        body +
        button("refresh", icon(RotateCcw) + " Refresh awards", "secondary"),
      actions,
      "dispatch",
    );
  }

  function derby() {
    const { vehicles, time, online } = api.state();
    const race = createRace(vehicles, time);
    if (!race) return empty("The 15-second derby", derby);
    let pick;
    const dots = {},
      history = { a: [], b: [] };
    function fit() {
      const { a, b } = race,
        { w, h } = api.state();
      const tall = w < 700 && h > w;
      const left = tall ? 0 : Math.min(w * 0.44, 402);
      const bottom = tall ? Math.min(h * 0.45, 377) : 110;
      const dx = Math.abs(a.x - b.x) + 420,
        dz = Math.abs(a.z - b.z) + 420;
      const unit = Math.max(
        dx / Math.max(180, w - left - 96),
        dz / Math.max(190, h - bottom - 100),
      );
      const d = Math.min(3800, Math.max(590, (unit * h) / 0.828));
      const k = (d * 0.828) / h;
      api.view(
        (a.x + b.x) / 2 - ((left - 60) * k) / 2,
        (a.z + b.z) / 2 + ((bottom - 90) * k) / 2,
        d,
        0,
        1.5707,
        0,
      );
    }
    function render() {
      const done = race.result;
      const title =
        done === "void"
          ? "No contest"
          : done === "tie"
            ? "Dead heat"
            : done
              ? pick === done
                ? "Good call."
                : "An upset."
              : "Who goes farther?";
      const { wins, rounds } = book;
      const actions = { again: derby, fit };
      const pair = keys
        .map((k) => {
          const v = race[k];
          actions[k] = () => (done ? ride(v.id) : begin(k));
          const info = done || pick ? Math.round(v.distance) + " m" : speed(v);
          return `<button class="racer" data-go="${k}" style="--ink:${colours[k]}" ${pick && !done ? "disabled" : ""}>
          <b>${k.toUpperCase()}</b><span>${label(v)}${k === pick ? " · Your pick" : ""}<small>${esc(v.to)}</small></span><strong>${info}</strong><i></i></button>`;
        })
        .join("");
      const intro = done
        ? `<h3>${title}</h3><div class="quip">${keys.includes(done) ? label(race[done]) + " wins. " : ""}${race.comment}</div>`
        : pick
          ? `<h3 id="countdown" role="timer">15.0 s</h3>`
          : '<h3>Who goes farther?</h3><div class="quip">Pick a service. We’ll measure how far each travels in the next 15 seconds. Stops count as standing still.</div>';
      // Only replace the card on a pick or result. The same SVG and pins
      // must survive until the next round, including the result frame.
      panel(
        "The 15-second derby",
        `<div class="trip-kicker">${feed(online)} positions · ${wins} / ${rounds} correct</div>${intro}${pair}
       ${done ? "<small>Tap a service to follow it.</small>" : ""}
       <div class="trip-actions">${button("fit", icon(Target) + " Centre", "secondary")}${!pick || done ? button("again", done ? "Play again" : "New pair", done ? "primary" : "secondary") : ""}</div>`,
        actions,
      );
      let last = -Infinity;
      onFrame = (now) => {
        const state = api.state();
        if (!done && now - last >= 150) {
          last = now;
          if (state.online !== online) {
            race.result = "void";
            race.comment =
              "The feed changed mid-race. Nobody has been disqualified.";
          } else if (pick) updateRace(race, state.vehicles, state.time);
          else
            for (const k of keys) {
              const v = state.vehicles.find((v) => v.id === race[k].id);
              if (v) Object.assign(race[k], { x: v.x, z: v.z, speed: v.speed });
            }
          if (pick)
            for (const k of keys) history[k].push([race[k].x, race[k].z]);
          if (race.result) {
            if (keys.includes(race.result)) {
              book.rounds++;
              if (race.result === pick) book.wins++;
              save();
            }
            render();
            return;
          }
          if (pick)
            $("#countdown").textContent = (15 - race.elapsed).toFixed(1) + " s";
          for (const k of keys) {
            const r = root.querySelector('[data-go="' + k + '"]');
            r.querySelector("strong").textContent = pick
              ? Math.round(race[k].distance) + " m"
              : speed(race[k]);
            r.style.setProperty(
              "--progress",
              Math.min(
                100,
                (race[k].distance /
                  Math.max(150, race.a.distance, race.b.distance)) *
                  100,
              ) + "%",
            );
          }
        }
        projectRacers();
      };
      projectRacers();
    }
    function projectRacers() {
      let prev;
      for (const [i, k] of keys.entries()) {
        if (history[k].length) {
          const coords = history[k]
            .map(([x, z]) => api.project(x, z))
            .filter((p) => p.visible)
            .map((p) => Math.round(p.x) + "," + Math.round(p.y))
            .join(" ");
          if (trails[i].getAttribute("points") !== coords)
            trails[i].setAttribute("points", coords);
        }
        const { x, z } = race[k],
          p = api.project(x, z);
        const bump =
          prev && Math.abs(prev.x - p.x) < 82 && Math.abs(prev.y - p.y) < 48
            ? 38
            : 0;
        dots[k].hidden = !p.visible;
        dots[k].style.transform =
          `translate(${p.x}px,${p.y - bump}px) translate(-50%,-100%)`;
        prev = p;
      }
    }
    function begin(k) {
      if (pick || race.result) return;
      const state = api.state();
      pick = k;
      if (state.online !== online) {
        race.result = "void";
        race.comment = "The feed changed. Please pick a fresh pair.";
      } else if (startRace(race, state.vehicles, state.time)) fit();
      render();
    }
    clear();
    quiet = true;
    markers.innerHTML =
      '<svg width="100%" height="100%" aria-hidden="true">' +
      keys
        .map(
          (k) =>
            '<polyline fill="none" stroke="' +
            colours[k] +
            '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
        )
        .join("") +
      "</svg>";
    const trails = markers.querySelectorAll("polyline");
    for (const k of keys) {
      const el = document.createElement("div");
      el.className = "race-pin";
      el.style.setProperty("--ink", colours[k]);
      el.textContent = k.toUpperCase() + " · " + race[k].line;
      markers.append(el);
      dots[k] = el;
    }
    fit();
    render();
  }
  function quiz(index = 0, score = 0, stops) {
    if (!stops) {
      // Uncollected stamps come first on a return visit.
      const fresh = fieldNotes.filter((n) => !book.stamps.includes(n.id));
      stops = [
        ...fresh,
        ...shuffle(fieldNotes.filter((n) => !fresh.includes(n))),
      ].slice(0, 4);
    }
    const note = stops[index];
    if (!note) {
      page(
        "Field trip",
        `<div class="trip-kicker">End of the line</div><h3>${score} / ${stops.length} correct</h3>
        <div class="quip">${["A fine start to a career in fiction.", "You may now give directions under supervision.", "The city has agreed to meet you halfway.", "One more and we’d have issued a lanyard.", "You are now the person tourists ask."][score]}</div>
        ${stampStrip()}${button("more", "Another four stops", "primary")}`,
        { more: () => quiz() },
      );
      return;
    }
    api.view(...note.view);
    const top = `<div class="trip-kicker">Stop ${index + 1} / 4 · ${esc(note.title)}</div>`;
    const actions = { centre: () => api.view(...note.view) };
    const answers = shuffle(note.answers)
      .map((text, i) => {
        actions[i] = () => {
          const right = text === note.answers[0];
          if (!book.stamps.includes(note.id)) {
            book.stamps.push(note.id);
            save();
          }
          page(
            "Field trip",
            top +
              `<h3>${right ? "Correct" : "Answer"} · ${esc(note.answers[0])}</h3>
          <div class="quip">${esc(note.fact)}</div><a href="${esc(note.source)}" target="_blank" rel="noopener noreferrer">${esc(note.sourceName)} ↗</a>
          ${stampStrip()}${button("next", index === 3 ? "See results" : "Next stop", "primary")}`,
            { next: () => quiz(index + 1, score + Number(right), stops) },
          );
        };
        return button(i, `<b>${"ABC"[i]}</b>${esc(text)}`, "choice");
      })
      .join("");
    page(
      "Field trip",
      top +
        `<h3>${esc(note.question)}</h3>` +
        answers +
        button("centre", icon(Target) + " Return to the view", "quiet"),
      actions,
    );
  }
  function stampStrip() {
    return `<div class="stamps" aria-hidden="true">${fieldNotes.map((n) => `<span class="${book.stamps.includes(n.id) ? "ink" : ""}"></span>`).join("")}</div><small>${book.stamps.length === fieldNotes.length ? "All stamps collected. Your paperwork is immaculate." : book.stamps.length + " / " + fieldNotes.length + " sights stamped"}</small>`;
  }
  function lost(index = 0, total = 0, targets, seed = dailySeed()) {
    if (!targets) {
      const sites = [
        ...fieldNotes,
        ...[
          ["Töölö · Ruusulankatu", -795, -835, 15, 2.64, 0.134, 9.37],
          ["Taivallahti", -1129, -140, 25, -1.15, 0.095, 11.27],
          ["Leppäsuo", -809, 604, 20, 0.61, 0.11, 10.36],
          ["Töölö · Naistenklinikka", -1497, -1693, 16, -0.88, 0.135, 9.8],
          ["Kaartinkaupunki", 542, 892, 234, -1.08, 0.296, 14],
        ].map(([title, ...view]) => ({ title, view })),
      ];
      targets = course(sites, seed);
    }
    if (index === 3) {
      const record = total > book.best;
      if (record) {
        book.best = total;
        save();
      }
      page(
        "Lost in Helsinki",
        `<div class="trip-kicker">${record ? "New personal best" : "Personal best · " + book.best}</div>
        <h3>${total} / 3,000 points</h3><div class="quip">${total > 2400 ? "The map occasionally checks with you." : total > 1200 ? "You have a working relationship with north." : "You have discovered several promising alternative Helsinkis."}</div>
        ${button("copy", "Copy challenge link", "secondary")}<small id="share-result" role="status">Same three views for a friend. No answers included.</small>
        ${button("again", "Three new views", "primary")}`,
        {
          again: () =>
            lost(0, 0, null, Math.random().toString(36).slice(2, 10)),
          copy: async () => {
            const url = new URL(location.pathname, location.origin);
            url.searchParams.set("challenge", seed);
            const feedback = $("#share-result");
            try {
              await navigator.clipboard.writeText(url.href);
              feedback.textContent =
                "Link copied. The honour system is now in force.";
            } catch {
              feedback.textContent = url.href;
              feedback.style.userSelect = "text";
              feedback.style.overflowWrap = "anywhere";
            }
          },
        },
      );
      return;
    }
    const site = targets[index];
    const top = `<div class="trip-kicker">${seed === dailySeed() ? "Daily · " : ""}View ${index + 1} / 3 · ${total} points</div>`;
    function peek() {
      api.view(...site.view);
      page(
        "Lost in Helsinki",
        top +
          '<h3>Where in Helsinki?</h3><div class="quip">Look around. Find this spot on the map. The closer the pin, the more points.</div>' +
          button("map", icon(MapPin) + " Place a pin", "primary"),
        { map: () => guess() },
      );
      quiet = true;
    }
    const guessView = {
      zoom: 1,
      left: 0,
      top: 0,
      u: 0.5,
      v: 0.5,
      marked: false,
    };
    function guess() {
      let tiles = "";
      for (let j = -2; j <= 2; j++)
        for (let i = -2; i <= 2; i++) {
          const url = assetURL(
            "/low/" + (9327 + i) + "-" + (4742 + j) + ".webp",
          );
          tiles += `<img alt="" draggable="false" src="${url}" style="left:${(2150 + 1216 * i) / 52}%;top:${(1800 + 1216 * j) / 52}%">`;
        }
      const map = `<button id="pin-map" aria-label="Map of Helsinki. Tap or use arrow keys to position your guess. Use plus and minus to zoom."><span class="pin-world">${tiles}
        <span style="left:19%;top:16%">Töölö</span><span style="left:61%;top:14%">Kallio</span>
        <span style="left:20%;top:62%">Jätkäsaari</span><span style="left:76%;top:92%">Suomenlinna</span>
        <span style="left:45%;top:46%">Keskusta</span></span><span class="north">↑ N</span>
        <svg viewBox="0 0 100 100" aria-hidden="true"><line stroke="white" stroke-width=".65" stroke-dasharray="1 1"/><circle id="guess-pin" r="2" fill="#ffda7c" stroke="#101c29" stroke-width=".6"/><circle id="answer-pin" r="0" fill="#77e9ed" stroke="#071018" stroke-width=".6"/></svg></button>`;

      page(
        "Lost in Helsinki",
        top +
          map +
          `<div id="pin-zoom"><small></small><button aria-label="Zoom out">−</button><button aria-label="Reset map zoom">1×</button><button aria-label="Zoom in">+</button></div><div id="map-hint" aria-live="polite">Tap to pin · Drag to pan · Pinch to zoom</div><div class="trip-actions">${button("peek", "Look again", "secondary")}${button("commit", "Confirm pin", "primary")}</div>`,
        {
          peek,
          commit: () => {
            finish();
            const { u, v } = guessView;
            const { points, metres } = locate(site.view, u, v);
            const x = (site.view[0] + 2150) / 52,
              y = (site.view[1] + 1800) / 52;
            put($("#answer-pin"), { cx: x, cy: y, r: 2.1 });
            put($("#pin-map line"), { x1: u * 100, y1: v * 100, x2: x, y2: y });
            $("#pin-map").disabled = true;
            $("#map-hint").innerHTML =
              `<b>${esc(site.title)} · +${points}</b><small>Yellow guess · ${metres} m from the blue target</small>`;
            root.querySelector(".trip-actions").innerHTML = button(
              "next",
              index === 2 ? "See results" : "Next view",
              "primary",
            );
          },
          next: () =>
            lost(
              index + 1,
              total + locate(site.view, guessView.u, guessView.v).points,
              targets,
              seed,
            ),
        },
        "locate",
      );
      quiet = true;
      const finish = pinMap($("#pin-map"), guessView);
      function put(el, attrs) {
        for (const [k, value] of Object.entries(attrs))
          el.setAttribute(k, value);
      }
    }
    peek();
  }
  function machine() {
    const { vehicles, selected, time, online } = api.state();
    const current = vehicles.find((v) => v.id === selected);
    const collected = new Set(book.tickets.map((t) => t.mode));
    const actions = { book: collection, sheet };
    const options = [];
    if (current) options.push(current);
    for (const mode of modes) {
      const candidates = vehicles.filter(
        (v) => v.mode === mode && v !== current && Math.abs(time - v.time) < 10,
      );
      if (candidates.length)
        options.push(candidates[Math.floor(Math.random() * candidates.length)]);
    }
    const list = options
      .map((v, i) => {
        const ticket = souvenir(v, online, time, book.serial + 1);
        actions[i] = () => issue(ticket);
        return button(
          i,
          `<span>${label(v)}${v === current ? " · Selected" : ""}<small>${esc(v.to)}</small></span>${icon(ChevronRight)}`,
          "trip-row",
        );
      })
      .join("");
    page(
      "Ticket machine",
      `<div class="trip-kicker">${feed(online)} · ${collected.size} / 5 modes collected</div>
      <h3>${collected.size === 5 ? "Full set. Very official." : "Pick a service"}</h3>
      <div class="quip">Press T with a service selected for an instant souvenir. Valid for precisely zero journeys.</div>
      ${button("sheet", icon(Stamp) + " Stamp sheet · " + collected.size + " / 5", "primary")}${button("book", icon(Tickets) + " My tickets · " + book.tickets.length, "secondary")}${list || button("retry", "Try again", "primary")}`,
      { ...actions, retry: machine },
    );
  }
  function collection() {
    const actions = { print: machine };
    const list = book.tickets
      .map((t, i) => {
        actions[i] = () => issue(t, true);
        return button(
          i,
          `<span>#${t.serial} · ${label(t)}<small>${esc(t.to)} · ${feed(t.online)}</small></span>${icon(ChevronRight)}`,
          "trip-row",
        );
      })
      .join("");
    page(
      "My tickets",
      `<div class="trip-kicker">${book.tickets.length} / 30 tickets</div><div class="quip">${storage ? "The latest 30 souvenirs stay in this browser." : "Temporary collection. Download tickets before leaving."}</div>` +
        button("print", "Ticket machine", "primary") +
        list,
      actions,
    );
  }
  function file(ticket) {
    if (book.inspection === 7) ticket.inspector = true;
    book.serial = ticket.serial;
    book.tickets.unshift(ticket);
    book.tickets.length = Math.min(30, book.tickets.length);
    save();
  }
  async function sheet() {
    page("Stamp sheet", "<h3>Finding the perforator…</h3>");
    const token = serial;
    try {
      const { stampSheet } = await import("./stamp-sheet.js");
      if (token === serial)
        stampSheet({
          page, button, book, file, machine,
          state: api.state,
          saved: () => !!storage,
          view: (ticket) => issue(ticket, true, true),
        });
    } catch (error) {
      console.warn("Stamp sheet unavailable", error);
      if (token === serial) empty("Printer offline", machine);
    }
  }
  async function issue(ticket, existing = false, fromSheet = false) {
    page("Ticket machine", "<h3>Printing…</h3>");
    const token = serial;
    let drawTicket;
    try {
      ({ drawTicket } = await import("./souvenir.js"));
    } catch {
      if (token === serial) empty("Printer offline", machine);
      return;
    }
    if (token !== serial) return;
    const art = document.createElement("canvas");
    if (!existing) file(ticket);
    drawTicket(art, ticket);
    page(
      "Ticket machine",
      `<div id="ticket-print"></div>
      <div class="trip-kicker">${label(ticket)} · ${esc(ticket.to)} · ${feed(ticket.online)}</div>
      <small>${!storage ? "Temporary souvenir · Save a copy before leaving" : existing ? "From your collection" : "Filed in My tickets · " + new Set(book.tickets.map((t) => t.mode)).size + " / 5 modes"}</small>
      <div class="trip-actions">${button("book", fromSheet ? "Stamp sheet" : "My tickets", "secondary")}${button("download", icon(Download) + " Save PNG", "primary")}</div>`,
      {
        book: fromSheet ? sheet : collection,
        download() {
          art.toBlob((blob) => {
            if (!blob) return;
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download =
              "helsinki-" + ticket.mode + "-" + ticket.serial + ".png";
            link.click();
            setTimeout(() => URL.revokeObjectURL(link.href), 30000);
          });
        },
      },
      "print-room",
    );
    if (ticket.inspector) art.dataset.inspector = "gull";
    art.setAttribute(
      "aria-label",
      `Souvenir ${ticket.serial}, ${labels[ticket.mode]} ${ticket.line} to ${ticket.to}${ticket.inspector ? ", with the inspector gull" : ""}`,
    );
    $("#ticket-print").append(art);
  }
  return {
    get quiet() {
      return quiet;
    },
    get active() {
      return !root.hidden;
    },
    get water() { return marine?.update; },
    open(ticket, challenge, showSheet, ships) {
      root.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("on-trip");
      if (ships) return harbourWatch();
      if (showSheet) return sheet();
      if (challenge) return lost(0, 0, null, challenge);
      if (ticket) {
        const { selected, vehicles, online, time } = api.state();
        const current = vehicles.find((v) => v.id === selected);
        if (current) issue(souvenir(current, online, time, book.serial + 1));
        else machine();
      } else menu();
    },
    close,
    frame(now) {
      onFrame?.(now);
    },
  };
}
