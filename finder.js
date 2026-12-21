import { stopReference } from "./domain/stop-reference.js";
import { createServiceRows, element } from "./presentation/finder-elements.js";
import { mountStopWatch } from "./presentation/stop-watch.js";
import { central } from "./domain/rail-network.js";
import { walkSearchRadius } from "./domain/street.js";
import { createElement, MapPin, Route, Bell, TrainFront } from "lucide";
import { searchablePlaces, focusPlace } from "./places.js";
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
  wantsStops,
} from "./stop-search.js";

const $ = (q) => document.querySelector(q);
export function createFinder({
  panel,
  navigation,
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
  const { list, input, shuffle, hide } = panel;
  let index, request, watch, map, refreshResults;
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
  async function inspect(dots, mode, line, sameRide) {
    refreshResults = null;
    const requestId = navigation.revision();
    keys.reset();
    refreshSaved = null;
    const pending = element("div", "Finding " + dots[0][2] + "…");
    list.replaceChildren(pending);
    list.scrollTop = 0;
    shuffle.hidden = true;
    input.value = dots[0][2];
    panel.show();
    const current = () => {
      if (!pending.isConnected || !panel.visible) return false;
      if (requestId !== navigation.revision() || !sameRide()) {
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
        panel.refreshResults();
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
      retry.onclick = () => inspect(dots, mode, line, sameRide);
      list.replaceChildren(retry);
    }
  }
  let itinerary;
  function openJourney({ start, destination, current, onInspect, recovery, leaveNow, opener }) {
    return navigation.open(
      () => Promise.all([import("./journey.js"), ensureIndex(), names()]),
      ([{ journey }, stops]) => {
        if (!current()) return;
        if (!stops) throw Error("Stops unavailable");
        journey({
          opener, recovery, leaveNow, start, destination, myLocation, stops, aliases,
          inspectStop(s, saved) {
            onInspect?.();
            itinerary = saved;
            watchStop(s, false, saved.boarding);
          },
          endpoint,
        });
      },
      error => {
        if (!current()) return;
        if (!opener) throw error;
        opener.textContent = "Planner unavailable · Retry";
      },
      opener,
    );
  }
  function planner(stop, previous) {
    const b = element("button", stop ? "Plan from here" : "Plan a journey");
    b.className = "plan-journey";
    function open(opener, destination) {
      return openJourney({
        opener,
        start: destination ? previous : stop || myLocation(),
        destination,
        current: () => opener.isConnected && (stop || panel.visible),
      });
    }
    b.onclick = () => open(b);
    const toHere =
      previous && Math.hypot(previous.x - stop.x, previous.z - stop.z) > 75;
    if (!itinerary && !toHere) return b;
    const group = element("div");
    if (toHere) {
      const to = element("button", "Plan to here");
      to.className = "plan-journey";
      to.title = "From your position before opening this stop";
      to.onclick = () => open(to, stop);
      group.className = "journey-directions";
      group.append(to);
    }
    group.append(b);
    if (!itinerary) return group;
    const back = element("button", "Back to journey · " + itinerary.label);
    back.className = "plan-journey resume-journey";
    back.onclick = () => itinerary.open(back);
    group.prepend(back);
    return group;
  }
  function connections(term, x, z, rows) {
    // Use only poles already loaded in the street scene. Distances are
    // straight-line until the walker requests a route.
    const options = [];
    for (const row of rows) {
      const { x: a, z: b, mode, code, name, lines } = row;
      const distance = Math.round(Math.hypot(a - x, b - z));
      if (distance > walkSearchRadius || !lines) continue;
      const line = term && row.services.find((n) => fold(n) === term);
      if (distance < 10 && !line) continue;
      if (
        term &&
        term !== "nearby" &&
        !fold(name).includes(term) &&
        !fold(code).includes(term) &&
        !line
      )
        continue;
      options.push({ row, line, distance, mode });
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
      const { code, name, lines } = row;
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
    const label = "Stops near map centre";
    const button = element("button");
    const text = document.createTextNode(label);
    button.id = "nearby";
    button.append(createElement(MapPin), text);
    list.append(button);
    button.onclick = async () => {
      text.data = "Finding stops…";
      button.disabled = true;
      let failed = false;
      try {
        await navigation.open(
          ensureIndex,
          (stops) => {
            if (!button.isConnected || !panel.visible) return;
            if (!stops) throw Error("Stops unavailable");
            hide();
            clear();
            map = poleMap({
              index: stops,
              colors,
              goToPlace,
              open: watchStop,
              clear,
              ...state(),
            });
          },
          () => { failed = true; },
          button,
        );
      } finally {
        button.disabled = false;
        text.data = failed ? "Stops unavailable · Retry" : label;
      }
    };
    return button;
  }
  function railButton() {
    const button = element("button", central.label + " · Train departures");
    button.setAttribute("aria-haspopup", "dialog");
    button.className = "rail-shortcut";
    button.prepend(createElement(TrainFront));
    button.onclick = showStationBoard;
    return button;
  }
  const services = createServiceRows({
    state, colors, board, followService, hide,
    stale() {
      panel.refreshResults();
      const notice = element("div", "Service changed · Results refreshed");
      notice.className = "service-change";
      list.prepend(notice);
      input.focus();
    },
  });
  function stopButton(s, term) {
    const button = element("button"),
      code = element("b", s.code);
    button.dataset.stop = stopReference(s);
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
      button.dataset.stop = stopReference(s);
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
  let refreshSaved;
  window.addEventListener("storage", (e) => {
    if (e.key !== null && e.key !== saved.key) return;
    watch?.updateStar();
    if (panel.visible && !fold(input.value)) panel.refreshResults();
  });
  async function savedList(codes) {
    const group = element("div", "Loading saved stops…");
    group.id = "saved-stops";
    list.append(group);
    if (!index) await ensureIndex();
    if (!group.isConnected || !panel.visible) return;
    if (!index) {
      const retry = element("button", "Saved stops unavailable · Retry");
      retry.onclick = () => panel.refreshResults();
      group.replaceChildren(retry);
      return;
    }
    const heading = element("div");
    let offset = 0;
    function page() {
      const rows = [];
      group.replaceChildren(heading);
      for (const code of codes.slice(offset, offset + 4)) {
        const stop = index.find((s) => stopReference(s) === code);
        if (!stop) {
          const remove = element("button", code + " unavailable · Remove");
          remove.onclick = () => {
            saved.set(code, false);
            panel.refreshResults();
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
  function results(query) {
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
          notices.onclick = () => navigation.open(
            () => Promise.all([import("./service-notices.js"), ensureIndex()]),
            ([{ openNotices }, stops]) => {
              if (notices.isConnected && panel.visible)
                openNotices(endpoint, stops, stop => watchStop(stop), notices);
            },
            () => { notices.textContent = "Notices unavailable · Retry"; },
            notices,
          );
          const plan = planner();
          plan.prepend(createElement(Route));
          notices.prepend(createElement(Bell));
          list.append(plan, notices);
        }
        const codes = saved.read();
        if (codes.length) savedList(codes);
      }
      if (query.link === "nearby" && term === "nearby") {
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
          retry.onclick = query.retry;
          stops.replaceChildren(retry);
          return;
        }
        const matches = findStops(index, term, x, z, byName ? aliases : null);
        // Keep links to an original pole stable when a second, qualified
        // pole with the same code is closer to the startup camera.
        const linked =
          query.link && matches.find((s) => fold(stopReference(s)) === term);
        if (linked) return watchStop(linked, true);
        stops.replaceChildren(...stopResults(matches, term));
      };
      if (index && (!byName || aliases)) {
        render();
        if (!panel.visible) return;
      } else {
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
    for (const place of searchablePlaces(w, h, cities)) {
      const { name } = place;
      if (!fold(name).includes(term)) continue;
      const button = document.createElement("button");
      button.className = "place";
      button.textContent = name;
      button.onclick = () => {
        focusPlace(place, goToPlace);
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
      const button = services.create(v, online);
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
          exactLines.append(services.create(v, snapshot.online));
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
    if (!map && !watch) return false;
    const previous = watch;
    watch = undefined;
    map?.card.remove();
    map = undefined;
    previous?.dispose();
    return true;
  }
  function watchStop(s, direct = false, boarding = null) {
    const current = myLocation();
    const beforeStop = watch && Math.hypot(current.x - watch.stop.x, current.z - watch.stop.z) <= 75
      ? watch.beforeStop : direct === true ? null : current;
    clear();
    hide();
    const { x, z } = s;
    const station = s.platform !== undefined;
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
    watch = mountStopWatch({
      stop: s, beforeStop, boarding, viewport: $("#viewport"), index, state,
      colors, translations, saved, input, railButton, planner, endpoint,
      services, watchStop, clear,
    });
  }
  return {
    checkJourney: openJourney,
    recover(record) {
      return openJourney({
        recovery: record,
        current: () => true,
      });
    },
    inspect,
    results,
    resetResults() {
      keys.reset();
      refreshSaved = refreshResults = null;
    },
    // Existing once-per-second refresh while the finder is visible.
    refreshSaved() {
      refreshSaved?.();
      refreshResults?.();
    },
    clear,
    draw(ctx, screen, stopLift) { watch?.draw(ctx, screen, stopLift); },
    get watchingStop() {
      return !!watch;
    },
    get map() {
      return map;
    },
    pick(s) {
      if (map) watchStop(s);
    },
  };
}
