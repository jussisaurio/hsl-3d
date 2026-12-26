import { touchScreen } from "./device.js";
import { surveyClusterIndices } from "./survey-bounds.js";
import { widths } from "./broad-list.js";
export { broadFirst, widths } from "./broad-list.js";

// How much of the index shows at a distance. `focal` is the pixels of a metre at a
// distance of one metre, `thin` the part of a pixel that may go: many dark bars under
// a glass roof still make a tone together, so a computer keeps them longer. The list may stand in a longer one from `first` on.
export function shownFrom(ends, away, focal, first = 0, thin = touchScreen ? .6 : .2) {
  const least = thin * Math.max(away, 0) / focal;
  let k = widths.length;
  while (k > 0 && widths[k - 1] <= least) k--;
  return ends[first + k];
}

// The same for each cluster of a list, for a mesh so large that some of it is near while
// the rest is far: how far away it shows, for survey-view.js. A cluster starts with
// its widest surfaces. What is as wide as `from` or wider is left to shownFrom.
export function clusterReaches(out, ends, focal, from = 0, thin = touchScreen ? .6 : .2) {
  for (let i = 0, k = 0; i < out.length; i++) {
    while (k < widths.length && i * surveyClusterIndices >= ends[k]) k++;
    out[i] = k && widths[k - 1] <= from ? widths[k - 1] * focal / thin : Infinity;
  }
  return out;
}
