// Watches the film that the city directs: ten minutes of it in about one and a
// half, on the bundled recording.
//   node tools/film-check.js --sky day,lowsun,night,2026-12-24T15:35 --minutes 10
//   --weather snow|rain   --size 1280x720   --seed 3   --phone   --still
//   --out previews/film   where the sheets and the numbers go
//   --gpu                 draws it with WebGPU
//   --keep <folder>       the build stays there and is used again
//   --hand 8              also takes the camera over in the middle of that many shots
//                         and says how far the picture jumps when it does
//   --rows 6              shots on one sheet, each with its first, middle and last picture
//   --middle              only the middle picture of each shot, three beside each other
// Says how close the camera came to a wall, a tree or a vehicle, whether the
// streets were there on every cut, how long shots are and how much they differ.
// Ends with an error if the camera touched something or a cut came too early.
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "./browser.js";
import { alone, buildVersion, median, openPage, serve, settle, skies, versionOf } from "./stage.js";

const text = { type: "string" }, flag = { type: "boolean" };
const { values: say } = parseArgs({ options: {
  sky: { ...text, default: "day" }, weather: text, minutes: { ...text, default: "10" }, size: { ...text, default: "1280x720" }, seed: { ...text, default: "1" },
  out: { ...text, default: "previews/film" }, keep: text, rows: { ...text, default: "6" }, middle: flag, phone: flag, still: flag, speed: { ...text, default: "8" }, hand: { ...text, default: "0" }, gpu: flag,
} });
const temporary = say.keep ? null : mkdtempSync(join(tmpdir(), "hsl-film-"));
process.on("exit", () => temporary && rmSync(temporary, { recursive: true, force: true }));
const version = versionOf(resolve(import.meta.dirname, ".."));
version.built = await buildVersion(version, resolve(say.keep ?? temporary));
const server = await serve(version, version.built);
const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", alone] });
const size = say.phone ? [390, 844] : say.size.split("x").map(Number), faults = [];
mkdirSync(say.out, { recursive: true });

// Runs in the page. Several steps of the clock for each real frame, but never
// faster than the streets can load.
async function watch({ seconds, speed, width, height, seed }) {
  const { LAB } = window, canvas = LAB.renderer.domElement, frame = () => new Promise((done) => setTimeout(done, 0));
  for (let i = 0; i < seed; i++) Math.random();
  LAB.running = false;
  LAB.now = 600000;
  // From its beginning: the recording repeats from where it was entered, and
  // every vehicle jumps when it does.
  LAB.seek(1, LAB.now);
  LAB.tick();
  document.querySelector("#flyover").click();
  const shots = [], steps = 1000 / 30, start = LAB.real();
  while (!LAB.film()) { await frame(); LAB.tick(steps); if (LAB.real() - start > 20000) throw Error("The film did not begin"); }
  const from = LAB.now, eye = { x: 0, y: 0, z: 0 };
  let now, last, stood, clock = 0, wait = LAB.now, first;
  const keep = () => {
    const small = document.createElement("canvas");
    small.width = width;
    small.height = height;
    LAB.renderer.getContext().flush(); // WebGPU has not sent it yet
    small.getContext("2d").drawImage(canvas, 0, 0, width, height);
    return small;
  };
  // Is any part of the subject in the picture, with no roof or crown before it?
  const shown = (v, p) => v && [-0.4, 0, 0.45].some((k) => {
    const a = v.angle * Math.PI / 180, long = { bus: 13, tram: 28, train: 74, metro: 66, ferry: 34 }[v.mode] * k, x = v.x + long * Math.sin(a), z = v.z - long * Math.cos(a), y = LAB.ground(x, z) + 2.4;
    const at = LAB.camera.position.clone().set(x, y, z).project(LAB.camera);
    if (Math.abs(at.x) > 1 || Math.abs(at.y) > 1 || at.z > 1) return false;
    const far = Math.hypot(x - p.x, z - p.z);
    // Roofs are known in cells of two metres. Walls beside the lens count as clearance.
    for (let d = 8; d < far - 4; d += 2.5) if (LAB.roof(p.x + (x - p.x) * d / far, p.z + (z - p.z) * d / far, false) > p.y + (y - p.y) * d / far) return false;
    let open = true;
    for (let d = 5; d < far - 4 && open; d += 9) LAB.crowns(p.x + (x - p.x) * d / far, p.z + (z - p.z) * d / far, 9, (tx, tz, r, h) => {
      const along = ((tx - p.x) * (x - p.x) + (tz - p.z) * (z - p.z)) / far, off = Math.abs((tx - p.x) * (z - p.z) - (tz - p.z) * (x - p.x)) / far, up = p.y + (y - p.y) * along / far - LAB.ground(tx, tz);
      if (along > 1 && along < far - 4 && off < 0.5 * r && up > 0.24 * h && up < h) open = false;
    });
    return open;
  });
  const finish = () => {
    if (!now) return;
    if (!now.pictures.length) now.pictures.push(keep());
    const { pictures, ride, ...facts } = now, pick = (k) => pictures[Math.min(pictures.length - 1, Math.round(k * (pictures.length - 1)))].toDataURL("image/jpeg", 0.88);
    shots.push({ ...facts, seconds: (LAB.now - now.at) / 1000, pictures: [pick(0), pick(0.5), pick(1)] });
  };
  while (LAB.now - from < seconds * 1000) {
    const film = LAB.film(), slow = film.ahead && film.director.armed === undefined;
    for (let i = 0; i < (slow ? Math.max(1, speed / 4) : speed); i++) {
      LAB.tick(steps);
      const film = LAB.film();
      if (!film) throw Error("The film ended by itself");
      const { shot, lens } = film, time = LAB.time();
      // The recording begins again and everything jumps. A live feed never does.
      if (now && time < clock - 5) now.seam = true;
      clock = time;
      if (!shot) { first = LAB.now - from; continue; }
      const { director } = film, held = `${director.plan?.name ?? "-"}|${director.armed ? director.armed.wait().toFixed(1) : "-"}`;
      if (now && held !== now.held) (now.trace ??= []).push(`${film.age.toFixed(1)} ${now.held = held}`);
      const p = lens.eye, cut = now?.shot !== shot.name || film.age < 0.02;
      if (cut) {
        finish();
        // temporal.js collects its image anew after a jump of 50 m or a turn of 20
        // degrees. A smaller cut would begin with traces of the shot before.
        const quarter = LAB.camera.quaternion, stale = !!stood && Math.hypot(stood.x - p.x, stood.y - p.y, stood.z - p.z) < 50 && Math.abs(stood.turn.dot(quarter)) > 0.985;
        const looks = [0.25, 0.5, 1].map((k) => [p.x + (lens.aim.x - p.x) * k, p.z + (lens.aim.z - p.z) * k]).map(([x, z]) => LAB.standing(x, z) || LAB.ground(x, z) < 0.3); // or open sea
        now = { shot: shot.name, kind: shot.kind, height: shot.height, lens: shot.lens, pace: shot.pace, caption: shot.caption, at: LAB.now, x: Math.round(p.x), z: Math.round(p.z),
          standing: looks.every(Boolean) && LAB.standing(p.x, p.z), wall: 99, ground: 99, tree: 99, vehicle: 99, jerk: 0, swerve: 0, fov: [], pictures: [], drawn: 0, subject: shot.subject, seen: 0, n: 0, stale };
        last = undefined;
      }
      for (let r = 0; r <= 4 && r < now.wall; r += 0.5) for (let a = 0; a < 6.28; a += 0.7) if (LAB.roof(p.x + r * Math.sin(a), p.z + r * Math.cos(a), false) > p.y) { now.wall = r; break; }
      now.ground = Math.min(now.ground, p.y - LAB.ground(p.x, p.z));
      LAB.crowns(p.x, p.z, 14, (x, z, r, h) => { const up = p.y - LAB.ground(x, z), away = Math.hypot(x - p.x, z - p.z); now.tree = Math.min(now.tree, up < 0.24 * h - 0.4 ? away - 0.4 : Math.max(away - r, up - h)); });
      for (const v of LAB.vehicles()) {
        if (v.id === shot.aboard) continue;
        if (Math.abs(v.x - p.x) > 60 || Math.abs(v.z - p.z) > 60) continue;
        const a = v.angle * Math.PI / 180, dx = p.x - v.x, dz = p.z - v.z, half = { bus: 6.5, tram: 14, train: 37, metro: 33, ferry: 17 }[v.mode];
        const along = Math.max(0, Math.abs(dx * Math.sin(a) - dz * Math.cos(a)) - half), across = Math.max(0, Math.abs(dx * Math.cos(a) + dz * Math.sin(a)) - 1.3);
        now.vehicle = Math.min(now.vehicle, Math.hypot(along, across, Math.max(0, p.y - LAB.ground(v.x, v.z) - 3.6)));
      }
      // How far the camera is from where an even movement would have put it.
      if (last?.before) { const dt = steps / 1000, a = ["x", "y", "z"].map((k) => (p[k] - 2 * last[k] + last.before[k]) / dt / dt); now.jerk = Math.max(now.jerk, Math.hypot(...a)); }
      stood = { x: p.x, y: p.y, z: p.z, turn: LAB.camera.quaternion.clone() };
      last = { ...p, before: last && { x: last.x, y: last.y, z: last.z } };
      // The same for the vehicle, whose position report may jump by itself.
      const ride = shot.subject && LAB.vehicles().find((v) => v.id === shot.subject);
      if (ride) {
        const dt = steps / 1000, [a, b] = now.ride ?? [];
        if (a && b) now.swerve = Math.max(now.swerve, Math.hypot(ride.x - 2 * a.x + b.x, ride.z - 2 * a.z + b.z) / dt / dt);
        now.ride = [{ x: ride.x, z: ride.z }, a];
      }
      now.n++;
      if (shot.aboard || (shot.subject && shown(LAB.vehicles().find((v) => v.id === shot.subject), p))) now.seen++;
      if (now.fov.at(-1) !== Math.round(lens.fov)) now.fov.push(Math.round(lens.fov));
      const age = (LAB.now - now.at) / 1000;
      // The first ones are covered by the last picture of the shot before.
      if (age - now.drawn > 0.6 || (!now.pictures.length && age > 0.25)) { now.pictures.push(keep()); now.drawn = age; }
    }
    await frame();
  }
  finish();
  return { shots, first, counts: LAB.film().director.counts, took: LAB.real() - start };
}

// Presses a key in the middle of a shot and follows the camera for three seconds.
async function takeOver(times) {
  const { LAB } = window, { camera } = LAB, rows = [], step = 1000 / 60, frame = () => new Promise((done) => setTimeout(done, 0));
  const pose = () => { const e = camera.matrixWorld.elements; return { eye: [e[12], e[13], e[14]], way: [-e[8], -e[9], -e[10]], lens: camera.fov }; };
  const apart = (a, b) => ({ eye: Math.hypot(...a.eye.map((v, i) => v - b.eye[i])), turn: Math.acos(Math.min(1, a.way.reduce((s, v, i) => s + v * b.way[i], 0))) * 180 / Math.PI, lens: 100 * Math.abs(Math.log(a.lens / b.lens)) });
  const seen = new Set();
  while (rows.length < times) {
    if (!LAB.film()) document.querySelector("#flyover").click();
    for (let i = 0; !LAB.film()?.shot || LAB.film().age < 2.5 || (seen.has(LAB.film().shot.kind + LAB.film().shot.lens) && i < 3000); i++) { LAB.tick(1000 / 30); if (i % 8 === 0) await frame(); }
    const { shot } = LAB.film(), row = { name: shot.name, eye: 0, turn: 0, lens: 0 };
    seen.add(shot.kind + shot.lens);
    LAB.tick(step);
    const start = pose();
    let last = start;
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "x", bubbles: true }));
    document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "x", bubbles: true }));
    for (let i = 0; i < 180; i++) {
      LAB.tick(step);
      const now = pose(), by = apart(now, last);
      for (const key of ["eye", "turn", "lens"]) row[key] = Math.max(row[key], by[key]);
      last = now;
      if (i % 8 === 0) await frame();
    }
    row.rest = apart(last, start).eye;
    if (LAB.film()) throw Error("A key did not end the film");
    rows.push(row);
  }
  return rows;
}

const names = say.sky.split(",");
try {
  for (const sky of names) {
    const query = [`sky=${skies[sky] ?? sky}`, "recording", say.weather, Number(say.hand) && "motion", say.gpu && "webgpu"].filter(Boolean).join("&");
    const visit = await openPage(browser, server.url, { query, size, density: 1 });
    if (say.still) await visit.page.emulateMedia({ reducedMotion: "reduce" });
    await settle(visit, 90000).catch((error) => console.log(error.message));
    const w = say.phone ? 292 : 640, h = Math.round(w * size[1] / size[0]);
    const seen = await visit.page.evaluate(watch, { seconds: Number(say.minutes) * 60, speed: Number(say.speed), width: w, height: h, seed: Number(say.seed) });
    if (Number(say.hand)) for (const row of await visit.page.evaluate(takeOver, Number(say.hand))) {
      console.log(`  taken over from ${row.name}: eye ${row.eye.toFixed(2)} m, turn ${row.turn.toFixed(2)}°, lens ${row.lens.toFixed(1)} % at most between two frames; rest ${row.rest.toFixed(1)} m away after 3 s`);
      if (row.eye > 1.5 || row.turn > 3 || row.lens > 7) faults.push(`${sky}: the picture jumps when the camera is taken from ${row.name}`);
    }
    for (const fault of visit.faults) if (!/Tile unavailable|needs streets/.test(fault)) faults.push(sky + ": " + fault);
    await visit.close();
    const name = [sky.replace(/\W+/g, "-"), say.weather, say.phone && "phone", say.still && "still", say.seed].filter(Boolean).join("-");
    await sheets(name, seen.shots, w, h);
    report(name, seen);
  }
} finally {
  await browser.close();
  server.close();
}
for (const fault of new Set(faults)) console.error("FAILED " + fault);
process.exit(faults.length ? 1 : 0);

async function sheets(name, shots, w, h) {
  const rows = Number(say.rows), wide = say.middle ? 1 : 3, across = say.middle ? (say.phone ? 6 : 3) : say.phone ? 2 : 1;
  for (let i = 0, page = 1; i < shots.length; i += rows * across, page++) {
    const part = shots.slice(i, i + rows * across), canvas = createCanvas(w * wide * across, h * Math.ceil(part.length / across)), c = canvas.getContext("2d");
    for (const [k, shot] of part.entries()) {
      const left = (k % across) * wide * w, top = Math.floor(k / across) * h, images = await Promise.all((say.middle ? [shot.pictures[1]] : shot.pictures).map((p) => loadImage(Buffer.from(p.split(",")[1], "base64"))));
      images.forEach((image, n) => c.drawImage(image, left + n * w, top, w, h));
      c.font = "bold 15px sans-serif";
      const words = `${i + k + 1}  ${shot.shot}  ${shot.seconds.toFixed(1)} s  ${shot.fov[0]}°`;
      c.fillStyle = "#000a";
      c.fillRect(left, top, c.measureText(words).width + 16, 24);
      c.fillStyle = "#fff";
      c.fillText(words, left + 8, top + 17);
    }
    writeFileSync(join(say.out, `${name}-${page}.jpg`), canvas.toBuffer("image/jpeg", 88));
  }
  writeFileSync(join(say.out, name + ".json"), JSON.stringify(shots.map(({ pictures, ...facts }) => facts), null, 1));
}

function report(name, { shots, first, counts, took }) {
  const kinds = {}, whole = shots.slice(0, -1), least = (key) => shots.reduce((a, b) => (a[key] <= b[key] ? a : b));
  for (const { kind } of shots) kinds[kind] = (kinds[kind] ?? 0) + 1;
  const long = whole.map(({ seconds }) => seconds), same = shots.filter((s, i) => i && ["height", "lens", "pace"].every((key) => s[key] === shots[i - 1][key]));
  console.log(`\n${name}: ${shots.length} shots in ${say.minutes} minutes, ${(took / 1000).toFixed(0)} s to watch, first picture after ${((first ?? 0) / 1000).toFixed(1)} s`);
  console.log(`  length ${Math.min(...long).toFixed(1)} to ${Math.max(...long).toFixed(1)} s, middle ${median(long).toFixed(1)} s   ${new Set(shots.map((s) => s.shot)).size} different   ${same.length} like the one before`);
  console.log("  " + Object.entries(kinds).map(([k, n]) => `${k} ${n}`).join(", ") + "   " + JSON.stringify(counts));
  for (const [key, limit] of [["wall", 0.5], ["ground", 0.4], ["tree", 0], ["vehicle", 0.8]]) {
    const worst = least(key);
    console.log(`  nearest ${key}: ${worst[key].toFixed(2)} m in ${worst.shot}`);
    for (const s of shots) if (s[key] < limit) faults.push(`${name}: ${s.shot} at ${s.x},${s.z} comes to ${s[key].toFixed(2)} m of a ${key}`);
  }
  const rough = [...shots].sort((a, b) => b.jerk - a.jerk);
  console.log(`  roughest: ${rough.slice(0, 5).map((s) => `${s.shot} ${s.jerk.toFixed(0)} m/s² (its vehicle ${s.swerve.toFixed(0)})`).join(", ")}`);
  // A tenth of a metre from one picture to the next.
  for (const s of rough) if (!s.seam && s.jerk > (s.kind === "window" ? Math.max(90, 1.5 * s.swerve) : 90)) faults.push(`${name}: ${s.shot} jolts, ${s.jerk.toFixed(0)} m/s², its vehicle ${s.swerve.toFixed(0)}`);
  const live = shots.filter((s) => s.subject);
  if (live.length) console.log(`  subject in the picture: ${live.map((s) => `${s.shot} ${Math.round(100 * s.seen / s.n)} %`).join(", ")}`);
  // A hold is about the people at the stop. Its tram may come late. The last
  // shot is cut short by the end of the watch.
  for (const s of live) if (!s.seam && s !== shots.at(-1) && s.kind !== "hold" && s.seen < (s.kind === "kerb" ? 0.25 : 0.5) * s.n) faults.push(`${name}: ${s.shot} shows its subject for only ${Math.round(100 * s.seen / s.n)} % of the time`);
  for (const s of whole) if (!s.seam && s.seconds < 3) faults.push(`${name}: ${s.shot} lasts only ${s.seconds.toFixed(1)} s`);
  for (const s of shots) if (s.stale) faults.push(`${name}: the cut to ${s.shot} is too small to clear the picture of the shot before`);
  for (const s of shots) if (!s.standing) faults.push(`${name}: cut to ${s.shot} before its streets stood`);
}
