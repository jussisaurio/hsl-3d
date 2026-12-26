import files from "./asset-index.js";
import { assetFetch, detailsKnown } from "./asset-url.js";
import { isDetail } from "./detail-index.js";
import { decodeStops, searchRow } from "./street-stop-codec.js";

// Pages ships independent street tiles and a search-only pack. Local
// builds share the original geometry and attach pole IDs when available.
export function createStopSource(manifest, fetch, known) {
  async function json(path) {
    const response = await fetch(path, { signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw Error(path + " " + response.status);
    return response.json();
  }
  if (manifest) {
    return {
      async page(path) {
        if (!manifest[path] && isDetail(path)) await known?.();
        if (!manifest[path]) return [];
        const rows = await json(path);
        if (!Array.isArray(rows) || !rows.length)
          throw Error("Empty stop page " + path);
        return rows;
      },
      search: () => json("/stops.json"),
    };
  }

  let rows = [],
    geometry,
    identified,
    revision = 0;
  async function geometryRows() {
    rows = decodeStops(await json("/stops.json"));
    revision++;
    return rows;
  }
  async function attachIds() {
    const stops = await (geometry ??= geometryRows().catch((error) => {
      geometry = undefined;
      throw error;
    }));
    const ids = await json("/stop-ids.json");
    // Never let a malformed response partially reassign boarding targets.
    if (
      !ids ||
      typeof ids !== "object" ||
      Array.isArray(ids) ||
      Object.values(ids).some((id) => !Number.isSafeInteger(id) || id <= 0)
    )
      throw Error("Invalid pole identities");
    for (const stop of stops)
      if (Object.hasOwn(ids, stop.code)) stop.poleId = ids[stop.code];
    revision++;
    return stops;
  }
  function load() {
    return (identified ??= attachIds().catch((error) => {
      identified = undefined;
      throw error;
    }));
  }
  return {
    load,
    get rows() {
      return rows;
    },
    get revision() {
      return revision;
    },
    async search() {
      const stops = await load();
      return stops.map((stop) => searchRow(stop, stop.poleId));
    },
  };
}

export const stopSource = createStopSource(files, assetFetch, detailsKnown);
