import { apparentElevation, crossings, sunDirection, moon } from "../domain/sun.js";
import { dayShare, skyPalette } from "../domain/sky-palette.js";
import { helsinkiDate, helsinkiMidnight } from "../domain/helsinki-day.js";
import { timeText } from "../helsinki-time.js";
import "../sky-dial.css";

const minute = 60000, day = 86400000;
const width = 344, height = 112, horizon = 70;
const clock = (ms) => timeText(ms).slice(0, 5);
const dateText = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "long", timeZone: "Europe/Helsinki",
});
// The solar seasons this year. Civil dates vary by at most a day.
const seasons = [
  ["Today"], ["Equinox", 2, 20], ["Midsummer", 5, 21], ["Midwinter", 11, 21],
];
const heightOf = (elevation) => horizon - (elevation > 0 ? elevation : elevation * 0.62);

export function skyDial({ root, trigger, sky, now, wake }) {
  const doc = root.ownerDocument;
  root.innerHTML = `
    <header><div><small>Sky over Helsinki</small><output></output></div>
      <button class="sky-play" aria-pressed="false" title="Play a full day">▶ 24 h</button></header>
    <div class="sky-chart"><canvas width="${width}" height="${height}" aria-hidden="true"></canvas>
      <svg viewBox="0 0 ${width} ${height}" aria-hidden="true">
        <path class="sky-horizon" d="M0 ${horizon}H${width}"/><path class="sky-path"/>
        <g class="sky-sun"><circle r="13"/><circle r="6.5"/></g></svg>
      <input type="range" min="0" max="1439" step="1" aria-label="Time of day in Helsinki"></div>
    <div class="sky-times"></div>
    <div class="sky-presets" role="group" aria-label="Moments"></div>
    <div class="sky-seasons" role="group" aria-label="Date"></div>
    <p>The sun, moon and bright stars are where they really are. Clouds and foliage are simulated.</p>`;
  const $ = (q) => root.querySelector(q);
  const output = $("output"), slider = $("input"), play = $(".sky-play");
  const disc = $(".sky-sun"), times = $(".sky-times");
  let start, moments, season = 0;

  function button(parent, label, action) {
    const item = doc.createElement("button");
    item.textContent = label;
    item.onclick = () => { action(); wake(); };
    parent.append(item);
    return item;
  }
  const nowButton = button($(".sky-presets"), "Now", () => { season = 0; sky.live(); });
  const presets = [["Sunrise", "sunrise"], ["Noon", "noon"], ["Golden hour", "golden"], ["Blue hour", "blue"], ["Night", "night"]]
    .map(([label, key]) => [button($(".sky-presets"), label, () =>
      sky.sweep(moments[key], performance.now())), key]);
  const seasonButtons = seasons.map(([label], i) => button($(".sky-seasons"), label, () => {
    season = i;
    const from = sky.dated ? sky.time : now();
    const elapsed = from - helsinkiMidnight(helsinkiDate(from));
    sky.set(midnight(i) + elapsed);
  }));
  function midnight(i) {
    const today = helsinkiDate(now()), [, month, date] = seasons[i];
    return helsinkiMidnight(month === undefined ? today : { year: today.year, month, day: date });
  }
  const elevationAt = (ms) => apparentElevation(sunDirection(ms));

  function drawDay(from) {
    start = from;
    // Sunrise and sunset refer to the upper limb on a flat horizon.
    const limb = crossings(start, -0.267), low = crossings(start, 3), dusk = crossings(start, -5);
    let noon = start, darkest = start;
    const points = [];
    for (let t = 0; t <= 1440; t += 10) {
      const ms = start + t * minute, e = elevationAt(ms);
      if (e > elevationAt(noon)) noon = ms;
      if (t < 1440 && e < elevationAt(darkest)) darkest = ms;
      points.push(((t / 1440) * width).toFixed(1) + " " + heightOf(e).toFixed(1));
    }
    $(".sky-path").setAttribute("d", "M" + points.join("L"));
    moments = {
      sunrise: (limb.rise ?? darkest) + 12 * minute, noon,
      golden: low.set ?? noon, blue: dusk.set ?? darkest, night: darkest,
    };
    const length = limb.rise && limb.set ? ((limb.set - limb.rise) % day + day) % day : 0;
    times.textContent = limb.rise && limb.set
      ? `↑ ${clock(limb.rise)}   ↓ ${clock(limb.set)}   ·   ${Math.floor(length / 3600000)} h ${Math.floor(length / minute) % 60} min of daylight`
      : "";
    paint();
  }
  function paint() {
    const canvas = $("canvas"), context = canvas.getContext("2d");
    const css = (c) => "rgb(" + c.map((v) => Math.round(255 * v)).join(" ") + ")";
    for (let x = 0; x < width; x += 2) {
      const elevation = elevationAt(start + ((x + 1) / width) * day);
      const { zenith, away, glow } = skyPalette(elevation), lit = dayShare(elevation);
      const gradient = context.createLinearGradient(0, 0, 0, horizon);
      const night = [0.045, 0.07, 0.14];
      const blend = (c) => css(c.map((v, i) => night[i] + (v - night[i]) * lit));
      gradient.addColorStop(0, blend(zenith));
      gradient.addColorStop(0.72, blend(away));
      gradient.addColorStop(1, blend(glow));
      context.fillStyle = gradient;
      context.fillRect(x, 0, 2, horizon);
      context.fillStyle = blend(away.map((v) => v * 0.33));
      context.fillRect(x, horizon, 2, height - horizon);
    }
  }
  let shownAt, shownMode, shownPlaying;
  function render(force) {
    if (root.hidden) return;
    const at = sky.dated ? sky.time : now();
    if (!force && Math.abs(at - shownAt) < 20000 && sky.mode === shownMode && sky.playing === shownPlaying) return;
    shownAt = at;
    shownMode = sky.mode;
    shownPlaying = sky.playing;
    const from = helsinkiMidnight(helsinkiDate(at));
    if (from !== start) drawDay(from);
    const minutes = Math.min(1439, Math.max(0, (at - start) / minute));
    const x = (minutes / 1440) * width, elevation = elevationAt(at);
    disc.setAttribute("transform", `translate(${x.toFixed(1)} ${heightOf(elevation).toFixed(1)})`);
    disc.classList.toggle("below", elevation < -0.3);
    if (doc.activeElement !== slider || sky.moving) slider.value = Math.round(minutes);
    const phase = Math.round(moon(at).illuminated * 100);
    slider.setAttribute("aria-valuetext", `${clock(at)}, sun ${elevation.toFixed(0)} degrees`);
    output.textContent = sky.dated ? clock(at) : sky.mode === "day" ? "Studio day" : "Studio night";
    output.dataset.note = sky.dated
      ? `${dateText.format(at)} · Sun ${elevation.toFixed(1)}° · Moon ${phase}% lit` : "Fixed light. Choose a time to follow the sun.";
    play.setAttribute("aria-pressed", String(sky.playing));
    play.textContent = sky.playing ? "❚❚ Pause" : "▶ 24 h";
    nowButton.setAttribute("aria-pressed", String(sky.mode === "live"));
    seasonButtons.forEach((item, i) => item.setAttribute("aria-pressed", String(sky.dated && i === season && from === midnight(i))));
    for (const [item, key] of presets)
      item.setAttribute("aria-pressed", String(sky.mode === "set" && !sky.moving && Math.abs(at - moments[key]) < minute));
  }
  slider.oninput = () => {
    sky.set(start + Number(slider.value) * minute);
    wake();
  };
  play.onclick = () => { sky.play(); wake(); };
  function toggle(open = root.hidden) {
    root.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
    if (open) render(true);
  }
  // Leave map shortcuts alone unless the dial itself has focus.
  root.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      toggle(false);
      trigger.focus();
    }
    event.stopPropagation();
  });
  return { render, toggle, get open() { return !root.hidden; } };
}
