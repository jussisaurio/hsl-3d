import "./tools/in-turn.js";
import { parseRouteFile } from "./domain/route-assets.js";
import { openingRequest } from "./domain/fleet-assets.js";
import { stationTile } from "./domain/grid.js";
import { searchRows } from "./street-stop-codec.js";
import { workerSource } from "./infrastructure/pages-manifest.js";
import { cardFirst } from "./infrastructure/gated-page.js";
import { packWindows } from "./window-records.js";
import { packRoute,routeIndex } from "./route-codec.js";
import { rendererShaders } from "./renderer-shaders.js";
import { shaderBuild } from "./shader-build.js";
import { markOf, shippedWords, compressWords } from "./gpu/shipped-words.js";
import { splitWords } from "./gpu/word-table.js";
import { packHarbor } from "./pack-harbor.js";
import {detailIndex, isDetail} from "./detail-index.js";
import {packReplay} from "./replay-codec.js";
import { regionalPack } from "./regional-pack.js";
import {stopPages} from "./stop-grid.js";
import {localHour} from "./helsinki-time.js";
import {openingRegions,openingPhotos} from "./opening-region.js";
import { packTile } from "./pack-tile.js";
import { compressSheet, sheetBlocks } from "./compile-sheet.js";
import { housesOf, photo, sheetPaint } from "./bake-survey-paint.js";
import {splitReplay} from "./replay-columns.js";
import {centreTerrain, cityStart,openingPhoto} from "./mobile-assets.js";
import { build } from "vite";
import { threeChunk, threeClasses, threeParts } from "./infrastructure/three-parts.js";
import { openingWeight } from "./infrastructure/opening-weight.js";
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { extname } from "node:path";
import { gzipSync } from "node:zlib";

const base = "/hsl-3d/";
const out = "dist-pages";
const hash = data => createHash("sha256").update(data).digest("hex").slice(0, 24);
const files = {};
const generated = new Map();
const payloads = new Set();
let input = 0, output = 0;

const entries = await readdir("public", {recursive:true, withFileTypes:true});
for (const entry of entries.filter(e => e.isFile()).sort((a,b) =>
  (a.parentPath+"/"+a.name).localeCompare(b.parentPath+"/"+b.name,"en"))) {
  const name = entry.parentPath + "/" + entry.name;
  const path = name.slice("public".length);
  let ext = extname(name);
  if (!/^\.(webp|jpg|png|pbf|bin|mask|json|txt)$/.test(ext)) {
    if (path === "/credits.html" || entry.name === ".DS_Store") continue;
    throw Error("Review unrecognized public file " + path);
  }
  let bytes = await readFile(name);
  input += bytes.length;
  if (path === "/replay.json" || path === "/stop-ids.json") continue;
  // The survey photographs only choose paint and coverings. The colours go
  // along with each sheet below, so no photograph is in the release.
  if (/^\/city\/(base\/)?\d+-\d+-\d+\.webp$/.test(path)) continue;
  // Nothing draws the close survey photographs or the facade photographs any
  // more. They remain a source for measuring walls and openings.
  if (/^\/city\/(detail|walls)\//.test(path)) continue;
  // The aerial sheets are a source for tracing. The ground is drawn.
  if (/^\/ortho\/(low\/)?\d+-\d+\.webp$/.test(path)) continue;
  if (path === "/great-hall-light.bin") {
    const { lengths } = JSON.parse(await readFile("great-hall-light.json"));
    let at = 0;
    for (const [layer, length] of lengths.entries()) {
      const image = bytes.subarray(at, at + length);
      if (image.length !== length || image.toString("ascii", 8, 12) !== "WEBP")
        throw Error("Invalid station light layer " + layer);
      add("/hall-light/" + layer + ".webp", image);
      at += length;
    }
    if (at !== bytes.length) throw Error("Unexpected station light data");
    continue;
  }
  if (path === "/trees/index.json") continue; // Packed with regional tree hashes below.
  if (path === "/stops.json") {
    const ids = JSON.parse(await readFile("public/stop-ids.json"));
    add(path, gzipSync(JSON.stringify(searchRows(JSON.parse(bytes), ids)), {level: 9}), ".pack");
    continue;
  }
  if(path.startsWith("/routes/")){
    if (!parseRouteFile(path.slice("/routes/".length))) throw Error("Invalid route asset " + path);
    add(path, gzipSync(packRoute(JSON.parse(bytes)), {level:9}), ".pack");
    continue;
  }
  const vector = path.startsWith("/vector/") && ext === ".pbf";
  if (vector) bytes = regionalPack(bytes);
  const tile = path.match(/^\/tiles\/(\d+-\d+)\.pbf$/);
  if (tile) {
    bytes = packTile(tile[1], bytes);
    ext = ".pack";
  }
  const harbor = path === "/harbor.json";
  if (harbor) bytes = packHarbor(bytes);
  else if (ext === ".json") bytes = Buffer.from(JSON.stringify(JSON.parse(bytes)));
  const survey = path.match(/^\/city\/(\d+-\d+)-\d+\.bin$/);
  if (survey) {
    const blocks = sheetBlocks(bytes, survey[1], path.slice(6,-4));
    const houses = housesOf(packTile(survey[1], await readFile("public/tiles/" + survey[1] + ".pbf")), survey[1]);
    add(path.replace("/city/", "/city/paint/"), gzipSync(sheetPaint(Buffer.concat(blocks),
      await photo(await readFile(name.replace("/city/", "/city/base/").replace(".bin", ".webp"))), houses), {level:9}), ".pack");
    bytes = await compressSheet(blocks);
    ext = ".pack";
  }
  if ([".bin",".mask",".pbf"].includes(ext) && !path.startsWith("/vector/") &&
      !(bytes[0] === 31 && bytes[1] === 139)) {
    let packed = gzipSync(bytes, {level: 9});
    if (path.startsWith("/city/openings/") || path.startsWith("/city/night/")) {
      const delta = gzipSync(packWindows(bytes), {level: 9});
      if (delta.length < packed.length && delta.length < bytes.length * .95) {
        add(path, delta, ".pack");
        continue;
      }
    }
    if (packed.length < bytes.length * .95) {
      bytes = packed;
      ext = ".pack";
    }
  }
  const key = "data/" + hash(bytes) + ext;
  if (harbor || survey || tile || vector) generated.set(key,bytes);
  files[path] = key;
  if (!payloads.has(key)) {
    payloads.add(key);
    output += bytes.length;
  }
}

function add(path,bytes,ext=extname(path)){
  const key="data/"+hash(bytes)+ext;
  files[path]=key;
  if (!payloads.has(key)) {
    generated.set(key,bytes);
    payloads.add(key);
    output+=bytes.length;
  }
}
for(const key of Object.keys(openingRegions))
  add("/opening/"+key+".webp",await openingPhoto(key,await readFile("public/region/"+key+".webp")));
for (const [path, rows] of stopPages(JSON.parse(await readFile("public/stops.json")), JSON.parse(await readFile("public/stop-ids.json"))))
  add(path, gzipSync(JSON.stringify(rows), {level:9}));
add("/skyline.bin",cityStart());
const replay=JSON.parse(await readFile("public/replay.json"));
const deferredRoutes=Object.fromEntries(Object.entries(files).filter(([path])=>path.startsWith("/routes/")));
add(routeIndex,gzipSync(JSON.stringify(deferredRoutes),{level:9}));
const [{columns, ...opening},remaining] = splitReplay(replay);
opening.hours = [opening.start,opening.end].map(t=>localHour(t*1000));
add("/replay-start.pack",gzipSync(packReplay(columns, opening),{level:9}));
add("/replay.pack",gzipSync(packReplay(remaining),{level:9}));
const [centre,surround] = centreTerrain(await readFile("public/terrain.bin"));
add("/centre.bin",centre);
add("/surround.bin",surround);
const detailFiles = Object.fromEntries(Object.entries(files).filter(([path]) => isDetail(path)));
add(detailIndex, gzipSync(JSON.stringify(detailFiles), {level:9}));
// The 56 local tiles already contain their tree records. Outside those
// tiles the worker reads the register before any individual tree page.
const trees = Object.fromEntries(Object.entries(files).filter(([path]) =>
  path.startsWith("/trees/") && path.endsWith(".bin")));
const counts = JSON.parse(await readFile("public/trees/index.json"));
for (const key of Object.keys(counts))
  if (!trees["/trees/" + key + ".bin"]) throw Error("Missing registered tree page " + key);
add("/trees/index.json", gzipSync(JSON.stringify({counts, trees}), {level: 9}), ".pack");
const startup = Object.fromEntries(Object.entries(files).filter(([path]) => !isDetail(path) && !deferredRoutes[path] && !trees[path]));
const table = "export default " + JSON.stringify(startup) + ";";
console.log("Startup asset table", Object.keys(startup).length, gzipSync(table).length, "gzip bytes, deferred", Object.keys(detailFiles).length, generated.get(files[detailIndex]).length);
const index = "assets/data-" + hash(table) + ".js";
// One external ES module is shared by the page and the tile workers.
const lookup = () => ({
  name: "pages-data",
  enforce: "pre",
  resolveId(id) {
    // Use the same compiled format for the worker and its main-thread fallback.
    if (id === "./survey-sheet.js") return fileURLToPath(new URL("./compiled-sheet.js", import.meta.url));
    if (id === "./asset-index.js") return { id: base + index, external: "absolute" };
  },
});
const sharedCabin = {
  name: "shared-cabin",
  enforce: "pre",
  resolveId(source, importer) {
    // Import geometry directly. Routing it through the renderer's barrel
    // would pull the page-only WebGL context into the worker for side effects.
    if (source === "three" && !/\/(renderer|vehicle-reflections|LineMaterial)\.js$/.test(importer))
      return threeClasses;
  },
  load(id) {
    if (!id.endsWith("/cabin-loader.js")) return;
    return ["exterior", "late", "cabin"].map(role => {
      const name = role + ".worker";
      const worker = this.emitFile({
        type: "chunk", id: id.replace("cabin-loader.js", name + ".js"), name,
      });
      return `export function ${role}Worker() {
        return new Worker(import.meta.ROLLUP_FILE_URL_${worker}, {type:"module"});
      }`;
    }).join("\n");
  },
};
const { output: bundle } = await build({
  configFile: false, base, publicDir:false,
  plugins:[lookup(),threeParts(),shaderBuild(), rendererShaders(), cardFirst({ first: ["three"] }), sharedCabin, process.argv.includes("--loading-lab") && (await import("./loading-lab.js")).loadingLab()],
  worker:{format:"es",plugins:()=>[lookup()]},
  build:{outDir:out, rollupOptions:{output:{manualChunks(id) {
    // With Vite's few lines for import(): the report needs them before the renderer may load.
    if (id.includes("vite/preload-helper")) return "core";
    if (id.endsWith("/three.module.js") || id.endsWith("/renderer.js") || id.endsWith("/device.js")) return "three";
    return threeChunk(id);
  }}}},
});
await mkdir(out + "/data", {recursive:true});
await writeFile(out + "/" + index, table);
for (const [path, key] of Object.entries(files)) {
  if (!payloads.delete(key)) continue;
  if (generated.has(key)) {
    await writeFile(out+"/"+key,generated.get(key));
    continue;
  }
  let bytes = await readFile("public" + path);
  if (path.endsWith(".json")) bytes = Buffer.from(JSON.stringify(JSON.parse(bytes)));
  if (key.endsWith(".pack")) bytes = gzipSync(bytes, {level:9});
  if (!key.includes(hash(bytes))) throw Error("Stale digest " + path);
  await writeFile(out + "/" + key, bytes);
}
const chunks = await readdir(out + "/assets");
const engine = chunks.find(f => f.startsWith("three-") && f.endsWith(".js"));
if (!engine) throw Error("Missing renderer module");
function fleetEntry(role) {
  const entries = chunks.filter(f => f.startsWith(role + ".worker-") && f.endsWith(".js"));
  if (entries.length !== 1) throw Error("Expected one " + role + " worker");
  return entries[0];
}
const shellWorker = fleetEntry("exterior");
const cabinWorker = fleetEntry("cabin"), lateWorker = fleetEntry("late");
const tileWorker = fleetEntry("tile");
// Follow static imports so the cache and byte budget include new shared
// chunks even when Rollup renames them. Dynamic trips stay on demand.
const modules = new Map(bundle.filter(file => file.type === "chunk")
  .map(file => [file.fileName, file]));
function dependencies(entry) {
  const paths = new Set([entry]);
  for (const path of paths) {
    if (path === index) continue;
    const chunk = modules.get(path);
    if (!chunk) throw Error("Missing opening module " + path);
    for (const dep of chunk.imports) paths.add(dep.startsWith(base) ? dep.slice(base.length) : dep);
  }
  return paths;
}
const workerScripts = dependencies("assets/" + shellWorker);
const pageScripts = dependencies(bundle.find(file => file.facadeModuleId?.endsWith("/index.html")).fileName);
const cabinScripts = dependencies("assets/" + cabinWorker);
for (const group of [workerScripts, cabinScripts, dependencies("assets/" + lateWorker)])
  if (group.has("assets/" + engine)) throw Error("DOM renderer imported in fleet worker");
const harborWorker = chunks.find(f => f.startsWith("harbor.worker-") && f.endsWith(".js"));
if (!harborWorker) throw Error("Missing harbour worker");
const feedWorker = chunks.find(f => f.startsWith("hfp.worker-") && f.endsWith(".js"));
if (!feedWorker) throw Error("Missing live feed worker");
const scripts = new Set([...pageScripts, ...workerScripts, "assets/" + harborWorker, "assets/" + feedWorker, index]);
// Inspect emitted chunks too. A harmless source import can pull an entire
// shared chunk back into the opening graph after Rollup groups modules.
for (const path of scripts) {
  const chunk = modules.get(path);
  if (!chunk) continue;
  for (const id of chunk.moduleIds)
    if (/\/(cabin-model|cabin|carriage|coach-seat|bus-wheel|carriage-atlas)\.js$/.test(id))
      throw Error("Deferred interior in opening chunk " + path + ": " + id);
}
let scriptBytes = 0;
const scriptSizes = new Map();
for (const path of scripts) {
  const { length } = gzipSync(await readFile(out + "/" + path), {level:9});
  scriptSizes.set(path, length);
  scriptBytes += length;
}
console.log("Opening JavaScript", scripts.size, "modules,", scriptBytes, "gzip bytes");
const weights = await openingWeight(scripts, scriptSizes, modules), short = id => id.replace(process.cwd() + "/", "").replace(/^.*\/node_modules\//, "");
if (process.env.OPENING_WEIGHT) await writeFile(process.env.OPENING_WEIGHT, JSON.stringify(weights.map(row => ({...row, name: short(row.name)}))));
console.log("The heaviest of them:", weights.slice(0, 10).map(({name, bytes}) => short(name) + " " + bytes).join(", "));
// The WGSL and the pipelines of the whole city, see tools/program-tour.js.
const mark = markOf(await readFile(out + "/index.html", "utf8")), { bytes: words, current, usable } = shippedWords(".", mark);
if (!usable) throw Error("gpu/wgsl.js has changed since the table was made: node tools/make-words.js");
// What only dusk needs is a file of its own, which a visit by day does not fetch.
const deliveries = compressWords(splitWords(JSON.parse(words)));
const openingPrograms = JSON.parse(await readFile("gpu/opening-words.json", "utf8"));
if (current && openingPrograms.mark === mark) deliveries[0].opening = openingPrograms;
const [wordsFile, duskFile] = await Promise.all(deliveries.map(async (part, i) => {
  const text = JSON.stringify(part), file = `assets/${i ? "dusk" : "words"}-${hash(text)}.json`;
  await writeFile(out + "/" + file, text);
  console.log(i ? "Shaders of dusk" : "Shaders", gzipSync(text, { level: 9 }).length, "gzip bytes");
  return file;
}));
if (!current) console.log("Some shaders have changed since the table of WGSL was made. Visitors translate those themselves. node tools/make-words.js builds with a new table");
const openingPaths = ["/centre.bin","/skyline.bin","/replay-start.pack",...openingPhotos()];
for (const page of ["index.html","credits.html"]) {
  const html = await readFile((page === "index.html" ? out : "public") + "/" + page,"utf8");
  const linked = html.replace(/href="(\/[^"]*)"/g,(match, path) => {
    if (path.startsWith(base)) return match;
    const dest = path === "/" ? "" : path === "/credits.html" ? "credits.html" : files[path];
    if (dest == null) throw Error("Unknown page link " + path);
    return 'href="' + base + dest + '"';
  });
  const begin = `
    const openingFiles=globalThis.openingFiles=${JSON.stringify(openingPaths.map(path=>base+files[path]))};
    globalThis.__hslWords=fetch(${JSON.stringify(base+wordsFile)}).then(answer=>answer.ok?answer.json():Promise.reject(Error("Status "+answer.status)));globalThis.__hslWords.catch(()=>{});
    globalThis.__hslDusk=()=>fetch(${JSON.stringify(base+duskFile)}).then(answer=>answer.ok?answer.json():Promise.reject(Error("Status "+answer.status)));
    if(hslPlace) openingFiles.push(${JSON.stringify(base+files["/surround.bin"])});
    globalThis.__hslBoot=new Map(openingFiles.map(url=>[url,
      fetch(url).then(async response=>{
        if(!response.ok)return;
        if(url.endsWith(".webp")){
          const image=await createImageBitmap(await response.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"});
          const task=globalThis.__hslBoot.get(url);
          if(task)task.image=image;
          return image;
        }
        const decoded=new Response(response.body.pipeThrough(new DecompressionStream("gzip")));
        return decoded.arrayBuffer();
      }).catch(()=>null)
    ]));
    try {
      const worker=globalThis.__hslShell=new Worker(${JSON.stringify(base+"assets/"+shellWorker)},{type:"module"});
      worker.opening=[];
      worker.onmessage=event=>worker.opening.push(event.data);
      worker.onerror=()=>{worker.terminate();globalThis.__hslShell=null};
      worker.addEventListener("messageerror",worker.onerror);
      worker.postMessage(${JSON.stringify(openingRequest)});
    } catch {globalThis.__hslShell?.terminate();globalThis.__hslShell=null}
    if(!hslPlace)try {
      // Browsers put the script of a worker behind every picture.
      fetch(${JSON.stringify(base+"assets/"+tileWorker)},{priority:"high"}).catch(()=>{});
      const worker=globalThis.__hslTile=new Worker(${JSON.stringify(base+"assets/"+tileWorker)},{type:"module"});
      worker.onerror=()=>{worker.terminate();worker.dead=true};
      worker.here=new Promise(done=>{for(const type of ["message","error"])worker.addEventListener(type,done,{once:true})});
      worker.postMessage({early:${JSON.stringify(stationTile)}});
    } catch {globalThis.__hslTile=null}`;
  // All this waits for the card as well.
  const table = base + index, prepared = page !== "index.html" ? linked
    : linked.replace("</body>", `<script>hslCard.then(card=>{
    if(!card)return;
    document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",crossOrigin:"",href:${JSON.stringify(table)}}));${begin}
    });</script>\n  </body>`);
  await writeFile(out + "/" + page, prepared);
}
const assets = chunks.map(name => "assets/" + name);
const paths = [...new Set([...assets, wordsFile, duskFile, ...Object.values(files)])].sort();
const bootstrap = [
  ...scripts,
  wordsFile,
  ...assets.filter(path => /^assets\/index-.*\.css$/.test(path)),
  ...openingPaths.map(path => files[path]),
  files["/surround.bin"],
];
await writeFile(out + "/sw.js", workerSource({ paths, bootstrap }, await readFile("pages-sw.js", "utf8")));
console.log(Object.keys(files).length, "files,", paths.length-assets.length, "unique payloads,", input, "→", output, "bytes");
// Finish the local artifact for functional checks even when the size gate
// rejects it. A nonzero exit still stops the deployment script.
// Hold this line, and load new features on demand instead of raising it.
// The ten heaviest modules are printed above, OPENING_WEIGHT=<file> writes all of them. See tasks/opening-weight.md.
const scriptLimit = 470000;
if (scriptBytes > scriptLimit) throw Error("Opening JavaScript exceeded " + scriptLimit + " gzip bytes");
