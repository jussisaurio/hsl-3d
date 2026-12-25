// ?report: what this device does, for one screenshot from a phone that hangs
// on no cable. Nothing is sent anywhere. The page loads it before anything that
// can fail, so that a city that does not come up can say why.
const median = (list) => [...list].sort((a, b) => a - b)[list.length >> 1];
const high = (list, share) => [...list].sort((a, b) => a - b)[Math.floor(list.length * share)];
const round = (value, digits = 1) => value === undefined || !Number.isFinite(value) ? "?" : +value.toFixed(digits) + "";

// Pictures since the page began. A page in the background draws none.
export function pace() {
  const recent = [], gaps = { title: 0, after: 0 };
  let last, lifted;
  return {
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
  const table = Array.from({ length: rows }, () => Object.fromEntries(Object.keys(columns).map((name) => [name, 0])));
  let lifted;
  const row = (now) => table[Math.floor(now / step)] ?? {};
  return {
    add(now, name, count = 1) { row(now)[name] += count; },
    most(now, name, value) { const own = row(now); own[name] = Math.max(own[name], value); },
    lift(now) { lifted ??= Math.floor(now / step); },
    lines(now) {
      const cell = (name, value) => (name === "MB" && value < 99.5 ? value.toFixed(1) : String(Math.round(value))).padStart(columns[name]);
      return [
        "from" + Object.entries(columns).map(([name, wide]) => name.padStart(wide)).join(""),
        ...table.slice(0, Math.floor(now / step) + 1).map((own, i) => (i * 10 + (i === lifted ? "T" : "s")).padStart(4) + Object.keys(columns).map((name) => cell(name, own[name])).join("")),
        "late: over 34 ms. gap, draw, gpu, done: longest ms. T: title left",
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
    // Uploads and shaders happen inside the others.
    within(name, value) { add(extra, name, value); },
    tick(now) {
      if (ticked !== undefined && at !== undefined && now - ticked <= 120) add(extra, "idle", now - Math.max(ticked, at));
      ticked = now;
    },
    picture(now, { lifted, visible = true }) {
      end(now);
      const gap = now - at, list = kept[lifted ? "after" : "title"];
      if (visible && gap > 34 && now < until && (list.length < most || gap > list.at(-1).gap)) {
        list.push({ at, gap, parts, extra });
        list.sort((a, b) => b.gap - a.gap).splice(most);
      }
      parts = {};
      extra = {};
      at = visible ? now : undefined;
    },
    lines: (part = "after", count = most) => kept[part].slice(0, count).map(({ at, gap, parts, extra }) => {
      const rest = Math.max(0, gap - Object.values(parts).reduce((sum, ms) => sum + ms, 0)), idle = Math.min(rest, extra.idle ?? 0);
      // Between the last tick and the picture nobody knows.
      const busy = rest - idle > 60 ? rest - idle : 0;
      const said = Object.entries(parts).filter(([, ms]) => ms >= 10).sort((a, b) => b[1] - a[1]).map(([name, ms]) => `${name} ${Math.round(ms)}`);
      if (busy) said.push(`busy, unnamed ${Math.round(busy)}`);
      if (rest - busy >= 10) said.push(`nothing of ours ${Math.round(rest - busy)}`);
      const inside = [
        extra.uploads >= 5 && `uploads ${Math.round(extra.uploads)} ms`, extra.MB >= 0.5 && `${extra.MB.toFixed(1)} MB`, extra.shaders >= 5 && `shaders ${Math.round(extra.shaders)} ms`,
        ...["tiles", "pipelines"].map((name) => extra[name] && `${extra[name]} ${name}`),
      ].filter(Boolean);
      return `${round(at / 1000)} s, ${Math.round(gap)} ms: ${said.join(", ") || "?"}${inside.length ? `. In it ${inside.join(", ")}` : ""}`;
    }),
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
export function cardLines(card, device) {
  if (!card) return ["no card"];
  const { vendor, architecture, device: model, description } = card.info ?? {};
  return [
    "card " + ([...new Set([vendor, architecture, model, description])].filter(Boolean).join(" ") || "gives no name"),
    "has " + Object.entries(limits).map(([name, short]) => `${short} ${card.limits[name] ?? "?"}` + (device && device.limits[name] !== card.limits[name] ? ` (we ${device.limits[name] ?? "?"})` : "")).join(", "),
    extras.map((name) => (card.features.has(name) ? "+" : "-") + name).join(" "),
  ];
}

export function faultLines(faults, most = 6) {
  const count = new Map();
  for (const [at, text] of faults) count.set(text, [count.get(text)?.[0] ?? at, (count.get(text)?.[1] ?? 0) + 1]);
  const lines = [...count].slice(-most).map(([text, [at, times]]) => `${round(at / 1000)} s ${times > 1 ? times + " x " : ""}${text.replace(/\s+/g, " ").slice(0, 160)}`);
  return [`${faults.length} errors and warnings`, ...lines];
}

// What the page asks of the card, counted where it leaves the page. Uniforms go
// up with every picture and are left out.
function listen(first, book) {
  const now = () => performance.now();
  new PerformanceObserver((list) => {
    for (const { name, startTime } of list.getEntries()) if (name === "hsl-words-missing") first.add(startTime, "wgsl");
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
    book.begin(step ? "step " + step : "a step", now());
    call(time);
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
  const ticks = setInterval(() => { book.tick(now()); if (now() > 91000) clearInterval(ticks); }, 50);
  return { ask, until };
}

// The card's own time for one picture a second. Safe only where a first try goes
// through: a pass with a wrong wish would take the whole picture with it.
function cardClock(tell) {
  const most = 48, { beginRenderPass } = globalThis.GPUCommandEncoder?.prototype ?? {};
  let device, set, sum, read, count = -1, busy = true, last = 0;
  if (beginRenderPass) GPUCommandEncoder.prototype.beginRenderPass = function (wish) {
    if (count < 0 || count >= most || wish.timestampWrites) return beginRenderPass.call(this, wish);
    const at = 2 * count++;
    return beginRenderPass.call(this, { ...wish, timestampWrites: { querySet: set, beginningOfPassWriteIndex: at, endOfPassWriteIndex: at + 1 } });
  };
  async function collect(passes) {
    const encoder = device.createCommandEncoder(), size = 16 * passes;
    encoder.resolveQuerySet(set, 0, 2 * passes, sum, 0);
    encoder.copyBufferToBuffer(sum, 0, read, 0, size);
    device.queue.submit([encoder.finish()]);
    await read.mapAsync(GPUMapMode.READ, 0, size);
    const times = new BigUint64Array(read.getMappedRange(0, size).slice(0));
    read.unmap();
    return working(times);
  }
  return {
    async meet(found) {
      if (!beginRenderPass || !found?.features.has("timestamp-query")) return;
      device = found;
      try {
        device.pushErrorScope("validation");
        set = device.createQuerySet({ type: "timestamp", count: 2 * most });
        sum = device.createBuffer({ size: 16 * most, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC });
        read = device.createBuffer({ size: 16 * most, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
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
        collect(passes).then((ms) => { tell(ms, passes); busy = false; }, () => {});
      }
      count = -1;
      if (busy || now - last < 1000) return;
      last = now;
      count = 0;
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
  const own = pace(), draws = [], waits = [], works = [], empty = [], first = firstSeconds(), book = gapBook(), sharp = sharpness();
  listen(first, book);
  const { ask, until } = follow(book);
  const clock = cardClock((ms, passes) => {
    works.push([ms, passes]);
    if (works.length > 40) works.shift();
    first.most(performance.now(), "gpu", ms);
  });
  // Touching the report is no touch of the map.
  for (const part of [line, panel]) for (const type of ["pointerdown", "pointermove", "pointerup", "touchstart", "touchmove", "wheel", "click", "keydown"]) part.addEventListener(type, (event) => event.stopPropagation());
  const show = (open) => {
    unfolded = open;
    panel.style.display = open ? "block" : "none";
    line.style.display = open ? "none" : "block";
    if (open) text.textContent = report();
  };
  line.addEventListener("click", () => show(true));
  fold.addEventListener("click", () => show(false));
  copy.addEventListener("click", async () => {
    const all = report();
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
    own.beat(now, { open, visible });
    if (open) first.lift(now);
    if (last !== undefined && visible) {
      if (now - last > 34) first.add(now, "late");
      first.most(now, "gap", now - last);
      if (!open && now > last) empty.push(now - last);
    }
    last = visible ? now : undefined;
    if (renderer) sharp.see(now, renderer.domElement.width / innerWidth);
    clock.picture(now);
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
  function report() {
    const { width = 0, height = 0 } = renderer?.domElement ?? {}, now = performance.now();
    const missing = performance.getEntriesByName("hsl-words-missing").length, offered = high(empty, 0.1), gaps = book.lines(), under = book.lines("title", 2);
    return [
      `build ${build}, ${new Date().toISOString().slice(0, 16)}Z, up ${round(now / 1000, 0)} s`,
      browserLine(navigator.userAgent),
      offered ? `the browser offers ${round(1000 / offered, 0)} pictures a second (one every ${round(offered)} ms, under the title)` : "no picture under the title yet",
      ...own.lines(performance.getEntriesByName("hsl-whole")[0]?.startTime),
      `the page draws ${round(median(draws))} ms${waits.length ? `, the card is done ${round(median(waits))} ms later` : ""}, ${works.length ? `works ${round(median(works.map(([ms]) => ms)))} ms itself in ${median(works.map(([, passes]) => passes))} passes` : "its own time is not known"}`,
      `screen ${innerWidth} x ${innerHeight} at ${devicePixelRatio}, drawn ${width} x ${height}, samples ${renderer?.sceneSamples ?? "?"}`,
      sharp.line(),
      ...(visits > 1 ? [`loaded ${visits} times in this tab, the time before for ${round(before / 1000, 0)} s`] : []),
      ...(context && "missing" in context ? [`left out ${context.missing}, being built ${context.waiting}, shaders not in the table ${missing}`] : []),
      ...(context?.ahead ? [`workers built ${context.ahead().done} pipelines ahead, ${context.ahead().waiting} still wait`] : []),
      ...(globalThis.hslStart?.again ? [`started over ${globalThis.hslStart.again} times after losing the graphics card`] : []),
      "",
      ...first.lines(now),
      "",
      "longest gaps after the title: start, length, what filled it in ms",
      ...(gaps.length ? gaps : ["none over 34 ms"]),
      ...(under.length ? ["under the title", ...under] : []),
      "",
      ...cardLines(card, context?.device),
      ...faultLines(globalThis.hslFaults ?? []),
    ].join("\n");
  }
  let since = performance.now();
  function write() {
    const now = performance.now(), rate = 1000 * beats / (now - since), done = now > 90000;
    beats = 0;
    since = now;
    try { sessionStorage[place] = JSON.stringify([visits, now]); } catch {}
    line.textContent = done ? "report is done, tap to read" : `${round(rate, 0)} a second, ${round(now / 1000, 0)} of 90 s, tap to open`;
    // Once it is done it stands still, so that it can be read and selected.
    if (unfolded && !done) text.textContent = report();
  }
  write();
  setInterval(write, 1000);
}
