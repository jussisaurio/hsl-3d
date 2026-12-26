// What does each kind of thing cost the graphics card in the main picture?
//   node tools/replay-picture.js <version> [<version>] --view 300,500,1800,.6,.3 --sky day|dusk|night --size 402x714 --density .88
//   --only wall        times just the kinds with such a word, and the whole
//   --phone           with a touch screen, for which some shaders are others
//   --rounds 12 --times 40   how often, --builds <folder> keeps the builds, --write result.json
// Records the commands of one picture and then stops the page. After that every kind is
// drawn alone, 40 times in one go, with the timer of WebGPU around it. Leaving things out of
// a running page says nothing on a busy machine, this does: the best of 12 rounds repeats,
// since nothing but the card is in it. Two versions take turns, round by round.
// A kind is timed without the others in front of it. So the sum is more than the whole, and
// on a card with tiles (Apple, phones) that is most true of what fills many pixels.
// Corners: how often the card has to fetch one. Apart: how many of them differ in a draw,
// which is about how often it runs the vertex shader.
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "./browser.js";
import { alone, buildVersion, nameOf, openPage, pin, serve, settle, skies, versionOf } from "./stage.js";

// Runs in the page before the app: keeps what the main pass was told, and lets index
// buffers be read again.
export function listen() {
  const { createBuffer, createTexture } = GPUDevice.prototype, { createView } = GPUTexture.prototype, { beginRenderPass } = GPUCommandEncoder.prototype;
  const book = globalThis.replayBook = { armed: false, passes: [], tags: [], tag: "", createBuffer, createTexture, beginRenderPass, raw: {} }, owner = new WeakMap();
  const { requestDevice } = GPUAdapter.prototype;
  GPUAdapter.prototype.requestDevice = async function (...a) {
    const device = await requestDevice.apply(this, a);
    if (!device.features.has("timestamp-query")) throw Error("This browser has no timer for passes");
    return book.device = device;
  };
  GPUDevice.prototype.createBuffer = function (how) { return createBuffer.call(this, how.usage & GPUBufferUsage.INDEX ? { ...how, usage: how.usage | GPUBufferUsage.COPY_SRC } : how); };
  GPUTexture.prototype.createView = function (how) { const view = createView.call(this, how); owner.set(view, this); return view; };
  // For tools/card-owners.js, which draws the same things with counting programs.
  const { createShaderModule, createRenderPipeline, createRenderPipelineAsync } = GPUDevice.prototype, recipes = book.recipes = new WeakMap(), texts = book.texts = new WeakMap();
  GPUDevice.prototype.createShaderModule = function (how) { const module = createShaderModule.call(this, how); texts.set(module, how.code); return module; };
  GPUDevice.prototype.createRenderPipeline = function (how) { const made = createRenderPipeline.call(this, how); recipes.set(made, how); return made; };
  GPUDevice.prototype.createRenderPipelineAsync = async function (how) { const made = await createRenderPipelineAsync.call(this, how); recipes.set(made, how); return made; };
  // What a picture is drawn into again, and the clock for it.
  book.clock = () => book.own ??= (() => {
    const { device, main } = book, target = (format) => createTexture.call(device, { size: [main.width, main.height], format, sampleCount: 4, usage: GPUTextureUsage.RENDER_ATTACHMENT }).createView();
    return { colour: target(main.colour), depth: target(main.depth), set: device.createQuerySet({ type: "timestamp", count: 2 }),
      sum: createBuffer.call(device, { size: 16, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC }), read: createBuffer.call(device, { size: 16, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ }) };
  })();
  const passes = new WeakMap();
  for (const name of ["setPipeline", "setBindGroup", "setVertexBuffer", "setIndexBuffer", "setViewport", "setScissorRect", "setBlendConstant", "draw", "drawIndexed"]) {
    const old = book.raw[name] = GPURenderPassEncoder.prototype[name];
    GPURenderPassEncoder.prototype[name] = function (...a) {
      // The list of offsets is used again by the app.
      passes.get(this)?.list.push([name, name === "setBindGroup" && a[2] ? [a[0], a[1], Array.from(a[2].slice(a[3] ?? 0, (a[3] ?? 0) + (a[4] ?? a[2].length)))] : a]);
      return old.apply(this, a);
    };
  }
  GPUCommandEncoder.prototype.beginRenderPass = function (how) {
    const pass = beginRenderPass.call(this, how), colour = [...how.colorAttachments].find(Boolean), depth = how.depthStencilAttachment;
    if (!book.armed || !colour || !depth) return pass;
    const [c, d] = [owner.get(colour.view), owner.get(depth.view)];
    if (c.sampleCount !== 4) return pass;
    const one = { width: c.width, height: c.height, colour: c.format, depth: d.format, list: [] };
    passes.set(pass, one);
    book.passes.push(one);
    return pass;
  };
}

// Draws one picture with each command known by what it belongs to.
export async function record() {
  const { renderer } = LAB, gl = renderer.getContext(), book = replayBook, wide = gl.getExtension("WEBGL_multi_draw");
  const note = (n) => { if (book.armed && renderer.getRenderTarget()?.samples === 4) for (let i = 0; i < n; i++) book.tags.push(book.tag); };
  const several = (list, from, n) => { let sum = 0; for (let i = 0; i < n; i++) if (list[from + i] > 0) sum++; return sum; };
  const wrap = (on, name, count) => { const old = on[name]; on[name] = function (...a) { note(count(a)); return old.apply(this, a); }; };
  if (!book.wrapped) {
    book.wrapped = true;
    wrap(gl, "drawElements", (a) => a[1] > 0);
    wrap(gl, "drawArraysInstanced", (a) => a[2] > 0 && a[3] > 0);
    // Of the copies it may draw some ranges only, see clipCopies in survey-view.js.
    const some = gl.getExtension("HSL_copies");
    let chosen = null;
    if (some) { const { next } = some; some.next = (list) => { chosen = list && list.length / 2; next(list); }; }
    const taken = (fine) => { const n = chosen ?? 1; chosen = null; return fine ? n : 0; };
    wrap(gl, "drawElementsInstanced", (a) => taken(a[1] > 0 && a[4] > 0));
    wrap(gl, "drawArrays", (a) => taken(a[2] > 0));
    wrap(wide, "multiDrawArraysWEBGL", (a) => several(a[3], a[4], a[5]));
    wrap(wide, "multiDrawElementsWEBGL", (a) => several(a[1], a[2], a[6]));
    const { renderBufferDirect } = renderer;
    renderer.renderBufferDirect = function (camera, scene, geometry, material, object, group) {
      let name = "";
      for (let o = object; o && !name; o = o.parent) name = o.name.split(",")[0];
      book.tag = (name ? name + ": " : "") + Object.keys(geometry.attributes).join(" ").slice(0, 60);
      return renderBufferDirect.call(this, camera, scene, geometry, material, object, group);
    };
  }
  book.passes = [];
  book.tags = [];
  // A camera that stands still shows the houses of an earlier picture again. This one turns.
  const { aim, place } = LAB, view = aim?.() ?? place;
  let turn = 0;
  LAB.aim = () => ({ ...view, yaw: view.yaw + 2e-4 * turn });
  // The city draws nothing new while the card is behind.
  for (turn = 1; turn < 4; turn++) { LAB.tick(); gl.flush(); await book.device.queue.onSubmittedWorkDone(); }
  book.armed = true;
  LAB.tick();
  gl.flush();
  book.armed = false;
  LAB.aim = aim;
  const drawn = ({ list }) => list.filter(([name]) => name.startsWith("draw")).length, all = book.passes.reduce((sum, one) => sum + drawn(one), 0);
  if (!all || all !== book.tags.length) return { all, known: book.tags.length };
  let from = 0;
  for (const one of book.passes) one.tags = book.tags.slice(from, from += drawn(one));
  book.main = book.passes.reduce((a, b) => drawn(b) > drawn(a) ? b : a);
  return { all };
}

export async function count() {
  const { device, main, createBuffer } = replayBook, kinds = {}, indices = new Map();
  let n = 0, bound;
  for (const [name, a] of main.list) {
    if (name === "setIndexBuffer") bound = a;
    if (!name.startsWith("draw")) continue;
    const kind = kinds[main.tags[n]] ??= { draws: 0, triangles: 0, corners: 0, apart: 0 }, times = a[1] ?? 1;
    n++;
    kind.draws++;
    kind.corners += a[0] * times;
    kind.triangles += a[0] * times / 3;
    if (name === "draw") { kind.apart += a[0] * times; continue; }
    const [buffer, format] = bound;
    if (!indices.has(buffer)) {
      const copy = createBuffer.call(device, { size: buffer.size, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ }), e = device.createCommandEncoder();
      e.copyBufferToBuffer(buffer, 0, copy, 0, buffer.size);
      device.queue.submit([e.finish()]);
      await copy.mapAsync(GPUMapMode.READ);
      indices.set(buffer, new (format === "uint32" ? Uint32Array : Uint16Array)(copy.getMappedRange().slice(0)));
      copy.destroy();
    }
    kind.apart += new Set(indices.get(buffer).subarray(a[2] ?? 0, (a[2] ?? 0) + a[0])).size * times;
  }
  return { width: main.width, height: main.height, kinds };
}

// Milliseconds of one picture with this kind alone, with all of them or with none.
async function time([kind, times]) {
  const { device, main, raw, beginRenderPass } = replayBook, own = replayBook.clock(), e = device.createCommandEncoder(), stencil = /stencil/.test(main.depth) ? { stencilLoadOp: "clear", stencilStoreOp: "discard" } : {};
  device.pushErrorScope("validation");
  for (let i = 0; i < times; i++) {
    const stamps = { ...i ? {} : { beginningOfPassWriteIndex: 0 }, ...i < times - 1 ? {} : { endOfPassWriteIndex: 1 } };
    const pass = beginRenderPass.call(e, { colorAttachments: [{ view: own.colour, loadOp: "clear", clearValue: [0, 0, 0, 0], storeOp: "discard" }],
      depthStencilAttachment: { view: own.depth, depthLoadOp: "clear", depthClearValue: 1, depthStoreOp: "discard", ...stencil }, ...Object.keys(stamps).length ? { timestampWrites: { querySet: own.set, ...stamps } } : {} });
    let n = 0;
    for (const [name, a] of main.list) if (!name.startsWith("draw") || (main.tags[n++], kind === "all" || main.tags[n - 1] === kind)) raw[name].apply(pass, a);
    pass.end();
  }
  e.resolveQuerySet(own.set, 0, 2, own.sum, 0);
  e.copyBufferToBuffer(own.sum, 0, own.read, 0, 16);
  device.queue.submit([e.finish()]);
  const wrong = await device.popErrorScope();
  if (wrong) throw Error(wrong.message);
  await own.read.mapAsync(GPUMapMode.READ);
  const [from, to] = new BigUint64Array(own.read.getMappedRange());
  const ms = Number(to - from) / 1e6 / times;
  own.read.unmap();
  return ms;
}

// rounds: { kind: [ms] }. The best round is the one that nobody disturbed, the quarter says how far to trust it.
export function rank(kinds, rounds) {
  const best = (list) => { const s = [...list].sort((a, b) => a - b); return { ms: s[0], quarter: s[s.length >> 2] }; };
  const rows = Object.entries(rounds).map(([kind, list]) => ({ kind, ...best(list), ...kinds[kind] }));
  const whole = rows.find(({ kind }) => kind === "all");
  if (whole) for (const key of ["draws", "triangles", "corners", "apart"]) whole[key] = Object.values(kinds).reduce((sum, one) => sum + one[key], 0);
  return rows.sort((a, b) => (b === whole) - (a === whole) || b.ms - a.ms);
}

if (process.argv[1] === import.meta.filename) {
  const text = { type: "string" }, args = process.argv.slice(2).reduce((list, arg) => /^-[\d.]/.test(arg) ? [...list.slice(0, -1), list.at(-1) + "=" + arg] : [...list, arg], []);
  const { values: say, positionals } = parseArgs({ args, allowPositionals: true, options: { view: { ...text, default: "300,500,1800,.6,.3" }, sky: { ...text, default: "day" }, size: { ...text, default: "402x714" }, density: { ...text, default: ".88" },
    grade: text, only: text, phone: { type: "boolean" }, rounds: { ...text, default: "12" }, times: { ...text, default: "40" }, builds: { ...text, default: join(tmpdir(), "hsl-builds") }, write: text } });
  const [x, z, distance, elevation, yaw] = say.view.split(",").map(Number), pages = [];
  const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", "--enable-webgpu-developer-features", alone] });
  for (const name of positionals.length ? positionals : ["."]) {
    const version = versionOf(name), site = await serve(version, await buildVersion(version, say.builds));
    const p = await openPage(browser, site.url, { query: `sky=${skies[say.sky] ?? say.sky}`, view: { x, z, distance, elevation, yaw }, size: say.size.split("x").map(Number), density: Number(say.density), phone: say.phone, before: listen });
    if (say.grade) await p.page.evaluate((grade) => { LAB.grade = grade; }, Number(say.grade));
    await settle(p);
    await pin(p, 60);
    let got;
    for (let i = 0; i < 5 && !got?.whole; i++) { got = await p.page.evaluate(record); got.whole = got.all && got.known === undefined; }
    if (!got.whole) throw Error(`${got.all} draws reached the card, ${got.known} are known by name`);
    pages.push({ name: nameOf(version), p, site, rounds: {}, ...await p.page.evaluate(count) });
  }
  for (const one of pages) one.wanted = ["all", "none", ...Object.keys(one.kinds).filter((kind) => !say.only || say.only.split(",").some((word) => kind.includes(word)))];
  for (let round = 0; round < Number(say.rounds); round++) for (const { p, wanted, rounds } of pages) for (const kind of wanted) (rounds[kind] ??= []).push(await p.page.evaluate(time, [kind, Number(say.times)]));
  const out = pages.map(({ name, width, height, kinds, rounds, p }) => ({ name, width, height, rows: rank(kinds, rounds), faults: [...p.faults] }));
  for (const { name, width, height, rows, faults } of out) {
    console.log(`\n${name}, ${width}x${height}, best of ${say.rounds} rounds`);
    console.log("     ms | quarter | draws | triangles |  corners |    apart | kind");
    for (const r of rows) console.log(`${r.ms.toFixed(3).padStart(7)} | ${r.quarter.toFixed(3).padStart(7)} | ${[[r.draws, 5], [r.triangles, 9], [r.corners, 8], [r.apart, 8]].map(([n, wide]) => String(Math.round(n ?? 0)).padStart(wide)).join(" | ")} | ${r.kind}`);
    for (const fault of faults) console.log("  ! " + fault);
  }
  if (say.write) writeFileSync(say.write, JSON.stringify(out, null, 1));
  await Promise.race([browser.close(), new Promise((done) => setTimeout(done, 4000))]);
  for (const { site } of pages) site.close();
  process.exit();
}
