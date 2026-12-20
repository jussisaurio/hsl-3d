import { searchRows } from "./street-stop-codec.js";
import files from "./asset-index.js";
import { assetFetch } from "./asset-url.js";
import { stopIndex } from "./stop-search.js";

let request;
export function loadStops() {
  return (request ??= fetchIndex().catch((error) => {
    request = undefined;
    throw error;
  }));
}
async function fetchIndex() {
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
