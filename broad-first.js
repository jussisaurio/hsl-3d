import { touchScreen } from "./device.js";
import { widths } from "./broad-list.js";
export { broadFirst, widths } from "./broad-list.js";

// How much of the index shows at a distance. `focal` is the pixels of a metre at a
// distance of one metre, `thin` the part of a pixel that may go: many dark bars under
// a glass roof still make a tone together, so a computer keeps them longer. The list may stand in a longer one from `first` on.
export function shownFrom(ends, away, focal, first = 0, thin = touchScreen ? .4 : .2) {
  const least = thin * Math.max(away, 0) / focal;
  let k = widths.length;
  while (k > 0 && widths[k - 1] <= least) k--;
  return ends[first + k];
}
