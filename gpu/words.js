import { translate, whole } from "./wgsl.js";
import { keyOf, readRecipes, readWords } from "./word-table.js";

// The WGSL of a program, see interface.js. From the table made at build time, and what
// is not in it from a worker. `missing` has the GLSL of those. A page without a table so
// lists all of its programs, which is how tools/program-tour.js finds them. `rest` fetches
// what only dusk needs, once somebody asks for a program of dusk. By day nobody does.
export function createWords({ table, rest, spawn, onMissing = () => {}, plain = false, few = false, flyover = false } = {}) {
  const made = new Map(), waiting = new Map(), missing = new Map();
  let listed, recipes = [], worker, opening;
  const reading = Promise.resolve(table).then((data) => {
    if (!data) return;
    listed = readWords(data);
    recipes = readRecipes(data);
    const keys = few ? data.opening?.phone : data.opening?.desktop;
    if (flyover && !plain && keys?.length) opening = new Set(keys);
  }).catch((error) => console.warn("No table of shaders", error));
  let there, more;
  const second = new Promise((done) => { there = done; });
  const late = (key) => !made.has(key) && !listed?.get(key) && !!listed?.late.has(key);
  const fetchRest = () => more ??= Promise.resolve(rest?.()).then((data) => { if (data) { listed.add(data); there(); } }).catch((error) => console.warn("No shaders of dusk", error));
  // What was handed out once stays, also when the table arrives later.
  const known = (key) => made.get(key) ?? listed?.get(key);
  // facade-engine.js selects this once with the same media query as `few`.
  // A phone reads wall records in the fragment stage (2), a desktop in both
  // stages (3). Skip only the other layout in the queue. A draw can ask for either.
  const otherWalls = (key) => known(key)?.slots.find((s) => s.uniform === "wallRecords")?.stages === (few ? 3 : 2);
  function miss(key, points, vertex, fragment) {
    if (missing.has(key)) return;
    missing.set(key, { key, points, vertex, fragment });
    onMissing(missing.get(key));
  }
  // Without dusk-once.js: the same picture, dearer, for the few that cannot wait.
  function here(key, vertex, fragment, points) {
    if (!made.has(key)) made.set(key, translate(vertex, fragment, { points }));
    return made.get(key);
  }
  function settle(key, words, fault) {
    const job = waiting.get(key);
    waiting.delete(key);
    if (!job) return;
    if (fault) return job.reject(Error(fault));
    // It may have been needed on the spot meanwhile.
    if (!made.has(key)) made.set(key, words);
    job.resolve(made.get(key));
  }
  function stop() {
    if (worker) worker.terminate();
    worker = null;
    // Without a worker the page does it itself: late, but no fault.
    for (const [key, { vertex, fragment, points }] of [...waiting]) {
      try { settle(key, here(key, vertex, fragment, points)); } catch (error) { settle(key, null, error.message); }
    }
  }
  function far(key, vertex, fragment, points) {
    if (waiting.has(key)) return waiting.get(key).promise;
    const job = { vertex, fragment, points };
    job.promise = new Promise((resolve, reject) => Object.assign(job, { resolve, reject }));
    waiting.set(key, job);
    try {
      if (worker === undefined) {
        worker = spawn();
        worker.onmessage = ({ data }) => settle(data.key, data.words, data.fault);
        // As infrastructure/worker-errors.js, which belongs to the app.
        worker.onerror = stop;
        worker.addEventListener?.("messageerror", stop);
      }
      if (worker) worker.postMessage({ key, vertex, fragment, points });
      else stop();
    } catch { stop(); }
    return job.promise;
  }
  return {
    missing,
    // What context.prepare() takes: every pipeline that the tour has seen drawn in a visit
    // like this one. A slow phone draws with one sample and needs others.
    recipes: () => reading.then(() => {
      const first = [], soon = [], rest = [];
      for (const row of recipes) {
        const { key, group, use } = row;
        if (!(use & (plain ? 2 : 1)) || late(key) || otherWalls(key)) continue;
        // The title waits for the flight to the station. Queue the rest of the
        // first minute before optional work, even on a phone. A program first
        // seen in another view may also be needed by a landmark on approach.
        if (opening?.has(key)) first.push(group ? { ...row, group: 0 } : row);
        else if (!group && opening) soon.push({ ...row, group: 1 });
        else if (!group) first.push(row);
        else if (!few) rest.push(row);
      }
      return first.concat(soon, rest);
    }),
    // Those of dusk, when somebody has asked for the first of them. A phone builds none ahead.
    lateRecipes: () => second.then(() => few ? [] : recipes.filter(({ key, use }) => use & (plain ? 2 : 1) && listed.late.has(key) && !otherWalls(key))),
    // For whoever cannot wait.
    now(vertex, fragment, { ints, points = false } = {}) {
      const key = keyOf(vertex, fragment, points);
      let words = known(key);
      if (!words) {
        if (late(key)) fetchRest(); else miss(key, points, vertex, fragment);
        words = here(key, vertex, fragment, points);
      }
      return whole(words, ints);
    },
    // What is there already, or nothing.
    peek(vertex, fragment, { ints, points = false } = {}) {
      const key = keyOf(vertex, fragment, points), words = known(key);
      if (!words && late(key)) fetchRest();
      return words && whole(words, ints);
    },
    // By its key alone, from the table: for whoever has no GLSL yet.
    async at(key, ints) {
      await reading;
      if (late(key)) await fetchRest();
      const words = known(key);
      return words && whole(words, ints);
    },
    async for(vertex, fragment, { ints, points = false } = {}) {
      const key = keyOf(vertex, fragment, points);
      if (!known(key)) await reading;
      if (late(key)) await fetchRest();
      let words = known(key);
      if (!words) {
        miss(key, points, vertex, fragment);
        words = await far(key, vertex, fragment, points);
      }
      return whole(words, ints);
    },
  };
}

// A phone builds only the first minute ahead (group 0 in word-table.js), 176 of 433.
// Dusk and snow are asked for when they come near, other places when they are seen.
export const onPhone = (page = globalThis) => !!page.matchMedia?.("(pointer: coarse) and (hover: none)")?.matches;
// The same answer as plainTouch in device.js, which may not run before the app.
export function slowPhone(page = globalThis) {
  if (!onPhone(page) || page.navigator?.deviceMemory <= 2) return false;
  // After a lost card a phone gets less for a day, see placeKept in card.js.
  try { return Number(page.localStorage["hsl3d-pace"] || 1) < .6 || Date.now() - page.localStorage["hsl-less"] < 86400000; } catch { return false; }
}
// The release page fetches the table of its own build early, see build-pages.js. Without
// one, as in development, every program goes through the worker.
const title = globalThis.document?.body?.classList;
const city = createWords({
  flyover: title?.contains("first") && !title.contains("linked") && !title.contains("still"),
  table: globalThis.__hslWords, rest: globalThis.__hslDusk, plain: slowPhone(), few: onPhone(),
  // For the tools: which programs the tour did not find.
  onMissing: ({ key }) => performance.mark("hsl-words-missing", { detail: key }),
  spawn: () => new Worker(new URL("./words.worker.js", import.meta.url), { type: "module", name: "words" }),
});
export const wordsNow = city.now, wordsThere = city.peek, wordsFor = city.for, wordsAt = city.at, missingWords = city.missing, shippedRecipes = city.recipes, lateRecipes = city.lateRecipes;
globalThis.HSL_WORDS = missingWords;
