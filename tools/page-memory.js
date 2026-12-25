// What the page holds in memory, by owner, at the size of a phone.
//   node tools/page-memory.js <out.json> [--built folder] [--scenes load,drag,zoom] [--least 1] [--desktop]
// Takes a heap picture of the page and of every worker after each scene, from a build
// with readable names (see tools/page-cost.js --build). Each byte is counted for the
// one thing that would free it: its dominator. Sizes are exact on a busy machine too.
// Not in here: what the browser holds itself, such as canvases and code, and the card.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "./browser.js";
import { alone, serve, versionOf } from "./stage.js";

const text = { type: "string" };
const { values: say, positionals: [out] } = parseArgs({ allowPositionals: true, options: {
  built: text, scenes: { ...text, default: "load,drag,zoom" }, least: { ...text, default: "1" }, desktop: { type: "boolean" }, wait: { ...text, default: "25" },
} });
const least = +say.least * 1e6, mb = (n) => (n / 1e6).toFixed(1);

// Reads a heap picture: the total of each kind, and a tree of who holds what.
export function read({ snapshot: { meta }, nodes, edges, strings }) {
  const nf = meta.node_fields, ef = meta.edge_fields, N = nf.length, E = ef.length, types = meta.node_types[0], kinds = meta.edge_types[0];
  const [ty, na, se, ec] = ["type", "name", "self_size", "edge_count"].map((f) => nf.indexOf(f)), n = nodes.length / N;
  const weak = kinds.indexOf("weak"), shortcut = kinds.indexOf("shortcut");
  const first = new Uint32Array(n + 1);
  for (let i = 0; i < n; i++) first[i + 1] = first[i] + nodes[i * N + ec];
  const name = (i) => strings[nodes[i * N + na]].slice(0, 60);
  const label = (e) => { const k = kinds[edges[e * E]]; return k === "element" || k === "hidden" ? "[]" : strings[edges[e * E + 1]].slice(0, 40); };
  // Order of a walk in depth, and who points to whom.
  const order = new Int32Array(n).fill(-1), at = [], stack = [0], next = [0], parent = new Int32Array(n), via = new Int32Array(n).fill(-1);
  const good = (e) => edges[e * E] !== weak && edges[e * E] !== shortcut;
  order[0] = 0;
  const post = new Int32Array(n);
  let count = 0;
  const seen = new Uint8Array(n);
  seen[0] = 1;
  while (stack.length) {
    const i = stack.at(-1), e = first[i] + next.at(-1);
    if (e >= first[i + 1]) { post[i] = count; at[count++] = i; stack.pop(); next.pop(); continue; }
    next[next.length - 1]++;
    const to = edges[e * E + 2] / N;
    if (!good(e) || seen[to]) continue;
    seen[to] = 1; parent[to] = i; via[to] = e;
    stack.push(to); next.push(0);
  }
  const degree = new Uint32Array(n + 1);
  for (let i = 0; i < n; i++) if (seen[i]) for (let e = first[i]; e < first[i + 1]; e++) if (good(e)) degree[edges[e * E + 2] / N + 1]++;
  for (let i = 0; i < n; i++) degree[i + 1] += degree[i];
  const back = new Uint32Array(degree[n]), fill = degree.slice();
  for (let i = 0; i < n; i++) if (seen[i]) for (let e = first[i]; e < first[i + 1]; e++) if (good(e)) back[fill[edges[e * E + 2] / N]++] = i;
  // Cooper, Harvey and Kennedy: a simple, fast dominance algorithm.
  const lord = new Int32Array(n).fill(-1);
  lord[0] = 0;
  for (let changed = true; changed;) {
    changed = false;
    for (let k = count - 2; k >= 0; k--) {
      const i = at[k];
      let best = -1;
      for (let e = degree[i]; e < degree[i + 1]; e++) {
        let a = back[e];
        if (lord[a] < 0) continue;
        if (best < 0) { best = a; continue; }
        let b = best;
        while (a !== b) { while (post[a] < post[b]) a = lord[a]; while (post[b] < post[a]) b = lord[b]; }
        best = a;
      }
      if (lord[i] !== best) { lord[i] = best; changed = true; }
    }
  }
  const all = new Float64Array(n), raw = new Float64Array(n), total = {};
  for (let i = 0; i < n; i++) {
    all[i] = nodes[i * N + se];
    const array = /ArrayBufferData/.test(name(i));
    if (array) raw[i] = all[i];
    const kind = array ? "arrays" : types[nodes[i * N + ty]];
    total[kind] = (total[kind] ?? 0) + all[i];
  }
  const kids = new Map();
  for (let k = 0; k < count - 1; k++) {
    const i = at[k];
    all[lord[i]] += all[i]; raw[lord[i]] += raw[i];
  }
  for (let k = 0; k < count - 1; k++) { const i = at[k]; if (all[i] >= 2e3) (kids.get(lord[i]) ?? kids.set(lord[i], []).get(lord[i])).push(i); }
  // How the lord names it, or the last step on the way to it.
  const called = (i, by) => {
    for (let e = first[by]; e < first[by + 1]; e++) if (good(e) && edges[e * E + 2] / N === i) return label(e);
    return "…" + (via[i] >= 0 ? label(via[i]) : "");
  };
  const own = (i) => { for (let e = first[i]; e < first[i + 1]; e++) if (label(e) === "name" && kinds[edges[e * E]] === "property") return name(edges[e * E + 2] / N); };
  function tree(lords, deep) {
    const groups = new Map();
    for (const by of lords) for (const i of kids.get(by) ?? []) {
      const mesh = /Mesh|Group|Texture|Material/.test(name(i)) && own(i), key = called(i, by) + " " + name(i) + (mesh ? " '" + mesh + "'" : "");
      const row = groups.get(key) ?? groups.set(key, { key, count: 0, all: 0, raw: 0, of: [] }).get(key);
      row.count++; row.all += all[i]; row.raw += raw[i]; row.of.push(i);
    }
    return [...groups.values()].filter((g) => g.all >= least).sort((a, b) => b.all - a.all)
      .map(({ of, ...row }) => ({ ...row, of: deep ? tree(of, deep - 1) : [] }));
  }
  return { total, tree: tree([0], 14) };
}
export function print(tree, write = console.log, deep = 0) {
  for (const { key, count, all, raw, of } of tree) {
    write("  ".repeat(deep) + mb(all) + (raw > 1e5 ? " (" + mb(raw) + " arrays)" : "") + "  " + key + (count > 1 ? " x" + count : ""));
    print(of, write, deep + 1);
  }
}

if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  const root = resolve(import.meta.dirname, "..");
  const size = say.desktop ? { width: 1440, height: 900 } : { width: 390, height: 844 };
  const server = await serve(versionOf(root), resolve(say.built)), result = {};
  const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", alone] });
  try {
    const context = await browser.newContext({ viewport: size, deviceScaleFactor: say.desktop ? 2 : 3, isMobile: !say.desktop, hasTouch: !say.desktop });
    const page = await context.newPage(), client = await context.newCDPSession(page);
    page.on("pageerror", (error) => console.error("page:", error.message));
    page.on("console", (line) => { if (line.type() === "error") console.error("console:", line.text().slice(0, 300)); });
    await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; localStorage.setItem("hsl3d-title", "1"); localStorage.setItem("hsl3d-light", "day"); });
    // Workers speak through the session of the page.
    const workers = new Map(), open = new Map();
    let serial = 0;
    client.on("Target.attachedToTarget", ({ sessionId, targetInfo }) => { if (targetInfo.type === "worker") workers.set(sessionId, { name: targetInfo.title || targetInfo.url.split("/").pop(), parts: [] }); });
    client.on("Target.detachedFromTarget", ({ sessionId }) => { workers.delete(sessionId); for (const [id, { session, done }] of open) if (session === sessionId) { open.delete(id); done(); } });
    client.on("Target.receivedMessageFromTarget", ({ sessionId, message }) => {
      const said = JSON.parse(message);
      if (said.method === "HeapProfiler.addHeapSnapshotChunk") workers.get(sessionId)?.parts.push(said.params.chunk);
      open.get(said.id)?.done(said.result);
      open.delete(said.id);
    });
    await client.send("Target.setAutoAttach", { autoAttach: true, waitForDebuggerOnStart: false, flatten: false });
    const ask = (sessionId, method, params = {}) => new Promise((done) => {
      const id = ++serial;
      open.set(id, { session: sessionId, done });
      client.send("Target.sendMessageToTarget", { sessionId, message: JSON.stringify({ id, method, params }) }).catch(() => done());
    });
    const parts = [];
    client.on("HeapProfiler.addHeapSnapshotChunk", ({ chunk }) => parts.push(chunk));
    await page.goto(server.url);
    const wait = (ms) => page.waitForTimeout(ms);
    const scenes = {
      load: () => wait(1000 * say.wait),
      async drag() {
        for (let k = 0; k < 6; k++) {
          const x = size.width * (k % 2 ? .3 : .7);
          await page.mouse.move(x, size.height * .6); await page.mouse.down();
          for (let i = 0; i <= 40; i++) { await page.mouse.move(x + (k % 2 ? 1 : -1) * size.width * .4 * i / 40, size.height * .6 - 4 * i); await wait(14); }
          await page.mouse.up(); await wait(300);
        }
        await wait(4000);
      },
      async zoom() {
        await page.mouse.move(size.width / 2, size.height * .55); await page.keyboard.down("Control");
        for (const [way, times] of [[-1, 60], [1, 110], [-1, 50]]) { for (let i = 0; i < times; i++) { await page.mouse.wheel(0, way * 20); await wait(16); } await wait(1500); }
        await page.keyboard.up("Control"); await wait(4000);
      },
    };
    for (const scene of say.scenes.split(",")) {
      await scenes[scene]();
      parts.length = 0;
      await client.send("HeapProfiler.collectGarbage");
      await client.send("HeapProfiler.takeHeapSnapshot", { reportProgress: false });
      const threads = result[scene] = { page: read(JSON.parse(parts.join(""))) };
      for (const [id, worker] of [...workers]) {
        worker.parts.length = 0;
        await ask(id, "HeapProfiler.takeHeapSnapshot", { reportProgress: false });
        if (!worker.parts.length) continue;
        let key = worker.name;
        while (threads[key]) key += "+";
        threads[key] = read(JSON.parse(worker.parts.join("")));
      }
      console.log("\n== " + scene);
      for (const [name, { total }] of Object.entries(threads)) {
        const { arrays = 0, ...rest } = total;
        console.log(name.padEnd(40), "arrays", mb(arrays).padStart(6), " objects", mb(Object.values(rest).reduce((a, b) => a + b, 0)).padStart(6));
      }
      writeFileSync(out, JSON.stringify(result));
    }
    print(result[say.scenes.split(",").at(-1)].page.tree);
  } finally { await browser.close(); server.close(); }
}
