import { crowdRange } from "./domain/street.js";

// People are drawn within 540 m and the opening view ends 1,370 m away, so
// their code follows the first picture. It is asked for once that is there, or
// as soon as a camera comes near. Until then a tile leaves its walking lanes here.
const near = 1.6 * crowdRange, retry = 5000;
const lanes = new Map();
const nobody = Object.freeze([]);
let live, loading, failed = -Infinity;

export function loadCrowd(load = () => import("./crowd-live.js")) {
  return loading ??= load().then((crowd) => {
    for (const [entry, { packed, strolls }] of lanes) crowd.walkers(entry, packed, undefined, strolls);
    lanes.clear();
    return (live = crowd);
  }).catch((error) => {
    loading = undefined;
    failed = performance.now();
    throw error;
  });
}

// The figures wait here for a lost request to come through.
export async function peopleReady() {
  for (;;) try { return await loadCrowd(); } catch { await new Promise((resolve) => setTimeout(resolve, 20000)); }
}

export function walkers(entry, packed, prepared, strolls) {
  if (live) return live.walkers(entry, packed, prepared, strolls);
  if (packed) return void lanes.set(entry, { packed, strolls });
  lanes.delete(entry);
}

export function sampleCrowd(focus, time, platform) {
  if (live) return live.sampleCrowd(focus, time, platform);
  if (focus.range < near && !loading && performance.now() - failed > retry)
    loadCrowd().catch((error) => console.warn("People unavailable", error));
  const { x, z, range } = focus;
  return { x, z, range, radius: 0, time, actors: nobody, nearbySidewalks: () => nobody };
}
export function drawCrowd(crowd, view) {
  if (live) live.drawCrowd(crowd, view);
  else view.umbrellas?.finish();
}
export const prepareCompany = () => live?.prepareCompany();
export const forwardCrowd = () => live?.forwardCrowd();
