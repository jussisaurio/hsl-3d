import { metricNames } from "./metric-names.js";
const production =
  !navigator.webdriver && location.origin === "https://jussisaurio.github.io";
const preference = "hsl-counts-off";
const restricted =
  navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
function allowed() {
  try {
    return production && !restricted && !localStorage.getItem(preference);
  } catch {
    return false;
  }
}
let active = allowed(),
  timer;
const counted = new Set(),
  pending = new Set();
// Count a feature once per page load, even if a rider switches seats repeatedly.
export function used(feature) {
  if (!active || !metricNames.has(feature) || counted.has(feature)) return;
  counted.add(feature);
  pending.add(feature);
  timer ??= setTimeout(flush, 15000);
}
function flush() {
  clearTimeout(timer);
  timer = undefined;
  if (!pending.size || !allowed()) return;
  const body = JSON.stringify([...pending].sort());
  pending.clear();
  fetch("https://hsl-3d-journey.hsl3d.workers.dev/api/counts?api=1", {
    method: "POST",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    redirect: "error",
    keepalive: true,
    body,
  }).catch(() => {});
}
if (production) {
  used("loads");
  if (matchMedia("(pointer:coarse)").matches) used("touch");
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) flush();
  });
  window.addEventListener("pagehide", flush);
  window.addEventListener("error", () => used("script_error"));
  document.addEventListener(
    "webglcontextlost",
    () => used("context_lost"),
    true,
  );
  document.addEventListener(
    "click",
    (e) => {
      const row = e.target.closest?.("#excursion .trip-row");
      if (row) used(row.dataset.go);
    },
    true,
  );
  window.addEventListener("storage", (e) => {
    if (e.key === preference || e.key === null) {
      active = allowed();
      if (!active) pending.clear();
    }
  });
}
let sampled = false;
export function sampleCounts(rate, live) {
  if (!active) return;
  if (live) used("live");
  if (sampled || document.hidden || performance.now() < 3500) return;
  const mark = performance.getEntriesByName("hsl-skyline")[0];
  if (!mark) return;
  sampled = true;
  used(
    mark.startTime < 2000
      ? "skyline_under_2s"
      : mark.startTime < 5000
        ? "skyline_2_to_5s"
        : "skyline_over_5s",
  );
  used(
    rate < 30
      ? "active_under_30"
      : rate < 50
        ? "active_30_to_49"
        : "active_50_plus",
  );
}
export function countsControl(panel) {
  if (!production) return;
  const control = document.createElement("button"),
    note = document.createElement("small");
  function paint() {
    control.textContent =
      "Usage counts · " +
      (active ? "On" : restricted ? "Off by browser" : "Off");
    control.setAttribute("aria-pressed", String(active));
  }
  control.disabled = restricted;
  control.onclick = () => {
    try {
      if (active) localStorage.setItem(preference, "1");
      else localStorage.removeItem(preference);
      active = allowed();
      if (!active) pending.clear();
      else used("loads");
      paint();
    } catch {
      control.disabled = true;
    }
  };
  paint();
  note.textContent =
    "We count loads, features, speed and errors. A daily secret helps estimate distinct IPs without saving addresses or individual hashes. We keep totals for 30 days.";
  panel.append(control, note);
}
