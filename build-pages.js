import { directRoutePaths, parseRouteFile } from "./domain/route-assets.js";
import { pagePath } from "./domain/ortho-pages.js";
import { openingRequest } from "./domain/fleet-assets.js";
import { searchRows } from "./street-stop-codec.js";
import { workerSource } from "./infrastructure/pages-manifest.js";
import { originX, originZ } from "./domain/grid.js";
import { packWindows } from "./window-records.js";
import {groundPack,coreGround} from "./ground-grid.js";
import { packRoute,routeIndex } from "./route-codec.js";
import { rendererShaders } from "./renderer-shaders.js";
import { shaderBuild } from "./shader-build.js";
import {packPhotos} from "./ortho-pack.js";
import { packHarbor } from "./pack-harbor.js";
import {compactIndex, detailIndex, isDetail} from "./detail-index.js";
import {packReplay} from "./replay-codec.js";
import { regionalPack } from "./regional-pack.js";
import {stopPages} from "./stop-grid.js";
import {localHour} from "./helsinki-time.js";
import {openingRegions,openingPhotos} from "./opening-region.js";
import { packTile } from "./pack-tile.js";
import { compileDetail } from "./compile-detail.js";
import { compileSheet } from "./compile-sheet.js";
import {splitReplay} from "./replay-columns.js";
import {centreTerrain, compactPhoto,cityStart,openingPhoto} from "./mobile-assets.js";
import { build } from "vite";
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
let wallTiles;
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
  if (path.startsWith("/props/") || path === "/replay.json" || path === "/stop-ids.json") continue;
  if (/^\/ortho\/\d+-\d+\.webp$/.test(path)) {
    for(const [id,page] of await packPhotos(bytes))
      add(pagePath(entry.name.slice(0,-5), id),page);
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
  if (path === "/city/walls/blocks.json") {
    wallTiles = Object.groupBy(Object.entries(JSON.parse(bytes)), ([key]) => key.slice(0, 9));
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
  const detail = path.match(/^\/city\/detail\/([0-9-]+)\.bin$/);
  if (detail) {
    bytes = gzipSync(await compileDetail(bytes, detail[1]), {level:9});
    ext = ".pack";
  }
  if (survey) {
    bytes = gzipSync(compileSheet(bytes, survey[1], path.slice(6,-4)), {level:9});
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
  if (harbor || survey || detail || tile || vector) generated.set(key,bytes);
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
add("/facades-small.webp",await compactPhoto(await readFile("public/facades.webp")));
const replay=JSON.parse(await readFile("public/replay.json"));
const directRoutes=directRoutePaths(replay);
const deferredRoutes=Object.fromEntries(Object.entries(files).filter(([path])=>path.startsWith("/routes/")&&!directRoutes.has(path)));
add(routeIndex,gzipSync(JSON.stringify(deferredRoutes),{level:9}));
const [{columns, ...opening},remaining] = splitReplay(replay);
opening.hours = [opening.start,opening.end].map(t=>localHour(t*1000));
add("/replay-start.pack",gzipSync(packReplay(columns, opening),{level:9}));
add("/replay.pack",gzipSync(packReplay(remaining),{level:9}));
const [centre,surround] = centreTerrain(await readFile("public/terrain.bin"));
add("/centre.bin",centre);
add("/surround.bin",surround);
for(const path of Object.keys(files)) if(path.startsWith("/city/base/"))
  add(path.replace("/base/","/compact/"),await compactPhoto(await readFile("public"+path)));
const detailFiles = Object.fromEntries(Object.entries(files).filter(([path]) => isDetail(path)));
// Resolve the image hashes alongside the tile that requests them. A new
// district should add one directory entry to the shared client index.
for (const [tile, rows] of Object.entries(wallTiles)) {
  const photos = {};
  for (const [, groups] of rows) for (const {key} of groups) {
    const path = "/city/walls/" + key + ".webp";
    if (!detailFiles[path]) throw Error("Missing district photo " + path);
    photos[path] = detailFiles[path];
    delete detailFiles[path];
  }
  const path = "/city/walls/" + tile + ".json";
  const directory = {photos, groups: Object.fromEntries(rows)};
  add(path, gzipSync(JSON.stringify(directory), {level: 9}), ".pack");
  detailFiles[path] = files[path];
}
add(detailIndex, gzipSync(JSON.stringify(detailFiles), {level:9}));
// Both manifests use the same logical paths. Only one is fetched and
// installed per client. Desktop and compact share every non-roof payload.
const compactDetails = { ...detailFiles };
for (const path of Object.keys(detailFiles)) {
  if (!path.startsWith("/roofs/survey/")) continue;
  const small = path.replace("/survey/", "/survey/compact/");
  const original = await readFile("public" + path);
  const reduced = await compactPhoto(original, 1024, 92);
  if (reduced.length < original.length) {
    add(small, reduced);
    compactDetails[path] = files[small];
  }
}
add(compactIndex, gzipSync(JSON.stringify(compactDetails), {level:9}));
const ground = {}, regions = {};
for (const [path, asset] of Object.entries(files)) {
  const match=path.match(/^\/ortho\/(low|pages)\/(\d+)-(\d+)/);
  if (!match) continue;
  const pack=groundPack(match[2]-originX,match[3]-originZ);
  if (!pack) throw Error("Unexpected ground sheet "+path);
  if (pack===coreGround && match[1]==="low") continue;
  (regions[pack] ??= {})[path]=ground[path]=asset;
}
for (const [path, pages] of Object.entries(regions)) add(path,gzipSync(JSON.stringify(pages),{level:9}));
// The 56 local tiles already contain their tree records. Outside those
// tiles the worker reads the register before any individual tree page.
const trees = Object.fromEntries(Object.entries(files).filter(([path]) =>
  path.startsWith("/trees/") && path.endsWith(".bin")));
const counts = JSON.parse(await readFile("public/trees/index.json"));
for (const key of Object.keys(counts))
  if (!trees["/trees/" + key + ".bin"]) throw Error("Missing registered tree page " + key);
add("/trees/index.json", gzipSync(JSON.stringify({counts, trees}), {level: 9}), ".pack");
const startup = Object.fromEntries(Object.entries(files).filter(([path]) => !isDetail(path) && !ground[path] && !deferredRoutes[path] && !trees[path]));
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
    if (id === "./detail-mesh.js") return fileURLToPath(new URL("./compiled-detail.js", import.meta.url));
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
      return fileURLToPath(new URL("./three.core.js", import.meta.resolve("three")));
  },
  load(id) {
    if (!id.endsWith("/cabin-loader.js")) return;
    return ["exterior", "cabin"].map(role => {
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
  plugins:[lookup(),shaderBuild(), rendererShaders(), sharedCabin, process.argv.includes("--loading-lab") && (await import("./loading-lab.js")).loadingLab()],
  worker:{format:"es",plugins:()=>[lookup()]},
  build:{outDir:out, rollupOptions:{output:{manualChunks(id) {
    if (id.endsWith("/three.core.js")) return "core";
    if (id.endsWith("/three.module.js") || id.endsWith("/renderer.js") || id.endsWith("/device.js")) return "three";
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
const cabinWorker = fleetEntry("cabin");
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
for (const group of [workerScripts, cabinScripts])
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
for (const path of scripts) scriptBytes += gzipSync(await readFile(out + "/" + path), {level:9}).length;
console.log("Opening JavaScript", scripts.size, "modules,", scriptBytes, "gzip bytes");
const openingPaths = ["/centre.bin","/skyline.bin","/replay-start.pack",...openingPhotos()];
for (const page of ["index.html","credits.html"]) {
  const html = await readFile((page === "index.html" ? out : "public") + "/" + page,"utf8");
  const linked = html.replace(/href="(\/[^"]*)"/g,(match, path) => {
    if (path.startsWith(base)) return match;
    const dest = path === "/" ? "" : path === "/credits.html" ? "credits.html" : files[path];
    if (dest == null) throw Error("Unknown page link " + path);
    return 'href="' + base + dest + '"';
  });
  const hints = [
    '<link rel="modulepreload" crossorigin href="'+base+index+'">',
    `<script>
    const openingFiles=${JSON.stringify(openingPaths.map(path=>base+files[path]))};
    if(location.search) openingFiles.push(${JSON.stringify(base+files["/surround.bin"])});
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
    </script>`
  ];
  const renderer = `<script type="module" crossorigin src="${base}assets/${engine}"></script>`;
  const prepared = page !== "index.html" ? linked : linked
    .replace('<script type="module"', renderer + '\n    <script type="module"')
    .replace("</head>", hints.join("\n    ") + "\n  </head>");
  await writeFile(out + "/" + page, prepared);
}
const assets = chunks.map(name => "assets/" + name);
const paths = [...new Set([...assets,...Object.values(files)])].sort();
const bootstrap = [
  ...scripts,
  ...assets.filter(path => /^assets\/index-.*\.css$/.test(path)),
  ...openingPaths.map(path => files[path]),
  files["/surround.bin"],
];
await writeFile(out + "/sw.js", workerSource({ paths, bootstrap }, await readFile("pages-sw.js", "utf8")));
console.log(Object.keys(files).length, "files,", paths.length-assets.length, "unique payloads,", input, "→", output, "bytes");
// Finish the local artifact for functional checks even when the size gate
// rejects it. A nonzero exit still stops the deployment script.
// The release of 21 December 2026 opened with 480190 bytes. Hold that line.
// Load new features on demand instead of raising the limit.
const scriptLimit = 480190;
if (scriptBytes > scriptLimit) throw Error("Opening JavaScript exceeded " + scriptLimit + " gzip bytes");
