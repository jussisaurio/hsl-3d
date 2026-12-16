import "./finder.css";
import { savedStops } from "./saved-stops.js";
import { poleMap } from "./nearby-poles.js";
import files from "./asset-index.js";
import { assetFetch } from "./asset-url.js";
import {
  findStops,
  fold,
  sightings,
  stopIndex,
  searchRows,
  siblings,
  wantsStops,
} from "./stop-search.js";

const $ = (q) => document.querySelector(q);
function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}
async function loadStops() {
  const response = await assetFetch("/stops.json", {
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw Error(response.status);
  const rows = await response.json();
  if (files) return stopIndex(rows);
  const ids = await assetFetch("/stop-ids.json");
  if (!ids.ok) throw Error(ids.status);
  return stopIndex(searchRows(rows, await ids.json()));
}

export function createFinder({
  stationViews,
  harborViews,
  districtViews,
  streetViews,
  cities,
  colors,
  limits,
  goToPlace,
  state,
  followService,
}) {
  const list = $("#results"),
    input = $("#finder input"),
    shuffle = $("#shuffle");
  let index, request, watch, timer, card, map;
  function ensureIndex() {
    return (request ??= loadStops()
      .then((rows) => (index = rows))
      .catch(() => {
        request = null;
      }));
  }
  function nearby() {
    const button = element("button", "Stops near map centre");
    button.id = "nearby";
    button.append(element("span", "↗"));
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
  function hide() {
    input.blur();
    $("#finder").hidden = true;
  }
  function follow(v) {
    hide();
    followService(v);
  }
  function serviceButton(v) {
    const button = element("button"),
      line = element("b", v.line);
    line.style.color = colors[v.mode];
    button.dataset.mode = v.mode;
    button.append(line, element("span", v.to || v.mode));
    button.onclick = () => follow(v);
    return button;
  }
  function stopButton(s) {
    const button = element("button"),
      code = element("b", s.code);
    button.dataset.stop = s.code;
    code.style.color = colors[s.mode];
    const label = element("span", s.name);
    label.append(
      element(
        "small",
        s.mode === "tram" ? "Tram · " + s.lines : "Bus · " + s.lines,
      ),
    );
    button.append(code, label);
    button.onclick = () => watchStop(s);
    return button;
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
        const stop = index.find((s) => s.code === code);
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
    const { vehicles, x, z } = state();
    refreshSaved = null;
    list.replaceChildren();
    list.scrollTop = 0;
    shuffle.hidden = !!term;
    if (!term || term === "nearby") {
      $("#shuffle small").textContent = "Board a moving service";
      const button = nearby();
      if (!term) {
        const codes = saved.read();
        if (codes.length) savedList(codes);
      }
      if (autoOpen === "nearby" && term === "nearby") {
        input.value = "";
        button.click();
      }
    }
    const exactLines = document.createDocumentFragment();
    const stops = element("div");
    if (term !== "nearby" && wantsStops(term)) {
      list.append(stops);
      if (index) stops.append(...findStops(index, term, x, z).map(stopButton));
      else {
        stops.textContent = "Finding stops…";
        ensureIndex().then(() => {
          if (!stops.isConnected) return;
          if (!index) {
            const retry = element("button", "Stops unavailable · Retry");
            retry.onclick = () => results(autoOpen);
            stops.replaceChildren(retry);
            return;
          }
          const matches = findStops(index, term, x, z);
          if (
            autoOpen &&
            !$("#finder").hidden &&
            input.value === autoOpen &&
            matches[0]?.pole === term
          ) {
            watchStop(matches[0]);
          }
          stops.replaceChildren(...matches.map(stopButton));
          if (!list.querySelector("button")) list.textContent = "No matches";
        });
      }
    }
    for (const [name, a, b, d = 1200, angle, elevation, aim = 0] of [
      ["Central Station", 153, 337, 203, 0.43],
      ["Helsinki Cathedral", 731, 402, 245, 0.14],
      ["Market Square", 783, 760, 435, 1.96],
      ["South Harbour", 925, 858, 340, 0.42, 0.235],
      ...stationViews(),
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
      const button = serviceButton(v);
      if (term && String(v.line).toLowerCase() === term)
        exactLines.append(button);
      else list.append(button);
    }
    list.prepend(exactLines);
    if (
      !list.children.length ||
      (!stops.textContent && !list.querySelector("button"))
    )
      list.textContent = "No matches";
  }
  input.onkeydown = (e) => {
    if (e.key !== "Enter" || e.isComposing || e.repeat) return;
    const value = input.value;
    const chooseFirst = () => {
      if (
        value === input.value &&
        document.activeElement === input &&
        !$("#finder").hidden
      )
        list.querySelector("button")?.click();
    };
    if (!index && request && wantsStops(fold(value))) request.then(chooseFirst);
    else chooseFirst();
  };
  function clear() {
    if (map) {
      map.card.remove();
      map = null;
    }
    if (!watch) return;
    clearInterval(timer);
    card.remove();
    watch = card = updateStar = null;
  }
  function watchStop(s) {
    hide();
    const { x, z, code, name, mode, lines } = s;
    const edge =
      Math.min(x - limits[0], limits[1] - x, z - limits[2], limits[3] - z) <
      100;
    goToPlace(
      x,
      z,
      edge ? 550 : 42,
      -s.angle - Math.PI / 2,
      edge ? 1.18 : 0.49,
      2,
    );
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
      element("b", (mode === "tram" ? "TRAM" : "BUS") + " · " + code),
      heading,
      element("span", lines),
    );
    title.onclick = () => watchStop(s);
    card.style.setProperty("--stop-color", colors[mode]);
    const note = element("div"),
      rows = element("div");
    rows.className = "sightings";
    const link = element("a", "Stop link ↗");
    link.href = "?stop=" + encodeURIComponent(code);
    link.title = "Open a shareable view of " + name + " " + code;
    link.target = "_blank";
    link.rel = "noopener";
    const star = element("button");
    star.className = "save-stop";
    updateStar = () => {
      const selected = saved.read().includes(code);
      star.setAttribute("aria-pressed", String(selected));
      star.title = selected
        ? "Remove " + code + " from saved stops"
        : "Save " + code;
      star.setAttribute("aria-label", star.title);
      star.textContent = selected ? "★" : "☆";
    };
    star.onclick = () => {
      saved.set(code, star.getAttribute("aria-pressed") !== "true");
      input.value = "";
      updateStar();
    };
    updateStar();
    const tools = element("div");
    tools.className = "pole-tools";
    tools.append(title.firstChild, link, star, close);
    card.append(tools, title, note, rows);
    const others = siblings(s, index);
    if (others.length) {
      const poles = element("div");
      poles.className = "other-poles";
      poles.append(element("span", "Other poles"));
      const strip = element("div");
      for (const pole of others) {
        const button = element("button", pole.code);
        button.title = pole.mode + " · " + pole.lines;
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
      const matches = sightings(s, snapshot);
      const text =
        (snapshot.online ? "Live" : "Replay") +
        " · Within 1 km · Both directions";
      if (note.textContent !== text) note.textContent = text;
      if (!matches.length) {
        if (!rows.querySelector("small"))
          rows.replaceChildren(element("small", "No recent sightings"));
        return;
      }
      rows.querySelector("small")?.remove();
      for (const [i, { v, d, next: inbound }] of matches.entries()) {
        let button = rows.children[i];
        if (
          !button ||
          button.dataset.vehicle !== String(v.id) ||
          button.firstChild.textContent !== String(v.line) ||
          button.children[1].textContent !== (v.to || v.mode)
        ) {
          const next = serviceButton(v);
          next.dataset.vehicle = v.id;
          next.title = "Follow " + v.line + " " + v.to;
          next.append(element("em"));
          next.onclick = () => {
            const current = sightings(s, state()).find(
              (row) => row.v.id === v.id,
            );
            if (current) follow(current.v);
            else refresh();
          };
          if (button) button.replaceWith(next);
          else rows.append(next);
          button = next;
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
    results,
    refreshSaved() {
      refreshSaved?.();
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
