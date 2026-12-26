// Does presentation/behind-houses.js leave out anything that can be seen?
//   node tools/hidden-check.js [--at 245,420 --at 460,740] [--eyes 40] [--sky day] [--shot folder]
//   node tools/hidden-check.js --hall      eyes in the great hall of the station, looking out
//   node tools/hidden-check.js --way walk|ride|flight|drag [--seconds 60]
// Puts the eye on streets, squares, tracks and in the air around each place,
// off the middle of the answer as in motion, looks to all four sides and draws
// the same instant with everything and without what is said to be hidden. Any
// pixel that differs is a mistake, unless it changes only because meshes are drawn in several ranges (see `wrap`). Says as well how much was left out.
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
let wrong = 0, shades = 0, faint = 0;
// Ten pixels by a few of 255 levels nobody sees. On the walk 12 of 241 eyes had such a rest that no
// picture with everything explained. Traced on 26 December: four of five pieces of ground and trees
// that made it do not even lie on the ray through the pixel, a treetop 3.5 km away may.
const judge = (r, more = "") => {
  if (r.pixels <= 30 && r.most <= 8) { faint++; return console.log(`faint at ${r.eye}: ${r.pixels} values, up to ${r.most}${more}`); }
  wrong++; console.log(`WRONG at ${r.eye}: ${r.pixels} values, up to ${r.most}${more}`);
};
// Values that differ from the whole picture: with things left out, and in the pictures with everything.
const tellSpread = async (p) => {
  const rows = await p.page.evaluate(() => globalThis.__spread ?? []), middle = (list) => list.sort((a, b) => a - b)[list.length >> 1];
  if (rows.length) console.log(`${rows.length} pictures differ at all, the median in ${middle(rows.map((r) => r[0]))} values; with everything drawn in other ranges ${middle(rows.flatMap((r) => r.slice(1)))}`);
};
// In the page.
async function prepare({ x, z, side, seed, hall }) {
  const [{ lookAhead, withoutHidden, hidingNow }, { terrainLayer, sceneryVersion }, { housesStand }] = await Promise.all(["/presentation/behind-houses.js", "/aerial-cache.js", "/world.js"].map((m) => import(m)));
  const { indoorCeiling } = await import("/domain/indoors.js"), { renderer, scene, camera } = LAB, card = renderer.getContext();
  if (hall && indoorCeiling(138.7, 367.6) === -Infinity) throw Error("The hall is not there");
  const target = new __three.WebGLRenderTarget(side, side, { samples: 4 }), lens = camera.clone();
  lens.clearViewOffset();
  Object.assign(lens, { fov: 91, aspect: 1, near: .3 });
  lens.updateProjectionMatrix();
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647, wait = (ms) => new Promise((done) => setTimeout(done, ms));
  // A mesh that leaves pieces out is drawn in several ranges, and that alone changes some pixels by
  // a shade or two: measured on 26 December, a lawn 40 m away with a piece left out 250 m away. That is
  // no gap. So there are more whole pictures, one as ever, and one in the same ranges with everything
  // else drawn after them: the pieces between and beside them, whole meshes, and all copies.
  // How little that means is measured each time: six more whole pictures have their ranges drawn by lot.
  const { veil } = await import("/survey-view.js"), several = renderer.extensions.get("WEBGL_multi_draw"), ranges = several.multiDrawElementsWEBGL.bind(several);
  const wrapped = new WeakSet();
  // 1: the ranges of the picture with the gaps, then the rest. 2: any ranges at all.
  let filling = 0, first, drawn;
  several.multiDrawElementsWEBGL = (mode, counts, a, type, starts, b, n) => {
    if (drawn) for (let i = 0; i < n; i++) drawn.push([starts[b + i], counts[a + i]]);
    ranges(mode, counts, a, type, starts, b, n);
  };
  const bare = (act) => { const { table, planes } = veil; veil.table = veil.planes = null; try { return act(); } finally { veil.table = table; veil.planes = planes; } };
  const wrap = (mesh) => {
    wrapped.add(mesh);
    const { onBeforeRender: before, onAfterRender: after, intersectsFrustum: inside } = mesh, { geometry } = mesh;
    // What three.js draws in several passes itself is drawn whole.
    const simple = (group, material) => !group && !material.wireframe && !(material.transparent && material.side === __three.DoubleSide && !material.forceSinglePass);
    if (inside) mesh.intersectsFrustum = function (view) { return filling ? bare(() => inside.call(this, view)) : inside.call(this, view); };
    mesh.onBeforeRender = function (...all) {
      const total = Math.min(geometry.drawRange.count, geometry.index?.count ?? Infinity);
      if (!filling || !simple(all[5], all[4])) return void (filling ? bare(() => before.apply(this, all)) : before.apply(this, all));
      if (filling === 2) {
        bare(() => before.apply(this, all));
        geometry.setDrawRange(0, Math.min(total, 96 * Math.ceil(40 * random())));
        first = { start: 0, count: geometry.drawRange.count, total };
        return;
      }
      before.apply(this, all);
      // With nothing left there would be no program to draw the rest with.
      if (!geometry.drawRange.count) geometry.setDrawRange(0, total);
      first = { start: geometry.drawRange.start, count: geometry.drawRange.count, total };
    };
    mesh.onAfterRender = function (...all) {
      if (!filling || !simple(all[5], all[4])) return after.apply(this, all);
      const { BYTES_PER_ELEMENT: bytes } = geometry.index.array, { setDrawRange } = geometry, single = [];
      if (filling === 2) {
        // As when a program is missing, it only puts its things back.
        after.call(this, Object.create(renderer, { missed: { value: true } }), ...all.slice(1));
        const sizes = [], from = [];
        for (let at = first.count; at < first.total;) { const n = Math.min(first.total - at, 96 * Math.ceil(400 * random() ** 3)); from.push(at * bytes); sizes.push(n); at += n; }
        if (from.length) ranges(card.TRIANGLES, Int32Array.from(sizes), 0, bytes === 2 ? card.UNSIGNED_SHORT : card.UNSIGNED_INT, Int32Array.from(from), 0, from.length);
        return;
      }
      drawn = [];
      // Meshes without the extension draw their other ranges one by one, and then put the first back.
      geometry.setDrawRange = function (start, count) { single.push([start * bytes, count]); setDrawRange.call(this, start, count); };
      try { after.apply(this, all); } finally { delete geometry.setDrawRange; }
      drawn.push(...single.slice(0, -1));
      const sizes = [], from = [], before = [[first.start * bytes, first.count], ...drawn, [first.total * bytes, 0]];
      drawn = undefined;
      let end = 0;
      for (const [start, count] of before) { if (start > end) { from.push(end); sizes.push((start - end) / bytes); } end = Math.max(end, start + count * bytes); }
      if (from.length) ranges(card.TRIANGLES, Int32Array.from(sizes), 0, bytes === 2 ? card.UNSIGNED_SHORT : card.UNSIGNED_INT, Int32Array.from(from), 0, from.length);
    };
  };
  const draw = async (hide, fill = 0) => {
    const shown = [];
    scene.traverse((m) => { if (m.visible) shown.push(m); if (m.isMesh && m.clusters && m.geometry.index && !m.isInstancedMesh && !wrapped.has(m)) wrap(m); });
    renderer.setRenderTarget(target);
    // Three.js counts lists of copies whole, the context counts what is drawn of them.
    const once = () => { const { draws, triangles } = card.counts; renderer.render(scene, lens); return { calls: card.counts.draws - draws, triangles: card.counts.triangles - triangles }; };
    let counts;
    if (hide) withoutHidden(renderer, lens, () => {
      if (fill) { filling = fill; veil.hides = null; for (const m of shown) m.visible = true; }
      try { counts = once(); } finally { filling = 0; }
    }); else counts = once();
    const bytes = new Uint8Array(side * side * 4);
    await renderer.readRenderTargetPixelsAsync(target, 0, 0, side, side, bytes);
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
  // What has no shader for this target yet is missing in a picture, and then nothing is left out.
  const complete = async () => { await draw(false); for (let k = 0; k < 200 && (renderer.absent() > 0 || card.waiting > 0 || card.missing > 0); k++) { LAB.now += 1000; await wait(5); await draw(false); } };
  let now = 1e7;
  const spread = globalThis.__spread = [];
  const compare = async (whole, some) => {
    const at = [];
    let most = 0;
    for (let i = 0; i < whole.bytes.length; i++) if (i % 4 < 3 && Math.abs(whole.bytes[i] - some.bytes[i]) > 1) at.push(i);
    if (!at.length) return { pixels: 0, most, split: 0 };
    // Seven more pictures with everything in them. What lies within their spread tells of no gap.
    // For a few values left over, up to sixty more. A real gap stays outside of all of them.
    const low = whole.bytes.slice(), high = whole.bytes.slice(), off = [];
    let filled = Infinity, gaps = at;
    for (let k = 0; gaps.length && (k < 7 || k < 67 && gaps.length < 100); k++) {
      const all = await draw(true, k ? 2 : 1);
      filled = Math.min(filled, all.triangles);
      let n = 0;
      for (let i = 0; i < low.length; i++) if (i % 4 < 3) { const v = all.bytes[i]; if (Math.abs(v - whole.bytes[i]) > 1) n++; if (v < low[i]) low[i] = v; if (v > high[i]) high[i] = v; }
      if (k < 7) off.push(n);
      gaps = at.filter((i) => some.bytes[i] < low[i] - 1 || some.bytes[i] > high[i] + 1);
    }
    for (const i of gaps) most = Math.max(most, Math.abs(whole.bytes[i] - some.bytes[i]));
    spread.push([at.length, ...off]);
    return { pixels: gaps.length, most, split: at.length - gaps.length, filled };
  };
  // The lens of the app, for the pictures along a way.
  globalThis.__pair = async () => {
    lens.copy(camera, false);
    lens.aspect = 1;
    lens.updateProjectionMatrix();
    lens.updateMatrixWorld(true);
    if (!hidingNow(lens.getWorldPosition(new __three.Vector3())).ready) return;
    await complete();
    const whole = await draw(false), some = await draw(true), again = await draw(false);
    const { pixels, most, split, filled } = await compare(whole, some);
    let noise = 0;
    for (let i = 0; i < whole.bytes.length; i++) if (i % 4 < 3 && Math.abs(whole.bytes[i] - again.bytes[i]) > 1) noise++;
    return { pixels, most, split, filled, noise, all: whole.triangles, left: some.triangles, calls: whole.calls, callsLeft: some.calls, eye: camera.position.toArray().map((v) => +v.toFixed(1)), ...(pixels ? { whole: picture(whole), some: picture(some) } : {}) };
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
    const row = { high, eye: lens.position.toArray().map((v) => +v.toFixed(2)), absent: 0, all: 0, left: 0, calls: 0, callsLeft: 0, pixels: 0, split: 0, most: 0 };
    for (let turn = 0; turn < 4; turn++) {
      lens.rotation.set(0, turn * Math.PI / 2, 0);
      lens.updateMatrixWorld(true);
      await complete();
      const whole = await draw(false), some = await draw(true);
      const { pixels, most, split, filled } = await compare(whole, some);
      row.absent += renderer.absent(); row.all += whole.triangles; row.left += some.triangles; row.calls += whole.calls; row.callsLeft += some.calls;
      row.pixels += pixels; row.split += split; if (filled < whole.triangles) row.short = `${filled} of ${whole.triangles}`; row.most = Math.max(row.most, most);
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
  const name = await p.page.evaluate(ways, say.way), pictures = [];
  // The eye first has to come down from where the page was opened.
  const arrived = await p.page.evaluate(async () => {
    for (let n = 0; n < 90; n++) { await LAB.run(30); const { x, z, distance } = LAB.aim(), at = LAB.camera.position; if (Math.hypot(at.x - x, at.z - z) < 1.3 * distance + 1 && at.y - LAB.ground(at.x, at.z) < .6 * distance + 4) return true; }
  });
  if (!arrived) { wrong++; console.log("WRONG: the eye never came to where the way begins"); }
  const start = Date.now();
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
  shades += pictures.filter((r) => r.split).length;
  for (const r of pictures) if (r.filled < r.all) judge({ ...r, pixels: `only ${r.filled} of ${r.all} triangles in the picture to compare with, ${r.pixels}` });
  for (const r of faults) judge(r, `, ${r.noise} without any change`);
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
      await tellSpread(p);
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
    shades += found.rows.filter((r) => r.split).length;
    for (const r of found.rows) if (r.short) judge({ ...r, pixels: `only ${r.short} triangles in the picture to compare with, ${r.pixels}` });
    for (const r of found.rows.filter((r) => r.pixels)) judge(r);
    if (say.shot) { mkdirSync(say.shot, { recursive: true }); found.bad.forEach((b, i) => { for (const k of ["whole", "some"]) writeFileSync(join(say.shot, `${at}-${i}-${b.eye.join("_")}-turn${b.turn}-${k}.png`), Buffer.from(b[k], "base64")); }); }
    for (const fault of p.faults) console.log("FAULT", fault);
    await tellSpread(p);
    await p.close();
  }
  console.log((wrong ? wrong + " eyes see a gap" : "Nothing that can be seen is missing") + (faint ? `, ${faint} eyes have a faint rest` : "") + (shades ? `. At ${shades} eyes pixels change only because meshes are drawn in several ranges` : ""));
  process.exitCode = wrong ? 1 : 0;
} finally {
  await browser.close();
  await server.close();
}
