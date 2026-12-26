// ?report=parts: leaves out one part of the city after the other and measures what each
// costs on this device. Loaded only with that address. The parts are left out from
// outside, at the calls of the renderer, so no shader changes for it.
//
// A phone gets warm, and other programs come and go. So a part is not compared with a
// city of a minute ago: it goes and comes back several times within a second and a half,
// in an order that takes out whatever changes steadily. And "nothing" is left out in the
// same way, twice: what that seems to bring is chance.
import { cityLine, trials } from "../gpu/city-counts.js";

export const nothing = "nothing", shield = "report-shield";
const chance = ({ name }) => name.startsWith(nothing);
// false: the whole city, true: without the part.
const turns = [false, true, true, false, true, false, false, true], slowTurns = [false, true, true, false];

// The mean without the tenth at each end: one stop of the system must not decide.
export function middle(list) {
  if (!list.length) return NaN;
  const sorted = [...list].sort((a, b) => a - b), cut = Math.floor(list.length / 10), kept = sorted.slice(cut, list.length - cut);
  return kept.reduce((sum, value) => sum + value, 0) / kept.length;
}

// Which picture a time of the card belongs to: the last one that began before it was sent.
export function assign(pictures, cards) {
  for (const { ms, passes, sent } of cards) {
    const picture = pictures.findLast(({ at }) => at <= sent);
    if (!picture) continue;
    picture.card = (picture.card ?? 0) + ms;
    for (const name in passes) {
      (picture.passes ??= {})[name] = (picture.passes[name] ?? 0) + passes[name].own;
      if (/^(kept )?city\b/.test(name)) picture.city = (picture.city ?? 0) + passes[name].own;
    }
  }
  return pictures;
}

const counted = ["draws", "calls", "bytes", "cityDraws", "cityTriangles"], keys = ["gap", "card", "city", "done", "script", ...counted];
export function row(name, pictures, built) {
  const side = (without) => {
    const own = pictures.filter((one) => one.without === without && !one.fresh);
    return Object.fromEntries([["count", own.length], ["drawn", own.filter(({ draws }) => draws > 0).length / own.length], ["worst", Math.max(0, ...own.map(({ gap }) => gap ?? 0))],
      ...keys.map((key) => [key, middle(own.map((one) => one[key]).filter(Number.isFinite))])]);
  };
  const whole = side(false), left = side(true), costs = {};
  const kept = pictures.filter(({ without, fresh, passes }) => !without && !fresh && passes);
  for (const { passes } of kept) for (const pass in passes) costs[pass] = (costs[pass] ?? 0) + passes[pass] / kept.length;
  // Pictures of one turn are alike, so the turns are what is counted: how much do they differ?
  const spread = (without) => {
    const all = Object.values(Object.groupBy(pictures.filter((one) => one.without === without && !one.fresh && Number.isFinite(one.card)), (one) => one.turn)).map((own) => middle(own.map(({ card }) => card)));
    const mean = all.reduce((sum, value) => sum + value, 0) / all.length;
    return all.length > 1 ? all.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (all.length - 1) / all.length : NaN;
  };
  return { name, built, whole, left, costs, doubt: 2 * Math.sqrt(spread(false) + spread(true)), spared: whole.card - left.card, gain: whole.gap - left.gap };
}

const columns = [["-gpu", 6, 1, (r) => r.spared], ["+-", 5, 1, (r) => r.doubt], ["of", 5, 1, (r) => r.whole.card], ["-city", 6, 1, (r) => r.whole.city - r.left.city], ["of", 5, 1, (r) => r.whole.city],
  ["Hz", 4, 0, (r) => 1000 / r.whole.gap], ["now", 4, 0, (r) => 1000 / r.left.gap], ["done", 5, 0, (r) => r.whole.done]];
export function table(title, rows) {
  if (!rows.length) return [title, "not measured"];
  const by = (r) => Number.isFinite(r.spared) ? r.spared : r.gain, luck = (key) => Math.max(0.2, ...rows.filter(chance).map((r) => Math.abs(r[key]) || 0));
  // From picture to picture the screen adds steps of its own.
  const card = luck("spared"), gap = Math.max(luck("gain"), rows[0].whole.gap / 10), { whole, costs } = rows[0], sorted = [...rows].sort((a, b) => by(b) - by(a));
  const cell = (value, wide, digits) => (Number.isFinite(value) ? value.toFixed(Math.abs(value) >= 100 ? 0 : digits) : "?").padStart(wide);
  // Beside the name: at the end of the line it would not fit on a phone.
  const mark = (r) => r.built ? "*" : chance(r) || Math.abs(r.spared) > Math.max(card, r.doubt || 0) || Math.abs(r.gain) > gap ? " " : "~";
  return [
    title,
    "without".padEnd(14) + columns.map(([name, wide]) => name.padStart(wide)).join(""),
    ...sorted.map((r) => r.name.padEnd(13) + mark(r) + columns.map(([, wide, digits, of]) => cell(of(r), wide, digits)).join("")),
    `~ no more than chance: within +-, or what leaving out nothing seemed to bring, ${card.toFixed(1)} ms on the card and ${gap.toFixed(1)} from picture to picture`,
    `a whole picture: ${Math.round(whole.draws)} draws in ${Math.round(whole.calls)} calls, ${(whole.bytes / 1048576).toFixed(2)} MB, the longest ${Math.round(whole.worst)} ms`,
    `the browser asked for ${Math.round(1000 / whole.gap)} pictures a second, in ${Math.round(100 * whole.drawn)} % of them something was drawn`,
    ...(whole.cityDraws ? [cityLine(whole.cityDraws, whole.cityTriangles)] : []),
    ...Object.entries(costs).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name, ms]) => `  ${ms.toFixed(1)} ms ${name}`),
  ];
}
export const legend = "-gpu: ms of the card's own work that a picture saves without the part, +-: how sure that is, of: with it. -city, of: the same for the pass that draws the city alone. Hz, now: pictures a second that the browser asks for, with the part and without it. If that changes, the card may run at another speed. done: ms until the card is finished. one pixel: all triangles, but only one pixel is coloured. +city twice: costs as much again as the city if the card is busy, and much less if it only runs slowly";

const settle = 200, turn = 170;
// A slow picture needs longer turns: this many of them, but no turn longer than `longest`.
const enough = 4, longest = 500;
export const turnOver = (time, pictures, each) => time >= each && (pictures >= enough || time >= Math.max(longest, each));
// `parts` say what to leave out: `draw` and `pass` answer true for a draw or a whole pass,
// `on` and `off` change something else.
//   city     what main.js hands over: pose(), stand(view) and held, see there
//   ask      requestAnimationFrame without the counting of the report
export function mountTour({ renderer, context, city, ask, parts, say, page = document, now = () => performance.now() }) {
  const { counts } = context, { render, renderBufferDirect } = renderer, layered = new Set();
  let round = 0, part, without = false, inside, start, pictures, open, pending = false, stopped = false, stuck = false;
  function leave(want) {
    if (want === without) return;
    without = want;
    if (want) part.on?.(layered); else part.off?.(layered);
  }
  const { port1, port2 } = new MessageChannel();
  port1.onmessage = () => {
    const picture = open;
    if (!picture) return;
    picture.script = now() - start;
    if (pending) return;
    pending = true;
    const from = now();
    context.device.queue.onSubmittedWorkDone().then(() => { picture.done = now() - from; pending = false; }, () => { pending = false; });
  };
  const until = (time, each, over = () => false) => new Promise((resolve) => ask(function beat() {
    const at = start = now();
    if (page.hidden) stopped = true;
    if (open) {
      open.gap = at - open.at;
      for (const key of counted) open[key] = counts[key] - open[key];
    }
    open = undefined;
    const fresh = each?.(at);
    if (at >= time || stopped || over()) return resolve();
    if (pictures) pictures.push(open = { at, without, turn: round, fresh: !!fresh, ...Object.fromEntries(counted.map((key) => [key, counts[key]])) });
    port2.postMessage(0);
    ask(beat);
  }));
  const built = async () => { for (let i = 0; i < 60 && !stopped && (context.waiting || context.missing); i++) await until(now() + 200); };
  // A finger that always goes the same way, as the map knows it from a hand.
  // The names and plates lie over the city, and their canvas takes the touches.
  const canvas = page.getElementById("overlay");
  const finger = (type, x) => canvas.dispatchEvent(new PointerEvent(type, { pointerId: 7777, pointerType: "touch", isPrimary: true, bubbles: true, cancelable: true, clientX: x, clientY: innerHeight * 0.55, buttons: type === "pointerup" ? 0 : 1 }));
  async function step(one, view, moving, keep) {
    part = one;
    const plan = one.slow ? slowTurns : turns, each = turn * turns.length / plan.length, from = now();
    const side = innerWidth * 0.8, path = innerWidth * 0.6;
    // `share` of the way: a tenth of it to settle, then turn by turn, however long they are.
    const drag = (share) => { if (moving) finger("pointermove", side - path * Math.min(1, share)); };
    city.stand(view);
    if (moving) finger("pointerdown", side);
    await until(from + settle, (at) => drag(0.1 * (at - from) / settle));
    context.cardTimes();
    const own = pictures = [], before = counts.pipelines;
    let changed = now(), seen = 0, over = false;
    const origin = city.pose();
    round = 0;
    await until(Infinity, (time) => {
      if (turnOver(time - changed, seen, each)) {
        if (++round >= plan.length) { over = true; return; }
        leave(plan[round]);
        changed = time;
        seen = 0;
      }
      drag(0.1 + 0.9 * (round + Math.min(1, (time - changed) / each)) / plan.length);
      // The first picture still has something of the one before.
      return seen++ < 1 || time - changed < (one.slow ? each * 0.4 : 0);
    }, () => over);
    pictures = undefined;
    leave(false);
    if (moving) {
      const { x, z } = city.pose();
      if (!stopped && Math.hypot(x - origin.x, z - origin.z) < 1) stuck = true;
      finger("pointerup", side - path);
    }
    // What the card still owes for the last pictures.
    await until(now() + 90);
    if (keep && own.length) keep.push(row(one.name, assign(own, context.cardTimes()), counts.pipelines > before));
  }
  const still = parts.filter((one) => one.still), total = parts.length + still.length;
  return {
    seconds: Math.round((total + 3) * (settle + turn * turns.length + 110) / 1000),
    async run() {
      const view = city.pose(), { setPointerCapture } = canvas, rounds = { still: [], moving: [] }, held = city.held;
      const cover = page.body.appendChild(Object.assign(page.createElement("div"), { id: shield }));
      cover.style.cssText = "position:fixed;inset:0;z-index:99998;touch-action:none";
      canvas.setPointerCapture = () => {};
      city.held = (quality) => quality;
      renderer.render = function (root, camera) {
        const target = renderer.getRenderTarget();
        if (target?.samples) layered.add(target);
        if (without && part.pass?.(root, camera, target)) return;
        const outer = inside;
        inside = root;
        try { return render.apply(this, arguments); } finally { inside = outer; }
      };
      renderer.renderBufferDirect = function (camera, scene, geometry, material, object) {
        // Some objects draw more by themselves afterwards, with what this one has bound.
        if (without && part.draw?.(object, geometry, inside)) return void (renderer.missed = true);
        return renderBufferDirect.apply(this, arguments);
      };
      context.clock(true);
      try {
        // Whatever the path shows for the first time is built and loaded now, and what the
        // city without samples needs.
        say("getting ready");
        for (const one of [parts[0], ...parts.filter(({ builds }) => builds)]) {
          await step(one, view, true);
          part = one;
          leave(true);
          for (let i = 0; i < 12 && !stopped; i++) {
            const before = counts.pipelines;
            await until(now() + 250);
            await built();
            if (counts.pipelines === before) break;
          }
          leave(false);
        }
        let count = 0;
        for (const kind of ["moving", "still"]) for (const one of kind === "still" ? still : parts) {
          if (stopped) break;
          say(`${++count} of ${total}, do not touch`);
          await step(one, view, kind === "moving", rounds[kind]);
        }
      } finally {
        leave(false);
        cover.remove();
        canvas.setPointerCapture = setPointerCapture;
        city.held = held;
        city.stand(view);
        context.clock(false);
        renderer.render = render;
        renderer.renderBufferDirect = renderBufferDirect;
      }
      return [
        ...(stopped ? ["The test was stopped, the page went out of sight."] : []),
        ...(stuck ? ["The map did not move under the finger: do not trust what stands under DRAGGED."] : []),
        ...table("THE MAP IS DRAGGED", rounds.moving), "", ...table("THE MAP STANDS STILL", rounds.still), "", legend,
        ...([...rounds.still, ...rounds.moving].some((r) => r.built) ? ["* a pipeline was built meanwhile, do not trust it"] : []),
      ];
    },
  };
}

// What a thing is. Most have no name, but their attributes tell.
export function kindOf(object, { attributes }) {
  const has = (...names) => names.every((name) => attributes[name]);
  let name = "";
  for (let one = object; one; one = one.parent) {
    if (one.isLOD && name !== "waterfront") return "trees";
    name ||= one.name ?? "";
  }
  if (/^cars?\b/i.test(name) || has("coat")) return "vehicles";
  if (/^christmas/.test(name)) return "christmas";
  if (has("joint")) return "people";
  if (has("lane")) return "city lines";
  if (has("role", "anchor")) return "masts";
  if (has("wall")) return "walls";
  if (has("slot") || has("paint")) return "roofs, doors";
  if (has("finish")) return "landmarks";
  return "ground, rest";
}

export function cityParts({ renderer, context, city, hold, line }) {
  let full;
  const quad = (root) => root.isMesh, canvas = renderer.domElement;
  const wide = ({ width, height }) => width >= 2 * height;
  const signs = (visible) => {
    for (const part of document.body.children) if (part !== line && part.id !== shield && !part.contains(canvas) && !/^(SCRIPT|LINK|STYLE|TEMPLATE)$/.test(part.tagName)) part.style.visibility = visible ? "" : "hidden";
  };
  const samples = (count) => (targets) => { for (const target of targets) { target.samples = count; target.dispose(); } };
  let every = 0;
  // Those of `still` are measured with the map at rest as well. `slow` ones need a moment
  // after each change, so they change less often.
  return [
    { name: nothing, still: true },
    ...["walls", "roofs, doors", "landmarks", "masts", "city lines", "vehicles", "trees", "people", "christmas", "ground, rest"].map((name) => ({ name, still: name === "walls" || name === "vehicles", draw: (object, geometry, root) => !quad(root) && kindOf(object, geometry) === name })),
    { name: "all of these", still: true, draw: (object, geometry, root) => !quad(root) },
    { name: "half of draws", draw: (object, geometry, root) => !quad(root) && every++ & 1 },
    { name: "half pixels", slow: true, on() { renderer.keepEffects = renderer.hasEffects; city.held = (quality) => 0.7 * (full ??= quality); }, off() { renderer.keepEffects = undefined; city.held = (quality) => full ?? quality; } },
    // Three that tell colouring, triangles and a slow clock apart. The page works as before.
    ...[["one pixel", "pixel"], ["1/4 triangles", "quarter"], ["+city twice", "twice"]].map(([name, trial]) => ({ name, still: trial === "twice", on: () => { context.trial = trials[trial]; }, off: () => { context.trial = undefined; } })),
    { name: "backs", builds: true, on: () => context.leaveBacks(true), off: () => context.leaveBacks(false) },
    ...(renderer.sceneSamples ? [{ name: "4 samples", slow: true, builds: true, on: samples(0), off: samples(renderer.sceneSamples) }] : []),
    { name: "clouds, sky", still: true, pass: (root, camera, target) => quad(root) && !!target && wide(target) },
    { name: "glow and air", still: true, pass: (root, camera, target) => quad(root) && !!target && !wide(target) },
    { name: "signs, page", still: true, on: () => signs(false), off: () => signs(true) },
    { name: "tile workers", slow: true, on: () => hold(true), off: () => hold(false) },
    { name: "uploads", on: () => { context.without.uploads = true; }, off: () => { context.without.uploads = false; } },
    // Not left out but added: ranges.js cuts what Safari checks into pieces that come back.
    ...(context.checksRanges ? [{ name: "+range blocks", on: () => { context.lasting = true; }, off: () => { context.lasting = false; } }] : []),
    { name: "nothing again", still: true },
  ];
}
