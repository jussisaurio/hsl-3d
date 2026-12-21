import { stopSource } from "./stop-source.js";
import { stopIndex } from "./stop-search.js";

let request;
export function loadStops() {
  return (request ??= stopSource
    .search()
    .then(stopIndex)
    .catch((error) => {
      request = undefined;
      throw error;
    }));
}
