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
    ask(path, "low");
  }
  return Promise.race([Promise.allSettled(early.values()), new Promise((done) => setTimeout(done, 20000))]);
}
// A slow network may take minutes. The answer stays here until somebody takes it,
// but not for good: a block that has left the map does not come for its files.
const longest = 180000, kept = 180000;
function ask(path, priority) {
  const answer = assetFetch(path, { priority, signal: AbortSignal.timeout(longest) })
    .then(async (response) => response.ok && new Response(await response.blob()));
  early.set(path, answer);
  const forget = () => { if (early.get(path) === answer) early.delete(path); };
  answer.then(() => { const timer = setTimeout(forget, kept); timer.unref?.(); }, forget);
  return answer;
}
// Sends for files that nobody waits for yet.
export function sendFor(paths) {
  for (const path of paths) if (!early.has(path)) ask(path, "low");
}
// Waits for a file as long as a block can. What takes longer goes on travelling,
// and whoever asks again finds it. Each answer serves once. Whatever failed is
// asked for again. A block that stands already and only lacks something looks in
// for a moment, see waitAtMost.
let most = Infinity;
export const waitAtMost = (ms) => { most = ms; };
export async function tileFetch(path, patience = 15000) {
  const take = async (answer) => {
    let timer;
    const late = new Promise((_, no) => { timer = setTimeout(() => no(Object.assign(Error(path + " is late"), { late: true })), Math.min(patience, most)); });
    try {
      const response = await Promise.race([answer, late]);
      early.delete(path);
      return response;
    } finally { clearTimeout(timer); }
  };
  const waiting = early.get(path);
  const known = waiting && await take(waiting).catch((error) => { if (error.late) throw error; });
  const response = known || await take(ask(path));
  if (!response) throw Error(path + " unavailable");
  return response;
}
