// node tools/glide-check.js [--mode=tram] [--worst=12] [--live]: drives every vehicle of the recording at 60 pictures a second
// through the code of the page and lists where it moves as no vehicle could, with the cause of each step.
import { fileURLToPath } from "node:url";
import { readdirSync, readFileSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { keyAt, localTile, stationTile, tileSize } from "../domain/grid.js";
import { appendRecorded } from "../infrastructure/vehicle-stream.js";
import { roads } from "../road-strips.js";
import { sampleFerry } from "../simulation/ferry-motion.js";
import { stationTracks } from "../station.js";
import { interpolate } from "../timeline.js";
import { alignStream, tramTile, rideReady } from "../tram.js";

await rideReady();

const at = (path) => new URL("../public/" + path, import.meta.url);
export const recording = (name = "replay") => { const data = JSON.parse(readFileSync(at(name + ".json"))); return data.rows ?? data; };
// The rails of every stored tile, cut by the same function as in the tile worker.
export function layRails() {
  let platforms;
  for (const file of readdirSync(at("tiles"))) {
    if (!/^\d+-\d+\.pbf$/.test(file)) continue;
    const key = file.slice(0, -4), [x, y] = localTile(key);
    const layer = new VectorTile(new PbfReader(readFileSync(at("tiles/" + file)))).layers.transportation;
    if (!layer) continue;
    if (key === stationTile) platforms = stationTracks(layer, tileSize);
    const { rails, railway } = roads(layer, [], key, key === stationTile ? platforms : undefined);
    tramTile({ key, x, y }, rails, railway, undefined, key === stationTile ? platforms : undefined);
  }
}
export function fleetOf(rows) {
  const fleet = new Map();
  for (const row of rows) appendRecorded(fleet, ...row);
  return fleet;
}
// As observe() in feed.js.
export function pose(stream, time, online = false) {
  const vehicle = interpolate(stream, time, online);
  if (!vehicle) return;
  if (stream.mode === "ferry") sampleFerry(stream, vehicle, time, online);
  const raw = [vehicle.x, vehicle.z];
  if (stream.mode === "tram" || stream.mode === "train") alignStream(stream, vehicle, time);
  return { raw, vehicle };
}

// A live feed made from the recording: a report each second, with its age when
// it arrives, some lost, some seconds late, and now and then a run of fixes
// that is off and then corrected. The page shows the time of three seconds ago.
export function* liveFeed(rows, random) {
  const smooth = fleetOf(rows);
  for (const stream of smooth.values()) {
    if (!["tram", "bus", "train", "metro"].includes(stream.mode)) continue;
    const { points } = stream, mail = [];
    let mark, silent = -1, off = 0, dx = 0, dz = 0, blocked = 0;
    for (let time = points[0].time; time < points.at(-1).time; time++) {
      const seen = interpolate(stream, time, false);
      if (!seen) continue;
      const { x, z, angle, line, to } = seen, { pace } = stream.shown;
      // The metro reports where it passes fixed points, and repeats the last one.
      if (stream.mode === "metro") {
        if (!mark || Math.hypot(x - mark.x, z - mark.z) >= 50) mark = { x, z, angle: Math.round(angle) % 360, speed: +pace.toFixed(2) };
        blocked = Math.max(blocked, time + 0.6 + random() * 1.2 + (random() < 0.03 ? random() * 6 : 0));
        if (random() > 0.04) mail.push({ at: blocked, point: { time, ...mark, headingKnown: true, line, to } });
        continue;
      }
      if (random() < 0.01) silent = time + 2 + random() * 8;
      if (random() < 0.01) { off = time + 5; dx = (random() - 0.5) * 24; dz = (random() - 0.5) * 24; }
      const lost = time < silent || random() < 0.04, wrong = time < off;
      // One connection carries all, so what comes late holds up what follows.
      blocked = Math.max(blocked, time + 0.6 + random() * 1.2 + (random() < 0.03 ? random() * 6 : 0));
      if (!lost) mail.push({ at: blocked, point: { time, x: x + (random() - 0.5) * 1.2 + (wrong ? dx : 0), z: z + (random() - 0.5) * 1.2 + (wrong ? dz : 0), angle: Math.round(angle) % 360, headingKnown: true, speed: +pace.toFixed(2), doors: pace < 0.05 ? 1 : 0, line, to } });
    }
    const live = { id: stream.id, mode: stream.mode, points: [], pose: {} };
    let next = 0;
    yield { stream: live, from: points[0].time + 4, to: points.at(-1).time, look(s, time) {
      for (; next < mail.length && mail[next].at <= time + 3; next++) {
        s.points.push(mail[next].point);
        if (s.points.length > 45) s.points.shift();
      }
      return s.points.length ? pose(s, time, true) : undefined;
    } };
  }
}

const wrap = (a) => ((a + 540) % 360 + 360) % 360 - 180;
// What a tram or bus can do in an emergency, and what it cannot do at all.
export const limits = { gain: 3, slide: 0.35, turn: 40 };
export function drive(stream, { from = stream.points[0].time, to = stream.points.at(-1).time, rate = 60, look = pose, found }) {
  const dt = 1 / rate, faults = [], off = [], p = stream.points;
  let a, b, frames = 0;
  for (let i = 0, end = Math.floor((to - from) * rate); i < end; i++) {
    const time = from + i * dt, seen = look(stream, time);
    if (!seen) { a = b = undefined; continue; }
    const { vehicle: v, raw } = seen, { cursor, rail, track } = stream;
    const now = { time, x: v.x, z: v.z, angle: v.angle, raw, cursor, rail: !!rail, track, key: keyAt(v.x, v.z), bends: v.hinges ? [...v.hinges] : [0, 0], speed: v.speed };
    // How far the picture is from a straight line between the reports.
    const [m, n] = [p[cursor], p[cursor + 1] ?? p[cursor]], f = m === n ? 0 : (time - m.time) / (n.time - m.time);
    if (i % 6 === 0 && m.line === n.line && m.to === n.to) off.push(Math.hypot(v.x - m.x - (n.x - m.x) * f, v.z - m.z - (n.z - m.z) * f));
    if (a) {
      frames++;
      now.dx = now.x - a.x; now.dz = now.z - a.z; now.turn = wrap(now.angle - a.angle);
      now.rawStep = Math.hypot(raw[0] - a.raw[0], raw[1] - a.raw[1]);
      const h = (a.angle + now.turn / 2) * Math.PI / 180;
      now.ahead = now.dx * Math.sin(h) - now.dz * Math.cos(h);
      now.aside = now.dx * Math.cos(h) + now.dz * Math.sin(h);
      if (b) {
        const jump = Math.hypot(now.dx - a.dx, now.dz - a.dz), gain = Math.abs(now.ahead - a.ahead) / dt;
        const swing = Math.max(...now.bends.map((bend, k) => Math.abs(bend - a.bends[k]))) * 180 / Math.PI;
        const own = causeOf(a, now, stream);
        // The step after a jump differs from it as much as the jump did.
        now.cause = own;
        const cause = own === "other" ? a.cause ?? own : own;
        const fault = { id: stream.id, mode: stream.mode, line: stream.points[cursor].line, time, x: now.x, z: now.z, jump, gain,
          aside: Math.abs(now.aside), back: Math.max(0, -now.ahead), turn: Math.abs(now.turn), swing, cause };
        found?.(fault);
        faults.push(fault);
      }
    }
    b = a; a = now;
  }
  return { faults, frames, off };
}
function causeOf(a, now, stream) {
  const p = stream.points;
  if (now.cursor !== a.cursor) {
    if (p[now.cursor].line !== p[a.cursor].line || p[now.cursor].to !== p[a.cursor].to) return "new service";
    if (!(now.rail && a.rail) || Math.hypot(now.dx, now.dz) < now.rawStep + 0.15) return "new report";
  }
  if (Math.abs(now.turn) > 90) return "turned round";
  if (a.track !== now.track) return "platform track";
  if (a.rail !== now.rail) return now.rail ? "finds a rail" : "loses its rail";
  if (now.rail && Math.hypot(now.dx - (now.raw[0] - a.raw[0]), now.dz - (now.raw[1] - a.raw[1])) > 0.05) return a.key !== now.key ? "tile edge" : "another rail";
  return "other";
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const option = (name, other) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? other;
  const only = option("mode"), worst = +option("worst", 12);
  layRails();
  const fleet = fleetOf(recording(option("from", "replay")));
  const table = {}, all = [], away = {};
  let seed = 7;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const runs = process.argv.includes("--live") ? liveFeed(recording(), random) : [...fleet.values()].map((stream) => ({ stream }));
  for (const { stream, ...options } of runs) {
    if (only && stream.mode !== only) continue;
    const sum = table[stream.mode] ??= { vehicles: 0, pictures: 0, "over 3 m/s2": 0, "jumps > 0.1 m": 0, "jumps > 0.5 m": 0, "backwards > 1 cm": 0, "aside > 5 cm": 0, "turns > 5 deg": 0, "largest jump": 0 };
    sum.vehicles++;
    const { faults, frames, off } = drive(stream, options);
    for (const d of off) (away[stream.mode] ??= []).push(d);
    sum.pictures += frames;
    for (const f of faults) {
      if (f.gain > limits.gain / 60) sum["over 3 m/s2"]++;
      if (f.jump > 0.1) sum["jumps > 0.1 m"]++;
      if (f.jump > 0.5) sum["jumps > 0.5 m"]++;
      if (f.back > 0.01) sum["backwards > 1 cm"]++;
      if (f.aside > 0.05) sum["aside > 5 cm"]++;
      if (f.turn > 5) sum["turns > 5 deg"]++;
      sum["largest jump"] = Math.max(sum["largest jump"], +f.jump.toFixed(2));
      if (f.jump > 0.05 || f.turn > 2) all.push(f);
    }
  }
  for (const mode in away) {
    away[mode].sort((a, b) => a - b);
    for (const [name, share] of [["off 50 %", 0.5], ["off 99 %", 0.99], ["off most", 1]]) table[mode][name] = +away[mode][Math.min(away[mode].length - 1, Math.floor(away[mode].length * share))].toFixed(1);
  }
  console.table(table);
  const causes = {};
  for (const f of all) {
    const c = causes[f.mode + ": " + f.cause] ??= { steps: 0, "largest m": 0, "largest turn": 0, vehicles: new Set() };
    c.steps++; c.vehicles.add(f.id);
    c["largest m"] = Math.max(c["largest m"], +f.jump.toFixed(2)); c["largest turn"] = Math.max(c["largest turn"], +f.turn.toFixed(0));
  }
  console.table(Object.fromEntries(Object.entries(causes).sort((a, b) => b[1].steps - a[1].steps).map(([k, c]) => [k, { ...c, vehicles: c.vehicles.size }])));
  // The picture after a jump differs as much as the jump itself. Name each place once.
  const shown = [];
  for (const f of all.sort((a, b) => b.jump - a.jump)) {
    if (shown.length >= worst) break;
    if (shown.some((s) => s.id === f.id && Math.abs(s.time - f.time) < 0.5)) continue;
    shown.push(f);
    console.log(`${f.mode} ${f.line} ${f.id} ${f.time.toFixed(2)} at ${f.x.toFixed()},${f.z.toFixed()}: ${f.jump.toFixed(2)} m, aside ${f.aside.toFixed(2)}, back ${f.back.toFixed(2)}, turns ${f.turn.toFixed(0)}: ${f.cause}`);
  }
}
