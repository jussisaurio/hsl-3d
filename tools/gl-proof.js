// Is gpu/context.js the WebGL2 that it stands in for?
//   node tools/gl-proof.js [words of a case ...]
// draws every case of tools/gl-cases.js with WebGL2 and with the context, compares the
// pixels, and says which are right, wrong or missing.
//   --self          WebGL2 against itself: are the cases sound?
//   --tree <folder> takes gpu/context.js from another checkout
//   --write <file>  leaves the result as Markdown, --pictures <folder> what is wrong as PNG
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "./browser.js";
import { listen } from "./gl-listen.js";
import { alone } from "./stage.js";

const text = { type: "string" }, here = resolve(import.meta.dirname, "..");
const { values: say, positionals: words } = parseArgs({ allowPositionals: true, options: { self: { type: "boolean" }, tree: { ...text, default: here }, write: text, pictures: text } });
const kinds = { ".js": "text/javascript", ".json": "application/json", ".wasm": "application/wasm" };
const server = createServer((request, response) => {
  const path = new URL(request.url, "http://x").pathname;
  if (path === "/") return response.writeHead(200, { "content-type": "text/html" }).end("<!doctype html><title>proof</title>");
  const root = path.startsWith("/tools/") ? here : resolve(say.tree), file = join(root, path);
  try {
    if (!file.startsWith(root + "/")) throw Error("outside");
    const body = readFileSync(file);
    response.writeHead(200, { "content-type": kinds[extname(file)] ?? "application/octet-stream" }).end(body);
  } catch { response.writeHead(404).end(); }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", alone] });
let results, used;
try {
  const page = await browser.newPage(), noise = [];
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") noise.push(m.text()); });
  page.on("pageerror", (e) => noise.push(String(e)));
  await page.addInitScript(listen);
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  const names = await page.evaluate(async (self) => {
    const { cases, kit, spare } = await import("/tools/gl-cases.js"), { openContext } = self ? {} : await import("/gpu/context.js");
    const canvas = () => Object.assign(document.createElement("canvas"), { width: 33, height: 25 }), wait = () => new Promise((done) => setTimeout(done));
    const real = () => canvas().getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: true });
    const turned = (c) => { // a canvas as rows from the bottom
      const d = Object.assign(document.createElement("canvas"), { width: c.width, height: c.height }), g = d.getContext("2d");
      g.translate(0, c.height); g.scale(1, -1); g.drawImage(c, 0, 0);
      return { width: c.width, height: c.height, pixels: new Uint8Array(g.getImageData(0, 0, c.width, c.height).data.buffer) };
    };
    async function shot(gl, make, web) {
      const k = kit(gl), faults = [];
      k.rest();
      const one = await make(k);
      const go = () => { k.rest(); one.draw(); };
      if (!web) for (let turn = 0; turn < 60; turn++) { go(); await gl.whole?.(); await wait(); if (!gl.missing) break; }
      // Now that all pipelines are there, once more from the start.
      go();
      let picture;
      if (one.read) picture = await one.read();
      else if (!one.t) { picture = turned(gl.canvas); }
      else if (web) {
        const { frame, w, h } = one.t, pixels = new Uint8Array(w * h * 4);
        gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
        gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
        picture = { width: w, height: h, pixels };
      } else { const { width, height, pixels } = await gl.read(one.t.frame); picture = { width, height, pixels: new Uint8Array(pixels.buffer, pixels.byteOffset, width * height * 4) }; }
      for (let e; web && (e = gl.getError()); ) faults.push("error " + e);
      await wait();
      if (gl.missing) faults.push(`${gl.missing} draws never came`);
      if (gl.faults?.length) faults.push(...gl.faults.splice(0).map((f) => String(f.message ?? f)));
      k.rest();
      return { ...picture, faults, said: one.said?.sort().join(" "), tolerance: one.tolerance ?? 1, rough: one.rough ?? 0 };
    }
    globalThis.proof = async (name) => {
      globalThis.web ??= real();
      const out = { name }, a = await shot(web, cases[name], true);
      const values = new Set(); for (let i = 0; i < a.pixels.length; i += 4) values.add(a.pixels.subarray(i, i + 4).join());
      Object.assign(out, { colors: values.size, unsound: a.faults, width: a.width, height: a.height });
      let b;
      try {
        // A new one after a fault, so that one bad case does not spoil the rest.
        globalThis.ours ??= self ? real() : await openContext(canvas(), { alpha: true });
        b = await Promise.race([shot(ours, cases[name], self), new Promise((_, no) => setTimeout(no, 15000, Error("not finished after 15 s")))]);
      } catch (error) { globalThis.ours = undefined; return { ...out, state: /is not a function|not (there|supported|built|in use)/i.test(error.message) ? "missing" : "wrong", why: error.message.slice(0, 400) }; }
      let off = 0, worst = 0, first;
      for (let i = 0; i < a.pixels.length; i += 4) {
        const d = Math.max(...[0, 1, 2, 3].map((c) => Math.abs(a.pixels[i + c] - b.pixels[i + c])));
        worst = Math.max(worst, d);
        if (d > a.tolerance) { off++; first ??= `at ${i / 4 % a.width},${Math.floor(i / 4 / a.width)} WebGL ${a.pixels.subarray(i, i + 4).join(" ")}, here ${b.pixels.subarray(i, i + 4).join(" ")}`; }
      }
      const share = off / (a.width * a.height), size = a.width === b.width && a.height === b.height;
      const upside = off && size && (() => { let n = 0; for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width * 4; x++) if (Math.abs(a.pixels[y * a.width * 4 + x] - b.pixels[(a.height - 1 - y) * a.width * 4 + x]) > a.tolerance) n++; return !n; })();
      // What the card finds wrong with one case must not count for the next.
      if (b.faults.length && !self) { ours.device?.destroy(); globalThis.ours = undefined; }
      const right = size && share <= a.rough && !b.faults.length;
      return { ...out, state: right ? "right" : "wrong", worst, share, why: right ? "" : [!size && `size ${b.width} x ${b.height}`, off && `${(share * 100).toFixed(1)} % of the pixels, by up to ${worst}, ${first}`, upside && "it is UPSIDE DOWN", a.said !== b.said && `WebGL says ${a.said}, here ${b.said}`, ...b.faults.slice(0, 2)].filter(Boolean).join("; ").slice(0, 600), a: [...a.pixels], b: [...b.pixels] };
    };
    return Object.keys(cases).map((name) => ({ name, spare: spare.test(name) }));
  }, say.self);
  results = [];
  for (const { name, spare } of names.filter(({ name }) => !words.length || words.some((w) => name.includes(w)))) {
    noise.length = 0;
    const one = await page.evaluate((n) => proof(n), name).catch((error) => ({ name, state: "wrong", why: error.message.split("\n")[0] }));
    if (one.state !== "right" && noise.length) one.why += "; " + noise.slice(0, 2).join(" ").replace(/\s+/g, " ").slice(0, 400);
    results.push(Object.assign(one, { spare }));
    if (one.state !== "right") console.log(one.state.toUpperCase().padEnd(8), name + (spare ? "  (the city does not need it)" : ""), "\n         " + one.why);
    if (one.unsound?.length || one.colors < 2) console.log("UNSOUND ", name, one.colors, "colors", one.unsound?.join(" "));
    if (say.pictures && one.b && (one.state === "wrong" || words.length)) await picture(page, one);
  }
  used = await page.evaluate(() => GLCALLS.take().sections);
} finally { await browser.close(); server.close(); }

const needed = () => results.filter((r) => r.state !== "right" && !r.spare).length;
const count = (state) => results.filter((r) => r.state === state).length;
console.log(`${count("right")} right, ${count("wrong")} wrong, ${count("missing")} missing, of ${results.length}. Wrong or missing and needed by the city: ${needed()}`);
// What the city does and no case has done, by the list of tools/gl-calls.js.
const untested = [];
try {
  const { sections } = JSON.parse(readFileSync(join(here, "gpu/calls.json")));
  for (const section of ["methods", "draws", "blend", "depth", "raster", "polygon offset (factor, units)", "color mask", "vertex attributes", "textures at a draw", "texture uploads", "blits", "clears", "mip levels made", "uniform calls"])
  {
    // How bytes lie in memory and what a clear says about a stencil nobody has are no kinds of their own.
    const plain = (what) => what.replace(/;(?!.*row length).*/, "").replace(/; .*(row length.*)/, "; $1").replace("+STENCIL", "").replace(/TEXTURE_CUBE_MAP RGBA |ARRAY RGBA |3D RGBA |2D RGBA /, (m) => m.replace("RGBA", "RGBA8")), done = new Set(Object.keys(used[section] ?? {}).map(plain));
    for (const what of new Set((sections[section] ?? []).map(plain))) if (!done.has(what) && !/ in nothing$/.test(what)) untested.push(`${section}: ${what}`);
  }
} catch { /* no list yet */ }
if (untested.length && !words.length) console.log("The city does it, no case does:\n  " + untested.join("\n  "));
if (say.write) {
  const groups = Map.groupBy(results, (r) => r.name.split(":")[0]), rows = ["# Is the WebGPU context the WebGL2 it stands in for?", "", `Made by \`node tools/gl-proof.js --write\`, not edited by hand. ${count("right")} right, ${count("wrong")} wrong, ${count("missing")} missing, of ${results.length}. Wrong or missing and needed by the city: ${needed()}.`, "", "| Group | right | wrong | missing |", "| --- | ---: | ---: | ---: |"];
  for (const [name, list] of groups) rows.push(`| ${name} | ${["right", "wrong", "missing"].map((s) => list.filter((r) => r.state === s).length).join(" | ")} |`);
  const bad = results.filter((r) => r.state !== "right");
  if (bad.length) rows.push("", "| Case | State | Needed | What |", "| --- | --- | --- | --- |", ...bad.map((r) => `| ${r.name} | ${r.state} | ${r.spare ? "no" : "yes"} | ${r.why.replace(/[|\n]/g, " ")} |`));
  if (untested.length) rows.push("", "## What the city does and no case has done", "", ...untested.map((u) => `- ${u}`));
  writeFileSync(say.write, rows.join("\n") + "\n");
}
process.exitCode = needed() ? 1 : 0;

// WebGL on the left, the context on the right, eight times as large.
async function picture(page, { name, width, height, a, b }) {
  mkdirSync(say.pictures, { recursive: true });
  const url = await page.evaluate(({ width, height, a, b }) => {
    const c = Object.assign(document.createElement("canvas"), { width: width * 16 + 8, height: height * 8 }), g = c.getContext("2d");
    [a, b].forEach((list, side) => { for (let i = 0; i < list.length; i += 4) { g.fillStyle = `rgb(${list.slice(i, i + 3)})`; g.fillRect(i / 4 % width * 8 + side * (width * 8 + 8), (height - 1 - Math.floor(i / 4 / width)) * 8, 8, 8); } });
    return c.toDataURL();
  }, { width, height, a, b });
  writeFileSync(join(say.pictures, name.replace(/-(?=\d)/g, "minus ").replace(/\W+/g, "-") + ".png"), Buffer.from(url.split(",")[1], "base64"));
}
