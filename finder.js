import { createElement, MapPin, Route, Bell, TrainFront } from "lucide";
import {stationViews, harborViews, districtViews, streetViews} from "./places.js";
import { endpoint } from "./transit-endpoint.js";
import { used } from "./metrics.js";
import { assetFetch } from "./asset-url.js";
import { routePoles, supplement } from "./route-poles.js";
import { finderKeys } from "./finder-keys.js";
import platformRows from "./platform-stops.json";
import { platforms, serviceLabel } from "./platform-search.js";
import "./finder.css";
import { savedStops } from "./saved-stops.js";
import { poleMap } from "./nearby-poles.js";
import { loadStops } from "./stop-register.js";
import {
  findStops,
  fold,
  sightings,
  siblings,
  wantsStops,
} from "./stop-search.js";

const $ = (q) => document.querySelector(q);
function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}
export function createFinder({
  myLocation,
  cities,
  colors,
  limits,
  project,
  goToPlace,
  state,
  followService,
  board,
  showStationBoard,
  walkingStops,
  walkTo,
}) {
  const list = $("#results"),
    input = $("#finder input"),
    shuffle = $("#shuffle");
  let index, request, watch, timer, card, map, refreshResults;
  const keys = finderKeys(input, list);
  let aliases, translations, languageRequest;
  function names() {
    return (languageRequest ??= import("./swedish-names.js")
      .then(({ default: sv }) => {
        translations = sv;
        aliases = new Map();
        for (const fi in sv) if (fi !== sv[fi]) aliases.set(fi, fold(sv[fi]));
      })
      .catch(() => {
        languageRequest = undefined;
      }));
  }
  function ensureIndex() {
    return (request ??= Promise.all([
      loadStops(),
      import("./route-extras.json"),
    ])
      .then(
        ([rows, { default: extraRows }]) =>
          (index = supplement(
            rows.concat(platforms(platformRows, project, limits)),
            extraRows,
            project,
            limits,
          )),
      )
      .catch(() => {
        request = null;
      }));
  }
  let positions;
  async function inspect(dots, mode, line, intent) {
    refreshResults = null;
    const requestId = intent();
    keys.reset();
    refreshSaved = null;
    const pending = element("div", "Finding " + dots[0][2] + "…");
    list.replaceChildren(pending);
    list.scrollTop = 0;
    shuffle.hidden = true;
    input.value = dots[0][2];
    $("#finder").hidden = false;
    const current = () => {
      if (!pending.isConnected || $("#finder").hidden) return false;
      if (requestId !== intent()) {
        hide();
        return false;
      }
      return true;
    };
    try {
      positions ??= Promise.all([
        ensureIndex(),
        assetFetch("/route-points.json", {
          signal: AbortSignal.timeout(12000),
        }).then((r) => {
          if (!r.ok) throw Error(r.status);
          return r.json();
        }),
      ])
        .then(([rows, points]) => routePoles(points, rows, project))
        .catch((error) => {
          positions = undefined;
          throw error;
        });
      const resolve = await positions;
      if (!current()) return;
      const matches = resolve(dots, mode);
      if (matches.length === 1) return watchStop(matches[0]);
      if (!matches.length) {
        results();
        const note = element("div", "No exact platform · Search results");
        note.className = "service-change";
        list.prepend(note);
      } else {
        const note = element("div", line + " · Choose a stop to watch");
        note.className = "service-change";
        list.replaceChildren(note, ...stopResults(matches, fold(input.value)));
      }
      if (!matchMedia("(pointer:coarse)").matches) input.focus();
    } catch (error) {
      if (!current()) return;
      const retry = element("button", "Stops unavailable · Retry");
      retry.onclick = () => inspect(dots, mode, line, intent);
      list.replaceChildren(retry);
    }
  }
  let stopBoard;
  let itinerary;
  async function openJourney({ start, destination, current, onInspect, recovery, leaveNow }) {
    const [{ journey }, stops] = await Promise.all([
      import("./journey.js"),
      ensureIndex(),
      names(),
    ]);
    if (!current()) return;
    if (!stops) throw Error();
    journey({
      recovery,
      leaveNow,
      start,
      destination,
      myLocation,
      stops,
      aliases,
      inspectStop(s, saved) {
        onInspect?.();
        itinerary = saved;
        watchStop(s, false, saved.boarding);
      },
      endpoint,
    });
  }
  function planner(stop, recovery, previous) {
    const b = element("button", stop ? "Plan from here" : "Plan a journey");
    b.className = "plan-journey";
    async function open(destination) {
      b.disabled = true;
      const start = destination ? previous : stop || myLocation();
      try {
        await openJourney({
          start,
          destination,
          recovery,
          current: () => recovery || (b.isConnected && (stop || !$("#finder").hidden)),
        });
      } catch {
        b.textContent = "Planner unavailable · Retry";
      } finally {
        b.disabled = false;
      }
    }
    b.onclick = () => open();
    const toHere =
      previous && Math.hypot(previous.x - stop.x, previous.z - stop.z) > 75;
    if (!itinerary && !toHere) return b;
    const group = element("div");
    if (toHere) {
      const to = element("button", "Plan to here");
      to.className = "plan-journey";
      to.title = "From your position before opening this stop";
      to.onclick = () => open(stop);
      group.className = "journey-directions";
      group.append(to);
    }
    group.append(b);
    if (!itinerary) return group;
    const back = element("button", "Back to journey · " + itinerary.label);
    back.className = "plan-journey resume-journey";
    back.onclick = () => itinerary.open();
    group.prepend(back);
    return group;
  }
  function connections(term, x, z, rows) {
    // Use only poles already loaded in the street scene. Distances are
    // straight-line until the walker requests a route.
    const options = [];
    for (const row of rows) {
      const [a, b, , flags, code, name, lines] = row;
      const distance = Math.round(Math.hypot(a - x, b - z));
      if (distance > 350 || !lines) continue;
      const line = term && lines.split(" ").find((n) => fold(n) === term);
      if (distance < 10 && !line) continue;
      if (
        term &&
        term !== "nearby" &&
        !fold(name).includes(term) &&
        !fold(code).includes(term) &&
        !line
      )
        continue;
      options.push({ row, line, distance, mode: flags & 1 ? "tram" : "bus" });
    }
    if (!options.length) return;
    options.sort((a, b) => a.distance - b.distance);
    const group = element("div");
    group.className = "walk-connections";
    const exact = options.find((o) => o.line)?.line;
    group.append(
      element(
        "small",
        exact
          ? "Catch " + exact + " · straight-line distance"
          : "Walk to a stop · straight-line distance",
      ),
    );
    // A short line number can also occur in many unrelated stop codes.
    const matches = exact ? options.filter(o => o.line) : options;
    for (const { row, line, distance, mode } of matches.slice(0, 3)) {
      const [, , , , code, name, lines] = row;
      const button = element("button");
      button.dataset.walk = code;
      const label = element("span", name);
      const routes = element(
        "small",
        code + " · " + serviceLabel({ mode, lines: line || lines }),
      );
      button.setAttribute(
        "aria-label",
        (line ? "Catch " + line + " at " : "Walk to ") +
          name +
          " · " +
          routes.textContent +
          " · " +
          distance +
          " metres straight-line",
      );
      routes.style.color = colors[mode];
      label.append(routes);
      button.append(
        label,
        element("b", distance < 10 ? "Wait here" : distance + " m →"),
      );
      button.onclick = () => {
        hide();
        input.value = "";
        walkTo(row, line);
      };
      group.append(button);
    }
    list.append(group);
    return group;
  }
  function nearby() {
    const button = element("button", "Stops near map centre");
    button.id = "nearby";
    button.prepend(createElement(MapPin));
    list.append(button);
    button.onclick = async () => {
      button.textContent = "Finding stops…";
      button.disabled = true;
      await ensureIndex();
      if (!button.isConnected || $("#finder").hidden) return;
      if (!index) {
        button.disabled = false;
        button.textContent = "Stops unavailable · Retry";
        return;
      }
      hide();
      map = poleMap({
        index,
        colors,
        goToPlace,
        open: watchStop,
        clear,
        ...state(),
      });
    };
    return button;
  }
  function railButton() {
    const button = element("button", "Helsinki Central · Train departures");
    button.setAttribute("aria-haspopup", "dialog");
    button.className = "rail-shortcut";
    button.prepend(createElement(TrainFront));
    button.onclick = showStationBoard;
    return button;
  }
  function hide() {
    // A clicked result can still receive the first ride shortcut while
    // the browser is applying the hidden style to the search panel.
    if ($("#finder").contains(document.activeElement)) document.activeElement.blur();
    $("#finder").hidden = true;
  }
  function follow(v) {
    hide();
    followService(v);
  }
  function serviceRow(v, online, stop, refresh, watched, destination) {
    const row = element("div");
    row.className = "service-row";
    const { id, mode, line, to } = v;
    const label = element("span", to || mode);
    const followButton = element("button"),
      number = element("b", line);
    followButton.dataset.mode = mode;
    followButton.dataset.vehicle = id;
    number.style.color = colors[mode];
    followButton.append(number, label);
    const description =
      mode + " " + line + " to " + (to || mode) + " · Vehicle " + id;
    if (stop) {
      followButton.append(element("em"));
      followButton.title = "Follow " + line + " " + (to || mode);
    } else {
      followButton.setAttribute("aria-label", "Follow " + description);
      label.append(
        element("small", mode[0].toUpperCase() + mode.slice(1) + " · " + id),
      );
    }
    function open(ride) {
      const snapshot = state();
      const latest = stop
        ? sightings(stop, snapshot, watched, destination).find(
            (r) => r.v.id === id,
          )?.v
        : snapshot.vehicles.find((a) => a.id === id);
      if (
        !latest ||
        online !== snapshot.online ||
        latest.mode !== mode ||
        latest.line !== line ||
        latest.to !== to
      ) {
        if (stop) return refresh();
        results();
        const notice = element("div", "Service changed · Results refreshed");
        notice.className = "service-change";
        list.prepend(notice);
        input.focus();
        return;
      }
      if (ride) {
        hide();
        board(latest);
      } else follow(latest);
    }
    followButton.onclick = () => open(false);
    row.append(followButton);
    if (mode !== "metro") {
      const ride = element("button", "Ride");
      ride.className = "ride-direct";
      ride.setAttribute("aria-label", "Ride " + description);
      ride.title = stop ? "Passenger seat" : "Passenger seat · Shift + Enter";
      ride.onclick = () => open(true);
      row.append(ride);
    }
    return row;
  }
  function stopButton(s, term) {
    const button = element("button"),
      code = element("b", s.code);
    button.dataset.stop = s.ref ?? s.code;
    code.style.color = colors[s.mode];
    const sv =
      term &&
      aliases?.get(s.name)?.includes(term) &&
      !s.key.includes(term) &&
      translations[s.name];
    const label = element("span", sv || s.name);
    if (sv) label.lang = "sv";
    label.append(
      element("small", (sv ? s.name + " · " : "") + serviceLabel(s)),
    );
    button.append(code, label);
    button.onclick = () => watchStop(s);
    return button;
  }
  function stopResults(matches, term) {
    const train = matches.find(
      (s) =>
        s.mode === "train" && (s.key === term || aliases?.get(s.name) === term),
    );
    const tracks =
      train &&
      matches.filter((s) => s.mode === "train" && s.name === train.name);
    if (!tracks || tracks.length < 2)
      return matches.map((s) => stopButton(s, term));
    tracks.sort(
      (a, b) => (parseInt(a.platform) || 99) - (parseInt(b.platform) || 99),
    );
    const board = element("div");
    board.className = "platform-board";
    const sv = translations?.[train.name];
    const title = train.key === term || !sv ? train.name : sv;
    const second = title === sv ? train.name : sv;
    const head = element("strong", title);
    if (second && second !== title)
      head.append(element("span", " · " + second));
    const missing = tracks.some((s) => !s.platform);
    board.append(
      head,
      element(
        "div",
        missing
          ? "Train tracks and stop codes"
          : "Train tracks · Select to watch",
      ),
    );
    for (const s of tracks) {
      const button = element("button");
      button.dataset.stop = s.ref;
      if (!s.platform) button.className = "by-code";
      button.title = serviceLabel(s) + " · " + s.code;
      button.setAttribute("aria-label", button.title);
      button.append(
        element("b", s.platform || s.code),
        element("span", s.lines),
      );
      button.onclick = () => watchStop(s);
      board.append(button);
    }
    return matches.flatMap((s) =>
      s === train ? [board] : tracks.includes(s) ? [] : [stopButton(s, term)],
    );
  }
  const saved = savedStops();
  let refreshSaved, updateStar;
  window.addEventListener("storage", (e) => {
    if (e.key !== null && e.key !== saved.key) return;
    if (watch) updateStar();
    if (!$("#finder").hidden && !fold(input.value)) results();
  });
  async function savedList(codes) {
    const group = element("div", "Loading saved stops…");
    group.id = "saved-stops";
    list.append(group);
    if (!index) await ensureIndex();
    if (!group.isConnected || $("#finder").hidden) return;
    if (!index) {
      const retry = element("button", "Saved stops unavailable · Retry");
      retry.onclick = () => results();
      group.replaceChildren(retry);
      return;
    }
    const heading = element("div");
    let offset = 0;
    function page() {
      const rows = [];
      group.replaceChildren(heading);
      for (const code of codes.slice(offset, offset + 4)) {
        const stop = index.find((s) => (s.ref ?? s.code) === code);
        if (!stop) {
          const remove = element("button", code + " unavailable · Remove");
          remove.onclick = () => {
            saved.set(code, false);
            results();
          };
          group.append(remove);
          continue;
        }
        const button = stopButton(stop);
        const label = button.querySelector("small");
        rows.push({ stop, label, lines: label.textContent });
        group.append(button);
      }
      if (codes.length > 4) {
        const next = element(
          "button",
          offset + 4 < codes.length
            ? "More saved stops →"
            : "Back to first stops",
        );
        next.onclick = () => {
          offset = offset + 4 < codes.length ? offset + 4 : 0;
          page();
          group.querySelector("button").focus();
        };
        group.append(next);
      }
      refreshSaved = () => {
        const snapshot = state();
        const title =
          "★ Saved stops · " +
          (snapshot.online ? "Live" : "Replay") +
          (saved.temporary ? " · This tab only" : "");
        if (heading.textContent !== title) heading.textContent = title;
        for (const { stop, label, lines } of rows) {
          const match = snapshot.online && sightings(stop, snapshot)[0];
          const text = match?.next
            ? "Next stop · " +
              match.d +
              " m · " +
              match.v.line +
              " → " +
              (match.v.to || stop.name)
            : lines;
          if (label.textContent !== text) {
            label.textContent = text;
            label.toggleAttribute("data-next", !!match?.next);
          }
        }
      };
      refreshSaved();
    }
    page();
  }
  function results(autoOpen) {
    const term = fold(input.value);
    const { vehicles, x, z, online, w, h } = state();
    keys.reset();
    refreshSaved = null;
    list.replaceChildren();
    list.scrollTop = 0;
    shuffle.hidden = !!term;
    let rows = walkingStops();
    let onFoot = connections(term, x, z, rows);
    if (!term || term === "nearby") {
      $("#shuffle small").textContent = "Board a moving service";
      const button = nearby();
      if (!term) {
        if (endpoint) {
          const notices = element("button", "HSL service notices");
          notices.className = "service-bulletins";
          notices.setAttribute("aria-haspopup", "dialog");
          notices.onclick = async () => {
            notices.disabled = true;
            try {
              const [{ openNotices }, stops] = await Promise.all([
                import("./service-notices.js"),
                ensureIndex(),
              ]);
              if (notices.isConnected && !$("#finder").hidden)
                openNotices(endpoint, stops, (stop) => watchStop(stop));
            } catch {
              notices.textContent = "Notices unavailable · Retry";
            } finally {
              notices.disabled = false;
            }
          };
          const plan = planner();
          plan.prepend(createElement(Route));
          notices.prepend(createElement(Bell));
          list.append(plan, notices);
        }
        const codes = saved.read();
        if (codes.length) savedList(codes);
      }
      if (autoOpen === "nearby" && term === "nearby") {
        input.value = "";
        button.click();
      }
    }
    if (!term || /^(hki|helsinki( central)?|helsingfors|rautatientori|paarautatieasema|rautatieasema|central|train(s| departures)?|departures?|lahtevat|avgaende|juna(t)?|tag|raide|platform)$/.test(term))
      list.append(railButton());
    const exactLines = document.createDocumentFragment();
    const stops = element("div");

    if (term !== "nearby" && wantsStops(term)) {
      list.append(stops);
      const byName = !/^\p{L}{0,2}\d/iu.test(term);
      const render = () => {
        if (!stops.isConnected) return;
        if (!index) {
          const retry = element("button", "Stops unavailable · Retry");
          retry.onclick = () => results(autoOpen);
          stops.replaceChildren(retry);
          return;
        }
        const matches = findStops(index, term, x, z, byName ? aliases : null);
        // Keep links to an original pole stable when a second, qualified
        // pole with the same code is closer to the startup camera.
        const linked =
          autoOpen && matches.find((s) => fold(s.ref ?? s.code) === term);
        if (
          autoOpen &&
          !$("#finder").hidden &&
          input.value === autoOpen &&
          linked
        )
          watchStop(linked, true);
        stops.replaceChildren(...stopResults(matches, term));
      };
      if (index && (!byName || aliases)) render();
      else {
        stops.textContent = "Finding stops…";
        keys.wait(
          Promise.all([ensureIndex(), byName && names()]).then(() => {
            render();
            if (stops.isConnected && !list.querySelector("button"))
              list.textContent = "No matches";
          }),
        );
      }
    }
    for (const [name, a, b, d = 1200, angle, elevation, aim = 0] of [
      ["Central Station", 153, 337, 203, 0.43],
      ["Helsinki Cathedral", 731, 402, 245, 0.14],
      ["Market Square", 783, 760, 435, 1.96],
      ["South Harbour", 925, 858, 340, 0.42, 0.235],
      ...stationViews(w, h),
      ["Station platforms", 105, 118, 120, 3.48, 0.29],
      ["Olympic Stadium", -683, -1450, 435, 0.6, 0.48],
      ["Hietalahti Market Hall", -522, 1264, 195, 2.45, 0.41],
      ["Kaapelitehdas", -1996, 1438, 320, -1.5, 0.4],
      ["Esplanadi", 460, 740, 368, 1.48],
      ...harborViews().map(([, ...place]) => place),
      ...districtViews.map(([, ...place]) => place),
      ...streetViews.map(([, ...place]) => place),
      ...cities,
    ]) {
      if (!fold(name).includes(term)) continue;
      const button = document.createElement("button");
      button.className = "place";
      button.textContent = name;
      button.onclick = () => {
        goToPlace(a, b, d, angle, elevation, aim);
        hide();
      };
      list.append(button);
    }
    for (const v of vehicles
      .filter((v) => fold(v.mode + " " + v.line + " " + v.to).includes(term))
      .sort(
        (a, b) =>
          Number(String(b.line).toLowerCase() === term) -
            Number(String(a.line).toLowerCase() === term) ||
          a.line.localeCompare(b.line, "fi", { numeric: true }),
      )
      .slice(0, 60)) {
      const button = serviceRow(v, online);
      if (term && String(v.line).toLowerCase() === term)
        exactLines.append(button);
      else list.append(button);
    }
    // Keep Enter and Shift+Enter on the first exact vehicle. A busy line
    // can otherwise push its walking choices dozens of rows below the fold.
    // The Walk module and streamed signs can arrive in either order after
    // typing. Keep the vehicle buttons, keyboard selection and input intact.
    let firstVehicle;
    function insertExact() {
      firstVehicle = exactLines.firstChild;
      if (firstVehicle && onFoot?.isConnected) {
        onFoot.before(firstVehicle);
        onFoot.after(exactLines);
      } else list.prepend(exactLines);
    }
    insertExact();
    refreshResults = () => {
      if (fold(input.value) !== term) return;
      // The first HFP batch rarely contains the entire fleet. A partial
      // result like 619 must not hide a later exact match for 19. Insert
      // it without replacing the button selected with the arrow keys.
      if (!firstVehicle && term) {
        const snapshot = state();
        for (const v of snapshot.vehicles) {
          if (String(v.line).toLowerCase() !== term) continue;
          exactLines.append(serviceRow(v, snapshot.online));
          if (exactLines.childElementCount === 60) break;
        }
        if (exactLines.firstChild) {
          const top = list.scrollTop;
          const height = top ? list.scrollHeight : 0;
          if (list.firstChild?.nodeType === Node.TEXT_NODE) list.firstChild.remove();
          insertExact();
          if (top) list.scrollTop = top + list.scrollHeight - height;
          else list.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"});
        }
      }
      const current = walkingStops();
      if (!current.length || current === rows) return;
      rows = current;
      const point = state();
      const next = connections(term, point.x, point.z, rows);
      if (onFoot?.isConnected) onFoot.remove();
      onFoot = next;
      if (!next) return;
      if (list.firstChild?.nodeType === Node.TEXT_NODE)
        list.firstChild.remove();
      if (firstVehicle?.isConnected) firstVehicle.after(next);
      else list.prepend(next);
    };
    if (
      !list.children.length ||
      (!stops.textContent && !list.querySelector("button"))
    )
      list.textContent = "No matches";
  }
  function clear() {
    if (map) {
      map.card.remove();
      map = null;
    }
    if (!watch) return;
    clearInterval(timer);
    stopBoard?.();
    stopBoard = null;
    card.remove();
    watch = card = updateStar = null;
  }
  let beforeStop;
  function watchStop(s, direct = false, boarding = null) {
    const current = myLocation();
    if (!watch || Math.hypot(current.x - watch.x, current.z - watch.z) > 75)
      beforeStop = direct === true ? null : current;
    hide();
    const { x, z, code, name, mode, lines } = s;
    const station = s.platform !== undefined;
    const ref = s.ref ?? code;
    const edge =
      Math.min(x - limits[0], limits[1] - x, z - limits[2], limits[3] - z) <
      100;
    goToPlace(
      x,
      z,
      edge ? 550 : station ? 235 : 42,
      station ? 0 : -s.angle - Math.PI / 2,
      edge ? 1.18 : station ? 0.95 : 0.49,
      2,
    );
    used("watch");
    watch = s;
    card = element("section");
    card.id = "stop-watch";
    card.className = "glass";
    card.setAttribute("aria-label", "Stop watch");
    const close = element("button", "×"),
      title = element("button"),
      heading = element("strong", name);
    close.className = "dismiss";
    close.setAttribute("aria-label", "Close stop watch");
    close.onclick = clear;
    title.title = "Recenter on " + code;
    title.className = "pole";
    title.append(
      element("b", mode.toUpperCase() + " · " + code),
      heading,
      element(
        "span",
        (s.platform ? "Track " + s.platform + " · " : "") + lines,
      ),
    );
    const sv = translations?.[name];
    if (sv && sv !== name) {
      const other = element("small", sv);
      other.lang = "sv";
      heading.after(other);
    }
    title.onclick = () => watchStop(s, false, boarding);
    card.style.setProperty("--stop-color", colors[mode]);
    const note = element("div"),
      rows = element("div");
    rows.className = "sightings";
    const link = element("a", "Stop link ↗");
    link.href = "?stop=" + encodeURIComponent(ref);
    link.title = "Open a shareable view of " + name + " " + code;
    link.target = "_blank";
    link.rel = "noopener";
    const star = element("button");
    star.className = "save-stop";
    updateStar = () => {
      const selected = saved.read().includes(ref);
      star.setAttribute("aria-pressed", String(selected));
      star.title = selected
        ? "Remove " + code + " from saved stops"
        : "Save " + code;
      star.setAttribute("aria-label", star.title);
      star.textContent = selected ? "★" : "☆";
    };
    star.onclick = () => {
      saved.set(ref, star.getAttribute("aria-pressed") !== "true");
      input.value = "";
      updateStar();
    };
    updateStar();
    const tools = element("div");
    tools.className = "pole-tools";
    tools.append(title.firstChild, link, star, close);
    card.append(tools, title);
    if (mode === "train" && name === "Helsinki") card.append(railButton());
    let watched = "",
      destination = "",
      both = false,
      plan;
    const clearLine = element("button");
    clearLine.className = "clear-line";
    clearLine.hidden = true;
    const direction = element("button");
    direction.hidden = true;
    direction.className = "watch-direction";
    direction.onclick = () => {
      both = !both;
      refresh();
    };
    function selectLine(line, to) {
      if (!line) boarding = null;
      watched = line;
      destination = to;
      both = false;
      direction.hidden = !to;
      clearLine.hidden = !line;
      clearLine.textContent = line
        ? "Watching " + line + " · Show all lines ×"
        : "";
      if (line) rows.after(plan);
      else controls.after(plan);
      refresh();
    }
    const controls = element("div");
    controls.className = "watch-controls";
    controls.append(clearLine, direction);
    if (endpoint) {
      const board = element("div");
      board.className = "next-departures";
      plan = planner(s, null, beforeStop);
      card.append(board, controls, plan);
      if (s.id)
        import("./departures.js")
          .then(({ watchBoard }) => {
            if (board.isConnected)
              stopBoard = watchBoard(s, board, {
                boarding,
                change: selectLine,
                clear: clearLine,
              });
          })
          .catch(() => {});
    }
    card.append(note, rows);
    const others = siblings(s, index);
    if (others.length) {
      const poles = element("div");
      poles.className = "other-poles";
      poles.append(element("span", station ? "Other stops" : "Other poles"));
      const strip = element("div");
      for (const pole of others) {
        const button = element(
          "button",
          pole.platform ? "Track " + pole.platform : pole.code,
        );
        button.title = serviceLabel(pole);
        button.setAttribute("aria-label", pole.code + " · " + button.title);
        button.style.color = colors[pole.mode];
        button.onclick = () => watchStop(pole);
        strip.append(button);
      }
      poles.append(strip);
      card.append(poles);
    }
    $("#viewport").append(card);
    function refresh() {
      const snapshot = state();
      const target = both ? "" : destination;
      if (destination) {
        const label = both ? "Match destination" : "Both ways";
        if (direction.textContent !== label) direction.textContent = label;
      }
      const matches = sightings(s, snapshot, watched, target);
      const text =
        (snapshot.online ? "Live" : "Replay") +
        (watched ? " · Line " + watched : "") +
        " · 1 km · " +
        (target ? "To " + target : "Both directions");
      if (note.textContent !== text) {
        note.textContent = text;
        rows.replaceChildren();
      }
      if (!matches.length) {
        if (!rows.querySelector("small"))
          rows.replaceChildren(
            element(
              "small",
              target
                ? "No matching destination nearby. Try Both ways."
                : "No recent sightings",
            ),
          );
        return;
      }
      rows.querySelector("small")?.remove();
      for (const [i, { v, d, next: inbound }] of matches.entries()) {
        let button = rows.children[i]?.firstElementChild;
        if (
          !button ||
          button.dataset.vehicle !== String(v.id) ||
          button.firstChild.textContent !== String(v.line) ||
          button.children[1].textContent !== (v.to || v.mode)
        ) {
          const row = serviceRow(
            v,
            snapshot.online,
            s,
            refresh,
            watched,
            target,
          );
          if (button) button.parentElement.replaceWith(row);
          else rows.append(row);
          button = row.firstElementChild;
        }
        if (button.hasAttribute("data-next") !== inbound) {
          button.toggleAttribute("data-next", inbound);
          button.title =
            "Follow " +
            v.line +
            " " +
            v.to +
            (inbound ? " · Reports " + code + " as next stop" : "");
        }
        const distance = (inbound ? "Next stop · " : "") + d + " m";
        if (button.lastChild.textContent !== distance)
          button.lastChild.textContent = distance;
      }
      while (rows.children.length > matches.length) rows.lastChild.remove();
    }
    refresh();
    timer = setInterval(refresh, 1000);
  }
  const pos = {};
  function draw(ctx, screen, stopLift) {
    if (!watch) return;
    const { x, z, code, mode } = watch;
    screen(x, z, 3 + stopLift(x, z), pos);
    if (!pos.visible) return;
    ctx.save();
    ctx.translate(Math.round(pos.x), Math.round(pos.y));
    ctx.fillStyle = colors[mode];
    ctx.fillRect(-1, -23, 2, 23);
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, 2 * Math.PI);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(-31, -41, 62, 23, 7);
    ctx.fillStyle = "#0a1424";
    ctx.fill();
    ctx.strokeStyle = colors[mode];
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "white";
    ctx.font = "bold 12px Arial";
    ctx.fillText(code, 0, -29);
    ctx.restore();
  }
  return {
    checkJourney: openJourney,
    async recover(token) {
      const { recoverApp } = await import("./api-client.js");
      const record = recoverApp(token);
      if (endpoint && record?.feature === "journey")
        planner(record.data[0], record).click();
    },
    inspect,
    results,
    // Existing once-per-second refresh while the finder is visible.
    refreshSaved() {
      refreshSaved?.();
      refreshResults?.();
    },
    clear,
    draw,
    get map() {
      return map;
    },
    pick(s) {
      if (map) watchStop(s);
    },
  };
}
