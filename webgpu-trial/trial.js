// What run.js asks of the page. Both sides draw the same captured picture.
import { choose, loadScene } from "./scene.js";
import { makeGL } from "./gl.js";
import { makeGPU } from "./gpu.js";
import { keep, seen } from "./seen.js";
import { makeCull } from "./cull.js";
import { makeOnce } from "./once.js";

const now = () => performance.now(), frame = () => new Promise(requestAnimationFrame), median = (list) => list.slice().sort((a, b) => a - b)[list.length >> 1];
let scene, draws, gl, gpu;
const canvases = [0, 1].map(() => document.body.appendChild(document.createElement("canvas")));

// Forty in a row and one wait for the card, as tools/compare.js does it.
async function forty(side, options, n = 40) {
  for (let i = 0; i < 6; i++) side.draw({ ...options, turn: 1e-5 * i });
  await side.done();
  const start = now();
  for (let i = 0; i < n; i++) side.draw({ ...options, turn: 1e-5 * i });
  const script = now() - start;
  await side.done();
  return [(now() - start) / n, script / n];
}
// The same draws with programs that never leave a hole. A card like Apple's shades
// only the front of what is opaque, but not where a program might discard.
const filled = new Map();
function picture(p) {
  const c = document.createElement("canvas"), x = c.getContext("2d");
  c.width = scene.width; c.height = scene.height;
  const image = x.createImageData(c.width, c.height);
  for (let y = 0; y < c.height; y++) image.data.set(p.subarray((c.height - 1 - y) * c.width * 4, (c.height - y) * c.width * 4), y * c.width * 4);
  for (let i = 3; i < image.data.length; i += 4) image.data[i] = 255;
  x.putImageData(image, 0, 0);
  return c.toDataURL("image/png");
}
function solid(list, which) {
  return list.map((d) => {
    const p = scene.programs[d.program];
    if (d.state.blend || d.state.coverage || !which(p) || !/\bdiscard\b/.test(p.fragment)) return d;
    if (!filled.has(d.program)) filled.set(d.program, scene.programs.push({ ...p, fragment: p.fragment.replace(/\bdiscard\b/g, "") }) - 1);
    return { ...d, program: filled.get(d.program) };
  });
}
window.TRIAL = {
  async open(folder, set, sides = ["gl", "gpu"]) {
    scene = await loadScene(folder);
    draws = choose(scene, set);
    const out = { size: scene.width + "x" + scene.height, draws: draws.length, programs: new Set(draws.map((d) => d.program)).size, triangles: Math.round(draws.reduce((n, d) => n + d.instances * d.ranges.reduce((m, r) => m + r[1] / 3, 0), 0)) };
    if (sides.includes("gl")) { const t = now(); gl = makeGL(scene, draws, canvases[0]); gl.draw(); await gl.done(); out.glReady = now() - t; out.glError = gl.error(); }
    if (sides.includes("gpu")) { const t = now(); gpu = await makeGPU(scene, draws, canvases[1]); gpu.draw(); await gpu.done(); out.gpuReady = now() - t; out.gpuFaults = gpu.faults; out.features = gpu.features; }
    return out;
  },
  // The largest and the usual difference, and both pictures for the eye.
  async compare() {
    gl.draw(); gpu.draw();
    const [a, b] = [await gl.pixels(), await gpu.pixels()], bins = [0, 0, 0, 0];
    let sum = 0, differ = 0;
    for (let i = 0; i < a.length; i += 4) { const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])); sum += d; if (d) differ++; bins[d < 2 ? 0 : d < 8 ? 1 : d < 32 ? 2 : 3]++; }
    const n = a.length / 4;
    return { mean: sum / n, differ: differ / n, shares: bins.map((x) => x / n), a: picture(a), b: picture(b), faults: gpu.faults };
  },
  // Every variant in turn, `rounds` times, each round in the other order.
  async time(variants, rounds = 6) {
    const got = variants.map(() => []), script = variants.map(() => []);
    for (let r = -1; r < rounds; r++) for (const i of r % 2 ? variants.keys() : [...variants.keys()].reverse()) {
      const [ms, js] = await forty(variants[i].api === "gl" ? gl : gpu, variants[i].options ?? {});
      if (r >= 0) { got[i].push(ms); script[i].push(js); }
    }
    return variants.map((v, i) => ({ name: v.name, ms: median(got[i]), least: Math.min(...got[i]), most: Math.max(...got[i]), script: median(script[i]), all: got[i] }));
  },
  // The most that culling can save, on both sides: only what somebody sees.
  async ceiling(rounds = 5) {
    const found = await seen(gpu, scene), variants = [], about = {}, count = (list) => Math.round(list.reduce((n, d) => n + d.instances * d.ranges.reduce((m, r) => m + r[1] / 3, 0), 0));
    gl.draw(); await gl.done();
    const before = await gl.pixels();
    const sets = [["today", draws], ["only seen draws", keep(scene, draws, found, 0)], ["only seen groups of 32", keep(scene, draws, found, 32)], ["only seen triangles", keep(scene, draws, found, 1)],
      ["walls without discard", solid(draws, (p) => p.kind === "walls")], ["no discard but in blending", solid(draws, () => true)]];
    sets.push(["seen groups and no discard", solid(sets[2][1], () => true)]);
    for (const [name, list] of sets) {
      const a = gl.arrange(list), b = await gpu.arrange(list);
      gl.draw({ list: a }); await gl.done();
      const after = await gl.pixels();
      let wrong = 0;
      for (let i = 0; i < after.length; i += 4) if (Math.max(Math.abs(after[i] - before[i]), Math.abs(after[i + 1] - before[i + 1]), Math.abs(after[i + 2] - before[i + 2])) > 1) wrong++;
      about[name] = { draws: list.length, triangles: count(list), wrong };
      variants.push({ name: "WebGL2, " + name, api: "gl", options: { list: a } }, { name: "WebGPU, " + name, api: "gpu", options: { list: b } });
    }
    const pixels = scene.width * scene.height, whole = await seen(gpu, scene, await gpu.arrange(sets[5][1]));
    return { without: [whole.covered / pixels, whole.shaded / pixels, whole.quads / pixels], total: found.total, visible: found.visible, holed: found.holed, holedSeen: found.holedSeen, covered: found.covered / pixels, shaded: found.shaded / pixels, quads: found.quads / pixels, about, rows: await TRIAL.time(variants, rounds), faults: gpu.faults };
  },
  // Why does WebGL win so little without discard? With several samples Chrome's WebGL
  // writes a sample mask from every shader, and the card must then shade what is
  // hidden. One sample shows it, and a depth drawn first is what WebGL can do about it.
  async front(rounds = 5) {
    const found = await seen(gpu, scene), few = keep(scene, draws, found, 32), bare = new Map(), about = {}, variants = [];
    // Opaque draws once without a fragment shader, then with it where the depth is the same.
    const twice = (list) => {
      const can = (d) => !d.state.blend && !d.state.coverage && d.state.write && d.state.depth && !/\bdiscard\b/.test(scene.programs[d.program].fragment);
      const first = list.filter(can).map((d) => {
        if (!bare.has(d.program)) bare.set(d.program, scene.programs.push({ ...scene.programs[d.program], fragment: "#version 300 es\nprecision highp float;void main(){}" }) - 1);
        return { ...d, program: bare.get(d.program), state: { ...d.state, colour: [0, 0, 0, 0] } };
      });
      return { first: gl.arrange(first), list: gl.arrange(list.map((d) => can(d) ? { ...d, state: { ...d.state, write: false, depth: 0x0202 } } : d)) };
    };
    const filledAll = solid(draws, () => true), filledFew = solid(few, () => true);
    for (const [name, api, options] of [
      ["WebGL2, 4 samples", "gl", {}], ["WebGL2, 4 samples, no discard", "gl", { list: gl.arrange(filledAll) }],
      ["WebGL2, 1 sample", "gl", { samples: 0 }], ["WebGL2, 1 sample, no discard", "gl", { samples: 0, list: gl.arrange(filledAll) }],
      ["WebGL2, 1 sample, depth first", "gl", { samples: 0, ...twice(filledAll) }],
      ["WebGL2, 1 sample, not copied", "gl", { samples: 0, resolve: false }], ["WebGL2, 1 sample, no discard, not copied", "gl", { samples: 0, resolve: false, list: gl.arrange(filledAll) }],
      ["WebGL2, 1 sample, depth first, not copied", "gl", { samples: 0, resolve: false, ...twice(filledAll) }],
      ["WebGL2, depth first", "gl", twice(filledAll)], ["WebGL2, seen groups, no discard", "gl", { list: gl.arrange(filledFew) }], ["WebGL2, seen groups, depth first", "gl", twice(filledFew)],
      ["WebGPU, no discard", "gpu", { list: await gpu.arrange(filledAll) }], ["WebGPU, seen groups, no discard", "gpu", { list: await gpu.arrange(filledFew) }],
    ]) variants.push({ name, api, options });
    gl.draw(variants[1].options); await gl.done();
    const before = await gl.pixels();
    for (const { name, api, options } of variants) if (api === "gl" && options.samples !== 0) { gl.draw(options); await gl.done(); const after = await gl.pixels(); let wrong = 0; for (let i = 0; i < after.length; i++) if (Math.abs(after[i] - before[i]) > 1) wrong++; about[name] = wrong; }
    // One sample against one sample: does the way of drawing change the picture?
    const single = variants.filter((v) => v.options.samples === 0), shots = [];
    for (const { options } of single) { gl.draw(options); await gl.done(); shots.push(await gl.pixels()); }
    const apart = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 1) n++; return n; }, plain = single.findIndex((v) => v.name === "WebGL2, 1 sample, no discard");
    single.forEach((v, i) => { about[v.name] = apart(shots[i], shots[plain]); });
    return { about, error: gl.error(), rows: await TRIAL.time(variants, rounds), faults: gpu.faults };
  },
  // Each pixel shaded once, for walls and ground alone (open with the set "city").
  async once(rounds = 5) {
    const once = await makeOnce(gpu, scene, gpu.list), rows = [], url = [];
    gpu.draw(); await gpu.done(); const a = await gpu.pixels(); once.draw(); await gpu.done(); const b = await gpu.pixels();
    let near = 0, wrong = 0;
    for (let i = 0; i < a.length; i += 4) { const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])); if (d > 2) near++; if (d > 24) wrong++; }
    for (const p of [a, b]) url.push(picture(p));
    const filledDraws = solid(draws, () => true), filledList = await gpu.arrange(filledDraws), found = await seen(gpu, scene, filledList), pixels = scene.width * scene.height;
    // The numbers are written without discard, so what should be cut away hides what is behind it.
    gpu.draw({ list: filledList }); await gpu.done(); const c = await gpu.pixels(); let cut = 0;
    const apart = (p, q, i) => Math.max(Math.abs(p[i] - q[i]), Math.abs(p[i + 1] - q[i + 1]), Math.abs(p[i + 2] - q[i + 2])) > 24;
    for (let i = 0; i < a.length; i += 4) if (apart(a, b, i) && apart(a, c, i)) cut++;
    const variants = [["WebGL2", gl, {}], ["WebGPU", gpu, {}], ["WebGL2, no discard", gl, { list: gl.arrange(filledDraws) }], ["WebGPU, no discard", gpu, { list: filledList }], ["each pixel once", once, {}], ["only the numbers", once, { only: "numbers" }]], got = variants.map(() => []);
    for (let r = -1; r < rounds; r++) for (const i of r % 2 ? variants.keys() : [...variants.keys()].reverse()) { const side = variants[i][1], [ms] = await forty({ draw: side.draw, done: side === gl ? gl.done : gpu.done }, variants[i][2]); if (r >= 0) got[i].push(ms); }
    variants.forEach(([name], i) => rows.push({ name, ms: median(got[i]), least: Math.min(...got[i]), most: Math.max(...got[i]), script: 0 }));
    return { near: near / pixels, wrong: wrong / pixels, cut: cut / pixels, shading: [found.covered / pixels, found.shaded / pixels, found.quads / pixels], rows, a: url[0], b: url[1], faults: gpu.faults };
  },
  // What a renderer of two halves pays: a WebGL canvas carried into WebGPU each time.
  async share(rounds = 5) {
    const { gl: g } = gl, { device } = gpu, canvas = g.canvas, size = [canvas.width, canvas.height];
    const target = device.createTexture({ size, format: "rgba8unorm", usage: GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC | GPUTextureUsage.RENDER_ATTACHMENT });
    let shade = 0;
    const paint = () => { g.bindFramebuffer(g.FRAMEBUFFER, null); g.disable(g.SCISSOR_TEST); g.colorMask(true, true, true, true); g.clearColor((shade = (shade + 7) % 256) / 255, .5, .25, 1); g.clear(g.COLOR_BUFFER_BIT); };
    const carry = () => device.queue.copyExternalImageToTexture({ source: canvas }, { texture: target }, size);
    const ways = { "a cleared WebGL canvas": () => paint(), "the same, carried into WebGPU": () => { paint(); carry(); } }, got = {}, script = {};
    for (let r = -1; r < rounds; r++) for (const [name, draw] of Object.entries(ways)) { const [ms, js] = await forty({ draw, done: async () => { await gl.done(); await gpu.done(); } }, {}); if (r >= 0) { (got[name] ??= []).push(ms); (script[name] ??= []).push(js); } }
    paint(); carry();
    const out = device.createBuffer({ size: 256, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ }), e = device.createCommandEncoder();
    e.copyTextureToBuffer({ texture: target, origin: [9, 9] }, { buffer: out, bytesPerRow: 256 }, [1, 1]); device.queue.submit([e.finish()]); await out.mapAsync(1);
    return { size, right: new Uint8Array(out.getMappedRange())[0] === shade, rows: Object.keys(ways).map((name) => ({ name, ms: median(got[name]), least: Math.min(...got[name]), most: Math.max(...got[name]), script: median(script[name]) })) };
  },
  // Culling on the card against today's draws and against perfect knowledge.
  async cull(rounds = 5, moved = [0, .002, .01, .03]) {
    const cull = await makeCull(gpu, scene, gpu.list), out = { about: cull.about, moved: [] };
    const differ = async (options) => { gpu.draw(options); await gpu.done(); const a = await gpu.pixels(); return async () => { await gpu.done(); const b = await gpu.pixels(); let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])) > 1) n++; return n; }; };
    // Uses the depth of a picture taken a little to the side, as in a pan.
    for (const by of moved) {
      const same = await differ({ turn: by });
      cull.forget(); cull.draw({ turn: 0 }); cull.draw({ turn: by });
      out.moved.push({ by, drawn: await cull.drawn(), wrong: await same() });
    }
    out.b = picture(await gpu.pixels());
    const same = await differ({});
    cull.forget(); cull.draw({ occlusion: false });
    out.viewOnly = await cull.drawn();
    out.viewWrong = await same();
    out.a = picture(await gpu.pixels());
    const found = await seen(gpu, scene), best = await gpu.arrange(keep(scene, draws, found, 32)), rows = [];
    const variants = [["today, WebGL2", gl, {}], ["today, WebGPU", gpu, {}], ["culled by view", cull, { occlusion: false }], ["culled by view and depth", cull, {}], ["only the compute steps", cull, { only: "compute" }], ["only seen groups of 32", gpu, { list: best }]];
    const got = variants.map(() => []), script = variants.map(() => []);
    for (let r = -1; r < rounds; r++) for (const i of r % 2 ? variants.keys() : [...variants.keys()].reverse()) {
      const side = variants[i][1], [ms, js] = await forty({ draw: side.draw, done: side === gl ? gl.done : gpu.done }, variants[i][2]);
      if (r >= 0) { got[i].push(ms); script[i].push(js); }
    }
    variants.forEach(([name], i) => rows.push({ name, ms: median(got[i]), least: Math.min(...got[i]), most: Math.max(...got[i]), script: median(script[i]) }));
    return { ...out, rows, faults: gpu.faults };
  },
  // The camera moves while the wall program is built anew, and then it is drawn.
  // `salt` changes a number in the source, or macOS would find the old one.
  async pause(way, salt, kind = "walls") {
    const side = way.startsWith("gl") ? gl : gpu, target = draws.find((d) => scene.programs[d.program].kind === kind), index = target.program, source = scene.programs[index];
    const change = (text) => { const at = text.lastIndexOf("}"); const out = text.match(/out \w*p? *vec4 (\w+)/)[1]; return text.slice(0, at) + `${out}.rgb*=${(1 + salt * 1e-7).toFixed(9)};\n}`; };
    const gaps = [], marks = {}, done = [];
    // The words are ready before, as a build would have them.
    const salted = Object.assign((x) => change(x), { toString: () => "salt" + salt });
    if (way.startsWith("gpu")) gpu.words(index, salted);
    let running = true, i = 0, swap, last = now();
    const loop = (async () => {
      while (running) {
        await frame();
        const t = now();
        gaps.push([t, t - last]); last = t;
        side.draw({ turn: .02 * Math.sin(i++ / 20), swap, depth: true, bundled: false });
        side.show();
        // When the card is through with this picture.
        if (way.startsWith("gpu")) gpu.done().then(() => done.push(now()));
      }
    })();
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    await wait(1200);
    const calm = [...gaps];
    marks.start = now();
    if (way.startsWith("gl")) {
      // "gl" asks at once whether it is linked. "gl-careful" does as the app: it asks
      // nothing until the driver has done all it was given, and draws one triangle
      // of it out of sight before the street needs it.
      const { gl: g, parallel } = gl, p = gl.link(source.vertex, change(source.fragment), source.attributes.map((a) => [a.name, a.at]));
      marks.handed = now();
      if (way === "gl-careful") { const fence = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0); g.flush(); do await frame(); while (g.getSyncParameter(fence, g.SYNC_STATUS) !== g.SIGNALED); }
      if (way !== "gl-at-once") while (!g.getProgramParameter(p, parallel.COMPLETION_STATUS_KHR)) await wait(4);
      marks.built = now();
      // The caller takes the place of the old one at the next picture.
      await frame();
      marks.linked = now();
      if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p));
      const known = gl.know(p, source);
      if (way === "gl-careful") { await wait(50); gl.once(known, target); const fence = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0); g.flush(); do await frame(); while (g.getSyncParameter(fence, g.SYNC_STATUS) !== g.SIGNALED); }
      marks.drawn = now();
      swap = new Map([[index, known]]);
    } else {
      const m = gpu.modules(index, salted), entries = [...new Map(gpu.list.filter((d) => d.program === index).map((d) => [d.key, d])).values()];
      marks.handed = now();
      const make = (d) => { const about = gpu.describe(d, m, d.groups); about.layout = d.m.pipelineLayout; return way === "gpu-at-once" ? gpu.device.createRenderPipeline(about) : gpu.device.createRenderPipelineAsync(about); };
      const built = await Promise.all(entries.map(make));
      marks.built = now();
      swap = new Map(entries.map((d, k) => [d.key, built[k]]));
    }
    marks.used = now();
    await wait(1500);
    running = false;
    await loop;
    const longest = (list) => Math.max(0, ...list), during = gaps.filter(([t]) => t > marks.start).map((g) => g[1]);
    const doneGaps = done.slice(1).map((t, k) => [t, t - done[k]]).filter(([t]) => t > marks.start).map((g) => g[1]);
    const worst = gaps.filter(([t]) => t > marks.start).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([t, g]) => [Math.round(t - g - marks.start), Math.round(g)]);
    const steps = Object.fromEntries(Object.entries(marks).map(([k, t]) => [k, Math.round(t - marks.start)]));
    return { worst, steps, way, salt, size: source.fragment.length, calm: longest(calm.slice(20).map((g) => g[1])), longest: longest(during), over20: during.filter((g) => g > 20).length, late: during.reduce((n, g) => n + Math.max(0, g - 17), 0), cardGap: longest(doneGaps), handed: marks.handed - marks.start, build: marks.built - marks.start, faults: gpu?.faults ?? [] };
  },
};
document.title = "ready";
