// Does presentation/behind-houses.js leave out anything that can be seen?
//   node tools/hidden-check.js [--at 245,420 --at 460,740] [--eyes 40] [--sky day] [--shot folder]
//   node tools/hidden-check.js --hall      eyes in the great hall of the station, looking out
//   node tools/hidden-check.js --way walk|ride|flight|drag [--seconds 60]
// Puts the eye on streets, squares, tracks and in the air around each place,
// off the middle of the answer as in motion, looks to all four sides and draws
// the same instant with everything and without what is said to be hidden. Any
// pixel that differs is a mistake. Says as well how much was left out.
// A way moves the camera of the app itself, a walker's pace on Kaivokatu, beside a
// recorded tram, up over the roofs and down again, or turned and dragged to and fro as
// fast as a hand does it, and compares every tenth picture.
import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "./browser.js";
import { createServer } from "vite";
import { alone, hooks, openPage, pin, settle, skies } from "./stage.js";

const { values: say } = parseArgs({ options: {
  at: { type: "string", multiple: true, default: ["245,420"] }, eyes: { type: "string", default: "40" }, sky: { type: "string", default: "day" },
  shot: { type: "string" }, side: { type: "string", default: "1000" }, seconds: { type: "string", default: "90" }, seed: { type: "string", default: "1" }, way: { type: "string" }, hall: { type: "boolean" },
} });
if (say.hall) say.at = ["139,370"];
const root = resolve(import.meta.dirname, "..");
const server = await createServer({
  root, configFile: join(root, "vite.config.js"), logLevel: "error", cacheDir: join(tmpdir(), "hidden-work" + root.replaceAll("/", "-")),
  plugins: [hooks(root), { name: "three", enforce: "pre", transform(code, id) {
    if (id.split("?")[0] === join(root, "main.js")) return 'import * as __all from "three";globalThis.__three = __all;\n' + code;
  } }],
  server: { port: 4393, strictPort: false, host: "127.0.0.1", hmr: false, fs: { strict: false }, watch: null },
});
await server.listen();
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", alone] });
let wrong = 0;
// In the page.
async function prepare({ x, z, side, seed, hall }) {
  const [{ lookAhead, withoutHidden, hidingNow }, { terrainLayer, sceneryVersion }, { housesStand }] = await Promise.all(["/presentation/behind-houses.js", "/aerial-cache.js", "/world.js"].map((m) => import(m)));
  const { indoorCeiling } = await import("/domain/indoors.js"), { renderer, scene, camera } = LAB, { info } = renderer;
  if (hall && indoorCeiling(138.7, 367.6) === -Infinity) throw Error("The hall is not there");
  const target = new __three.WebGLRenderTarget(side, side, { samples: 4 }), lens = camera.clone();
  lens.clearViewOffset();
  Object.assign(lens, { fov: 91, aspect: 1, near: .3 });
  lens.updateProjectionMatrix();
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647, wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const draw = (hide) => {
    renderer.setRenderTarget(target);
    const once = () => { info.autoReset = false; info.reset(); renderer.render(scene, lens); info.autoReset = true; return { calls: info.render.calls, triangles: info.render.triangles }; };
    let counts;
    if (hide) withoutHidden(renderer, lens, () => { counts = once(); }); else counts = once();
    const bytes = new Uint8Array(side * side * 4);
    renderer.readRenderTargetPixels(target, 0, 0, side, side, bytes);
    renderer.setRenderTarget(null);
    return { bytes, ...counts };
  };
  const picture = ({ bytes }) => {
    const c = document.createElement("canvas"); c.width = c.height = side;
    const image = new ImageData(new Uint8ClampedArray(bytes), side, side);
    for (let i = 3; i < image.data.length; i += 4) image.data[i] = 255;
    c.getContext("2d").putImageData(image, 0, 0);
    return c.toDataURL("image/png").split(",")[1];
  };
  let now = 1e7;
  // The lens of the app, for the pictures along a way.
  globalThis.__pair = async () => {
    lens.copy(camera, false);
    lens.aspect = 1;
    lens.updateProjectionMatrix();
    lens.updateMatrixWorld(true);
    if (!hidingNow(lens.getWorldPosition(new __three.Vector3())).ready) return;
    const whole = draw(false), some = draw(true), again = draw(false);
    let pixels = 0, most = 0, noise = 0;
    for (let i = 0; i < whole.bytes.length; i++) if (i % 4 < 3) {
      const d = Math.abs(whole.bytes[i] - some.bytes[i]);
      if (d > 1) { pixels++; if (d > most) most = d; }
      if (Math.abs(whole.bytes[i] - again.bytes[i]) > 1) noise++;
    }
    return { pixels, most, noise, all: whole.triangles, left: some.triangles, calls: whole.calls, callsLeft: some.calls, eye: camera.position.toArray().map((v) => +v.toFixed(1)), ...(pixels ? { whole: picture(whole), some: picture(some) } : {}) };
  };
  globalThis.__ready = () => hidingNow(camera.position).ready;
  globalThis.__look = async (n) => {
    const high = hall ? 1.7 : [1.7, 1.7, 3, 6, 14, 30][n % 6], c = camera.position.clone(), bad = [];
    for (let k = 0; k < 400; k++) {
      c.x = x + 260 * (random() - .5); c.z = z + 260 * (random() - .5);
      const ground = LAB.ground(c.x, c.z);
      c.y = ground + high;
      if (hall) { if (indoorCeiling(c.x, c.z) > -Infinity) break; continue; }
      // In the open, as every camera is.
      if ([-1.5, 0, 1.5].every((u) => [-1.5, 0, 1.5].every((w) => !(LAB.roof(c.x + u, c.z + w) > ground + 1)))) break;
    }
    for (let k = 0; k < 100 && !(k && hidingNow(c).ready); k++) { lookAhead(c, terrainLayer, sceneryVersion(), housesStand(), now += 1000); await wait(15); }
    const a = 6.283 * random(), r = 1.98 * Math.sqrt(random());
    lens.position.set(c.x + r * Math.sin(a), c.y + .5 * random(), c.z + r * Math.cos(a));
    if (!hidingNow(lens.position).ready) return { bad, state: { ...hidingNow(), table: null } };
    const row = { high, eye: lens.position.toArray().map((v) => +v.toFixed(2)), absent: 0, all: 0, left: 0, calls: 0, callsLeft: 0, pixels: 0, most: 0 };
    for (let turn = 0; turn < 4; turn++) {
      lens.rotation.set(0, turn * Math.PI / 2, 0);
      lens.updateMatrixWorld(true);
      draw(false);
      // What was missing is forgotten after five seconds, and the clock stands still.
      for (let k = 0; k < 200 && renderer.absent() > 0; k++) { LAB.now += 1000; await wait(5); draw(false); }
      const whole = draw(false), some = draw(true);
      let pixels = 0, most = 0;
      for (let i = 0; i < whole.bytes.length; i++) { const d = Math.abs(whole.bytes[i] - some.bytes[i]); if (d > 1 && i % 4 < 3) { pixels++; if (d > most) most = d; } }
      row.absent += renderer.absent(); row.all += whole.triangles; row.left += some.triangles; row.calls += whole.calls; row.callsLeft += some.calls;
      row.pixels += pixels; row.most = Math.max(row.most, most);
      if (pixels) bad.push({ eye: row.eye, turn, pixels, most, whole: picture(whole), some: picture(some) });
    }
    return { row, bad: bad.sort((p, q) => q.pixels - p.pixels), state: { ...hidingNow(), table: null } };
  };
}
// In the page: where the camera looks, by the seconds since the start.
function ways(way) {
  const start = LAB.now, seconds = () => (LAB.now - start) / 1000;
  let last;
  if (way === "walk") LAB.aim = () => ({ x: 300 - 1.4 * seconds(), z: 424 + .06 * seconds(), distance: 5, elevation: .12, yaw: 1.53 + .5 * Math.sin(seconds() / 4) });
  else if (way === "drag") LAB.aim = () => { const s = seconds(); return { x: 245 + 18 * Math.sin(1.1 * s), z: 420 + 9 * Math.sin(.63 * s), distance: 22 + 6 * Math.sin(.4 * s), elevation: .225, yaw: 1.53 + 3 * Math.sin(.7 * s) }; };
  else if (way === "flight") LAB.aim = () => { const s = seconds(); return { x: 245 + 9 * s, z: 420 + 11 * s, distance: 30 + 130 * Math.sin(Math.min(1, s / 40) * Math.PI) ** 2, elevation: .16 + .1 * Math.sin(s / 5), yaw: 1.53 + s / 9 }; };
  else {
    const near = (v) => Math.hypot(v.x - 0, v.z - 400), trams = LAB.vehicles().filter((v) => v.mode === "tram" || v.type === "tram"), { id } = (trams.length ? trams : LAB.vehicles()).sort((a, b) => near(a) - near(b))[0];
    LAB.aim = () => { const v = LAB.vehicles().find((v) => v.id === id); if (v) last = { x: v.x, z: v.z, distance: 9, elevation: .14, yaw: -v.angle * Math.PI / 180 + 2.2 }; return last; };
    return id;
  }
}
async function travel(p) {
  const name = await p.page.evaluate(ways, say.way), start = Date.now(), pictures = [];
  let frames = 0, ready = 0;
  while (Date.now() - start < Number(say.seconds) * 1000 && frames < 3000) {
    // First at the pace of the real clock, or the worker has more time than it gets.
    for (let i = 0; i < 10; i++) { frames++; ready += await p.page.evaluate(async () => { await LAB.run(1); return __ready() ? 1 : 0; }); }
    const pair = await p.page.evaluate(() => __pair());
    if (pair) pictures.push(pair);
  }
  const sum = (k) => pictures.reduce((n, r) => n + r[k], 0) / pictures.length, faults = pictures.filter((r) => r.pixels > r.noise);
  console.log(`${say.way}${name ? " beside " + name : ""}: ${(frames / 60).toFixed(0)} s, an answer in ${(100 * ready / frames).toFixed(0)} % of ${frames} pictures, ${pictures.length} compared from ${pictures[0]?.eye} to ${pictures.at(-1)?.eye}`);
  console.log(`triangles ${(sum("all") / 1e3).toFixed(0)}k, drawn ${(sum("left") / 1e3).toFixed(0)}k; draws ${sum("calls").toFixed(0)}, ${sum("callsLeft").toFixed(0)}; ${pictures.filter((r) => r.noise).length} pictures differ from themselves`);
  for (const r of faults) { wrong++; console.log(`WRONG at ${r.eye}: ${r.pixels} values, up to ${r.most}, ${r.noise} without any change`); }
  if (say.shot) { mkdirSync(say.shot, { recursive: true }); faults.slice(0, 6).forEach((b, i) => { for (const k of ["whole", "some"]) writeFileSync(join(say.shot, `${say.way}-${i}-${k}.png`), Buffer.from(b[k], "base64")); }); }
}
try {
  for (const at of say.at) {
    const [x, z] = at.split(",").map(Number);
    const p = await openPage(browser, url, { query: `sky=${skies[say.sky] ?? say.sky}`, view: { x, z, distance: 60, elevation: .3, yaw: .5 }, size: [900, 600] });
    const rest = await settle(p);
    await pin(p, 60);
    await p.page.evaluate(prepare, { x, z, side: Number(say.side), seed: Number(say.seed), hall: say.hall });
    console.log(`\n${at}, ${say.sky}: at rest after ${rest.toFixed(0)} s`);
    if (process.env.WHY) {
      await p.page.evaluate(() => __look(0));
      console.log(await p.page.evaluate(async () => {
        const { hidingThings, hidingNow } = await import("/presentation/behind-houses.js"), { renderer, scene } = LAB, out = {}, big = [];
        const path = (o) => { const n = []; for (; o; o = o.parent) if (o.name) n.push(o.name); return n.join("<"); };
        const table = hidingNow().table, count = (k) => { out[k] = (out[k] ?? 0) + 1; };
        for (const [mesh, thing] of hidingThings()) {
          let shown = true; for (let o = mesh; o; o = o.parent) if (!o.visible) shown = false;
          const hidden = table.hidden[thing.first], n = (mesh.geometry.index?.count ?? mesh.geometry.attributes.position?.count) / 3 * (mesh.count ?? mesh.geometry.instanceCount ?? 1);
          let part = 0; for (let i = thing.first + 1; i < thing.first + thing.size; i++) part += table.hidden[i];
          count((shown ? "shown " : "off ") + (hidden ? "hidden" : "open") + (renderer.knows(mesh) ? "" : " unknown") + (mesh.children.length ? " parent" : ""));
          if (shown && (!hidden || !renderer.knows(mesh))) big.push([Math.round(n), thing.size, part, hidden, renderer.knows(mesh), mesh.material.name, path(mesh), mesh.geometry.boundingSphere?.radius.toFixed(0)].join(" "));
        }
        let loose = 0; const looseList = {};
        scene.traverseVisible((m) => { if (m.isMesh && !hidingThings().has(m)) { loose++; const k = path(m) + " " + m.frustumCulled; looseList[k] = (looseList[k] ?? 0) + 1; } });
        return JSON.stringify(out) + "\n" + big.sort((a, b) => parseInt(b) - parseInt(a)).slice(0, 70).join("\n") + "\nloose " + loose + "\n" + JSON.stringify(looseList, null, 1);
      }));
    }
    if (say.way) {
      await travel(p);
      for (const fault of p.faults) console.log("FAULT", fault);
      await p.close();
      continue;
    }
    const found = { rows: [], bad: [], late: 0 }, start = Date.now();
    for (let n = 0; n < Number(say.eyes) && Date.now() - start < Number(say.seconds) * 1000; n++) {
      const { row, bad, state } = await p.page.evaluate((n) => __look(n), n);
      found.state = state;
      if (row) found.rows.push(row); else found.late++;
      found.bad.push(...bad.slice(0, 1));
    }
    console.log(`\n${at}, ${say.sky}: ${found.rows.length} eyes, ${found.late} without an answer, ${JSON.stringify({ ...found.state, table: undefined })}`);
    for (const high of [...new Set(found.rows.map((r) => r.high))].sort((a, b) => a - b)) {
      const of = found.rows.filter((r) => r.high === high), sum = (k) => of.reduce((n, r) => n + r[k], 0) / of.length;
      console.log(`${high} m above ground: ${(sum("all") / 1e3).toFixed(0)}k triangles all around, ${(sum("left") / 1e3).toFixed(0)}k drawn; ${sum("calls").toFixed(0)} draws, ${sum("callsLeft").toFixed(0)} drawn${sum("absent") ? "; not ready, so nothing left out in some" : ""}`);
    }
    for (const r of found.rows.filter((r) => r.pixels)) { wrong++; console.log(`WRONG at ${r.eye}: ${r.pixels} values, up to ${r.most}`); }
    if (say.shot) { mkdirSync(say.shot, { recursive: true }); found.bad.forEach((b, i) => { for (const k of ["whole", "some"]) writeFileSync(join(say.shot, `${at}-${i}-${b.eye.join("_")}-turn${b.turn}-${k}.png`), Buffer.from(b[k], "base64")); }); }
    for (const fault of p.faults) console.log("FAULT", fault);
    await p.close();
  }
  console.log(wrong ? wrong + " eyes see a gap" : "Nothing that can be seen is missing");
  process.exitCode = wrong ? 1 : 0;
} finally {
  await browser.close();
  await server.close();
}
