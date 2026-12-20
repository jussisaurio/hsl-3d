import { archiveMap, regionalMap } from "../domain/map-frame.js";
import { point } from "./time-machine-core.mjs";
import { pinMap } from "../pin-map.js";

// The same projected metres and backdrop extent as City pulse. Use a
// wider square than Lost in Helsinki so Myllypuro is inside the map.
export const extent = archiveMap.width;
export function pin(record) {
  const { x, z } = point(record);
  return { u: archiveMap.u(x), v: archiveMap.v(z) };
}
export function archiveRound(items, current, random = Math.random) {
  const key = (r) => r.lat + "," + r.lon;
  const groups = new Map();
  items.forEach((r, i) => {
    if (
      key(items[current]) === key(r) ||
      ["square", "toolo", "kallio"].includes(r.name)
    )
      return;
    if (!groups.has(key(r))) groups.set(key(r), []);
    groups.get(key(r)).push(i);
  });
  const pool = [...groups.values()],
    questions = [];
  const take = (a) => a.splice(Math.floor(random() * a.length), 1)[0];
  while (pool.length && questions.length < 5) questions.push(take(take(pool)));
  return questions;
}
export function result(record, guess, year) {
  const target = pin(record);
  const metres = Math.round(
    extent * Math.hypot(target.u - guess.u, target.v - guess.v),
  );
  const years = Math.abs(record.year - year);
  const where = Math.round(600 * Math.exp(-Math.max(0, metres - 300) / 1500));
  const when = Math.max(0, 400 - 20 * years);
  return { target, metres, years, where, when, points: where + when };
}
export function report(total) {
  return total >= 4500
    ? "Please return the negative to the museum."
    : total >= 3000
      ? "The tram inspector accepts your version of events."
      : total >= 1500
        ? "Your ticket is valid in a neighbouring decade."
        : "Helsinki has moved since your last visit.";
}
export function challengeMap(root, url) {
  // Replace the button on each question so captured pointers and Safari
  // gesture handlers cannot carry over from the previous answer.
  const places = [
    ["Pasila", -370, -2624],
    ["Keskusta", 254, 855],
    ["Kallio", 746, -1076],
    ["Töölö", -817, -527],
    ["Herttoniemi", 4999, -2266],
    ["Käpylä", 853, -4729],

    ["Suomenlinna", 2570, 3327],
    ["Meilahti", -2146, -1897],
    ["Myllypuro", 7179, -5203],
  ];
  const holder = root.querySelector(".chrono-map");
  holder.innerHTML = `
    <button id="pin-map" aria-label="Helsinki, north up. Tap or use arrows to place your guess. Plus and minus zoom.">
      <span class="pin-world">${places.map(([name, x, z]) => `<span style="left:${((x - west) * 100) / extent}%;top:${((z - north) * 100) / extent}%">${name}</span>`).join("")}</span>
      <span class="north">↑ N</span>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <line stroke="#fff" stroke-dasharray="1 1" stroke-width=".6"/>
        <circle id="guess-pin" r="0" fill="#ffda7c" stroke="#081625" stroke-width=".65"/>
        <circle id="answer-pin" r="0" fill="#77e9ed" stroke="#081625" stroke-width=".65"/>
      </svg>
    </button>
    <div id="pin-zoom"><small></small><button aria-label="Zoom out">−</button><button aria-label="Reset map zoom">1×</button><button aria-label="Zoom in">+</button></div>
    <div id="map-hint">Tap to pin · Drag to pan · Pinch to zoom</div>`;
  const tile = holder.querySelector("#pin-map"),
    world = tile.querySelector(".pin-world");
  world.style.backgroundImage = 'url("' + url + '")';
  world.style.backgroundSize =
    (regionalMap.width * 100) / extent + "% " + (regionalMap.height * 100) / extent + "%";
  world.style.backgroundPosition =
    ((archiveMap.west - regionalMap.west) * 100) / (regionalMap.width - extent) +
    "% " +
    ((archiveMap.north - regionalMap.north) * 100) / (regionalMap.height - extent) +
    "%";
  const view = { zoom: 1, left: 0, top: 0, u: 0.5, v: 0.5, marked: false };
  const finish = pinMap(tile, view, extent);
  return {
    view,
    reveal(target) {
      finish();
      const dot = tile.querySelector("#answer-pin"),
        line = tile.querySelector("line");
      for (const [attribute, value] of Object.entries({
        cx: target.u * 100,
        cy: target.v * 100,
        r: 2.9,
        fill: "none",
        stroke: "#77e9ed",
        "stroke-width": 1.1,
      }))
        dot.setAttribute(attribute, value);
      for (const [attribute, value] of Object.entries({
        x1: view.u * 100,
        y1: view.v * 100,
        x2: target.u * 100,
        y2: target.v * 100,
      }))
        line.setAttribute(attribute, value);
      holder.querySelector("#map-hint").textContent =
        "Gold · your pin   /   Blue · museum area";
    },
  };
}
