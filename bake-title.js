// Plan the opening title: the tram network as the first camera frame sees
// it, growing out of the Central Station. Lengths are thousandths of the
// screen height from the centre of the screen, times are hundredths of a
// second. Run after changing firstShots or the routes.
import "./tools/in-turn.js";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { project } from "./domain/grid.js";
import { homeView } from "./domain/home-view.js";
import { mapSpan } from "./domain/projection.js";
import { firstShots } from "./application/opening-shot.js";
if (process.env.TRY) Object.assign(firstShots, JSON.parse(process.env.TRY));

const station = project(60.17045, 24.94095);
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// One graph for all lines. A line that runs within a street's width of an
// earlier one shares its track.
const nodes = [], cells = new Map(), routes = [];
const step = 10, reach = 17;
const cell = (x, z) => Math.floor(x / 20) + "," + Math.floor(z / 20);
function nearest(p, usable) {
  let best, gap = reach;
  const cx = Math.floor(p[0] / 20), cz = Math.floor(p[1] / 20);
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++)
    for (const n of cells.get(cx + i + "," + (cz + j)) ?? []) {
      const d = apart(n.p, p);
      if (d < gap && usable(n)) [best, gap] = [n, d];
    }
  return best;
}
const files = readdirSync("public/routes").filter((f) => /^tram\d+\.json$/.test(f))
  .sort((a, b) => parseInt(a.slice(4)) - parseInt(b.slice(4)));
for (const file of files) {
  const patterns = JSON.parse(readFileSync("public/routes/" + file));
  const pattern = patterns.reduce((a, b) => (b.stops.length > a.stops.length ? b : a));
  const line = parseInt(file.slice(4)), places = pattern.line.map((p) => project(...p));
  const track = [];
  let last, at = 0;
  places.forEach((place, i) => {
    const from = places[i - 1] ?? place, steps = Math.max(1, Math.round(apart(from, place) / step));
    for (let k = i ? 1 : steps; k <= steps; k++) {
      const p = [0, 1].map((c) => from[c] + ((place[c] - from[c]) * k) / steps);
      if (last && apart(last.p, p) < step * 0.6) continue;
      at++;
      let node = nearest(p, (n) => n.line !== line || at - n.at > 12);
      if (!node) {
        node = { p, line, at, links: new Map() };
        nodes.push(node);
        const key = cell(...p);
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(node);
      }
      // Two samples of a shared track are already joined along it.
      const along = last && last.line === node.line && last.line !== line && Math.abs(last.at - node.at) < 5;
      if (last && last !== node && !along) link(last, node);
      last = node;
      if (track.at(-1) !== node) track.push(node);
    }
  });
  routes.push({ line, track, stops: pattern.stops.map((s) => project(s[0], s[1])) });
}
function link(a, b) {
  const d = apart(a.p, b.p);
  a.links.set(b, d);
  b.links.set(a, d);
}

function plan({ distance, elevation, yaw }, { wide, top, bottom, safe, clear, most }) {
  const [sy, cy, se, ce] = [Math.sin(yaw), Math.cos(yaw), Math.sin(elevation), Math.cos(elevation)];
  function screen([px, pz]) {
    const x = px - homeView.x, z = pz - homeView.z;
    const right = x * cy - z * sy, back = x * sy + z * cy;
    const depth = distance - back * ce, up = -back * se;
    if (depth < 120) return;
    const q = [(1000 * right) / depth / mapSpan, (-1000 * up) / depth / mapSpan];
    return Math.abs(q[0]) < wide && q[1] > -top && q[1] < bottom ? q : undefined;
  }
  for (const n of nodes) Object.assign(n, { s: screen(n.p), cost: Infinity, from: undefined, shown: false, kids: [], done: false });
  // The lights travel at one speed over the screen, and hurry out of sight.
  const root = nodes.reduce((a, b) => (b.s && apart(b.p, station) < apart(a.p, station) ? b : a));
  root.cost = 0;
  const open = new Set([root]);
  while (open.size) {
    let n;
    for (const o of open) if (!n || o.cost < n.cost) n = o;
    open.delete(n);
    n.done = true;
    n.from?.kids.push(n);
    for (const [m, metres] of n.links) {
      const cost = n.cost + (n.s && m.s ? apart(n.s, m.s) : metres * 0.12);
      if (!m.done && cost < m.cost) {
        Object.assign(m, { cost, from: n });
        open.add(m);
      }
    }
  }
  const farthest = Math.max(...nodes.filter((n) => n.s && n.done).map((n) => n.cost));
  const time = (cost) => {
    const c = cost / farthest;
    return 100 * (2.2 * c + 7 * c ** 5);
  };
  // Follow the longest way on, and let every other way start a new line.
  const depth = (n) => (n.deep ??= Math.max(n.cost, ...n.kids.map(depth)));
  for (const n of nodes) n.deep = undefined;
  const chains = [], starts = [[root]];
  while (starts.length) {
    const chain = starts.pop();
    for (;;) {
      const n = chain.at(-1), kids = n.kids.sort((a, b) => depth(b) - depth(a));
      for (const kid of kids.slice(1)) starts.push([n, kid]);
      if (!kids.length) break;
      chain.push(kids[0]);
    }
    // Close a loop where two lights meet.
    const end = chain.at(-1), before = chain.at(-2);
    const meet = [...end.links.keys()].find((m) => m !== before && m !== end.from && !end.kids.includes(m));
    if (meet) chain.push({ ...meet, cost: end.cost + 1 });
    const metres = chain.reduce((sum, n, i) => sum + (i ? apart(n.p, chain[i - 1].p) : 0), 0);
    if (metres > (meet ? 25 : 70)) {
      chains.push(chain);
      for (const n of chain) n.shown = true;
    }
  }
  const runs = [];
  for (const chain of chains) {
    let run;
    for (const n of chain) {
      if (!n.s) { run = undefined; continue; }
      if (!run) runs.push((run = []));
      run.push([...n.s, time(n.cost)]);
    }
  }
  const drawn = runs.filter((r) => r.length > 1 && r.reduce((s, p, i) => s + (i ? apart(p, r[i - 1]) : 0), 0) > 9)
    .map((r) => simplify(r)).sort((a, b) => a[0][2] - b[0][2]);
  // Stops light up with the first light that passes them.
  const stops = [], labels = [];
  for (const { stops: places } of routes) for (const p of places) {
    const q = screen(p);
    const n = q && nearest(p, (n) => n.shown);
    if (!n?.s || stops.some((s) => apart(s, n.s) < 26)) continue;
    stops.push([...n.s, time(n.cost)]);
  }
  const free = (q, gap) => Math.abs(q[0]) < safe && q[1] > -top + clear.top && q[1] < bottom - clear.bottom &&
    !((wide > 500 ? q[0] > clear.text[0] : q[0] < clear.text[0]) && q[1] > clear.text[1]) && labels.every((l) => Math.abs(l[0] - q[0]) > gap || Math.abs(l[1] - q[1]) > gap * 0.8);
  // Each line gets its number as far out as there is room for it, and if it
  // leaves the picture on both sides, a second one well away from the first.
  const seen = routes.map(({ line, track }) => ({ line, way: track.filter((n) => n.s && n.shown).sort((a, b) => b.cost - a.cost) }));
  for (const again of [false, true]) for (const { line, way } of seen) {
    const first = labels.find((l) => l[3] === line);
    if (labels.length >= most || (again && !first)) continue;
    const far = (n) => !again || (apart(n.s, first) > 420 && n.cost > farthest * 0.25);
    const n = way.find((n) => free(n.s, 125) && far(n)) ?? way.find((n) => free(n.s, 60) && far(n));
    if (n) labels.push([...n.s, time(n.cost), line]);
  }
  const bend = (r) => r.map((p) => p.map(Math.round))
    .map((p, i, all) => (i ? p.map((v, k) => v - all[i - 1][k]) : p).join(" ")).join(" ");
  const flat = (rows) => rows.sort((a, b) => a[2] - b[2]).map((r) => r.map(Math.round).join(" ")).join(" ");
  if (!process.env.TRY) console.log(drawn.length, "runs,", drawn.reduce((n, r) => n + r.length - 1, 0), "pieces,", stops.length, "stops,",
    labels.map((l) => l[3]).join(" "), "| first at", root.s.map(Math.round));
  return [drawn.map(bend).join(","), flat(stops), flat(labels)];
}
function simplify(line, tolerance = 2.6) {
  if (line.length < 3) return line;
  const [a, b] = [line[0], line.at(-1)];
  const length = apart(a, b) || 1;
  let far = 0, at;
  line.forEach((p, i) => {
    const d = Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / length;
    if (i && i < line.length - 1 && d > far) [far, at] = [d, i];
  });
  if (far < tolerance) return [a, b];
  return [...simplify(line.slice(0, at + 1)), ...simplify(line.slice(at)).slice(1)];
}

const plans = {
  wide: plan(firstShots.wide, { wide: 1000, top: 530, bottom: 530, safe: 800, clear: { top: 95, bottom: 95, text: [80, 150] }, most: 16 }),
  tall: plan(firstShots.tall, { wide: 270, top: 530, bottom: 530, safe: 190, clear: { top: 95, bottom: 80, text: [100, 130] }, most: 11 }),
};
if (process.env.TRY) {
  console.log(JSON.stringify(plans));
  process.exit();
}
const page = readFileSync("index.html", "utf8");
const marks = /(\/\/ @network\n)[^]*?(\n *\/\/ @end)/;
if (!marks.test(page)) throw Error("Missing network markers");
const text = "        const wide = " + JSON.stringify(plans.wide) + ";\n        const tall = " + JSON.stringify(plans.tall) + ";";
writeFileSync("index.html", page.replace(marks, (_, a, b) => a + text + b));
console.log(text.length, "characters");
