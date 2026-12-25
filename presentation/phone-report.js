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
const columns = { late: 5, gap: 6, draw: 5, card: 5, pipe: 5, wgsl: 5, MB: 6, tile: 5 }, step = 10000, rows = 9;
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
        "late: over 34 ms. gap, draw, card: longest ms. T: title left",
      ];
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
    "card " + ([vendor, architecture, model, description].filter(Boolean).join(" ") || "gives no name"),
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
function listen(first) {
  const now = () => performance.now();
  new PerformanceObserver((list) => {
    for (const { name, startTime } of list.getEntries()) if (name === "hsl-words-missing") first.add(startTime, "wgsl");
  }).observe({ type: "mark", buffered: true });
  if (!globalThis.GPUDevice) return;
  const mega = (bytes) => { if (bytes > 0) first.add(now(), "MB", bytes / 1048576); };
  const { createRenderPipelineAsync } = GPUDevice.prototype, { writeBuffer, writeTexture, copyExternalImageToTexture } = GPUQueue.prototype;
  GPUDevice.prototype.createRenderPipelineAsync = function (...rest) {
    const made = createRenderPipelineAsync.apply(this, rest);
    made.then(() => first.add(now(), "pipe"), () => {});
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
}

export function showReport() {
  const panel = Object.assign(document.createElement("div"), { id: "report", title: "Fold or unfold" });
  panel.style.cssText = "position:fixed;z-index:9999;left:max(8px,env(safe-area-inset-left));top:max(8px,env(safe-area-inset-top));max-width:min(94vw,620px);padding:8px 10px;border-radius:8px;background:#000d;cursor:pointer;color:#dfe;font:11px/1.45 ui-monospace,monospace;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere";
  document.body.append(panel);
  let folded = false, renderer, context, card, drawn = 0, tiles = 0, last;
  const own = pace(), draws = [], cards = [], first = firstSeconds();
  listen(first);
  // Touching the panel is no touch of the map.
  for (const type of ["pointerdown", "pointerup", "touchstart", "click"]) panel.addEventListener(type, (event) => event.stopPropagation());
  panel.addEventListener("click", () => { folded = !folded; write(); });
  globalThis.hslCard?.then((found) => { card = found; });
  // renderer.js leaves it there. Importing it would start it too early.
  function meet() {
    ({ renderer } = globalThis.hslFaults ?? {});
    if (!renderer) return;
    context = renderer.getContext();
    context.device?.addEventListener("uncapturederror", ({ error }) => hslFaults.push([Math.round(performance.now()), error.message]));
    // Time of the page itself in each picture.
    const { render } = renderer;
    let depth = 0;
    renderer.render = function (...rest) {
      const start = performance.now();
      depth++;
      try { return render.apply(this, rest); } finally { if (!--depth) drawn += performance.now() - start; }
    };
  }
  let asked = 0, open = false;
  requestAnimationFrame(function beat(now) {
    if (!renderer) meet();
    open ||= document.body.classList.contains("open") || !document.body.classList.contains("first") && !!renderer;
    own.beat(now, { open, visible: !document.hidden });
    if (open) first.lift(now);
    if (last !== undefined && !document.hidden) {
      if (now - last > 34) first.add(now, "late");
      first.most(now, "gap", now - last);
    }
    last = document.hidden ? undefined : now;
    const arrived = globalThis.hslFaults?.tiles ?? 0;
    if (arrived > tiles) first.add(now, "tile", arrived - tiles);
    tiles = arrived;
    if (drawn) {
      draws.push(drawn);
      first.most(now, "draw", drawn);
      if (draws.length > 300) draws.shift();
      drawn = 0;
      // How long the card takes to be done with a picture, twice a second.
      if (context?.device && now - asked > 500) {
        asked = now;
        const start = performance.now();
        context.device.queue.onSubmittedWorkDone().then(() => { cards.push(performance.now() - start); first.most(now, "card", performance.now() - start); if (cards.length > 40) cards.shift(); }, () => {});
      }
    }
    requestAnimationFrame(beat);
  });
  // A phone that runs out of memory loads the page again without a word.
  const place = "hsl-report";
  let visits = 1, before = 0;
  try { [visits, before] = JSON.parse(sessionStorage[place]); visits++; } catch {}
  function write() {
    try { sessionStorage[place] = JSON.stringify([visits, performance.now()]); } catch {}
    const { width = 0, height = 0 } = renderer?.domElement ?? {};
    const missing = performance.getEntriesByName("hsl-words-missing").length;
    panel.textContent = folded ? "report" : [
      `${globalThis.hslGPU ? "WebGPU" : "WebGL"}, ${new Date().toISOString().slice(0, 16)}Z, up ${round(performance.now() / 1000, 0)} s`,
      browserLine(navigator.userAgent),
      ...(globalThis.hslGPU ? cardLines(card, context?.device) : []),
      `screen ${innerWidth} x ${innerHeight} at ${devicePixelRatio}, drawn ${width} x ${height}, samples ${renderer?.sceneSamples ?? "?"}`,
      ...own.lines(performance.getEntriesByName("hsl-whole")[0]?.startTime),
      ...(visits > 1 ? [`loaded ${visits} times in this tab, the time before for ${round(before / 1000, 0)} s`] : []),
      `the page draws ${round(median(draws))} ms${cards.length ? `, the card is done ${round(median(cards))} ms later` : ""}`,
      ...(context && "missing" in context ? [`left out ${context.missing}, being built ${context.waiting}, shaders not in the table ${missing}`] : []),
      ...first.lines(performance.now()),
      ...faultLines(globalThis.hslFaults ?? []),
    ].join("\n");
  }
  write();
  setInterval(write, 1000);
}
