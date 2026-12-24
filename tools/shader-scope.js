// What the compiler of this Mac makes of every shader in a view, and what each costs there.
//   node tools/shader-scope.js <version> [other] --views street,rooftop [--sky day|lowsun|dusk|night] [--weather snow|rain]
//                     With two versions, the second says what changed from the first.
//   --only facade     programs whose file or functions have this in their name
//   --time            also turns off one program at a time and reads what the picture
//                     then saves, for --seconds 30
//   --check           fails when a program calls a function that is not inlined
//   --keep <folder>   builds stay there, as in tools/compare.js
// A version is a folder with a checkout or anything git knows. Chrome hands each
// shader to Metal as text. The tool compiles that same text and asks the driver
// for its statistics, with an option of Xcode that is not in Apple's headers.
// Needs macOS with the command line tools and Chrome with the real graphics card.
// Look for CALLS first: a function that was not inlined made every pixel of the
// largest program 30 % slower, even where it never ran. LOOPS are only a place
// to look. One cost as much, others nothing, and one was quicker than the same
// lines written out, so time it. Size, registers and spills explained nothing.
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { alone, buildVersion, median, nameOf, openPage, pin, serve, settle, skies, versionOf } from "./stage.js";

const meter = String.raw`
#import <Metal/Metal.h>
int main(){@autoreleasepool{
 id<MTLDevice> gpu=MTLCreateSystemDefaultDevice();
 NSArray*jobs=[NSJSONSerialization JSONObjectWithData:[[NSFileHandle fileHandleWithStandardInput] readDataToEndOfFile] options:0 error:nil];
 NSMutableArray*out=[NSMutableArray array];for(id _ in jobs)[out addObject:@{}];
 dispatch_apply(jobs.count,dispatch_get_global_queue(0,0),^(size_t n){@autoreleasepool{
  NSDictionary*job=jobs[n];NSError*error=nil;NSMutableDictionary*said=[NSMutableDictionary dictionary];
  MTLCompileOptions*how=[MTLCompileOptions new];how.fastMathEnabled=YES;
  MTLRenderPipelineDescriptor*pipe=[MTLRenderPipelineDescriptor new];
  for(NSString*stage in @[@"vertex",@"fragment"]){
   id<MTLLibrary> library=[gpu newLibraryWithSource:job[stage] options:how error:&error];
   if(!library){said[@"error"]=error.localizedDescription;break;}
   // ANGLE's own switches: 2 is multisampling, 3 is writing depth.
   MTLFunctionConstantValues*set=[MTLFunctionConstantValues new];
   for(int i=0;i<6;i++){BOOL on=i==2||i==3;[set setConstantValue:&on type:MTLDataTypeBool atIndex:i];}
   id<MTLFunction> f=[library newFunctionWithName:@"main0" constantValues:set error:&error];
   if(!f){said[@"error"]=error.localizedDescription;break;}
   if([stage isEqual:@"fragment"]){pipe.fragmentFunction=f;break;}
   pipe.vertexFunction=f;
   MTLVertexDescriptor*in=[MTLVertexDescriptor new];int at=0;
   for(MTLVertexAttribute*a in f.vertexAttributes){
    MTLDataType t=a.attributeType;
    in.attributes[a.attributeIndex].format=t<=MTLDataTypeFloat4?MTLVertexFormatFloat+(t-MTLDataTypeFloat):t>=MTLDataTypeUInt?MTLVertexFormatUInt+(t-MTLDataTypeUInt):MTLVertexFormatInt+(t-MTLDataTypeInt);
    in.attributes[a.attributeIndex].offset=at;at+=16;
   }
   if(at){in.layouts[0].stride=at;pipe.vertexDescriptor=in;}
  }
  if(!said[@"error"]){
   pipe.colorAttachments[0].pixelFormat=MTLPixelFormatRGBA8Unorm;pipe.depthAttachmentPixelFormat=MTLPixelFormatDepth32Float;pipe.rasterSampleCount=4;
   MTLAutoreleasedRenderPipelineReflection got=nil;
   if(![gpu newRenderPipelineStateWithDescriptor:pipe options:(MTLPipelineOption)(1<<18) reflection:&got error:&error])said[@"error"]=error.localizedDescription;
   else{NSDictionary*all=[(id)got valueForKey:@"performanceStatistics"];
    for(NSString*stage in all)if([all[stage] isKindOfClass:[NSDictionary class]]){NSMutableDictionary*r=[NSMutableDictionary dictionary];
     for(NSString*k in all[stage])if([all[stage][k] isKindOfClass:[NSNumber class]]||[all[stage][k] isKindOfClass:[NSString class]])r[k]=all[stage][k];
     said[[stage hasPrefix:@"Fragment"]?@"fragment":@"vertex"]=r;}}
  }
  @synchronized(out){out[n]=said;}
 }});
 [[NSFileHandle fileHandleWithStandardOutput] writeData:[NSJSONSerialization dataWithJSONObject:out options:0 error:nil]];
}}`;
// [{ vertex, fragment }] in Metal's language to the statistics of both stages.
export function compile(jobs) {
  const tool = join(tmpdir(), "hsl-shader-meter-" + createHash("sha256").update(meter).digest("hex").slice(0, 8));
  if (!existsSync(tool)) {
    writeFileSync(tool + ".m", meter);
    execFileSync("clang", ["-w", "-fobjc-arc", "-framework", "Metal", "-framework", "Foundation", tool + ".m", "-o", tool]);
  }
  const { stdout, stderr } = spawnSync(tool, { input: JSON.stringify(jobs), maxBuffer: 1 << 30 });
  if (!stdout.length) throw Error("The meter said nothing. " + stderr);
  return JSON.parse(stdout).map((said) => ({ error: said.error, ...facts(said.fragment) }));
}
// The compiler weighs each function that is called from several places: with a
// weight above its limit it stays a real function. `near` is the closest that
// one of the others came to that, 1 is the limit.
export function facts(said) {
  if (!said) return {};
  const calls = {}, remarks = said.Remarks ?? "";
  let near = 0;
  for (const part of remarks.split("--- !")) {
    if (!/Pass: +inline\n/.test(part)) continue;
    const callee = part.match(/Callee: +(\S+)/)?.[1], cost = part.match(/Cost: +'(-?\d+)'/)?.[1], limit = part.match(/Threshold: +'(\d+)'/)?.[1];
    if (/Name: +TooCostly/.test(part)) calls[plain(callee)] = `${cost} of ${limit}`;
    else if (cost && limit > 0) near = Math.max(near, cost / limit);
  }
  for (const [, name] of remarks.matchAll(/Name: +InstructionCount\nFunction: +(\S+)/g)) if (!name.startsWith("agc.main")) calls[plain(name)] ??= "left as it is";
  const of = (name) => said[name] ?? 0;
  return { size: of("Instruction count"), registers: of("Temporary register count"), spilled: of("Spilled bytes"), reads: of("Texture reads instruction count"), near, calls,
    unrolled: remarks.match(/Name: +FullyUnrolled\n/g)?.length ?? 0 };
}
// _Z13_udistantRoomRU11... is what C++ makes of distantRoom.
const plain = (name = "?") => { const [, size, rest] = name.match(/^'?_Z(\d+)(.*)/) ?? []; return size ? rest.slice(0, size).replace(/^_u/, "") : name; };

const views = { opening: undefined, street: "245,420,22,.225,1.53", rooftop: "300,500,260,.42,.43", aerial: "300,500,1800,.6,.3" };

// Runs before the app. Every fragment shader gets a switch that ends it at
// once, so that its cost shows as a difference between two readings.
function addSwitches() {
  const gl = WebGL2RenderingContext.prototype, { shaderSource, linkProgram } = gl, texts = new WeakMap(), scope = window.SCOPE = { rows: new Map() };
  gl.shaderSource = function (shader, text) {
    texts.set(shader, text);
    const at = text.lastIndexOf("void main"), out = text.match(/out \w*p? *vec4 (\w+)/)?.[1];
    if (out && at > 0 && this.getShaderParameter(shader, this.SHADER_TYPE) === this.FRAGMENT_SHADER)
      text = text.slice(0, at) + "uniform float scopeOff;\n" + text.slice(at).replace("{", `{if(scopeOff>.5){${out}=vec4(.4,.4,.4,1.);return;}`);
    return shaderSource.call(this, shader, text);
  };
  gl.linkProgram = function (program) {
    const [vertex, fragment] = [this.VERTEX_SHADER, this.FRAGMENT_SHADER].map((type) => texts.get(this.getAttachedShaders(program).find((s) => this.getShaderParameter(s, this.SHADER_TYPE) === type)));
    scope.rows.set(program, { vertex, fragment, gl: this, draws: 0, triangles: 0 });
    return linkProgram.call(this, program);
  };
  let counting = false;
  for (const name of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"]) {
    const draw = gl[name];
    gl[name] = function (...args) {
      if (counting) { const row = scope.rows.get(this.getParameter(this.CURRENT_PROGRAM)); row.draws++; row.triangles += args[name.startsWith("drawA") ? 2 : 1] / 3 * (name.endsWith("d") ? args.at(-1) : 1); }
      return draw.apply(this, args);
    };
  }
  scope.count = () => { counting = true; LAB.work(); counting = false; return [...scope.rows.values()].map(({ vertex, fragment, draws, triangles }) => ({ vertex, fragment, draws, triangles })); };
  scope.turn = (i, off) => {
    const [program, { gl }] = [...scope.rows][i], bound = gl.getParameter(gl.CURRENT_PROGRAM);
    gl.useProgram(program);
    gl.uniform1f(gl.getUniformLocation(program, "scopeOff"), off);
    gl.useProgram(bound);
  };
  // The saving as a share of the picture: each reading without the shader sits
  // between two with it, so that a card that changes its speed does not count.
  const read = (gl, frames) => {
    const start = LAB.real();
    for (let i = 0; i < frames; i++) LAB.work();
    LAB.renderer.setRenderTarget(null);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    return (LAB.real() - start) / frames;
  };
  // Others may use the card as well, and it changes its speed. So each reading
  // without a shader is compared with the two around it, which have it.
  scope.time = (list, seconds) => {
    const { gl } = [...scope.rows.values()][list[0]], end = LAB.real() + seconds * 1000, shares = list.map(() => []), all = [];
    read(gl, 20);
    let before = read(gl, 2);
    while (LAB.real() < end) list.forEach((i, k) => {
      scope.turn(i, 1);
      const without = read(gl, 2);
      scope.turn(i, 0);
      const after = read(gl, 2);
      shares[k].push(1 - 2 * without / (before + after));
      all.push(before = after);
    });
    return { all, shares };
  };
}

// Chrome's translation to Metal. A page of its own, because a program that
// comes from the disk cache no longer has it.
export async function translate(browser, rows) {
  const page = await browser.newPage();
  const texts = await page.evaluate((rows) => {
    const gl = document.createElement("canvas").getContext("webgl2");
    for (const name of gl.getSupportedExtensions()) gl.getExtension(name);
    const debug = gl.getExtension("WEBGL_debug_shaders");
    return rows.map((row) => ["VERTEX_SHADER", "FRAGMENT_SHADER"].map((type) => {
      const shader = gl.createShader(gl[type]);
      gl.shaderSource(shader, type === "VERTEX_SHADER" ? row.vertex : row.fragment);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? debug.getTranslatedShaderSource(shader) : "#error " + gl.getShaderInfoLog(shader).split("\n")[0];
    }));
  }, rows);
  await page.close();
  // What ANGLE only fills in when it links.
  return texts.map(([vertex, fragment]) => { let n = 0; return { fragment, vertex: vertex.replace(/@@XFB-Bindings@@|ANGLE_@@XFB-OUT@@/g, "").replace(/__unassigned_attribute__/g, () => `[[attribute(${n++})]]`) }; });
}

const marks = (row) => (row.loops ? "  LOOPS " + row.loops : "") + Object.entries(row.calls ?? {}).map(([f, why]) => `  CALLS ${f}() ${why}`).join("");
// Adds to each row what it was in the other version. Programs come in another
// order with each visit, so equal ones pair up first and the rest by size.
export function compare(rows, was) {
  const left = [...was].sort((a, b) => b.size - a.size), take = (fits) => { const at = left.findIndex(fits); return at < 0 ? null : left.splice(at, 1)[0]; };
  const rest = rows.filter((row) => !take((old) => old.name === row.name && old.size === row.size && marks(old) === marks(row)));
  for (const row of rest.sort((a, b) => b.size - a.size)) {
    const old = take((old) => old.name === row.name);
    row.change = old ? `was ${old.size}${marks(old) || "  no calls or loops"}` : "NEW";
  }
}

// The file whose text has the end of the shader. Programs of Three.js have none.
function origin(root) {
  const files = ["", "presentation", "application", "simulation"].flatMap((folder) => existsSync(join(root, folder)) ? readdirSync(join(root, folder)).filter((f) => /\.m?js$/.test(f)).map((f) => join(folder, f)) : []);
  const lines = new Map();
  for (const file of files) for (const line of readFileSync(join(root, file), "utf8").split("\n")) { const key = line.trim(); if (key.length > 24) lines.set(key, (lines.get(key) ?? new Set()).add(file)); }
  return (text) => {
    const found = new Map();
    for (const line of text.slice(Math.max(text.lastIndexOf("void main"), text.lastIndexOf("void litMain"))).split("\n"))
      for (const file of lines.get(line.trim()) ?? []) found.set(file, (found.get(file) ?? 0) + 1 / lines.get(line.trim()).size);
    return [...found].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "three";
  };
}

async function look(browser, version, view, say) {
  const server = await serve(version, version.built), [x, z, distance, elevation, yaw] = view?.split(",").map(Number) ?? [];
  try {
    const context = { size: say.size.split("x").map(Number), density: 2, view: view && { x, z, distance, elevation, yaw }, query: ["sky=" + (skies[say.sky] ?? say.sky), say.weather].filter(Boolean).join("&") };
    const visit = await openPage({ newContext: async (options) => { const c = await browser.newContext(options); await c.addInitScript(addSwitches); return c; } }, server.url, context);
    await settle(visit);
    await pin(visit, 60);
    const rows = (await visit.page.evaluate(() => SCOPE.count())).map((row, i) => ({ ...row, i })).filter((row) => row.draws), file = origin(existsSync(join(version.root, "main.js")) ? version.root : ".");
    for (const row of rows) row.name = file(row.fragment);
    // The same words again mean another variant of the same material.
    const shown = rows.filter((row) => !say.only || row.name.includes(say.only) || row.fragment.includes(say.only + "("));
    const metal = await translate(browser, shown), said = compile(metal);
    // Chrome's text has no parts left that a #define turned off.
    // The compiler unrolls short loops with a constant count and no `break`.
    shown.forEach((row, i) => Object.assign(row, said[i], { loops: Math.max(0, (metal[i].fragment.match(/\b(?:for|while) \(/g)?.length ?? 0) - (said[i].unrolled ?? 0)) }));
    if (say.time) {
      const { all, shares } = await visit.page.evaluate((args) => SCOPE.time(...args), [shown.map((row) => row.i), Number(say.seconds)]);
      shown.forEach((row, i) => { row.ms = median(shares[i]) * median(all); });
      shown.took = `${median(all).toFixed(2)} ms in all, ${shown.reduce((n, row) => n + row.ms, 0).toFixed(2)} of it in the rows above, ${shares[0].length} rounds`;
    }
    await visit.close();
    return shown;
  } finally { server.close(); }
}

if (process.argv[1] === import.meta.filename) {
  const text = { type: "string" }, flag = { type: "boolean" };
  const { values: say, positionals } = parseArgs({ allowPositionals: true, options: {
    views: { ...text, default: "rooftop" }, sky: { ...text, default: "day" }, weather: text, size: { ...text, default: "1440x900" }, only: text, time: flag, check: flag,
    seconds: { ...text, default: "30" }, keep: text, json: text } });
  const temporary = say.keep ? null : mkdtempSync(join(tmpdir(), "hsl-scope-"));
  process.on("exit", () => temporary && rmSync(temporary, { recursive: true, force: true }));
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => process.exit(1));
  const versions = (positionals.length ? positionals : ["."]).map(versionOf), all = [];
  for (const version of versions) version.built = await buildVersion(version, resolve(say.keep ?? temporary));
  const browser = await chromium.launch({ channel: "chrome", args: ["--ignore-gpu-blocklist", alone] });
  let bad = 0;
  try {
    for (const name of say.views.split(",")) for (const version of versions) {
      if (!(name in views)) throw Error(`No view ${name}. There are ${Object.keys(views).join(", ")}`);
      const rows = await look(browser, version, views[name], say);
      const first = all.find((entry) => entry.view === name);
      if (first) compare(rows, first.rows);
      all.push({ version: version.label, view: name, rows });
      console.log(`\n${name}, ${say.sky}, ${nameOf(version)}\n${say.time ? "   saved" : ""}    size  regs spill reads  near  draws`);
      for (const row of rows.sort((a, b) => (b.ms ?? 0) - (a.ms ?? 0) || b.size - a.size)) {
        if (row.error || Object.keys(row.calls ?? {}).length) bad++;
        console.log((say.time ? row.ms.toFixed(2).padStart(8) : "") + [row.size, row.registers, row.spilled, row.reads].map((n, i) => String(n ?? "?").padStart(i ? 6 : 8)).join("") + (row.near ?? 0).toFixed(2).padStart(6) + String(row.draws).padStart(7) + "  " + row.name + marks(row) + (row.change ? "  (" + row.change + ")" : "") + (row.error ? "  FAILED " + row.error.slice(0, 200) : ""));
      }
      if (say.time) console.log(rows.took);
    }
  } finally { await browser.close(); }
  if (say.json) writeFileSync(say.json, JSON.stringify(all));
  if (say.check && bad) { console.error(`FAILED ${bad} programs with calls, or that do not compile`); process.exit(1); }
}
