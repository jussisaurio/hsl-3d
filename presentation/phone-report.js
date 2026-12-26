// ?report: what this device does, for one screenshot from a phone that hangs
// on no cable. Nothing is sent anywhere. The page loads it before anything that
// can fail, so that a city that does not come up can say why.
import { passName } from "../gpu/pass-name.js";
import { slowCalls, timeCalls } from "../gpu/call-times.js";
import { cityLine, countCity } from "../gpu/city-counts.js";
import { cityTwice } from "./city-twice.js";

const median = (list) => [...list].sort((a, b) => a - b)[list.length >> 1];
const high = (list, share) => [...list].sort((a, b) => a - b)[Math.floor(list.length * share)];
const round = (value, digits = 1) => value === undefined || !Number.isFinite(value) ? "?" : +value.toFixed(digits) + "";

// Pictures since the page began. A page in the background draws none.
export function pace() {
  const recent = [], gaps = { title: 0, after: 0 };
  let last, lifted;
  return {
    get open() { return lifted !== undefined; },
    beat(now, { open, visible = true }) {
      if (open) lifted ??= now;
      if (last !== undefined && visible) {
        const gap = now - last, part = lifted === undefined || lifted === now ? "title" : "after";
        gaps[part] = Math.max(gaps[part], gap);
        if (part === "after") recent.push(gap);
        if (recent.length > 300) recent.shift();
      }
      last = visible ? now : undefined;
    },
    // `whole`: when the city had arrived and nothing was missing in it.
    lines(whole) {
      return [
        `title ${lifted === undefined ? "still up" : round(lifted / 1000) + " s"}${whole === undefined ? "" : `, first whole picture ${round(whole / 1000)} s`}`,
        `longest gap ${round(gaps.title, 0)} ms under the title, ${round(gaps.after, 0)} after`,
        recent.length ? `a picture every ${round(median(recent))} ms, 1 in 100 over ${round(high(recent, 0.99))}` : "no picture after the title yet",
      ];
    },
  };
}

// The first ninety seconds in tens, and what went on in each. Afterwards it
// stands still, so that a later screenshot still shows it.
const columns = { late: 5, gap: 6, draw: 5, gpu: 5, done: 5, pipe: 5, wgsl: 5, MB: 6, tile: 5 }, step = 10000, rows = 9;
export function firstSeconds() {
  const table = Array.from({ length: rows }, () => ({ ...Object.fromEntries(Object.keys(columns).map((name) => [name, 0])), gaps: [] }));
  let lifted;
  const row = (now) => table[Math.floor(now / step)] ?? {};
  return {
    add(now, name, count = 1) { row(now)[name] += count; },
    most(now, name, value) { const own = row(now); own[name] = Math.max(own[name], value); },
    gap(now, ms) { this.most(now, "gap", ms); row(now).gaps?.push(ms); },
    lift(now) { lifted ??= Math.floor(now / step); },
    // `late`: a picture that took longer than this, in ms.
    lines(now, late = 34) {
      for (const own of table) own.late = own.gaps.filter((ms) => ms > late).length;
      const cell = (name, value) => (name === "MB" && value < 99.5 ? value.toFixed(1) : String(Math.round(value))).padStart(columns[name]);
      return [
        "from" + Object.entries(columns).map(([name, wide]) => name.padStart(wide)).join(""),
        ...table.slice(0, Math.floor(now / step) + 1).map((own, i) => (i * 10 + (i === lifted ? "T" : "s")).padStart(4) + Object.keys(columns).map((name) => cell(name, own[name])).join("")),
        `late: over ${Math.round(late)} ms, half as long again as the browser offers. gap, draw, gpu, done: longest ms. T: title left`,
      ];
    },
  };
}

// The longest gaps between two pictures and what filled them. The page does one
// thing at a time: begin() ends what went on before. What was drawn in it is
// counted apart. A tick comes twenty times a second as long as the page is free,
// so what is left over was either busy with something unnamed or waited.
export function gapBook({ most = 5, until = 90000 } = {}) {
  const kept = { title: [], after: [] };
  let parts = {}, extra = {}, open, at, ticked;
  const add = (list, name, value) => { list[name] = (list[name] ?? 0) + value; };
  const end = (now) => { if (open) add(parts, open.name, now - open.at); open = undefined; };
  return {
    begin(name, now) { end(now); open = { name, at: now }; },
    end,
    drew(ms) {
      add(parts, "drawing", ms);
      if (!open) return;
      open.at += ms;
      if (open.name === "a step") open.name = "the loop";
    },
    during(name) { extra.during = name; },
    // Uploads and shaders happen inside the others.
    within(name, value) { add(extra, name, value); },
    tick(now) {
      if (ticked !== undefined && at !== undefined && now - ticked <= 120) add(extra, "idle", now - Math.max(ticked, at));
      ticked = now;
    },
    picture(now, { lifted, visible = true }) {
      end(now);
      const gap = now - at, list = kept[lifted ? "after" : "title"];
      if (visible && gap > 12 && now < until && (list.length < most || gap > list.at(-1).gap)) {
        list.push({ at, gap, parts, extra });
        list.sort((a, b) => b.gap - a.gap).splice(most);
      }
      parts = {};
      extra = {};
      at = visible ? now : undefined;
    },
    // `made(from, to)` gives the names of what was built for the card then.
    lines: (part = "after", count = most, late = 34, made = () => []) => kept[part].filter(({ gap }) => gap > late).slice(0, count).map(({ at, gap, parts, extra }) => {
      const rest = Math.max(0, gap - Object.values(parts).reduce((sum, ms) => sum + ms, 0)), idle = Math.min(rest, extra.idle ?? 0);
      // Between the last tick and the picture nobody knows.
      const busy = rest - idle > 60 ? rest - idle : 0;
      const said = Object.entries(parts).filter(([, ms]) => ms >= 10).sort((a, b) => b[1] - a[1]).map(([name, ms]) => `${name} ${Math.round(ms)}`);
      if (busy) said.push(`busy, unnamed ${Math.round(busy)}`);
      if (rest - busy >= 10) said.push(`nothing of ours ${Math.round(rest - busy)}`);
      const inside = [
        extra.uploads >= 5 && `uploads ${Math.round(extra.uploads)} ms`, extra.MB >= 0.5 && `${extra.MB.toFixed(1)} MB`, extra.shaders >= 5 && `shaders ${Math.round(extra.shaders)} ms`,
        ...slowCalls(extra),
        ...["tiles", "pipelines"].map((name) => extra[name] && `${extra[name]} ${name}`),
      ].filter(Boolean);
      if (extra.during) said.push(`while ${extra.during} is prepared`);
      return `${round(at / 1000)} s, ${Math.round(gap)} ms: ${said.join(", ") || "?"}${inside.length ? `. In it ${inside.join(", ")}` : ""}${made(at, at + gap).map((line) => "\n    " + line).join("")}`;
    }),
  };
}

// What the page holds on the card, as far as the page can know: made and not
// destroyed. What the browser frees by itself later still counts.
const sizes = { r8unorm: 1, rg8unorm: 2, r16float: 2, r16uint: 2, depth16unorm: 2, rg16float: 4, r32float: 4, r32uint: 4, rgba16float: 8, rgba16uint: 8, rgba16sint: 8, rg32float: 8, rgba32float: 16, rgba32uint: 16 };
export function textureBytes({ size, format, mipLevelCount = 1, sampleCount = 1, dimension }) {
  const [width, height = 1, layers = 1] = size.width === undefined ? size : [size.width, size.height, size.depthOrArrayLayers];
  const block = /^(bc|etc2|eac|astc)/.test(format), [, across, down] = /astc-(\d+)x(\d+)/.exec(format) ?? [0, 4, 4];
  const each = /^(bc1|bc4|etc2-rgb8|eac-r11)/.test(format) && !/rgba8unorm|a8/.test(format.slice(5)) ? 8 : 16;
  let sum = 0;
  for (let level = 0; level < mipLevelCount; level++) {
    const w = Math.max(1, width >> level), h = Math.max(1, height >> level), deep = dimension === "3d" ? Math.max(1, layers >> level) : layers;
    sum += deep * (block ? Math.ceil(w / across) * Math.ceil(h / down) * each : w * h * (sizes[format] ?? 4));
  }
  return sum * sampleCount;
}
export function holdings() {
  const held = new Map();
  let sum = 0, most = 0, mostAt = 0, noted = 0, then = [];
  const change = (name, bytes, count) => {
    const one = held.get(name) ?? held.set(name, { bytes: 0, count: 0 }).get(name);
    one.bytes += bytes;
    one.count += count;
    sum += bytes;
  };
  return {
    get sum() { return sum; },
    make(name, bytes, now) {
      change(name, bytes, 1);
      if (sum > most) { most = sum; mostAt = now; }
      // What it was made of at the highest point, noted now and then.
      if (sum > noted * 1.03 + 1048576) { noted = sum; then = [...held].map(([name, one]) => [name, { ...one }]); }
      let gone = false;
      return () => { if (!gone) change(name, -bytes, -1); gone = true; };
    },
    lines(count = 8) {
      const mega = (bytes) => round(bytes / 1048576, 0);
      return [
        `on the card ${mega(sum)} MB, at most ${mega(most)} at ${round(mostAt / 1000, 0)} s, without what the browser frees by itself. Then it was:`,
        ...then.sort((a, b) => b[1].bytes - a[1].bytes).slice(0, count).map(([name, { bytes, count }]) => `  ${mega(bytes)} MB in ${count}: ${name}`),
      ];
    },
  };
}

// Where the map was and what the page held, for each ten seconds.
export function places() {
  const rows = [];
  let flat;
  return {
    see(now, { distance, held, region }) {
      const at = Math.floor(now / 10000);
      if (at > 17) return;
      const row = rows[at] ??= { near: Infinity, far: 0, held: 0 };
      if (Number.isFinite(distance)) { row.near = Math.min(row.near, distance); row.far = Math.max(row.far, distance); }
      row.held = Math.max(row.held, held);
      if (region) flat ??= now;
    },
    lines: () => [
      "from    MB held   eye to ground in m",
      ...rows.flatMap(({ near, far, held }, i) => [`${i * 10}s`.padStart(4) + round(held / 1048576, 0).padStart(11) + "   " + (far ? near === far ? round(far, 0) : `${round(near, 0)} to ${round(far, 0)}` : "-")]),
      flat === undefined ? "the flat map was not reached" : `the flat map came at ${round(flat / 1000)} s`,
    ],
  };
}

// The passes of a picture overlap on the cards of phones.
export function working(times) {
  const spans = [];
  for (let i = 0; i + 1 < times.length; i += 2) if (times[i + 1] > times[i]) spans.push([Number(times[i]), Number(times[i + 1])]);
  let sum = 0, end = -Infinity;
  for (const [from, to] of spans.sort((a, b) => a[0] - b[0])) {
    if (to > end) sum += to - Math.max(from, end);
    end = Math.max(end, to);
  }
  return sum / 1e6;
}

// What each pass adds. One that began while another still ran counts from its end.
export function shares(names, times) {
  const own = {};
  let end = -Infinity;
  for (const i of names.map((_, i) => i).sort((a, b) => Number(times[2 * a] - times[2 * b]))) {
    const from = Number(times[2 * i]), to = Number(times[2 * i + 1]);
    if (to <= from) continue;
    own[names[i]] = (own[names[i]] ?? 0) + Math.max(0, to - Math.max(from, end)) / 1e6;
    end = Math.max(end, to);
  }
  return own;
}

// How sharp the picture is, in pixels for each point of the screen.
export function sharpness(most = 5) {
  const steps = [];
  return {
    see(now, value) {
      if (!Number.isFinite(value) || value <= 0 || Math.abs(value - (steps.at(-1)?.[1] ?? 0)) < 0.01) return;
      steps.push([now, value]);
      if (steps.length > most + 1) steps.splice(1, 1);
    },
    line() {
      if (!steps.length) return "nothing drawn yet";
      const [[, first], ...later] = steps, last = steps.at(-1)[1];
      return `sharpness ${last.toFixed(2)}` + (later.length ? `, began at ${first.toFixed(2)}, then ${later.map(([at, value]) => `${value.toFixed(2)} at ${round(at / 1000, 0)} s`).join(", ")}` : ", never changed");
    },
  };
}

// Which system and browser, without the rest of what browsers say.
export const browserLine = (agent) => [/(?:iPhone OS|CPU OS|Android|Mac OS X|Windows NT|CrOS)[ \w.]*/, /(?:Edg|CriOS|FxiOS|Chrome|Firefox|Version)\/[\d.]+/]
  .map((part) => part.exec(agent)?.[0].replace(/ like Mac OS X/, "").trim()).filter(Boolean).join(", ") || agent;

const limits = { maxInterStageShaderVariables: "values", maxSampledTexturesPerShaderStage: "textures", maxVertexBuffers: "vertex buffers", maxTextureDimension2D: "size", maxColorAttachmentBytesPerSample: "bytes a sample" };
const extras = ["timestamp-query", "float32-filterable", "rg11b10ufloat-renderable", "shader-f16"];
// Pictures near the street that drew everything, because nobody knew yet what houses hide.
export function houseLine({ hidden, late, unready }) {
  const all = hidden + late + unready;
  return `behind houses: ${late} of ${all} pictures near the street too early for the answer (${round(100 * late / (all || 1))} %), ${unready} while shaders were missing`;
}
export function cardLines(card, device) {
  if (!card) return ["no card"];
  const { vendor, architecture, device: model, description } = card.info ?? {};
  return [
    "card " + ([...new Set([vendor, architecture, model, description])].filter(Boolean).join(" ") || "gives no name"),
    "has " + Object.entries(limits).map(([name, short]) => `${short} ${card.limits[name] ?? "?"}` + (device && device.limits[name] !== card.limits[name] ? ` (we ${device.limits[name] ?? "?"})` : "")).join(", "),
    extras.map((name) => (card.features.has(name) ? "+" : "-") + name).join(" "),
  ];
}

// The first ones tell what went wrong, the last ones how it ended.
export function faultLines(faults, early = 6, late = 2) {
  const count = new Map();
  for (const [at, text] of faults) count.set(text, [count.get(text)?.[0] ?? at, (count.get(text)?.[1] ?? 0) + 1]);
  const all = [...count], cut = Math.max(0, all.length - early - late), shown = cut ? [...all.slice(0, early), ...all.slice(-late)] : all;
  const lines = shown.map(([text, [at, times]]) => `${round(at / 1000)} s ${times > 1 ? times + " x " : ""}${text.replace(/\s+/g, " ").slice(0, 160)}`);
  if (cut) lines.splice(early, 0, `... ${cut} more kinds ...`);
  return [`${faults.length} errors and warnings`, ...lines];
}

// What tells a program from the others: its number in the table, its name if it has one, what
// its points have beside what Three.js always declares, and how its colouring begins.
const usual = new Set("instanceMatrix instanceColor position normal uv uv1 uv2 uv3 tangent color skinIndex skinWeight morphTarget0 morphTarget1 morphTarget2 morphTarget3".split(" "));
export function programName({ key, vertex = "", fragment = "" }) {
  const name = /#define SHADER_NAME (.*)/.exec(fragment)?.[1], main = fragment.slice(fragment.lastIndexOf("void main")).replace(/^[^{]*\{/, "").replace(/\/\/.*$/gm, "").replace(/\s+/g, " ").trim();
  const own = [...vertex.replace(/^\s*\/\/.*$/gm, "").matchAll(/\b(?:in|attribute)\s+(?:\w+p\s+)?\w+\s+(\w+)\s*[;,]/g)].map(([, name]) => name).filter((name) => !usual.has(name));
  return [key, name, own.length ? "with " + own.join(" ") : "", main && "begins " + main.slice(0, 50)].filter(Boolean).join(", ");
}
// What was built for the card between two moments, or shortly before: Safari does the work
// when the picture is handed over. `news` is [at, text], `built` the list of the context.
export function builtIn(from, to, news, built = [], before = 500, most = 6) {
  const all = [...news.filter(([at]) => at > from - before && at < to).map(([at, text]) => [at, text]),
    ...built.filter(([start, took]) => start + took > from - before && start < to).map(([start, took, seen, key]) => [start, `pipeline of ${key}, ${took} ms${seen ? ", a picture waited for it" : ""}`])].sort((a, b) => a[0] - b[0]);
  return [...all.slice(0, most).map(([at, text]) => `${round(at / 1000, 2)} s ${text}`), ...(all.length > most ? [`and ${all.length - most} more`] : [])];
}

// What the page asks of the card, counted where it leaves the page. Uniforms go
// up with every picture and are left out.
function listen(first, book, held, fate, news) {
  const now = () => performance.now();
  new PerformanceObserver((list) => {
    for (const { name, startTime, detail } of list.getEntries()) if (name === "hsl-words-missing") {
      first.add(startTime, "wgsl");
      news.push([startTime, "not in the table: " + programName(globalThis.HSL_WORDS?.get(detail) ?? { key: detail })]);
    }
  }).observe({ type: "mark", buffered: true });
  if (!globalThis.GPUDevice) return;
  const mega = (bytes) => { if (bytes > 0) { first.add(now(), "MB", bytes / 1048576); book.within("MB", bytes / 1048576); } };
  const { createRenderPipelineAsync } = GPUDevice.prototype, { writeBuffer, writeTexture, copyExternalImageToTexture } = GPUQueue.prototype;
  GPUDevice.prototype.createRenderPipelineAsync = function (...rest) {
    const made = createRenderPipelineAsync.apply(this, rest);
    made.then(() => { first.add(now(), "pipe"); book.within("pipelines", 1); }, () => {});
    return made;
  };
  GPUQueue.prototype.writeBuffer = function (buffer, at, data, from = 0, size = undefined) {
    if (!(buffer.usage & GPUBufferUsage.UNIFORM)) mega(size === undefined ? data.byteLength : size * (data.BYTES_PER_ELEMENT ?? 1));
    return size === undefined ? writeBuffer.call(this, buffer, at, data, from) : writeBuffer.call(this, buffer, at, data, from, size);
  };
  const extent = (size) => size.width === undefined ? [size[0], size[1] ?? 1, size[2] ?? 1] : [size.width, size.height ?? 1, size.depthOrArrayLayers ?? 1];
  GPUQueue.prototype.writeTexture = function (to, data, layout, size) {
    const [, height, depth] = extent(size);
    mega(layout.bytesPerRow === undefined ? data.byteLength : layout.bytesPerRow * height * depth);
    return writeTexture.call(this, to, data, layout, size);
  };
  GPUQueue.prototype.copyExternalImageToTexture = function (from, to, size) {
    const [width, height, depth] = extent(size);
    mega(4 * width * height * depth);
    return copyExternalImageToTexture.call(this, from, to, size);
  };
  // Every texture knows its own way out. Named by size and kind, as nobody labels them.
  const P = GPUDevice.prototype, { createTexture, createBuffer } = P, exits = new WeakMap();
  const making = (make, count) => function (wish) {
    let made;
    try { made = make.call(this, wish); } catch (error) {
      if (!fate.threw) {
        fate.threw = [now(), `${error.name}: ${error.message}`];
        fate.keep?.();
      }
      throw error;
    }
    try { exits.set(made, held.make(...count(wish), now())); } catch {}
    return made;
  };
  P.createTexture = making(createTexture, (wish) => {
    const { size, format, usage, sampleCount: samples = 1 } = wish, passing = usage & GPUTextureUsage.TRANSIENT_ATTACHMENT, [w, h = 1, deep = 1] = size.width === undefined ? size : [size.width, size.height, size.depthOrArrayLayers];
    return [`${w}x${h}${deep > 1 ? "x" + deep : ""} ${format}${samples > 1 ? " x" + samples : ""}${passing ? ", only while drawing" : ""}`, passing ? 0 : textureBytes(wish)];
  });
  P.createBuffer = making(createBuffer, ({ size, usage }) => [`buffers for ${usage & GPUBufferUsage.INDEX || usage & GPUBufferUsage.VERTEX ? "geometry" : usage & GPUBufferUsage.UNIFORM ? "uniforms" : "copies"}`, size]);
  for (const { prototype } of [GPUTexture, GPUBuffer]) {
    const { destroy } = prototype;
    prototype.destroy = function () { exits.get(this)?.(); return destroy.call(this); };
  }
  timeCalls(book.within);
  // Built at once, while the page waits. The programs of the city come through the context.
  for (const name of ["createRenderPipeline", "createComputePipeline", "createComputePipelineAsync"]) {
    const real = P[name];
    P[name] = function (wish) {
      news.push([now(), `${name} ${wish.label || wish.compute?.entryPoint || wish.fragment?.targets.map((one) => one?.format).join() || "for depth"}`]);
      return real.call(this, wish);
    };
  }
  // On top of the counting ones above.
  const timed = (owner, name, kind) => {
    const real = owner[name];
    owner[name] = function (...rest) {
      const start = now();
      try { return real.apply(this, rest); } finally { book.within(kind, now() - start); }
    };
  };
  for (const name of ["createShaderModule", "createRenderPipeline", "createRenderPipelineAsync"]) timed(GPUDevice.prototype, name, "shaders");
  for (const name of ["writeBuffer", "writeTexture", "copyExternalImageToTexture"]) timed(GPUQueue.prototype, name, "uploads");
}

// What the page does between two pictures: callbacks for a picture and words from
// workers. Each ends when the next begins or when a message to itself comes back,
// so what a promise does afterwards counts as well.
function follow(book) {
  const now = () => performance.now(), { port1, port2 } = new MessageChannel(), ask = window.requestAnimationFrame.bind(window);
  port1.onmessage = () => book.end(now());
  const until = () => port2.postMessage(0);
  window.requestAnimationFrame = (call) => ask((time) => {
    const { step } = globalThis.hslFaults ?? {};
    // What is prepared beside the page has a name from its turn on, also while it waits. So
    // it says what was going on, not what took the time.
    if (step) book.during(step);
    book.begin("a step", now());
    call(time);
    // After the last of ours, and after the context has sent the picture. In Safari the page
    // stands still in here until the graphics process has worked off all that came before,
    // pipelines too, and no call of ours shows it.
    queueMicrotask(() => book.begin("handing over", now()));
  });
  const names = new WeakMap(), met = new WeakSet(), { addEventListener } = EventTarget.prototype, own = Object.getOwnPropertyDescriptor(Worker.prototype, "onmessage");
  const meet = (worker) => {
    if (met.has(worker)) return;
    met.add(worker);
    const name = names.get(worker) ?? (worker === globalThis.__hslTile ? "tile" : "a worker");
    addEventListener.call(worker, "message", () => { book.begin("word from " + name, now()); until(); });
  };
  // Ours has to be the first listener.
  Worker.prototype.addEventListener = function (type, ...rest) { if (type === "message") meet(this); return addEventListener.call(this, type, ...rest); };
  if (own?.set) Object.defineProperty(Worker.prototype, "onmessage", { ...own, set(call) { meet(this); own.set.call(this, call); } });
  const Real = globalThis.Worker;
  globalThis.Worker = class Worker extends Real {
    constructor(url, options) {
      super(url, options);
      names.set(this, String(url).split("/").at(-1).split(/[.-]/)[0]);
    }
  };
  // The test of the parts keeps back what goes to those that build tiles.
  const { postMessage } = Worker.prototype;
  let kept;
  Worker.prototype.postMessage = function (...rest) {
    if (kept && (this === globalThis.__hslTile || /^(tile|decode)/.test(names.get(this)))) kept.push([this, rest]);
    else postMessage.apply(this, rest);
  };
  function hold(on) {
    const late = kept ?? [];
    kept = on ? [] : undefined;
    for (const [worker, rest] of late) postMessage.apply(worker, rest);
  }
  const ticks = setInterval(() => { book.tick(now()); if (now() > 91000) clearInterval(ticks); }, 50);
  return { ask, until, hold };
}

// The regional map is MapLibre's and still draws with WebGL, in a canvas of its own.
function watchWebGL() {
  const { getContext } = HTMLCanvasElement.prototype, seen = { maps: 0, draws: 0, uploads: 0 };
  HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
    const gl = getContext.call(this, kind, ...rest);
    if (!/^(experimental-)?webgl/.test(kind) || !gl || gl.hslSeen) return gl;
    gl.hslSeen = true;
    seen.maps++;
    for (const [name, what] of [["drawElements", "draws"], ["drawArrays", "draws"], ["bufferData", "uploads"], ["texImage2D", "uploads"], ["texSubImage2D", "uploads"]]) {
      const real = gl[name];
      gl[name] = function (...all) { seen[what]++; return real.apply(gl, all); };
    }
    return gl;
  };
  return seen;
}

// [work by the stamps, from handing over to done] of the same pictures.
export function sameLine(pairs) {
  if (!pairs.length) return [];
  const wrong = pairs.filter(([work, wait]) => work > wait + 1).length;
  return [`the same ${pairs.length} pictures: passes ${round(median(pairs.map(([work]) => work)))} ms, handed over to done ${round(median(pairs.map(([, wait]) => wait)))} ms${wrong ? `, in ${wrong} the passes claim more than that` : ""}`];
}

// The card's own time for one picture a second. Safe only where a first try goes
// through: a pass with a wrong wish would take the whole picture with it.
function cardClock(tell) {
  const most = 48, { beginRenderPass } = globalThis.GPUCommandEncoder?.prototype ?? {}, { createView } = globalThis.GPUTexture?.prototype ?? {};
  // A view does not say of what it is one.
  const seen = new WeakMap();
  let names = [];
  if (createView) GPUTexture.prototype.createView = function (...rest) {
    const view = createView.apply(this, rest);
    seen.set(view, [this, rest[0]?.baseMipLevel ?? 0]);
    return view;
  };
  const drawnInto = (one) => {
    const [texture, level] = seen.get(one?.view) ?? [];
    return texture && { w: texture.width, h: texture.height, format: texture.format, samples: texture.sampleCount, level };
  };
  const nameOf = ({ colorAttachments = [], depthStencilAttachment }) => {
    const colours = [...colorAttachments].map(drawnInto), depth = drawnInto(depthStencilAttachment), first = colours.find(Boolean) ?? depth;
    return first ? `${passName({ colours, depth })}, ${first.w}x${first.h}${first.samples > 1 ? " x" + first.samples : ""}` : "?";
  };
  let device, set, sum, read, count = -1, busy = true, last = 0, wait;
  // From handing over to done, of the very picture that is timed. No pass of it can have
  // begun before, so stamps that claim more than this are wrong.
  const { submit } = globalThis.GPUQueue?.prototype ?? {};
  if (submit) GPUQueue.prototype.submit = function (list) {
    submit.call(this, list);
    if (count <= 0) return;
    const mine = wait ??= { from: performance.now() };
    this.onSubmittedWorkDone().then(() => { mine.ms = performance.now() - mine.from; }, () => {});
  };
  if (beginRenderPass) GPUCommandEncoder.prototype.beginRenderPass = function (wish) {
    if (count < 0 || count >= most || wish.timestampWrites) return beginRenderPass.call(this, wish);
    const at = 2 * count++;
    names.push(nameOf(wish));
    return beginRenderPass.call(this, { ...wish, timestampWrites: { querySet: set, beginningOfPassWriteIndex: at, endOfPassWriteIndex: at + 1 } });
  };
  async function collect(passes) {
    // A stamp read earlier can be one of before the colouring.
    await device.queue.onSubmittedWorkDone();
    const encoder = device.createCommandEncoder(), size = 16 * passes;
    encoder.resolveQuerySet(set, 0, 2 * passes, sum, 0);
    encoder.copyBufferToBuffer(sum, 0, read, 0, size);
    device.queue.submit([encoder.finish()]);
    await read.mapAsync(GPUMapMode.READ, 0, size);
    const times = new BigUint64Array(read.getMappedRange(0, size).slice(0));
    read.unmap();
    return times;
  }
  return {
    async meet(found) {
      if (!beginRenderPass || !found?.features.has("timestamp-query")) return;
      device = found;
      try {
        device.pushErrorScope("validation");
        set = device.createQuerySet({ type: "timestamp", count: 2 * most });
        sum = device.createBuffer({ size: 16 * most, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC });
        read = device.createBuffer({ label: "report", size: 16 * most, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
        const small = device.createTexture({ size: [4, 4], format: "rgba8unorm", usage: GPUTextureUsage.RENDER_ATTACHMENT }), encoder = device.createCommandEncoder();
        beginRenderPass.call(encoder, { colorAttachments: [{ view: small.createView(), loadOp: "clear", storeOp: "store" }], timestampWrites: { querySet: set, beginningOfPassWriteIndex: 0, endOfPassWriteIndex: 1 } }).end();
        device.queue.submit([encoder.finish()]);
        const tried = collect(1), wrong = await device.popErrorScope();
        await tried;
        small.destroy();
        busy = !!wrong;
      } catch {}
    },
    // Before the first pass of a picture. The one before has been handed in.
    picture(now) {
      if (count > 0) {
        const passes = count;
        busy = true;
        const own = names, waited = wait;
        collect(passes).then((times) => { tell(working(times), own, times, waited?.ms); busy = false; }, () => {});
      }
      count = -1;
      wait = undefined;
      if (busy || now - last < 4000) return;
      last = now;
      count = 0;
      names = [];
    },
  };
}

const box = "position:fixed;z-index:9999;background:#000d;color:#dfe;font:11px/1.45 ui-monospace,monospace;";
const button = "all:unset;cursor:pointer;padding:9px 14px;margin:0 8px 8px 0;border-radius:6px;background:#dfe;color:#000;font:600 13px ui-sans-serif,system-ui";
export function showReport(build = "?") {
  const make = (tag, css, more) => {
    const made = Object.assign(document.createElement(tag), more);
    made.style.cssText = css;
    return made;
  };
  // At the left edge, half way up, where the map has no controls.
  const line = make("div", box + "left:env(safe-area-inset-left);top:50%;transform:translateY(-50%);writing-mode:vertical-rl;padding:12px 7px;border-radius:0 8px 8px 0;cursor:pointer;white-space:nowrap;user-select:none;-webkit-user-select:none", { id: "report" });
  line.setAttribute("role", "button");
  const panel = make("div", box + "left:max(8px,env(safe-area-inset-left));top:max(8px,env(safe-area-inset-top));max-width:min(94vw,620px);max-height:calc(100dvh - 24px);box-sizing:border-box;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;padding:10px;border-radius:8px;text-align:left", { id: "report-text" });
  panel.style.display = "none";
  const copy = make("button", button, { type: "button", textContent: "Copy all" }), fold = make("button", button, { type: "button", textContent: "Close" });
  const text = make("div", "white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text");
  panel.append(copy, fold, text);
  document.body.append(line, panel);
  let unfolded = false, renderer, context, card, drawn = 0, tiles = 0, last, beats = 0;
  const own = pace(), draws = [], waits = [], works = [], pairs = [], empty = [], first = firstSeconds(), book = gapBook(), sharp = sharpness();
  const held = holdings(), zoom = places(), costs = new Map(), fate = {}, news = [];
  listen(first, book, held, fate, news);
  const { ask, until, hold } = follow(book), webgl = watchWebGL();
  const parts = /[?&]report=parts\b/.test(location.search) && import("./parts-tour.js");
  let twice, test, result, status, calm = 0, seen = [0, 0], fullest = [0, 0];
  const city = [];
  const clock = cardClock((ms, names, times, wait) => {
    works.push([ms, names.length]);
    if (wait !== undefined) pairs.push([ms, wait]);
    if (pairs.length > 40) pairs.shift();
    const own = shares(names, times);
    for (const name in own) costs.set(name, [...(costs.get(name) ?? []), own[name]].slice(-90));
    if (works.length > 40) works.shift();
    first.most(performance.now(), "gpu", ms);
  });
  // Touching the report is no touch of the map.
  for (const part of [line, panel]) for (const type of ["pointerdown", "pointermove", "pointerup", "touchstart", "touchmove", "wheel", "click", "keydown"]) part.addEventListener(type, (event) => event.stopPropagation());
  const show = (open) => {
    unfolded = open;
    panel.style.display = open ? "block" : "none";
    line.style.display = open ? "none" : "block";
    if (open) text.textContent = whole();
  };
  line.addEventListener("click", () => { if (!parts || result) show(true); });
  async function tour() {
    const { draws, uploads } = webgl;
    status = "getting ready";
    try { result = await test.run(); } catch (error) {
      hslFaults.push([Math.round(performance.now()), "The test failed: " + error.message]);
      result = ["The test did not finish: " + error.message];
    }
    globalThis.hslStart.held = undefined;
    result.push(webgl.maps ? `regional map (WebGL): there, ${webgl.draws - draws} draws and ${webgl.uploads - uploads} uploads during the test` : "regional map (WebGL): not there");
    status = undefined;
    show(true);
  }
  fold.addEventListener("click", () => show(false));
  copy.addEventListener("click", async () => {
    const all = whole();
    let done = true;
    try { await navigator.clipboard.writeText(all); } catch {
      const field = make("textarea", "position:fixed;opacity:0", { value: all });
      panel.append(field);
      field.select();
      done = document.execCommand("copy");
      field.remove();
    }
    copy.textContent = done ? "Copied" : "Not allowed, please select the text";
    setTimeout(() => { copy.textContent = "Copy all"; }, 2500);
  });
  globalThis.hslCard?.then((found) => { card = found; });
  // renderer.js leaves it there. Importing it would start it too early.
  function meet() {
    ({ renderer } = globalThis.hslFaults ?? {});
    if (!renderer) return;
    context = renderer.getContext();
    context.device?.addEventListener("uncapturederror", ({ error }) => hslFaults.push([Math.round(performance.now()), error.message]));
    clock.meet(context.device);
    countCity(context);
    if (!parts) twice = cityTwice(context);
    context.device?.lost.then(({ reason, message }) => { fate.lost ??= [performance.now(), `${reason ?? "no reason"}${message ? ", " + message : ""}`]; fate.keep(); });
    if (parts) parts.then(({ cityParts, mountTour }) => {
      // No film, and nothing built beside the page, from now on.
      const city = globalThis.hslStart;
      city.held = (quality) => quality;
      test = mountTour({ renderer, context, city, ask, parts: cityParts({ renderer, context, city, hold, line }), say(text) { status = text; write(); } });
    });
    // Time of the page itself in each picture.
    const { render } = renderer;
    let depth = 0;
    renderer.render = function (...rest) {
      const start = performance.now();
      depth++;
      try { return render.apply(this, rest); } finally {
        if (!--depth) {
          const took = performance.now() - start;
          drawn += took;
          book.drew(took);
        }
      }
    };
  }
  let asked = 0, open = false;
  ask(function beat(now) {
    const start = performance.now(), visible = !document.hidden;
    if (!renderer) meet();
    open ||= document.body.classList.contains("open") || !document.body.classList.contains("first") && !!renderer;
    beats++;
    const arrived = globalThis.hslFaults?.tiles ?? 0;
    if (arrived > tiles) {
      first.add(now, "tile", arrived - tiles);
      book.within("tiles", arrived - tiles);
    }
    tiles = arrived;
    book.picture(start, { lifted: open, visible });
    until();
    // A page without its card goes on at full speed and shows nothing.
    const alive = !fate.lost && !fate.threw;
    if (alive) own.beat(now, { open, visible });
    zoom.see(now, { distance: globalThis.hslStart?.pose?.().distance, held: held.sum, region: document.body.classList.contains("regional") });
    if (open) first.lift(now);
    if (last !== undefined && visible && alive) {
      first.gap(now, now - last);
      if (!open && now > last) empty.push(now - last);
    }
    last = visible ? now : undefined;
    if (renderer) sharp.see(now, renderer.domElement.width / innerWidth);
    clock.picture(now);
    twice?.picture(now, open && visible && alive);
    if (context) {
      // Pictures that keep the city from before have no such pass.
      const { cityDraws, cityTriangles } = context.counts;
      if (cityDraws > seen[0]) city.push([cityDraws - seen[0], cityTriangles - seen[1]]);
      if (city.length > 60) city.shift();
      // A city at rest comes from its cache, and only what moves is drawn.
      if (cityTriangles - seen[1] > fullest[1]) fullest = [cityDraws - seen[0], cityTriangles - seen[1]];
      seen = [cityDraws, cityTriangles];
    }
    if (drawn) {
      draws.push(drawn);
      first.most(now, "draw", drawn);
      if (draws.length > 300) draws.shift();
      drawn = 0;
      // How long until the card is done with a picture, twice a second.
      if (context?.device && now - asked > 500) {
        asked = now;
        context.device.queue.onSubmittedWorkDone().then(() => {
          const wait = performance.now() - start;
          waits.push(wait);
          first.most(now, "done", wait);
          if (waits.length > 40) waits.shift();
        }, () => {});
      }
    }
    ask(beat);
  });
  // A phone that runs out of memory loads the page again without a word.
  const place = "hsl-report";
  let visits = 1, before = 0;
  try { [visits, before] = JSON.parse(sessionStorage[place]); visits++; } catch {}
  // The page loads again when the card is lost, or by itself, and what led to it
  // would be gone with it. So each visit of this tab leaves its report to the next.
  const older = "hsl-report-before";
  let earlier = "";
  try { earlier = sessionStorage[older] ?? ""; } catch {}
  fate.keep = () => { try { sessionStorage[older] = whole().slice(0, 24000); } catch {} };
  addEventListener("pagehide", () => fate.keep());
  function report() {
    const { width = 0, height = 0 } = renderer?.domElement ?? {}, now = performance.now();
    const missing = performance.getEntriesByName("hsl-words-missing").length, offered = high(empty, 0.1), late = offered ? 1.5 * offered : 34, names = (from, to) => builtIn(from, to, news, context?.built), ahead = context?.ahead?.(), gaps = book.lines("after", 5, late, names), under = book.lines("title", 2, late, names), strays = [...globalThis.HSL_WORDS?.values() ?? []];
    return [
      `build ${build}, ${new Date().toISOString().slice(0, 16)}Z, up ${round(now / 1000, 0)} s`,
      browserLine(navigator.userAgent),
      ...(fate.lost ? [`THE CARD WAS LOST at ${round(fate.lost[0] / 1000)} s: ${fate.lost[1]}`] : []),
      ...(fate.threw ? [`the card refused for the first time at ${round(fate.threw[0] / 1000)} s: ${fate.threw[1]}`] : []),
      ...(globalThis.hslStart?.again ? [`loaded again because of a lost card, ${hslStart.again} in a row, ${hslStart.less ? "with less" : "with everything"}`] : []),
      ...(result ? ["", ...result, ""] : []),
      offered ? `the browser offers ${round(1000 / offered, 0)} pictures a second (one every ${round(offered)} ms, under the title)` : "no picture under the title yet",
      ...own.lines(performance.getEntriesByName("hsl-whole")[0]?.startTime),
      `the page draws ${round(median(draws))} ms${waits.length ? `, the card is done ${round(median(waits))} ms later` : ""}, ${works.length ? `works ${round(median(works.map(([ms]) => ms)))} ms itself in ${median(works.map(([, passes]) => passes))} passes` : "its own time is not known"}`,
      ...sameLine(pairs),
      ...(city.length ? [`${cityLine(median(city.map(([draws]) => draws)), median(city.map(([, triangles]) => triangles)))}, the largest so far ${fullest.map((n) => Math.round(n).toLocaleString("en-US")).join(" and ")}`] : []),
      ...(twice ? [twice.line()] : []),
      `screen ${innerWidth} x ${innerHeight} at ${devicePixelRatio}, drawn ${width} x ${height}, samples ${renderer?.sceneSamples ?? "?"}`,
      sharp.line(),
      ...(visits > 1 ? [`loaded ${visits} times in this tab, the time before for ${round(before / 1000, 0)} s`] : []),
      ...(context && "missing" in context ? [`left out ${context.missing}, being built ${context.waiting}, shaders not in the table ${missing}`, ...strays.slice(0, 8).map((text) => "  " + programName(text))] : []),
      ...(globalThis.hslStart?.houses ? [houseLine(hslStart.houses)] : []),
      ...(ahead ? [`workers ahead: ${ahead.built} built, ${ahead.waiting} waiting${ahead.over ? ", ended" : ""}`] : []),
      "",
      ...held.lines(),
      ...zoom.lines(),
      "",
      `the card: what each pass adds in ms, the median, and in how many of ${works.length} pictures`,
      ...[...costs].map(([name, list]) => [name, median(list), list.length]).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([name, ms, times]) => `  ${ms.toFixed(1).padStart(5)} ${String(times).padStart(3)}  ${name}`),
      "",
      ...first.lines(now, late),
      "",
      "longest gaps after the title: start, length, what filled it in ms",
      ...(gaps.length ? gaps : [`none over ${Math.round(late)} ms`]),
      ...(under.length ? ["under the title", ...under] : []),
      "",
      ...cardLines(card, context?.device),
      ...faultLines(globalThis.hslFaults ?? []),
    ].join("\n");
  }
  const whole = () => report() + (earlier ? "\n\n======== the visit before ========\n" + earlier : "");
  let since = performance.now(), kept = 0, calmTiles = 0;
  function write() {
    const now = performance.now(), rate = 1000 * beats / (now - since), done = now > 90000;
    beats = 0;
    since = now;
    try { sessionStorage[place] = JSON.stringify([visits, now]); } catch {}
    if (parts && !result) {
      // Only once no tiles come any more. The test itself waits for pipelines.
      const { tiles = 0 } = globalThis.hslFaults ?? {};
      calm = own.open && !document.body.classList.contains("first") && tiles === calmTiles ? calm + 1 : 0;
      calmTiles = tiles;
      if (test && !status && calm > 4) tour();
      line.textContent = status ?? (test && calm ? `the test starts by itself, ${test.seconds} s, do not touch` : "the test waits for the city");
      return;
    }
    line.textContent = done ? "report is done, tap to read" : `${round(rate, 0)} a second, ${round(now / 1000, 0)} of 90 s, tap to open`;
    // Once it is done it stands still, so that it can be read and selected.
    if (unfolded && !done && !result) text.textContent = whole();
    if (now - kept > 10000) { kept = now; fate.keep(); }
  }
  write();
  setInterval(write, 1000);
}
