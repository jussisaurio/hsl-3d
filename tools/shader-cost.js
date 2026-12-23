import { chromium } from "playwright";
import { readFile, writeFile } from "node:fs/promises";

// What each shader of the city costs a graphics driver that has never seen it.
//   node tools/shader-cost.js http://localhost:5199/ [--wait=9000] [--until=4000]
//     [--fixed=day|night] [--json=file] [--save=sources.json] [--from=sources.json]
//     [--parallel=4]
// Collects the programs an ordinary opening links, then builds each alone in
// an empty page: `link` is the wait for the program, `build` its first draw.
// With --parallel it links that many at once and draws each when it is ready,
// as the title does, and only reports how long everything took.
const [url = "http://localhost:5199/", ...flags] = process.argv.slice(2);
const value = (name, fallback) => flags.find(s => s.startsWith(`--${name}=`))?.slice(name.length + 3) ?? fallback;
const browser = await chromium.launch({ channel: "chrome", headless: false, args: ["--window-position=0,0"] });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.addInitScript(() => {
    const gl = WebGL2RenderingContext.prototype, { linkProgram } = gl, rows = window.programsSeen = [];
    gl.linkProgram = function (program) {
      const text = this.getAttachedShaders(program).map(s => this.getShaderSource(s));
      if (this.getShaderParameter(this.getAttachedShaders(program)[0], this.SHADER_TYPE) !== this.VERTEX_SHADER) text.reverse();
      rows.push([performance.now(), ...text]);
      return linkProgram.call(this, program);
    };
  });
  let seen;
  if (value("from")) seen = JSON.parse(await readFile(value("from"), "utf8"));
  else {
    await page.goto(url);
    await page.waitForTimeout(Number(value("wait", 9000)));
    seen = await page.evaluate(() => window.programsSeen);
  }
  const until = Number(value("until", Infinity)), fixed = value("fixed");
  let programs = seen.filter(([at]) => at < until);
  if (value("save")) await writeFile(value("save"), JSON.stringify(programs));
  // What a program would cost if day and night were programs of their own.
  if (fixed) programs = programs.map(([at, ...text]) => [at, ...text.map(t => t.replace("uniform bool daylight;", `const bool daylight=${fixed === "day"};`))]);
  await page.goto("about:blank");
  const salt = 1000 + Math.floor(Math.random() * 1e6);
  const parallel = Number(value("parallel", 0));
  const started = Date.now();
  const rows = await page.evaluate(async ({ programs, salt, parallel }) => {
    const gl = document.createElement("canvas").getContext("webgl2");
    const { COMPLETION_STATUS_KHR } = gl.getExtension("KHR_parallel_shader_compile");
    for (const name of gl.getSupportedExtensions()) gl.getExtension(name);
    const samplers = [gl.SAMPLER_2D, gl.SAMPLER_3D, gl.SAMPLER_CUBE, gl.SAMPLER_2D_SHADOW, gl.SAMPLER_2D_ARRAY,
      gl.SAMPLER_2D_ARRAY_SHADOW, gl.SAMPLER_CUBE_SHADOW, gl.INT_SAMPLER_2D, gl.UNSIGNED_INT_SAMPLER_2D];
    const buffer = gl.createFramebuffer(), pixel = new Uint8Array(4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
    for (const [at, format] of [[gl.COLOR_ATTACHMENT0, gl.RGBA8], [gl.DEPTH_ATTACHMENT, gl.DEPTH_COMPONENT24]]) {
      const store = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, store);
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, 4, format, 4, 4);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, at, gl.RENDERBUFFER, store);
    }
    const drain = () => { const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
      return new Promise(done => { const look = () => gl.getSyncParameter(sync, gl.SYNC_STATUS) === gl.SIGNALED ? done() : setTimeout(look, 1); look(); }); };
    const rows = [], seen = new Set(), pending = [];
    async function build(program) {
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return rows.push({ error: gl.getProgramInfoLog(program) });
      gl.useProgram(program);
      let unit = 0;
      for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
        const { name, type, size } = gl.getActiveUniform(program, i);
        if (samplers.includes(type)) gl.uniform1iv(gl.getUniformLocation(program, name), Array.from({ length: size }, () => unit++));
      }
      await drain();
      const drawn = performance.now();
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      await drain();
      return { build: performance.now() - drawn, samplers: unit };
    }
    const wait = () => new Promise(done => setTimeout(done, 1));
    async function settle(room) {
      while (pending.length > room) {
        const i = pending.findIndex(p => gl.getProgramParameter(p, COMPLETION_STATUS_KHR));
        if (i < 0) await wait(); else rows.push(await build(pending.splice(i, 1)[0]));
      }
    }
    for (const [at, vertex, fragment] of programs) {
      if (seen.has(vertex + fragment)) continue;
      seen.add(vertex + fragment);
      const program = gl.createProgram(), start = performance.now();
      for (const [type, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
        const shader = gl.createShader(type), open = text.indexOf("{", text.lastIndexOf("void main")) + 1;
        gl.shaderSource(shader, text.slice(0, open) + (type === gl.VERTEX_SHADER ? `if(gl_VertexID==-${salt})return;` : `if(gl_FragCoord.x<-${salt}.)return;`) + text.slice(open));
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      }
      gl.linkProgram(program);
      if (parallel) { pending.push(program); await settle(parallel - 1); continue; }
      while (!gl.getProgramParameter(program, COMPLETION_STATUS_KHR)) await wait();
      const link = performance.now() - start;
      const { build: took, samplers: unit } = await build(program);
      if (took === undefined) continue;
      const main = fragment.slice(fragment.lastIndexOf("void main")).replace(/^[^{]*\{/, "").replace(/\s+/g, " ");
      rows.push({ at, link, build: took, size: fragment.length, vertex: vertex.length, samplers: unit,
        name: fragment.match(/#define SHADER_NAME (\S+)/)?.[1], main: main.slice(0, 50), end: main.slice(-60),
        defines: [...fragment.matchAll(/^#define ([A-Z_]+) ?(\S*)$/gm)].map(m => m[1]).join(" ").slice(-90), error: gl.getError() || undefined });
    }
    await settle(0);
    return rows;
  }, { programs, salt, parallel });
  const took = Date.now() - started;
  if (value("json")) await writeFile(value("json"), JSON.stringify(rows));
  const sum = key => rows.reduce((total, row) => total + (row[key] ?? 0), 0).toFixed(0);
  if (!parallel) for (const row of [...rows].sort((a, b) => b.link + b.build - a.link - a.build))
    console.log(row.error ? "ERROR " + row.error : "", row.link?.toFixed(0).padStart(5), row.build?.toFixed(0).padStart(5), String(row.size).padStart(6), String(row.samplers).padStart(3), (row.at / 1000)?.toFixed(1), row.main, "|", row.defines);
  console.log(`${rows.length} programs of ${programs.length} linked: link ${sum("link")} ms, build ${sum("build")} ms, all in ${took} ms`);
} finally { await browser.close(); }
