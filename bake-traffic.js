import "./tools/in-turn.js";
import { keyAt, project, tileSize, tileKey } from "./domain/grid.js";
// Lay out closed tours of simulated cars over the lanes of the mapped streets.
// The lanes, arrows and lights come from OpenStreetMap (street-lanes.json, see
// bake-lanes.py). How many cars use them, and when, is illustrative.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { laneCrossings } from "./domain/lane-crossings.js";
import { areaPath, boundsOf, packTour } from "./domain/traffic-area.js";
import { parseRouteFile } from "./domain/route-assets.js";
import { roadWidths } from "./domain/street-strips.js";
import { addDecks, deckHeight } from "./deck-height.js";
import { laneOffset } from "./domain/lane-layout.js";
import { laneStates, laneTours, linkName, wayHome, streetEdges } from "./domain/lane-graph.js";
import { thin, tourLine } from "./domain/lane-path.js";
import { signalPlan } from "./domain/signal-plan.js";
import { yellowBox } from "./domain/yellow-box.js";
import { coordinate, greenOf, junctions, shareGreen, stopsOf } from "./domain/junction-lights.js";
import { stopLines } from "./simulation/signal-cycle.js";
import { createTrafficSolver } from "./simulation/traffic-motion.js";
import { makeCars } from "./simulation/traffic-routes.js";
import { sites } from "./signal-sites.js";
// Cars cross the bridges that stand above the water, see bake-decks.py.
addDecks(JSON.parse(await readFile("public/decks.json")));
// Tram lines by 20 m cell. A lane never shares their part of the street.
const tramCells = new Map();
for (const name of await readdir("public/routes")) {
  if (parseRouteFile(name)?.mode !== "tram") continue;
  for (const { line } of JSON.parse(await readFile("public/routes/" + name))) {
    const path = line.map(([a, b]) => project(a, b));
    for (let i = 1; i < path.length; i++) {
      const [x, z] = path[i - 1], [u, v] = path[i], d = Math.hypot(u - x, v - z);
      if (d < 0.1) continue;
      const s = { x, z, dx: (u - x) / d, dz: (v - z) / d, d };
      const from = [Math.min(x, u), Math.min(z, v)], to = [Math.max(x, u), Math.max(z, v)];
      for (let a = Math.floor(from[0] / 20) - 1; a <= Math.floor(to[0] / 20) + 1; a++)
        for (let b = Math.floor(from[1] / 20) - 1; b <= Math.floor(to[1] / 20) + 1; b++) {
          const k = a + "," + b;
          if (!tramCells.has(k)) tramCells.set(k, []);
          tramCells.get(k).push(s);
        }
    }
  }
}
const tramsNear = (x, z) => tramCells.get(Math.floor(x / 20) + "," + Math.floor(z / 20)) ?? [];
const { streets, lights } = JSON.parse(await readFile("street-lanes.json"));
for (const street of streets) {
  // Without a count: one lane each way.
  street.lanes ??= street.one ? [1, 0] : [1, 1];
}
const edges = streetEdges(streets, lights.map(([node]) => node)), inTiles = await mappedArea();
const widths = ["minor", "tertiary", "secondary", "primary", "trunk", "motorway"].map((name) => roadWidths[name]);
let moved = 0, given = 0, shared = 0;
for (const edge of edges) {
  const { points, kind, twin, offsets } = edge, half = widths[kind] / 2;
  // Cars park along small streets. Drivers keep to the middle and all go one way.
  if (!kind && twin) offsets.fill(0.2);
  const asked = edge.open.slice(), mapped = offsets.slice();
  offsets.forEach((usual, lane) => {
    let offset = Math.max(-half + 1.15, Math.min(half - 1.15, usual));
    for (let i = 1; i < points.length && offset !== undefined; i++) {
      const a = points[i - 1], b = points[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      offset = laneOffset({ a, b, d, dx: (b[0] - a[0]) / d, dz: (b[1] - a[1]) / d }, offset, half, tramsNear);
      // The next lane is no place to get out of the way of a tram.
      if (offset !== undefined && offsets.length > 1 && Math.abs(offset - usual) > 1) offset = undefined;
    }
    if (offset === undefined) { edge.open[lane] = false; given++; }
    else { moved += offset !== usual; offsets[lane] = offset; }
  });
  // On some main streets the only lane for cars is the one with the tracks,
  // as on Kaisaniemenkatu beside its bus lane. There they share it.
  if (kind > 1 && !edge.open.some((open, lane) => open && asked[lane])) {
    const lane = asked.lastIndexOf(true);
    edge.open.fill(false);
    if (lane >= 0) { edge.open[lane] = edge.shares = true; offsets[lane] = mapped[lane]; }
    shared++;
  } else edge.open = edge.open.map((open, lane) => open && asked[lane]);
}
const masks = [];
for (let tx = -1; tx < 1; tx++)
  for (let tz = -1; tz < 1; tz++) {
    const data = await readFile("public/city/" + tileKey(tx, tz) + ".mask"), side = Math.sqrt(data.length);
    if (!side || !Number.isInteger(side)) throw Error("Invalid traffic mask " + tileKey(tx, tz));
    masks.push({ x: tx * tileSize, z: tz * tileSize, data, side, scale: side / tileSize });
  }
function blocked(x, z) {
  for (const m of masks) {
    const u = x - m.x, v = z - m.z;
    if (u >= 0 && u < tileSize && v >= 0 && v < tileSize)
      return m.data[Math.floor(u * m.scale) + m.side * Math.floor(v * m.scale)] > 0;
  }
  return false;
}
// The tiles whose streets are drawn.
async function mappedArea() {
  const keys = new Set((await readdir("public/tiles")).map((name) => name.replace(".pbf", "")));
  return ([x, z]) => keys.has(keyAt(x, z));
}
const usable = (edge) => {
  const { street, points } = edge;
  if (street.tunnel || !points.every(inTiles)) return false;
  for (let i = 1; i < points.length; i++) {
    const [a, b] = points[i - 1], [c, d] = points[i];
    if (street.bridge && !deckHeight((a + c) / 2, (b + d) / 2, 0, undefined, undefined, 0)) return false;
    const n = Math.ceil(Math.hypot(c - a, d - b) / 4);
    for (let k = 0; k <= n; k++) if (blocked(a + ((c - a) * k) / n, b + ((d - b) * k) / n)) return false;
  }
  return true;
};
const drivable = new Map(edges.map((e) => [e.id, usable(e)]));
// Drive every tour as the app will. Whatever no car can do bars the turn that
// asks for it, and the tours are planned again without it.
const tightest = 5; // metres of radius
const posts = sites.map(([, x, z]) => [x, z]);
const driven = (line) => makeCars([[1, closedLine(line), 1]], true)[0].path; // a place every 2 m
function faults(path) {
  const out = [];
  path.forEach((p, i) => {
    const q = path[(i + 2) % (path.length - 1)], r = path[(i + 1) % (path.length - 1)];
    const bend = Math.abs(Math.atan2(p.dx * q.dz - p.dz * q.dx, p.dx * q.dx + p.dz * q.dz)) / 4;
    if (bend > 1 / tightest || (r.x - p.x) * p.dx + (r.z - p.z) * p.dz <= 0) out.push([i * 2, "tight"]);
    else if (blocked(p.x, p.z) || posts.some(([x, z]) => Math.hypot(x - p.x, z - p.z) < 1.7)) out.push([i * 2, "wall"]);
  });
  return out;
}
// Two drivers who meet need room for both cars. A lane that leaves less to an
// oncoming one is given up on the smaller of the two streets, or only the turn
// if it happens at a junction. Gives [tour, metres] for each lane to give up.
const abreast = 1.9;
function collisions(tours, paths, ways) {
  const cells = new Map(), out = [], key = (x, z) => Math.floor(x / 8) + "," + Math.floor(z / 8);
  const stateAt = (i, at) => tours[i][Math.max(0, paths[i].starts.findLastIndex((d) => d <= at))];
  const places = ways.flatMap((way, i) => way.slice(0, -1).map((p, k) => ({ i, at: k * 2, x: p.x, z: p.z, dx: p.dx, dz: p.dz, edge: stateAt(i, k * 2).edge })));
  for (const p of places) {
    const k = key(p.x, p.z);
    if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push(p);
  }
  const rank = (p) => p.edge.kind * 1e6 - p.edge.id;
  for (const p of places)
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++)
      for (const q of cells.get(key(p.x + a * 8, p.z + b * 8)) ?? []) {
        if (rank(p) > rank(q) || p.edge === q.edge || p.dx * q.dx + p.dz * q.dz > -0.94 || !p.edge.street.bridge !== !q.edge.street.bridge) continue;
        const u = q.x - p.x, v = q.z - p.z;
        if (Math.abs(u * p.dx + v * p.dz) < 1.1 && Math.abs(u * p.dz - v * p.dx) < abreast) out.push([p.i, p.at]);
      }
  return out;
}
// A corner where several tours turn back becomes a ring of cars that nobody can
// leave. Gives the turns that make it so, each as the lanes [from, to].
const turnBack = 44, tooMany = 3;
function turnsBack(tours, paths, ways) {
  const users = new Map();
  ways.forEach((way, i) => {
    const n = way.length - 1, { starts, length } = paths[i], seen = new Set();
    for (let k = 0; k < n; k++) {
      const p = way[k], q = way[(k + turnBack / 2) % n];
      if (n * 2 < turnBack * 4 || p.dx * q.dx + p.dz * q.dz > -0.8) continue;
      // The sharpest turn between the two.
      let turn, most = 0;
      starts.forEach((d, j) => {
        if (((d - k * 2) % length + length) % length > turnBack) return;
        const u = tours[i].at(j - 1).edge.tail, v = tours[i][j].edge.head, bend = 1 - u[0] * v[0] - u[1] * v[1];
        if (bend > most) { most = bend; turn = [tours[i].at(j - 1), tours[i][j]]; }
      });
      const name = turn && linkName(...turn);
      if (!name || seen.has(name)) continue;
      seen.add(name);
      users.set(name, { turn, n: (users.get(name)?.n ?? 0) + 1 });
    }
  });
  return [...users.values()].filter(({ n }) => n >= tooMany).map(({ turn }) => turn);
}
const closedLine = (line) => thin([...line, line[0]]).flatMap((p) => p.map((v) => Math.round(v * 10)));
const barred = new Set();
// Turns and lanes that a car could drive but that are better avoided, and those
// that stay in use because a main street has no other way home.
const avoided = new Set(), needed = new Set();
function avoid(what) {
  if (avoided.has(what) || needed.has(what) || barred.has(what)) return false;
  avoided.add(what);
  if (what.id === undefined) barred.add(what);
  else drivable.set(what.id, false);
  return true;
}
function takeBack(what) {
  avoided.delete(what);
  needed.add(what);
  if (what.id === undefined) barred.delete(what);
  else drivable.set(what.id, true);
}
// Main streets that had cars before anything was avoided keep them. Looks for
// the way home of each one that lost them and takes back what lies on it.
let busyLanes;
const nameOf = ({ edge, lane }) => edge.id + ":" + lane;
function restore(tours) {
  const driven = new Set(tours.flat().map(nameOf)), softly = (e) => drivable.get(e.id) || avoided.has(e);
  const all = laneStates(edges, { usable: softly, barred: new Set([...barred].filter((name) => !avoided.has(name))) });
  const dear = (a, b) => (avoided.has(linkName(a, b)) || avoided.has(b.edge) ? 2000 : 0);
  let taken = 0;
  all.forEach((state, start) => {
    if (!busyLanes.has(nameOf(state)) || driven.has(nameOf(state)) || avoided.has(state.edge)) return;
    const way = wayHome(all, start, dear) ?? [];
    way.forEach((from, k) => {
      const to = way[(k + 1) % way.length];
      for (const what of [linkName(from, to), to.edge]) if (avoided.has(what)) { takeBack(what); taken++; }
    });
  });
  return taken;
}
// The stop line before the station on Kaivokatu, the first street people see.
const busy = ({ edge }) => busyLights.some(([x, z]) => Math.hypot(edge.points.at(-1)[0] - x, edge.points.at(-1)[1] - z) < 6 && edge.kind > 1);
const busyLights = [[233.1, 419.2]];
let tours, states, paths;
for (let round = 0; ; round++) {
  ({ tours, states } = laneTours(edges, { usable: (e) => drivable.get(e.id), barred, busy }));
  paths = tours.map((tour) => tourLine(tour, posts));
  const ways = paths.map(({ line }) => driven(line)), found = ways.map(faults);
  const before = barred.size, why = { tight: 0, wall: 0, oncoming: 0, back: 0, again: 0 }, dropped = new Set();
  let bad = 0;
  tours.forEach((tour, i) => {
    for (const [at, reason] of found[i]) {
      bad++;
      why[reason]++;
      // The sharpest turn close by is to blame, not the lane that leads to it.
      let k = -1, most = -Infinity;
      const { starts, length } = paths[i];
      starts.forEach((d, j) => {
        const u = tour.at(j - 1).edge.tail, v = tour[j].edge.head, away = Math.abs(((d - at + 1.5 * length) % length) - length / 2);
        const blame = 1 - (u[0] * v[0] + u[1] * v[1]) - away / 25;
        if (blame > most) { most = blame; k = j; }
      });
      barred.add(linkName(tour.at(k - 1), tour[k]));
    }
  });
  // Only once every tour can be driven alone, or they shift again anyway.
  if (!bad && !busyLanes) busyLanes = new Set(states.filter((s) => s.shared && s.edge.kind > 1).map(nameOf));
  if (!bad) bad += why.again = restore(tours);
  if (!bad) for (const [i, at] of collisions(tours, paths, ways)) {
    const { starts, length } = paths[i], k = Math.max(0, starts.findLastIndex((d) => d <= at)), { edge } = tours[i][k];
    const from = at - starts[k], until = (starts[k + 1] ?? length) - at;
    if (tours[i].busy || dropped.has(edge)) continue;
    const j = from < until ? k : (k + 1) % tours[i].length;
    if (Math.min(from, until) > 6) {
      if (!avoid(edge)) continue;
      dropped.add(edge);
    } else if (!avoid(linkName(tours[i].at(j - 1), tours[i][j]))) continue;
    bad++;
    why.oncoming++;
  }
  if (!bad) for (const turn of turnsBack(tours, paths, ways)) if (avoid(linkName(...turn))) { bad++; why.back++; }
  console.log("Round", round, "tours", tours.length, "places where no car can drive", why, "barred", barred.size, "lanes given up", dropped.size);
  if (!bad) break;
  if (round === 60) throw Error("Still " + bad + " places where no car can drive");
  if (barred.size === before && !dropped.size && !why.again) {
    // Every turn there is barred already: the street itself is the trouble.
    const lost = found.map((list) => list.length > 0);
    paths = paths.filter((_, i) => !lost[i]);
    tours = tours.filter((tour, i) => !lost[i] || (tour.forEach((s) => s.shared--), false));
    console.log("Tours left out", lost.filter(Boolean).length);
    break;
  }
}
console.log("Turns barred", barred.size, "avoided", avoided.size, "kept as the way home of a main street", needed.size);
// Metres of one lane per car in the fullest hour, by class of street, from
// residential to motorway. An estimate. Much denser and the lights cannot
// clear the queues: whole blocks then stand for minutes.
const headway = [300, 90, 20, 30, 38, 42];
const lit = junctions(lights, edges);
// The lights at the station have lamps and lines of their own.
const own = (x, z) => stopLines.some(([a, b]) => Math.hypot(a - x, b - z) < 45);
// Metres per second where the road is built for it, and on its ramps.
const paces = { 4: [16, 12], 5: [18, 13] };
// Neighbouring pieces with the same value, as [from, until, value].
function stretches(tour, { starts, length }, valueOf) {
  const out = [];
  tour.forEach((state, i) => {
    const value = valueOf(state), from = Math.max(0, Math.round(starts[i])), until = Math.round(starts[i + 1] ?? length);
    if (!value || until <= from) return;
    const last = out.at(-1);
    if (last?.[2] === value && from - last[1] < 3) last[1] = until;
    else out.push([from, until, value]);
  });
  return out;
}
// Cars per metre on every tour, so that each lane gets close to what its class
// asks for. A tour runs through quiet and busy streets alike: raise it where
// its lanes are too empty, lower it where they are too full, and repeat. No
// light gets more cars than it can let through, or the block behind it fills.
const station = ({ lights: list }) => stopLines.find(([x, z]) => list.some((l) => Math.hypot(l.x - x, l.z - z) < 25))?.[3];
const usual = 4.5, perCar = 2; // metres per second with all waiting, seconds of green
const busyCars = 4; // for each lane and green of a busy light
const share = tours.map((tour) => tour.busy ? busyCars / (usual * signalPlan.period) : 0.01);
const runs = tours.map((tour, i) => ({ stops: stopsOf(tour, paths[i], lit), length: paths[i].length, weight: share[i] }));
for (let round = 0; round < 240; round++) {
  const flow = new Map(), load = new Map();
  if (round % 20 === 0) shareGreen(runs, (group) => station(group) !== undefined);
  tours.forEach((tour, i) => {
    for (const { edge } of tour) flow.set(edge, (flow.get(edge) ?? 0) + share[i]);
    for (const stop of runs[i].stops) load.set(stop[4], (load.get(stop[4]) ?? 0) + share[i]);
  });
  tours.forEach((tour, i) => {
    if (tour.busy) return;
    let wanted = 0, given = 0, most = Infinity;
    for (const { edge } of tour) {
      const weight = edge.length / headway[edge.kind];
      wanted += weight * Math.min(3, 1 / (headway[edge.kind] * flow.get(edge)));
      given += weight;
    }
    for (const stop of runs[i].stops) {
      const passes = (0.8 * greenOf(stop)[1]) / perCar / (usual * signalPlan.period);
      most = Math.min(most, passes / load.get(stop[4]));
    }
    share[i] = Math.max(1 / 2000, share[i] * Math.sqrt(Math.min(wanted / given, most)));
    runs[i].weight = share[i];
  });
}
// The junctions at the station keep the plan of their lamps.
const wave = coordinate(runs, station);
console.log("Lights in step", wave.legs, "legs, missed before", wave.before.toFixed(1), "after", wave.after.toFixed(1));
const routes = () => tours.map((tour, i) => {
  const path = paths[i], { line, length } = path;
  const metres = tour.reduce((sum, { edge }) => sum + edge.length, 0);
  const grade = tour.reduce((sum, { edge }) => sum + edge.length * Math.min(5, edge.kind + 1), 0) / metres;
  const cars = metres * share[i];
  const stops = runs[i].stops.filter(([at]) => {
    let d = 0, i = 1;
    while (i < line.length - 1 && (d += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])) < at) i++;
    return !own(...line[i]);
  });
  return [Math.round(grade), closedLine(line), Math.max(1, Math.round(cars)), stops.map((stop) => [Math.round(stop[0]), ...greenOf(stop)]),
    stretches(tour, path, ({ edge }) => paces[edge.kind]?.[edge.street.link ?? 0]), stretches(tour, path, ({ edge }) => edge.street.bridge), [], length];
});
// Where tours cross depends on their lines alone.
let crossings;
function layOut() {
  const made = routes();
  crossings ??= laneCrossings(made.map((route, i) => ({
    line: paths[i].line,
    level: (at) => route[5].some(([from, until]) => at > from && at < until),
  })), [yellowBox]);
  crossings.forEach((list, i) => { made[i][6] = list; });
  return made;
}
// Cars never leave a closed tour. Where a chain of lights lets fewer pass than
// come, they fill one block after the other until the whole street stands. No
// sum over the map foresees that, so drive the city and look: take cars off the
// tours that mostly stand and give some to those that flow.
const trials = 14, seconds = 420, watched = 240, rate = 10;
const allowed = share.map((v) => v * 1.6);
// The busy light should have this many cars standing at the end of red. Its
// tours share the way home with others, who have to leave them room there.
const wantedQueue = 9;
const busyWay = new Set(tours.flatMap((tour) => tour.busy ? tour.map((s) => s.edge) : []));
const besides = tours.map((tour) => tour.busy ? 0 : tour.reduce((sum, { edge }) => sum + (busyWay.has(edge) ? edge.length : 0), 0) / tour.reduce((sum, { edge }) => sum + edge.length, 0));
const [busyX, busyZ] = busyLights[0];
// A visitor has only the 600 m around him, and beyond them nobody waits at a
// light. So count what he sees, from several places: one alone is chance.
const standpoints = [[170, 430], [245, 420], [300, 420], [60, 440]];
function queueSeen(made, [x, z]) {
  const cars = makeCars(made.map((route) => route.slice(0, 7))), drive = createTrafficSolver(), most = [];
  let actors = [];
  for (let step = 0; step < 20 * signalPlan.period * 11; step++) {
    actors = drive(cars, { x, z, radius: 600, dt: 0.05, vehicles: [], now: step / 20, level: 1, taxis: 1, cut: !step }, actors);
    if (step % 20) continue;
    const cycle = Math.floor(step / 20 / signalPlan.period);
    const waiting = actors.filter((c) => c.speed < 0.6 && c.dx < -0.8 && c.x > busyX - 1 && c.x < busyX + 60 && Math.abs(c.z - busyZ) < 7).length;
    most[cycle] = Math.max(most[cycle] ?? 0, waiting);
  }
  return most.slice(1).reduce((a, b) => a + b, 0) / (most.length - 1);
}
let best = { score: Infinity };
for (let trial = 0; trial < trials; trial++) {
  const made = layOut(), cars = makeCars(made.map((route) => route.slice(0, 7))), drive = createTrafficSolver();
  // makeCars puts the tours in an order of its own. The crossings tell them apart.
  const tourOf = new Map(made.map((route, i) => [route[6], i]));
  const seen = made.map(() => 0), still = made.map(() => 0), moved = made.map(() => 0);
  let actors = [];
  for (let step = 0; step < seconds * rate; step++) {
    actors = drive(cars, { x: 0, z: -400, radius: 6000, dt: 1 / rate, vehicles: [], now: step / rate, level: 1, taxis: 1, cut: !step }, actors);
    if (step < (seconds - watched) * rate || step % rate) continue;
    for (const c of actors) {
      const i = tourOf.get(c.crossings);
      seen[i]++;
      still[i] += c.speed < 0.6;
      moved[i] += c.speed;
    }
  }
  const total = seen.reduce((a, b) => a + b, 0), standing = still.reduce((a, b) => a + b, 0) / total;
  // Cars per green that the tours of the busy light bring there.
  const brought = tours.map((tour, i) => tour.busy ? moved[i] / watched * signalPlan.period / paths[i].length : 0);
  const queues = standpoints.map((at) => queueSeen(made, at)), queue = queues.reduce((a, b) => a + b, 0) / queues.length;
  const jams = still.filter((n, i) => n > 0.55 * seen[i]).length;
  console.log("Trial", trial, "cars", cars.length, "standing", standing.toFixed(3), "tours that mostly stand", jams, "to the busy light", brought.filter(Boolean).map((v) => v.toFixed(1)).join(" "), "queue", queue.toFixed(1), "from", queues.map((v) => v.toFixed(1)).join(" "));
  const score = jams + 5 * Math.max(0, wantedQueue - queue);
  if (score < best.score) best = { score, made, share: [...share] };
  if (trial === trials - 1) break;
  tours.forEach((tour, i) => {
    const part = still[i] / (seen[i] || 1), most = tour.busy ? 0.55 : 0.4;
    const room = queue < wantedQueue && besides[i] > 0.05 ? 0.9 : 1;
    share[i] = Math.max(1 / 2000, Math.min(allowed[i], room * share[i] * Math.max(0.75, Math.min(1.08, 1 - 0.9 * (part - most)))));
    runs[i].weight = share[i];
  });
  shareGreen(runs, (group) => station(group) !== undefined);
  coordinate(runs, station);
}
const carsAt = new Map(), reached = headway.map(() => [0, 0]);
tours.forEach((tour, i) => { for (const { edge } of tour) carsAt.set(edge, (carsAt.get(edge) ?? 0) + best.share[i]); });
for (const [{ kind, length }, perMetre] of carsAt) { reached[kind][0] += length; reached[kind][1] += perMetre * length; }
console.log("Metres per car by class", reached.map(([metres, cars]) => Math.round(metres / cars) || 0).join(" "));
const { made } = best;
let sharp = 0;
for (const [, xy] of made) {
  // The longest straight piece of a mapped street is far shorter.
  for (let i = 2; i < xy.length; i += 2)
    if (xy.length < 20 || !(Math.hypot(xy[i] - xy[i - 2], xy[i + 1] - xy[i - 1]) < 6000)) throw Error("Broken tour at " + xy.slice(i - 2, i + 2));
  for (let i = 2; i < xy.length - 2; i += 2) {
    const a = xy[i] - xy[i - 2], b = xy[i + 1] - xy[i - 1], c = xy[i + 2] - xy[i], d = xy[i + 3] - xy[i + 1];
    if (Math.hypot(a, b) > 5 && Math.hypot(c, d) > 5 && a * c + b * d < 0.6 * Math.hypot(a, b) * Math.hypot(c, d)) sharp++;
  }
}
console.log("Lanes moved off tram tracks", moved, "given up", given, "pieces shared with trams", shared, "sharp bends", sharp);
console.log("Tours", made.length, "km", Math.round(made.reduce((sum, r) => sum + r[7], 0) / 1000), "cars", made.reduce((sum, r) => sum + r[2], 0),
  "stops", made.reduce((sum, r) => sum + r[3].length, 0), "lanes driven", states.filter((s) => s.shared).length, "of", states.length);
const out = process.argv[2] ?? "public", areas = new Map();
for (const route of made) {
  const tour = route.slice(0, 7), [west, east, north, south] = boundsOf([tour]);
  const key = keyAt((west + east) / 2, (north + south) / 2);
  if (!areas.has(key)) areas.set(key, []);
  areas.get(key).push(tour);
}
await rm(out + "/traffic", { recursive: true, force: true });
await mkdir(out + "/traffic", { recursive: true });
const index = {};
for (const [key, list] of [...areas].sort(([a], [b]) => (a < b ? -1 : 1))) {
  index[key] = boundsOf(list);
  await writeFile(out + areaPath(key), JSON.stringify(list.map(packTour)));
}
await writeFile(out + "/traffic.json", JSON.stringify(index));
console.log("Areas", areas.size);
