// Puts a version of the app on stage for tools/compare.js and others:
// a production build with a handle for the tool, and a page whose clock only the
// tool moves. The handle exists in these temporary builds, never in `npm run build`.
import { build } from "vite";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmSync, symlinkSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { basename, extname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { gzip } from "node:zlib";

const here = resolve(import.meta.dirname, ".."), most = { maxBuffer: 1 << 30 };
const git = (root, ...args) => execFileSync("git", ["-C", root, ...args], { ...most, stdio: ["ignore", "pipe", "pipe"] });
const words = (...args) => String(git(...args)).trim();

// What the handle takes from main.js. tests/stage.test.js says when a name is gone.
export const borrowed = ["renderer", "scene", "camera", "mapView", "nextQuality", "wake", "transit", "x", "z", "dist", "targetDist", "el", "yaw",
  "roofAt", "surfaceAt", "topAt", "nearbyObstacles", "streetPending", "renderCity", "compileCity", "skyClock", "mapFocus", "raceStreetReady", "steer",
  "board", "weather", "goToPlace", "below", "session"];
const handle = (field) => `
import { labSeek } from "./feed.js";
${field ? 'import { lightField as labField } from "./light-field.js";' : "const labField = null;"}
if (window.LAB) Object.assign(window.LAB, {
  renderer, scene, camera, seek: labSeek, roof: roofAt, ground: typeof topAt !== "undefined" ? topAt : typeof surfaceAt === "undefined" ? heightAt : surfaceAt, trees: nearbyObstacles, crowns: typeof treesNear === "undefined" ? undefined : treesNear, standing: raceStreetReady, sky: skyClock,
  film: () => mapFocus.film, time: () => transit.current.time, vehicles: () => transit.current.vehicles,
  before() {
    // A phone starts at 0.77, see pacing.js.
    nextQuality = window.LAB.grade ?? 1;
    wake();
    const foot = window.LAB.foot?.();
    if (foot) ({ x, z, yaw } = foot);
    const view = window.LAB.aim?.();
    if (!view) return;
    ({ x, z, yaw } = view);
    dist = targetDist = view.distance;
    el = view.elevation;
  },
  where: () => [x, z, dist, el, yaw],
  // Blocks around the view that have been asked for and do not stand yet.
  late: () => typeof tilesReady !== "undefined" && !tilesReady(),
  // On foot through these places, for floors that one only reaches step by step.
  walk(way, turned = 0) {
    steer("walk");
    let next = 0;
    const at = { x: way[0][0], z: way[0][1], yaw: turned };
    return new Promise((done) => {
      window.LAB.foot = () => {
        const to = way[next];
        if (!to) return done(), at;
        const dx = to[0] - at.x, dz = to[1] - at.z, far = Math.hypot(dx, dz), step = Math.min(1, .25 / far);
        if (far < .01) next++;
        else { at.x += dx * step; at.z += dz * step; }
        return at;
      };
    });
  },
  // What a visitor can do for the first time, for tools/first-turns-check.js.
  turn: {
    to: (...place) => goToPlace(...place),
    async sight(tour, id) {
      const { preset, focusPlace } = await import("./places.js");
      focusPlace(preset({ tour, id }, mapView.width, mapView.height), goToPlace);
    },
    light: (time) => { skyClock.set(time); wake(); },
    async air(kind) { const { weatherWithBadge } = await import("./weather-link.js"); weather(weatherWithBadge).select(kind); wake(); },
    // A vehicle of this kind that a map would offer, on rails in the open for the metro, or in the rock.
    // Whether it is in the rock is only known once the rails are loaded. With null it may be either.
    // The recording runs in a loop, and not every kind is in all of it.
    async ride(mode, below = false) {
      let one;
      for (let i = 0; i < 100 && !(one = this.nearest(mode, below)); i++) await new Promise((done) => setTimeout(done, 300));
      return !!one && board(one, "direct") !== false;
    },
    nearest(mode, below) {
      return transit.current.vehicles.filter((v) => v.mode === mode && v.id !== session.selected && (mode !== "metro" || below === null || (v.surfaced ?? !below) && !!v.below === below))
        .sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0];
    },
    leave: () => { document.querySelector("#ride-leave").click(); wake(); },
    steer: (mode) => { steer(mode); wake(); },
    get state() { return { deep: below.deep, aboard: session.inside ? session.mode : null, id: session.selected, walking: !!session.walking, distance: dist, quality: mapView.quality }; },
  },
  // A program that takes long to link changes no count, but its objects are missing.
  // WebGPU leaves out what has no pipeline yet, and counts it.
  whole: () => !(renderer.getContext().waiting > 0 || renderer.getContext().missing > 0 || renderer.getContext().large > 0),
  state: () => [streetPending(x, z) || renderer.absent?.() > 0 || !window.LAB.whole(), renderer.info.memory.geometries, renderer.info.memory.textures, renderer.info.programs.length, labField?.cityFrame.value.w],
  compile: () => compileCity(renderer, scene, camera, mapView.quality),
  // Counted by the context: Three.js takes a list of copies as drawn whole, while only
  // the ranges in view are (HSL_copies in survey-view.js).
  work() {
    const { counts } = renderer.getContext(), { draws, triangles } = counts, { width, height } = renderer.domElement;
    renderCity(renderer, scene, camera, mapView.quality, 0, 0, 0);
    return counts.draws - draws + " draws, " + Math.round((counts.triangles - triangles) / 1000) + "k triangles, " + width + "x" + height;
  },
  // Forty in a row, then one wait for the card: the only way to time it that
  // repeats. "draw" is the city image alone with nothing kept from the last one,
  // "frame" is all the work of a frame while the camera turns.
  async time40(kind) {
    const { LAB } = window, gl = renderer.getContext(), pixel = new Uint8Array(4), { aim, device } = LAB, view = aim?.();
    const done = () => { if (device) return device.queue.onSubmittedWorkDone(); renderer.setRenderTarget(null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); };
    let turn = 0;
    if (view) LAB.aim = () => ({ ...view, yaw: view.yaw + 2e-4 * (turn++ % 50) });
    const one = kind === "draw" ? () => renderCity(renderer, scene, camera, mapView.quality, 0, 0, 0) : () => LAB.tick();
    for (let i = 0; i < 12; i++) one();
    await done();
    const start = LAB.real();
    for (let i = 0; i < 40; i++) one();
    await done();
    LAB.aim = aim;
    return (LAB.real() - start) / 40;
  },
});
`;
const seek = `
export function labSeek(second, now) {
  const { from, until, crossing } = replay.window();
  if (crossing) return window.LAB.sail(second, now);
  second = Math.min(until - 1, Math.max(from, from - 4 + second));
  replay.start({ start: from, end: until, from: second, until, period: until - second }, now);
}
`;
// Cars, cyclists and walkers remember where they have been. Keep how they began,
// so that they can begin again at the same instant in both versions. The smoothing
// keeps its last pictures and the wind in the trees, the clouds their last map.
export const memories = {
  "temporal.js": ["const collected = pass(collect), presented = pass(present);", "if (globalThis.LAB) LAB.fresh = () => { filled = false; index = gathered = repeats = stamp = calm.value.x = 0; };"],
  "clouds.js": ["let marks = [], step = 0, turn = 1, shown = 0, last, hurry = true, back = false, now = 0;", "if (globalThis.LAB) LAB.clear = () => { marks = []; step = shown = 0; turn = 1; hurry = true; back = false; offset.set(0, 0); };"],
  "application/replay.js": ["let span, origin, pausedAt, voyage;", "if (globalThis.LAB) LAB.sail = (second, now) => { origin = (pausedAt ?? now) - 1000 * second; };"],
  // The metres driven rock a body and the head of who sits in it.
  "simulation/cabin-sway.js": ["function rest() {", "  way = 0;"],
  "simulation/body-lean.js": ["s.pace = s.turn = s.pitch = s.low.speed = 0;", "  s.way = 0;"],
  "application/street-traffic.js": ["export function streetTraffic(cars, loadPrediction) {", "globalThis.LAB?.remember(cars);"],
  "simulation/cyclists.js": ["export function createCyclists(paths, around = neighbours) {", "globalThis.LAB?.remember(paths.flatMap(({ riders }) => riders));"],
  "simulation/pedestrian-state.js": ["export function pedestrian(p) {", "const made = shape(p);\n  globalThis.LAB?.remember([made], true);\n  return made;\n}\nfunction shape(p) {"],
};
export const hooks = (root) => ({
  name: "stage", enforce: "pre",
  transform(code, id) {
    const memory = memories[relative(root, id)];
    if (memory) return code.replace(memory[0], memory.join("\n  "));
    if (id === join(root, "feed.js")) return code + seek;
    if (id === join(root, "main.js")) return code + handle(existsSync(join(root, "light-field.js")));
  },
});

// A folder with a checkout, or any name git knows. Edits that are not committed
// count: the label then ends in a mark made from them.
export function versionOf(name) {
  const folder = existsSync(join(name, "main.js"));
  const root = folder ? resolve(name) : here;
  const hash = words(root, "rev-parse", "--short=8", folder ? "HEAD" : name + "^{commit}");
  if (!folder) return { name, root, hash, label: hash, commit: hash };
  // The second list has what is staged, the first has new files.
  const changed = words(root, "ls-files", "-mo", "--exclude-standard") + "\n" + words(root, "diff", "--name-only", "HEAD");
  const edits = [...new Set(changed.split("\n"))].sort().filter((file) => file && !/^(tools|tests|tasks|\.crew)\/|\.md$/.test(file));
  if (!edits.length) return { name, root, hash, label: hash };
  const mark = createHash("sha256");
  for (const file of edits) mark.update(file).update(existsSync(join(root, file)) ? readFileSync(join(root, file)) : "gone");
  return { name, root, hash, label: hash + "+" + mark.digest("hex").slice(0, 4) };
}

// Only the code is built. The city itself, 500 MB, is served from public/ of the
// checkout or straight from git.
export async function buildVersion(version, folder) {
  // macOS gives its temporary folder through a link, and Vite wants the real path.
  mkdirSync(folder, { recursive: true }); folder = realpathSync(folder);
  // A new handle needs new builds.
  const out = join(folder, version.label + "-" + createHash("sha256").update(handle(true) + seek + JSON.stringify(memories)).digest("hex").slice(0, 4));
  if (existsSync(out)) return out;
  mkdirSync(folder, { recursive: true });
  const work = mkdtempSync(join(folder, "work-"));
  try {
    let { root } = version;
    if (version.commit) {
      root = join(work, "source");
      mkdirSync(root);
      const source = git(version.root, "archive", version.commit, "--", ".", ":!public/city", ":!public/ortho");
      spawnSync("tar", ["-x", "-C", root], { input: source, ...most });
      symlinkSync(resolve(version.root, "node_modules"), join(root, "node_modules"));
    }
    const { default: config } = await import(pathToFileURL(join(root, "vite.config.js")));
    await build({
      ...config, root, configFile: false, logLevel: "error",
      plugins: [hooks(root), ...config.plugins.filter(({ name }) => !["packed-city", "local-journey-planner"].includes(name))],
      build: { ...config.build, outDir: join(work, "out"), emptyOutDir: true, copyPublicDir: false },
    });
    // Somebody else may have built the same version meanwhile.
    try { renameSync(join(work, "out"), out); } catch (error) { if (!existsSync(join(out, "index.html"))) throw error; }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
  return out;
}

const types = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp",
  ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".wasm": "application/wasm", ".woff2": "font/woff2",
};
const pack = promisify(gzip), packed = /^\/city\/\d+-\d+(?:-\d+\.bin|\.mask)$/;
export async function serve(version, built) {
  const kept = new Map();
  async function load(path) {
    const file = join(built, path);
    if (existsSync(file) && extname(file)) return readFileSync(file);
    if (!extname(path)) return;
    const own = join(version.root, "public", path);
    if (!version.commit && !existsSync(own)) return;
    let bytes;
    try { bytes = version.commit ? git(version.root, "show", version.commit + ":public" + path) : readFileSync(own); } catch { return; }
    return packed.test(path) ? pack(bytes) : bytes;
  }
  const server = createServer(async (req, res) => {
    let path = decodeURIComponent(req.url.split("?")[0]);
    if (path === "/") path = "/index.html";
    if (path.includes("..")) return res.writeHead(400).end();
    if (!kept.has(path)) kept.set(path, load(path));
    const bytes = await kept.get(path);
    if (!bytes) return res.writeHead(404).end();
    res.writeHead(200, { "Content-Type": types[extname(path)] ?? "application/octet-stream", "Content-Length": bytes.length, "Cache-Control": "no-store" }).end(bytes);
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  return { url: `http://127.0.0.1:${server.address().port}/`, close() { server.close(); server.closeAllConnections(); } };
}

// Runs in the page before the app. Time only moves with the frames, chance
// repeats itself, and every program that is linked is remembered.
function prepare({ view, vehicle }) {
  globalThis.__HSL_REPLAY__ = true;
  localStorage.setItem("hsl3d-title", "1");
  const real = performance.now.bind(performance), frame = window.requestAnimationFrame.bind(window);
  const start = Date.UTC(2026, 11, 14, 10), waiting = new Map(), RealDate = Date;
  let next = 1, seed = 1;
  const lab = window.LAB = { now: 0, real, running: true, linked: 0, programs: new Map(), aim: view && (() => view) };
  const began = [];
  // Who somebody is gets settled after they are made, so only undo their steps.
  const steps = "gaze run haste chase glance checked blocked time dt vx vz px pz lastX lastZ lastAx lastAz avoidX avoidZ lean walk shuffle phase".split(" ");
  lab.remember = (list, walker) => { for (const one of list) began.push([new WeakRef(one), walker ? Object.fromEntries(steps.map((key) => [key, one[key]])) : { ...one }, walker]); };
  lab.restart = () => {
    lab.clear?.();
    for (const [held, first, walker] of began) {
      const one = held.deref();
      if (!one) continue;
      if (!walker) for (const key of Object.keys(one)) if (!(key in first)) delete one[key];
      Object.assign(one, first);
    }
    // So do clouds and snowflakes, of the wind.
    lab.scene.traverse(({ material }) => { material?.uniforms?.drift?.value?.set(0, 0); });
  };
  // Beside a vehicle, a little ahead of it and low.
  if (vehicle) lab.aim = () => {
    const v = lab.vehicles().find(({ id }) => id === vehicle);
    if (v) lab.seen = { x: v.x, z: v.z, distance: 28, elevation: .16, yaw: -v.angle * Math.PI / 180 + 2.2 };
    return lab.seen;
  };
  performance.now = () => lab.now;
  window.Date = class extends RealDate { constructor(...a) { a.length ? super(...a) : super(start + lab.now); } static now() { return start + lab.now; } };
  Math.random = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
  window.requestAnimationFrame = (call) => { waiting.set(next, call); return next++; };
  window.cancelAnimationFrame = (id) => { waiting.delete(id); };
  lab.tick = (step = 1000 / 60) => {
    lab.now += step;
    const calls = [...waiting.values()];
    waiting.clear();
    lab.before?.();
    for (const call of calls) try { call(lab.now); } catch (error) { reportError(error); }
  };
  lab.run = (frames) => new Promise((done) => { lab.running = false; (function beat() { frame(() => { lab.tick(); if (--frames > 0) beat(); else done(); }); })(); });
  (function pump() { frame(() => { if (lab.running) lab.tick(); pump(); }); })();
  // From where is the building at x, z not hidden by others or by trees? Looks
  // from all sides, and prefers low, close and unobstructed.
  lab.sight = ({ x, z }) => {
    const base = lab.ground(x, z), top = lab.roof(x, z), high = top > base ? top - base : 0, trees = [];
    for (let r = 8; r < 200; r += 8) { const ring = lab.trees(x, z, r); for (let i = 0; i < ring.length; i += 3) trees.push([x + ring[i], z + ring[i + 1], ring[i + 2] + 1.5]); }
    let best, most = -Infinity;
    for (let k = 0; k < 72; k++) {
      const yaw = k * Math.PI / 36, dx = Math.sin(yaw), dz = Math.cos(yaw);
      let wall = 0;
      while (high && wall < 120 && lab.roof(x + dx * wall, z + dz * wall) > top - high * .5) wall++;
      for (const elevation of [.12, .2, .3, .45, .65]) for (const away of [1.6, 2.4, 3.4]) {
        const distance = wall + Math.max(24, high * away), ex = x + dx * distance * Math.cos(elevation), ez = z + dz * distance * Math.cos(elevation), ey = base + distance * Math.sin(elevation);
        let clear = 0;
        for (const side of [-8, 0, 8]) for (const share of [.15, .5, .9]) {
          const tx = x + dx * wall - dz * side, tz = z + dz * wall + dx * side, ty = base + high * share;
          let open = 1;
          for (let s = .04; s < 1 && open; s += .015) {
            const px = tx + (ex - tx) * s, pz = tz + (ez - tz) * s, py = ty + (ey - ty) * s;
            if (lab.roof(px, pz) > py) open = 0;
            else if (py < lab.ground(px, pz) + 9 && trees.some(([a, b, r]) => (a - px) ** 2 + (b - pz) ** 2 < r * r)) open = .3;
          }
          clear += open;
        }
        const score = clear - elevation * 2 - distance / 150;
        if (score > most) { most = score; best = { x, z, distance, elevation, yaw }; }
      }
    }
    return best;
  };
  // WebGPU: the device of the page, and every mistake it reports.
  const wrongs = {}, wrong = (what, where) => { (wrongs[what.trim().slice(0, 600)] ??= []).push(where || "no name"); };
  if (window.GPUAdapter) {
    const { requestDevice } = GPUAdapter.prototype, { createShaderModule, createRenderPipelineAsync, createComputePipelineAsync } = GPUDevice.prototype;
    GPUAdapter.prototype.requestDevice = async function (...asked) {
      const device = await requestDevice.apply(this, asked);
      device.addEventListener("uncapturederror", ({ error }) => wrong(error.message, error.constructor.name));
      device.lost.then(({ reason, message }) => { if (reason !== "destroyed") wrong("The device was lost: " + message, reason); });
      return lab.device = device;
    };
    GPUDevice.prototype.createShaderModule = function (asked) {
      const module = createShaderModule.call(this, asked);
      module.getCompilationInfo().then(({ messages }) => {
        const first = messages.find(({ type }) => type === "error");
        if (first) wrong(first.message + "\n    " + (asked.code.split("\n")[first.lineNum - 1] ?? "").trim().slice(0, 160), asked.label);
      });
      return module;
    };
    for (const [name, make] of Object.entries({ createRenderPipelineAsync, createComputePipelineAsync })) GPUDevice.prototype[name] = function (asked) {
      lab.linked++;
      const made = make.call(this, asked);
      made.catch((error) => wrong(error.message, asked.label));
      return made;
    };
  }
  const gl = WebGL2RenderingContext.prototype, { linkProgram, deleteProgram } = gl;
  gl.linkProgram = function (program) { lab.linked++; lab.programs.set(program, this); return linkProgram.call(this, program); };
  gl.deleteProgram = function (program) { lab.programs.delete(program); return deleteProgram.call(this, program); };
  // The textures that each program really reads, most first, with their names. A
  // stage may read 16, and the driver refuses to link more. It does not say which
  // stage reads one, so `alone` counts only what no other stage names: each stage
  // reads at least that many.
  lab.textures = () => [...lab.programs].map(([program, gl]) => {
    const names = [], texts = gl.getAttachedShaders(program).map((shader) => gl.getShaderSource(shader)), own = texts.map(() => 0);
    let count = 0;
    for (let i = 0; i < (gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) ?? 0); i++) {
      const { name, size, type } = gl.getActiveUniform(program, i);
      if (![gl.SAMPLER_2D, gl.SAMPLER_3D, gl.SAMPLER_CUBE, gl.SAMPLER_2D_SHADOW, gl.SAMPLER_2D_ARRAY, gl.SAMPLER_2D_ARRAY_SHADOW, gl.SAMPLER_CUBE_SHADOW, gl.INT_SAMPLER_2D, gl.INT_SAMPLER_3D, gl.INT_SAMPLER_CUBE, gl.INT_SAMPLER_2D_ARRAY, gl.UNSIGNED_INT_SAMPLER_2D, gl.UNSIGNED_INT_SAMPLER_3D, gl.UNSIGNED_INT_SAMPLER_CUBE, gl.UNSIGNED_INT_SAMPLER_2D_ARRAY].includes(type)) continue;
      count += size;
      const word = new RegExp("\\b" + name.match(/\w+/)[0] + "\\b"), at = texts.map((text) => word.test(text));
      if (at.filter(Boolean).length === 1) own[at.indexOf(true)] += size;
      names.push(size > 1 ? name + " x" + size : name);
    }
    return { count, alone: Math.max(0, ...own), names: names.sort().join(" "), linked: gl.getProgramParameter(program, gl.LINK_STATUS) };
  }).sort((a, b) => b.count - a.count);
  // Asking waits for the driver, so ask at the end. Gives every kind of mistake
  // once, with the first line of code that has it and the flags of its shaders.
  const usual = /HIGH_PRECISION|SHADER_|USE_INSTANCING|HAS_NORMAL|OPAQUE|DOUBLE_SIDED|varying|attribute|texture|gl_/;
  lab.broken = () => {
    const found = { ...wrongs };
    for (const [program, gl] of lab.programs) {
      if (gl.getProgramParameter(program, gl.LINK_STATUS)) continue;
      let what, flags = [];
      for (const shader of gl.getAttachedShaders(program)) {
        const text = gl.getShaderSource(shader), error = gl.getShaderInfoLog(shader)?.match(/^ERROR: \d+:(\d+): (.*)/m);
        flags.push(...[...text.matchAll(/^#define ([A-Z]\w+) *(?:1|true)?$/gm)].map((m) => m[1]).filter((flag) => !usual.test(flag)));
        if (error) what ??= error[2] + "\n    " + text.split("\n")[error[1] - 1].trim().slice(0, 160);
      }
      (found[what ?? gl.getProgramInfoLog(program).trim()] ??= []).push([...new Set(flags)].join(" ") || "no flags");
    }
    return found;
  };
}

// Nothing leaves the machine, not even from a worker: runs have to repeat, and
// the public feeds of ships and traffic are not there for tests.
export const alone = "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1";

// What a page still waits for. The browser does not always tell the end of a request
// of a worker, so after 15 s one no longer counts. Says once which it was.
export function requestsOf(page) {
  const open = new Map(), found = { changed: Date.now() };
  page.on("request", (request) => { open.set(request, found.changed = Date.now()); });
  for (const event of ["requestfinished", "requestfailed"]) page.on(event, (request) => { open.delete(request); found.changed = Date.now(); });
  found.open = () => {
    for (const [request, since] of open) if (Date.now() - since > 15000) {
      open.delete(request);
      console.log("No end was told of " + request.url());
    }
    return open.size;
  };
  return found;
}

export async function openPage(browser, url, { query = "", network, view, vehicle, size = [1440, 900], density = 1, phone = false, before, given } = {}) {
  const context = await browser.newContext({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: density, isMobile: phone, hasTouch: phone });
  const page = await context.newPage(), faults = new Set();
  page.setDefaultTimeout(60000);
  if (!network) {
    await page.route((to) => !to.href.startsWith(url) && /^http/.test(to.protocol), (route) => route.abort());
    await page.routeWebSocket(/.*/, (socket) => socket.close());
  }
  page.on("pageerror", (error) => faults.add("Page error: " + error.message + (error.stack ?? "").split("\n").filter((line) => /^\s+at /.test(line)).slice(0, 4).map((line) => "\n   " + line.trim().replace(/https?:\/\/[^/]+/, "")).join("")));
  page.on("console", (message) => {
    const text = message.text();
    // public/ holds the centre. Other streets come from a public server.
    if (/Tile unavailable/.test(text) && !network) faults.add(`${text.slice(0, 300)}. If this place needs streets that are not in public/tiles, add --network`);
    // Chrome reports this when a page drops a program that is still linking, a bare
    // page of 20 lines does so too. Nothing was drawn with it.
    // The second wording comes when a new shader has got the number of the old program.
    else if (/glGetProgramiv: (Program object expected|Expected a program name, but found a shader name)/.test(text)) return;
    else if (/Shader Error|WebGL: INVALID|GL_INVALID|Tile unavailable/.test(text)) faults.add(text.slice(0, 600));
  });
  let open = 0, quiet = Date.now();
  const count = (by) => () => { open += by; quiet = Date.now(); };
  page.on("request", count(1));
  page.on("requestfinished", count(-1));
  page.on("requestfailed", count(-1));
  await page.addInitScript(prepare, { view, vehicle });
  if (before) await page.addInitScript(before, given);
  const said = [];
  page.on("console", (message) => { if (/error|warning/.test(message.type())) said.push(message.text().slice(0, 300)); });
  await page.goto(url + "?" + query);
  try { await page.waitForFunction(() => window.LAB?.state); } catch (error) {
    await context.close();
    throw Error(`The city never started: ${[...faults, ...said].slice(0, 5).join("; ") || "the page says nothing, the machine may be too busy"}`, { cause: error });
  }
  await page.addStyleTag({ content: "body *:not(#city){visibility:hidden!important}#city{visibility:visible!important}" });
  return {
    page, faults, idle: () => open <= 0 && Date.now() - quiet > 500,
    // Shaders that do not link, as { mistake: [flags of each program] }.
    async broken() {
      const found = await page.evaluate(() => LAB.broken());
      // Three reports the same at length.
      if (Object.keys(found).length) for (const fault of faults) if (/Shader Error|program not valid/.test(fault)) faults.delete(fault);
      return found;
    },
    close: () => context.close(),
  };
}

// The city stands when nothing is on its way and what it holds stayed the same
// for two seconds. A block that never comes, because public/ does not have it, is
// not waited for longer than 40 seconds. The page reports it.
export async function settle({ page, idle }, most = 150000) {
  const start = Date.now();
  let since = Date.now(), last;
  while (Date.now() - start < most) {
    await page.waitForTimeout(200);
    const [late, ...now] = await page.evaluate(() => [LAB.late?.(), ...LAB.state()]);
    if (now[0] || late && Date.now() - start < 40000 || !idle() || String(now) !== last) since = Date.now();
    last = String(now);
    if (Date.now() - since > 2000 && Date.now() - start > 4000) return (Date.now() - start) / 1000;
  }
  throw Error("The city did not come to rest, or the machine is too busy: " + last);
}

// A view that is only reached on foot: `walk` is the way there, `yaw` where it looks.
export async function walk(p, { walk: way, yaw }, most) {
  await p.page.evaluate(([way, yaw]) => LAB.walk(way, yaw), [way, yaw]);
  return settle(p, most);
}

// From here on both versions see the same instant: clock, second of the recording,
// and the number of frames since.
export async function pin({ page }, second, frames = 90, tries = 5) {
  const whole = await page.evaluate(async ([second, frames]) => {
    LAB.running = false;
    LAB.now = 600000;
    LAB.seek(second, LAB.now);
    // The first frame takes the jump of the clock, the rest start from there.
    LAB.tick();
    LAB.restart();
    // New clouds take 112 frames to come up. The still image is an average of many
    // frames, and may only begin when nothing changes any more.
    await LAB.run(130);
    LAB.fresh?.();
    await LAB.run(frames);
    return LAB.whole?.() ?? true;
  }, [second, frames]);
  if (whole) return;
  // Something came into view that had no pipeline yet. Once more from the start.
  if (!tries) throw Error("The picture never became whole");
  await page.waitForTimeout(1000);
  return pin({ page }, second, frames, tries - 1);
}

// All in Helsinki, by the clock of the day. Dusk is when the lamps and the sky
// both count, and has shaders of its own.
export const skies = { day: "2026-06-21T14:00", lowsun: "2027-02-14T12:15", dusk: "2026-12-24T15:35", night: "2026-12-24T22:00" };

export const median = (list) => { const s = [...list].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
// Half of the range that holds the middle eight of ten readings.
export const spread = (list) => { const s = [...list].sort((a, b) => a - b), cut = Math.floor(s.length / 10); return (s.at(-1 - cut) - s[cut]) / 2; };
// `loads` holds [readings of a, readings of b] for every time both were opened.
// The card changes its speed under both versions alike, so only readings taken
// one after the other are compared, as a ratio. `noise` is the larger of two
// doubts: how far the loads disagree, and how well the ratios settle the middle.
export function verdict(loads) {
  const ratios = loads.map(([a, b]) => a.map((ms, i) => b[i] / ms - 1)), changes = ratios.map(median), all = ratios.flat();
  const apart = (Math.max(...changes) - Math.min(...changes)) / 2, [a, b] = [0, 1].map((i) => median(loads.flatMap((l) => l[i])));
  return { a, b, changes, change: median(changes), noise: Math.max(apart, 2 * spread(all) / Math.sqrt(all.length)) };
}

// Compares two pictures as RGBA bytes. Finds the square with the most change.
export function difference(a, b, width, height) {
  const map = new Uint8ClampedArray(a.length), side = Math.max(1, Math.round(width / 6)), sums = new Map();
  let changed = 0, clear = 0, most = 0;
  for (let i = 0, p = 0; i < a.length; i += 4, p++) {
    const d = [0, 1, 2].map((k) => Math.abs(a[i + k] - b[i + k])), top = Math.max(...d);
    map.set([d[0] * 8, d[1] * 8, d[2] * 8, 255], i);
    if (!top) continue;
    changed++;
    if (top > 8) clear++;
    most = Math.max(most, top);
    const cell = Math.floor((p % width) / side) + "," + Math.floor(Math.floor(p / width) / side);
    sums.set(cell, (sums.get(cell) ?? 0) + top);
  }
  const [x, y] = ([...sums].sort((p, q) => q[1] - p[1])[0]?.[0] ?? "0,0").split(",").map((n) => n * side);
  return { map, changed, most, share: changed / (width * height), clear: clear / (width * height), x: Math.min(x, width - side), y: Math.min(y, Math.max(0, height - side)), side };
}

export const nameOf = ({ name, label, commit }) => commit ? (name.startsWith(commit) ? commit : `${name} ${commit}`) : `${basename(resolve(name))} ${label}`;
