// Whose is the time of the card in the main picture? Counts, which no busy machine changes.
//   node tools/card-owners.js [<version>] --view street|square|high|x,z,distance,elevation,yaw --sky day|night
//   --programs    a line for each program instead of each owner
//   --inside 4    also says for the four dearest programs which function does how much
//   --times 12    also times each owner alone and the picture without it (quiet machine)
//   --split vehicles,people  times these by kind of draw
//   --builds <folder> keeps the build, --write result.json
// Records one picture as tools/replay-picture.js does and draws it again with programs that
// count. For each owner:
//   in order   colourings if nothing is known of what comes later: each triangle in each pixel
//              that is not behind something drawn before it
//   seen       the same against the finished depth. A card with tiles (Apple) colours about
//              this for closed things, and "in order" for those with holes or blending
//   pixels     how many pixels of the picture show the owner at the end
//   reads, steps   of textures and of arithmetic (an operator or built-in function, however
//              wide), as they were really done, for one colouring
//   thrown     share of the colourings that end in a discard
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "./browser.js";
import { count, listen, record } from "./replay-picture.js";
import { alone, buildVersion, nameOf, openPage, pin, serve, settle, skies, versionOf } from "./stage.js";

const views = { street: "245,420,22,.225,1.53", square: "-58,440,24,.1,.55", high: "1300,900,900,.35,.4" };

// Whose is a draw? By the name of its object and what its corners hold.
export function ownerOf(tag) {
  const own = [[/^Street bed/, "depth of streets"], [/^(Street|City lines)/, "streets"], [/^Cars? |coat lineCode|normal uv coat|^Cycles/, "vehicles"], [/ joint origin|origin axisScale/, "people"],
    [/Crowns|Tree cards|Shade of trees|slot$/i, "trees"], [/face wall|wall normal/, "walls"], [/surfaceId/, "station"], [/^(uv position normal|position uv normal)$/, "ground and sea"],
    [/^position uv$/, "land far off"], [/^position normal uv$/, "sky"], [/uv finish/, "landmarks and waterfront"], [/startPoint/, "wires"]].find(([word]) => word.test(tag));
  return own ? own[1] : "other";
}
// The operators and calls of a piece of WGSL without blocks in it.
export function steps(text) {
  const reads = (text.match(/\btexture(Sample|Load|Gather)\w*\(/g) ?? []).length;
  const plain = text.replace(/->/g, "").replace(/(^|[=(,])\s*-/g, "$1").replace(/\b(array|atomic|ptr|vec\d|mat\dx\d)\s*<[^<>]*(<[^<>]*>)?>/g, "$1");
  const signs = plain.match(/[+*/%]|(?<![\de])-|<=?|>=?|[!=]=|&&|\|\|/g) ?? [];
  const calls = plain.match(/\b(abs|acos|asin|atan2?|ceil|clamp|cos|cross|distance|dot|dpdx|dpdy|exp2?|floor|fract|fwidth|inverseSqrt|length|log2?|max|min|mix|normalize|pow|reflect|refract|round|select|sign|sin|smoothstep|sqrt|step|tan|transpose)\(/g) ?? [];
  return { reads, ops: signs.length + calls.length };
}
// The fragment program, but it returns what it did: one colouring, shared among the samples
// it covers, its reads, its steps and whether it was thrown away.
export function counting(code, inside) {
  const start = code.search(/\bfn /), head = code.slice(0, start);
  let out = "", i = start;
  // With `inside` only what stands in that function itself, not in those it calls.
  let own = true;
  const add = (piece) => { if (!own) return ""; const { reads, ops } = steps(piece); return reads || ops ? `gR_+=${reads}.0;gS_+=${ops}.0;` : ""; };
  // Blocks that hold statements: of a function, a condition or a loop, not of a struct.
  const stack = [];
  let from = i, opened = false;
  const flush = (to) => { const piece = code.slice(from, to); out += (opened && stack.at(-1) ? add(piece) : "") + piece; from = to; };
  for (; i < code.length; i++) {
    const c = code[i];
    if (c === "{") {
      const before = code.slice(Math.max(0, code.lastIndexOf(";", i), code.lastIndexOf("}", i - 1)), i);
      const body = !/\bstruct\s+\w+\s*$|\bswitch\b[^{]*$/.test(before);
      const name = before.match(/\bfn (\w+)/);
      if (name && !stack.length) own = !inside || name[1] === inside;
      flush(i + 1);
      stack.push(body); opened = body;
    } else if (c === "}") {
      flush(i);
      out += "}"; from = i + 1;
      stack.pop();
      opened = stack.length > 0 && !/^\s*(else|\})/.test(code.slice(i + 1, i + 12));
    }
  }
  flush(i);
  out = out.replace(/\bdiscard;/g, "gD_=1.0;")
    .replace(/struct Result\{[^}]*\}/, "struct Result{@location(0)c0:vec4<f32>}")
    .replace(/return Result\([\s\S]*?\);\}/, "return Result(vec4<f32>(1.0,gR_/16.0,gS_/512.0,gD_)/f32(max(1u,countOneBits(gM_))));}")
    .replace(/@fragment fn main\(/, "@fragment fn main(@builtin(sample_mask)gM_:u32,");
  return head + "var<private> gR_:f32=0.0;var<private> gS_:f32=0.0;var<private> gD_:f32=0.0;\n" + out;
}

// Runs in the page. Draws the kept picture again and counts for each kind.
async function countAll({ programs, inside }) {
  const { device, main, raw, recipes, texts, beginRenderPass, createBuffer, createTexture, counting } = { ...replayBook, counting: globalThis.countingOf };
  const { width: w, height: h } = main, U = GPUTextureUsage, target = (format) => createTexture.call(device, { size: [w, h], format, sampleCount: 4, usage: U.RENDER_ATTACHMENT | U.TEXTURE_BINDING }).createView();
  const colour = target("rgba16float"), depth = target("depth32float"), made = new Map();
  const depthOf = (how, more) => { const d = { ...how.depthStencil, format: "depth32float", ...more }; delete d.stencilFront; delete d.stencilBack; return d; };
  // mode real: as it was, but it only leaves its depth. order: counts. seen: counts against the end.
  async function pipe(old, mode, deep) {
    const key = mode + (deep ?? ""), all = made.get(old) ?? made.set(old, {}).get(old);
    if (all[key]) return all[key];
    const how = recipes.get(old), text = texts.get(how.fragment.module), holes = /\bdiscard;/.test(text) || how.multisample?.alphaToCoverageEnabled, blend = !!how.fragment.targets[0]?.blend;
    const fragment = mode === "real" ? { ...how.fragment, targets: how.fragment.targets.map((t) => t && { format: "rgba16float", writeMask: 0 }) }
      : { module: device.createShaderModule({ code: counting(text, deep) }), entryPoint: "main", targets: [{ format: "rgba16float", blend: { color: { srcFactor: "one", dstFactor: "one", operation: "add" }, alpha: { srcFactor: "one", dstFactor: "one", operation: "add" } } }] };
    const tested = how.depthStencil?.depthCompare !== "always";
    const depthStencil = mode === "real" ? depthOf(how) : mode === "order" ? depthOf(how, holes ? { depthWriteEnabled: false } : {})
      : depthOf(how, { depthWriteEnabled: false, depthCompare: tested ? "less-equal" : "always", depthBias: (how.depthStencil?.depthBias ?? 0) - 8 });
    const { label, ...rest } = how;
    device.pushErrorScope("validation");
    const pipeline = device.createRenderPipeline({ ...rest, fragment, depthStencil, multisample: { count: 4, alphaToCoverageEnabled: mode === "real" && !!how.multisample?.alphaToCoverageEnabled } });
    const wrong = await device.popErrorScope();
    if (wrong) throw Error(mode + ": " + wrong.message.slice(0, 900));
    return all[key] = { pipeline, holes, blend, writes: !!how.depthStencil?.depthWriteEnabled };
  }
  const draws = [], numbers = new Map();
  { let now, n = 0; for (const [name, a] of main.list) { if (name === "setPipeline") now = a[0]; if (!name.startsWith("draw")) continue; if (!numbers.has(now)) numbers.set(now, numbers.size); draws.push({ pipe: now, kind: main.tags[n++] + (programs ? " #" + numbers.get(now) : "") }); } }
  for (const { pipe: one } of draws) for (const mode of ["real", "order", "seen"]) await pipe(one, mode);
  const sum = device.createComputePipeline({ layout: "auto", compute: { entryPoint: "main", module: device.createShaderModule({ code: `
    @group(0)@binding(0)var t:texture_multisampled_2d<f32>;@group(0)@binding(1)var<storage,read_write> o:array<atomic<u32>,8>;
    @compute @workgroup_size(8,8) fn main(@builtin(global_invocation_id) g:vec3u){let s=textureDimensions(t);if(any(g.xy>=s)){return;}
    var v=vec4f(0);for(var i=0;i<4;i++){v+=textureLoad(t,g.xy,i);}
    atomicAdd(&o[0],u32(v.x*64+.5));atomicAdd(&o[1],u32(v.y*64+.5));atomicAdd(&o[2],u32(v.z*64+.5));atomicAdd(&o[3],u32(v.w*64+.5));
    if(v.x>0){atomicAdd(&o[4],1);}atomicMax(&o[5],u32(v.x));}` }) } });
  const store = createBuffer.call(device, { size: 32, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST }), read = createBuffer.call(device, { size: 32, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
  // `kind` null leaves the finished depth.
  async function picture(kind, mode, deep = "") {
    const e = device.createCommandEncoder(), keep = mode === "seen";
    device.pushErrorScope("validation");
    const pass = beginRenderPass.call(e, { colorAttachments: [{ view: colour, loadOp: "clear", clearValue: [0, 0, 0, 0], storeOp: "store" }], depthStencilAttachment: { view: depth, depthLoadOp: keep ? "load" : "clear", depthClearValue: 1, depthStoreOp: "store" } });
    let n = 0;
    for (const [name, a] of main.list) {
      if (name === "setPipeline" || name === "setBlendConstant") continue;
      if (!name.startsWith("draw")) { raw[name].apply(pass, a); continue; }
      const one = draws[n++], own = one.kind === kind, old = made.get(one.pipe);
      if (own) { raw.setPipeline.call(pass, old[mode + deep].pipeline); raw[name].apply(pass, a); }
      if (!keep && old.real.writes && (!own || old.order.holes)) { raw.setPipeline.call(pass, old.real.pipeline); raw[name].apply(pass, a); }
    }
    pass.end();
    if (kind) {
      e.clearBuffer(store);
      const c = e.beginComputePass();
      c.setPipeline(sum); c.setBindGroup(0, device.createBindGroup({ layout: sum.getBindGroupLayout(0), entries: [{ binding: 0, resource: colour }, { binding: 1, resource: { buffer: store } }] })); c.dispatchWorkgroups(Math.ceil(w / 8), Math.ceil(h / 8)); c.end();
      e.copyBufferToBuffer(store, 0, read, 0, 32);
    }
    device.queue.submit([e.finish()]);
    const wrong = await device.popErrorScope();
    if (wrong) throw Error(wrong.message.slice(0, 900));
    if (!kind) return;
    await read.mapAsync(GPUMapMode.READ);
    const [n0, reads, ops, thrown, pixels, most] = new Uint32Array(read.getMappedRange().slice(0));
    read.unmap();
    return { shaded: n0 / 64, reads: reads / 4, ops: ops * 8, thrown: thrown / 64, pixels, most };
  }
  const out = {};
  for (const { kind, pipe: one } of draws) {
    if (out[kind]) { out[kind].draws++; continue; }
    const { holes, blend } = made.get(one).order;
    out[kind] = { draws: 1, holes, blend, text: programs ? texts.get(recipes.get(one).fragment.module) : undefined };
  }
  for (const kind of Object.keys(out)) out[kind].order = await picture(kind, "order");
  await picture(null, "real");
  for (const kind of Object.keys(out)) out[kind].seen = await picture(kind, "seen");
  // Of the dearest programs: which function reads and reckons how much.
  if (inside) for (const [kind, one] of Object.entries(out).sort(([, a], [, b]) => b.seen.ops - a.seen.ops).slice(0, inside)) {
    const { pipe: old } = draws.find((d) => d.kind === kind), code = texts.get(recipes.get(old).fragment.module);
    one.inside = {};
    for (const [, name] of code.matchAll(/\bfn (\w+)\(/g)) {
      if (name === "main") continue;
      await pipe(old, "seen", name);
      const { reads, ops, shaded } = await picture(kind, "seen", name);
      if (ops || reads) one.inside[name] = { reads: reads / shaded, ops: ops / shaded };
    }
  }
  return { w, h, kinds: out };
}

// Milliseconds of one picture. `flat` are the kinds that keep their triangles but get one
// colour, `gone` those left out, `again` those drawn twice, "all" is everything. A card that
// colours only what is seen in the end takes hardly longer for the second time. `cut` ones
// lose all pixels but one and keep the work for their corners. `closed`
// ones run the same shader without its holes, `unmixed` ones cover without mixing. `split` owners go by kind. 40 pictures in one go, so that the
// clock of the card stays up.
async function timeOnce({ flat = [], gone = [], again = [], cut = [], closed = [], unmixed = [], split = [], times }) {
  const { device, main, raw, recipes, texts, beginRenderPass, createBuffer, createTexture } = replayBook, plain = replayBook.plain ??= new Map();
  const own = replayBook.ownTime ??= (() => {
    const target = (format) => createTexture.call(device, { size: [main.width, main.height], format, sampleCount: 4, usage: GPUTextureUsage.RENDER_ATTACHMENT }).createView();
    return { colour: target(main.colour), depth: target(main.depth), set: device.createQuerySet({ type: "timestamp", count: 2 }),
      sum: createBuffer.call(device, { size: 16, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC }), read: createBuffer.call(device, { size: 16, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ }) };
  })();
  const has = (list, kind) => list === "all" || list.includes(kind), stencil = /stencil/.test(main.depth) ? { stencilLoadOp: "clear", stencilStoreOp: "discard" } : {};
  const flatOf = (old) => {
    if (plain.has(old)) return plain.get(old);
    const { label, ...how } = recipes.get(old);
    const made = device.createRenderPipeline({ ...how, fragment: { ...how.fragment, entryPoint: "main", module: device.createShaderModule({ code: "@fragment fn main()->@location(0) vec4f{return vec4f(.5,.5,.5,1);}" }) } });
    plain.set(old, made);
    return made;
  };
  // The same program without its holes.
  const whole = replayBook.wholePipes ??= new Map(), closedOf = (old) => {
    if (whole.has(old)) return whole.get(old);
    const { label, ...how } = recipes.get(old), code = texts.get(how.fragment.module), holes = /\bdiscard;/.test(code) || how.multisample?.alphaToCoverageEnabled;
    const made = holes ? device.createRenderPipeline({ ...how, multisample: { ...how.multisample, alphaToCoverageEnabled: false }, fragment: { ...how.fragment, module: device.createShaderModule({ code: code.replace(/\bdiscard;/g, "") }) } }) : old;
    whole.set(old, made);
    return made;
  };
  // The same program without mixing its colour with what lies below, as far as coverage does that.
  const single = replayBook.unmixedPipes ??= new Map(), unmixedOf = (old) => {
    if (single.has(old)) return single.get(old);
    const { label, ...how } = recipes.get(old), mixes = how.multisample?.alphaToCoverageEnabled && how.fragment.targets.some((t) => t?.blend);
    const made = mixes ? device.createRenderPipeline({ ...how, fragment: { ...how.fragment, targets: how.fragment.targets.map((t) => t && { ...t, blend: undefined }) } }) : old;
    single.set(old, made);
    return made;
  };
  device.pushErrorScope("validation");
  const e = device.createCommandEncoder();
  for (let i = 0; i < times; i++) {
    const stamps = { ...i ? {} : { beginningOfPassWriteIndex: 0 }, ...i < times - 1 ? {} : { endOfPassWriteIndex: 1 } };
    const pass = beginRenderPass.call(e, { colorAttachments: [{ view: own.colour, loadOp: "clear", clearValue: [0, 0, 0, 0], storeOp: "discard" }],
      depthStencilAttachment: { view: own.depth, depthLoadOp: "clear", depthClearValue: 1, depthStoreOp: "discard", ...stencil }, ...Object.keys(stamps).length ? { timestampWrites: { querySet: own.set, ...stamps } } : {} });
    let n = 0, now, set, narrow = false;
    for (const [name, a] of main.list) {
      if (name === "setPipeline") { now = a[0]; continue; }
      if (name.startsWith("draw")) {
        const tag = main.tags[n++], owner = ownerOf(tag), kind = split.includes(owner) ? tag : owner;
        if (has(gone, kind)) continue;
        const wanted = has(flat, kind) ? flatOf(now) : has(closed, kind) ? closedOf(now) : has(unmixed, kind) ? unmixedOf(now) : now;
        if (wanted !== set) raw.setPipeline.call(pass, set = wanted);
        if (has(again, kind)) raw[name].apply(pass, a);
        if (has(cut, kind) !== narrow) { narrow = !narrow; if (narrow) raw.setScissorRect.call(pass, main.width >> 1, main.height >> 1, 1, 1); else raw.setScissorRect.call(pass, 0, 0, main.width, main.height); }
      }
      raw[name].apply(pass, a);
    }
    pass.end();
  }
  e.resolveQuerySet(own.set, 0, 2, own.sum, 0);
  e.copyBufferToBuffer(own.sum, 0, own.read, 0, 16);
  device.queue.submit([e.finish()]);
  const wrong = await device.popErrorScope();
  if (wrong) throw Error(wrong.message.slice(0, 900));
  await own.read.mapAsync(GPUMapMode.READ);
  const [from, to] = new BigUint64Array(own.read.getMappedRange()), ms = Number(to - from) / 1e6 / times;
  own.read.unmap();
  return ms;
}

if (process.argv[1] === import.meta.filename) {
  const text = { type: "string" }, args = process.argv.slice(2);
  const { values: say, positionals: [name = "."] } = parseArgs({ args, allowPositionals: true, options: { view: { ...text, default: "street" }, sky: { ...text, default: "day" }, grade: { ...text, default: ".88" }, programs: { type: "boolean" }, inside: text, split: text, times: text, builds: { ...text, default: join(tmpdir(), "hsl-builds") }, write: text } });
  const [x, z, distance, elevation, yaw] = (views[say.view] ?? say.view).split(",").map(Number);
  const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", "--enable-webgpu-developer-features", alone] });
  const version = versionOf(name), site = await serve(version, await buildVersion(version, say.builds));
  const p = await openPage(browser, site.url, { query: `sky=${skies[say.sky] ?? say.sky}`, view: { x, z, distance, elevation, yaw }, size: [402, 714], density: 3, phone: true, before: listen });
  await p.page.evaluate((grade) => { LAB.grade = grade; }, Number(say.grade));
  await settle(p);
  await pin(p, 60);
  let got;
  for (let i = 0; i < 5 && !got?.whole; i++) { got = await p.page.evaluate(record); got.whole = got.all && got.known === undefined; }
  if (!got.whole) throw Error(`${got.all} draws reached the card, ${got.known} are known by name`);
  await p.page.evaluate(`globalThis.countingOf = (() => { ${steps}\n${counting}\nreturn counting; })();\nglobalThis.ownerOf = ${ownerOf}`);
  const out = { name: nameOf(version), view: say.view, sky: say.sky, ...await p.page.evaluate(countAll, { programs: !!say.programs || !!say.inside, inside: Number(say.inside ?? 0) }) };
  out.corners = (await p.page.evaluate(count)).kinds;
  if (say.times) {
    const split = say.split?.split(",") ?? [], bare = Object.keys(out.corners), owners = [...new Set(bare.map((tag) => split.includes(ownerOf(tag)) ? tag : ownerOf(tag)))], jobs = { all: {}, flat: { flat: "all" }, none: { gone: "all" } };
    for (const owner of owners) { jobs["flat " + owner] = { flat: [owner] }; jobs["gone " + owner] = { gone: [owner] }; jobs["again " + owner] = { again: [owner] }; jobs["cut " + owner] = { cut: [owner] }; jobs["closed " + owner] = { closed: [owner] }; jobs["plain " + owner] = { unmixed: [owner] }; }
    out.times = {};
    for (let round = 0; round < Number(say.times); round++) for (const [name, job] of Object.entries(jobs)) (out.times[name] ??= []).push(await p.page.evaluate(timeOnce, { ...job, split, times: 40 }));
  }
  if (say.write) writeFileSync(say.write, JSON.stringify(out, null, 1));
  if (out.times) {
    const middle = (name) => [...out.times[name]].sort((a, b) => a - b)[out.times[name].length >> 1], all = middle("all"), show = (ms) => ms.toFixed(3).padStart(7);
    console.log(`ms: all ${show(all)}, in one colour ${show(middle("flat"))}, empty ${show(middle("none"))}\n colour | left out |   twice |  pixels |   holes |  mixing | what it takes`);
    for (const name of Object.keys(out.times).filter((n) => n.startsWith("gone "))) { const own = name.slice(5); console.log(`${show(all - middle("flat " + own))} | ${show(all - middle(name))} | ${show(middle("again " + own) - all)} | ${show(all - middle("cut " + own))} | ${show(all - middle("closed " + own))} | ${show(all - middle("plain " + own))} | ${own.slice(0, 70)}`); }
  }
  console.log(`${out.name}, ${say.view} ${say.sky}, ${out.w}x${out.h}`);
  for (const [kind, { draws, triangles, apart }] of Object.entries(out.corners).sort(([, a], [, b]) => b.apart - a.apart).slice(0, 12)) console.log(`${Math.round(apart).toLocaleString("en-US").padStart(9)} corners, ${Math.round(triangles).toLocaleString("en-US").padStart(8)} triangles in ${draws} draws: ${kind.slice(0, 70)}`);
  for (const [kind, k] of Object.entries(out.kinds).sort(([, a], [, b]) => b.order.shaded - a.order.shaded))
    console.log([k.draws, k.holes ? "holes" : "", k.blend ? "blend" : "", Math.round(k.order.shaded), Math.round(k.seen.shaded), k.seen.pixels, (k.order.reads / k.order.shaded).toFixed(1), Math.round(k.order.ops / k.order.shaded), kind.slice(0, 90)].join(" | "));
  for (const [kind, { inside }] of Object.entries(out.kinds)) if (inside) {
    console.log("\n" + kind + ": reads, steps of one colouring in");
    for (const [name, { reads, ops }] of Object.entries(inside).sort(([, a], [, b]) => b.ops - a.ops)) if (ops > 2 || reads > .05) console.log(`${reads.toFixed(1).padStart(6)} ${ops.toFixed(0).padStart(6)}  ${name.replace(/_$/, "")}`);
  }
  await Promise.race([browser.close(), new Promise((done) => setTimeout(done, 4000))]);
  site.close();
  process.exit();
}
