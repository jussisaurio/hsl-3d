import { apiVersion, countsPath, pagesOrigin, workerOrigin } from "./api-contract.js";
import { events, metricNames } from "./metric-names.js";
const production =
  !navigator.webdriver && location.origin === pagesOrigin;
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
// A fresh random ID for this page only. Nothing written to browser storage.
let id,
  sequence,
  visibleSince,
  elapsed,
  deadline,
  path = [];
const milestones = [15, 60, 300, 600];
function seconds() {
  return Math.floor(
    (elapsed + (visibleSince == null ? 0 : performance.now() - visibleSince)) /
      1000,
  );
}
export function used(feature) {
  if (!active || !metricNames.has(feature)) return;
  if (events.has(feature)) {
    path.push([seconds(), feature]);
  } else if (counted.has(feature)) return;
  if (!counted.has(feature)) {
    counted.add(feature);
    pending.add(feature);
  }
  timer ??= setTimeout(flush, 15000);
  // Flush bursts early so even rapid repeated actions fit the endpoint.
  if (path.length >= 16) flush();
}
function advance() {
  clearTimeout(deadline);
  if (!active) return;
  const now = performance.now();
  if (visibleSince != null) elapsed += now - visibleSince;
  visibleSince = document.hidden ? undefined : now;
  const next = milestones.find((s) => s * 1000 > elapsed);
  if (next && !document.hidden)
    deadline = setTimeout(
      () => {
        advance();
        flush("visible");
      },
      Math.ceil(next * 1000 - elapsed),
    );
}
function begin() {
  if (!active) return;
  if (!crypto.randomUUID) {
    active = false;
    return;
  }
  id = crypto.randomUUID();
  elapsed = sequence = 0;
  advance();
  used("loads");
  if (matchMedia("(pointer:coarse)").matches) used("touch");
}
function reset() {
  active = allowed();
  clearTimeout(deadline);
  clearTimeout(timer);
  timer = visibleSince = id = undefined;
  path = [];
  pending.clear();
  counted.clear();
  sampled = false;
  begin();
}
function flush(state = "actions") {
  clearTimeout(timer);
  timer = undefined;
  if (
    !active ||
    !allowed() ||
    (!pending.size && !path.length && state === "actions")
  )
    return;
  const body = JSON.stringify({
    id,
    seq: sequence++,
    seconds: seconds(),
    state,
    counts: [...pending].sort(),
    path,
  });
  pending.clear();
  path = [];
  fetch(workerOrigin + countsPath + "?api=" + apiVersion, {
    method: "POST",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    redirect: "error",
    keepalive: true,
    body,
  }).catch(() => {});
}
if (production) {
  begin();
  document.addEventListener("visibilitychange", () => {
    advance();
    if (document.hidden) flush("hidden");
  });
  window.addEventListener("pagehide", (event) => {
    if (!active) return;
    advance();
    if (!event.persisted) flush("exit");
  });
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
      if (row) {
        used("side_trips");
        used(row.dataset.go);
      }
    },
    true,
  );
  window.addEventListener("storage", (e) => {
    if (e.key === preference || e.key === null) {
      if (active !== allowed()) reset();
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
      reset();
      paint();
    } catch {
      control.disabled = true;
    }
  };
  paint();
  note.textContent =
    "A random ID links actions, visible time, speed and errors within this page load. No search text, locations or personal IDs are sent. A daily secret helps estimate distinct IPs without saving addresses or individual hashes. We keep visits and totals for 30 days.";
  panel.append(control, note);
}
