// node tools/ride-feel.js [--mode=tram] [--id=40-645] [--count=12] [--worst=5] [--bare] [--flat]: rides vehicles of the recording
// at 60 pictures a second with the camera of the page and measures the eye. --bare leaves out the body motion,
// --flat the ground.
// Houses and trees are not there, so a chase view does not avoid them.
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { PerspectiveCamera, Vector3 } from "three";
import { Session } from "../application/session.js";
import { RideLens, WalkLens } from "../application/camera-lens.js";
import { createRideMotion } from "../application/ride-motion.js";
import { addDecks } from "../deck-height.js";
import { pylonNear } from "../domain/pylon.js";
import { cameraRig } from "../presentation/camera-rig.js";
import { rideAnchor, rideBearing, rideCut } from "../ride-framing.js";
import { tilt } from "../presentation/rider-head.js";
import { cabinSway } from "../simulation/cabin-sway.js";
import { heightAt, loadTerrain, surfaceAt, useDecks } from "../terrain.js";
import { fleetOf, layRails, pose, recording } from "./glide-check.js";

export async function layGround() {
  const { fetch } = globalThis, at = (path) => new URL("../public" + path, import.meta.url);
  globalThis.fetch = async (path) => new Response(readFileSync(at(path)));
  try { await loadTerrain(); } finally { globalThis.fetch = fetch; }
  useDecks(addDecks(JSON.parse(readFileSync(at("/decks.json")))));
}
export const seats = { tram: ["passenger", "operator", "chase"], bus: ["passenger", "operator", "chase"], train: ["passenger", "cab", "chase"] };
const rate = 60, dt = 1 / rate, width = 1280, height = 720;
// Calls watch(time, camera, vehicle) for each picture of a ride.
export function rideAlong(stream, view, watch, { bare = false, from = stream.points[0].time, to = stream.points.at(-1).time } = {}) {
  const camera = new PerspectiveCamera(45, width / height), roof = () => -Infinity;
  const rig = cameraRig(camera, { terrain: surfaceAt, bare: heightAt, ground: (x, z, from) => surfaceAt(x, z, undefined, undefined, 1, from), roof, entrance: () => -Infinity });
  const targets = { ride: new RideLens(), walk: new WalkLens() }, sway = cabinSway(), session = new Session();
  const motion = { ...createRideMotion(roof), trail: () => 0, carry() {} };
  let cut, yaw = 0;
  for (let i = 0, end = (to - from) * rate; i < end; i++) {
    const time = from + i * dt, v = pose(stream, time)?.vehicle;
    if (!v) { cut = undefined; watch(time); continue; }
    v.id = stream.id;
    v.mode = stream.mode;
    if (!cut) {
      session.select(v, false);
      if (!session.track(view)) return;
      cut = rideCut(session.request, v, width, height, yaw);
      yaw = cut.yaw;
    }
    const { request } = session;
    yaw = rideBearing(request.bearing, v, yaw, cut.targetDist, width, dt, (x, z, range) => pylonNear(x, z, range + 9, []), roof, motion);
    const { x, z } = rideAnchor(request, v);
    rig.place({ session, targets, mount: request.mount, vehicle: v, x, z, yaw, distance: cut.targetDist, targetDistance: cut.targetDist,
      elevation: cut.el, pitch: cut.el, width, height, time: time % 1e4, elapsed: dt, motion });
    if (!bare && request.mount?.interior) {
      sway.update(v, (time % 1e4) * 1000);
      tilt(camera, sway.lean);
    }
    watch(time, camera, v, stream);
  }
}
const share = (list, p) => list.length ? list[Math.min(list.length - 1, Math.floor(p * list.length))] : 0;
export function measure(stream, view, options) {
  const rows = [], faults = [], out = { along: [], across: [], up: [], turning: [], shiver: [], twitch: [], faults };
  const ahead = new Vector3();
  rideAlong(stream, view, (time, camera, v) => {
    if (!camera) return void (rows.length = 0);
    camera.getWorldDirection(ahead);
    rows.push({ time, rail: !!stream.rail, x: camera.position.x, y: camera.position.y, z: camera.position.z, ax: ahead.x, ay: ahead.y, az: ahead.z, angle: v.angle, vx: v.x, vz: v.z });
    if (rows.length > 7) rows.shift();
    if (rows.length < 7) return;
    const [, , a, b, c] = rows, pace = Math.hypot(b.vx - a.vx, b.vz - a.vz) / dt;
    if (pace < 0.3) return;
    const second = (k) => (a[k] - 2 * b[k] + c[k]) / dt / dt, gx = second("x"), gy = second("y"), gz = second("z");
    const h = b.angle * Math.PI / 180, s = Math.sin(h), n = -Math.cos(h);
    const along = Math.abs(gx * s + gz * n), across = Math.abs(gz * s - gx * n), up = Math.abs(gy);
    const turning = Math.hypot(c.ax - a.ax, c.ay - a.ay, c.az - a.az) / 2 / dt * 180 / Math.PI;
    // What is left after a smooth curve through seven pictures: a tremble of the picture.
    const rest = (k) => (rows[3][k] * 14 - (-2 * rows[0][k] + 3 * rows[1][k] + 6 * rows[2][k] + 7 * rows[3][k] + 6 * rows[4][k] + 3 * rows[5][k] - 2 * rows[6][k]) * 2 / 3) / 14;
    const shiver = Math.hypot(rest("x"), rest("y"), rest("z")) * 3 * 1000, twitch = Math.hypot(rest("ax"), rest("ay"), rest("az")) * 3 * 180 / Math.PI;
    for (const [k, value] of Object.entries({ along, across, up, turning, shiver, twitch })) out[k].push(value);
    faults.push({ id: stream.id, view, time: +(time % 1000).toFixed(2), x: Math.round(b.x), z: Math.round(b.z), rail: b.rail, along, across, up, twitch, pace });
  }, options);
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const option = (name, other) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? other;
  const only = option("mode"), id = option("id"), count = +option("count", 12), worst = +option("worst", 5), bare = process.argv.includes("--bare");
  layRails();
  if (!process.argv.includes("--flat")) await layGround();
  const fleet = fleetOf(recording()), table = {}, all = [];
  for (const mode of Object.keys(seats)) {
    if (only && only !== mode) continue;
    // Those that go farthest show most.
    const way = (s) => s.points.reduce((sum, p, i, l) => sum + (i ? Math.hypot(p.x - l[i - 1].x, p.z - l[i - 1].z) : 0), 0);
    const streams = [...fleet.values()].filter((s) => s.mode === mode && s.points.length > 5 && (!id || s.id === id)).sort((a, b) => way(b) - way(a)).slice(0, id ? 1 : count);
    if (!streams.length) continue;
    for (const view of seats[mode]) {
      const sum = {};
      for (const stream of streams) {
        const m = measure({ ...stream, pose: {} }, view, { bare });
        for (const k in m) { sum[k] ??= []; for (const value of m[k]) sum[k].push(value); }
      }
      for (const fault of sum.faults) all.push(fault);
      const row = table[`${mode} ${view}`] = { pictures: sum.along.length };
      for (const [k, name, digits] of [["along", "along m/s²", 2], ["across", "across m/s²", 2], ["up", "up m/s²", 2], ["turning", "turning °/s", 1], ["shiver", "shiver mm", 2], ["twitch", "twitch °", 3]]) {
        sum[k].sort((a, b) => a - b);
        row[name] = [0.5, 0.99, 1].map((p) => share(sum[k], p).toFixed(digits)).join(" / ");
      }
    }
  }
  console.log(`The eye${bare ? " without body motion" : ""}: half / 99 % / most`);
  console.table(table);
  for (const k of ["along", "across", "up", "twitch"]) {
    const seen = new Set(), list = [];
    for (const f of all.sort((a, b) => b[k] - a[k])) {
      const key = `${f.id} ${f.view} ${Math.round(f.time / 2)}`;
      if (list.length >= worst || seen.has(key)) continue;
      seen.add(key); list.push(f);
    }
    if (worst) console.log(k, "\n" + list.map((f) => `  ${f.id} ${f.view} at ${f.time} s, ${f.x},${f.z}: ${f[k].toFixed(3)} (${f.pace.toFixed(1)} m/s${f.rail ? ", on rails" : ""})`).join("\n"));
  }
}
