import files from "./asset-index.js";
import { assetFetch } from "./asset-url.js";

// The page starts a worker for the station before its own code is here. Its
// files then come right behind that code, not after it has run. They are
// unpacked as they arrive.
const early = new Map();
export function fetchEarly(key, table = files) {
  const sheets = [];
  for (let i = 0; table?.[`/city/${key}-${i}.bin`]; i++) sheets.push(`/city/${key}-${i}.bin`, `/city/compact/${key}-${i}.webp`);
  for (const path of [`/tiles/${key}.pbf`, "/decks.json", `/city/${key}.mask`, ...sheets, `/low/${key}.webp`]) {
    if (!table?.[path]) continue;
    const answer = assetFetch(path, { priority: "low", signal: AbortSignal.timeout(20000) })
      .then(async (response) => response.ok && new Response(await response.blob()));
    answer.catch(() => {});
    early.set(path, answer);
  }
  return Promise.allSettled(early.values());
}
// Each answer serves once. Whatever failed is asked for again.
export async function tileFetch(path, options) {
  const waiting = early.get(path);
  early.delete(path);
  return (waiting && (await waiting.catch(() => null))) || assetFetch(path, options);
}
