// Do feet stand on what is drawn?
//   node tools/feet-check.js --at 2380,2790 [--at 880,760] [--side 128] [--out folder]
//   node tools/feet-check.js --all [--part 1/4] --out folder
// Draws the city straight from above with the shaders of the app and keeps, for every
// square of 25 cm, the highest surface up to a man's height above the feet, and which
// mesh it belongs to. Then compares it with the height that the crowd and the player
// get there, along the walking lanes, the paths of the guide and everywhere else.
// Under and on a bridge it looks twice. Leaves of trees are no ground and left out.
// Without a place it takes the three that were reported in forum #1627. Fails when
// a way runs more than 6 cm apart from the ground. White in the pictures agrees,
// orange is drawn above the feet, blue below, grey is solid. Undersides of bridges
// less than 1.9 m above the feet are listed as low ceilings and do not fail.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "./browser.js";
import { createServer } from "vite";
import { footGraph } from "../foot-route.js";
import { alone, hooks, openPage, settle, skies } from "./stage.js";

const { values: say } = parseArgs({ options: {
  at: { type: "string", multiple: true }, all: { type: "boolean" }, part: { type: "string", default: "1/1" },
  side: { type: "string", default: "128" }, out: { type: "string" }, reach: { type: "string", default: "5000" },
} });
const root = resolve(import.meta.dirname, ".."), side = Number(say.side);

// The paths that the guide leads along, as pieces in metres.
const paths = readdirSync(join(root, "footpaths")).filter((n) => n.endsWith(".pack")).flatMap((name) => {
  const [i, j] = name.match(/-?\d+/g).map(Number);
  return footGraph(new Uint8Array(gunzipSync(readFileSync(join(root, "footpaths", name)))).buffer, i, j).map(([a, b, flag]) => [a[0], a[1], b[0], b[1], flag]);
});
const windows = new Map();
if (say.all) {
  const limit = Number(say.reach);
  for (const [x, z, u, v] of paths) for (let k = 0, n = Math.ceil(Math.hypot(u - x, v - z) / 20) || 1; k <= n; k++) {
    const i = Math.floor((x + (u - x) * k / n) / side), j = Math.floor((z + (v - z) * k / n) / side);
    if (Math.abs((i + .5) * side) < limit && Math.abs((j + .5) * side) < limit) windows.set(i + "," + j, [(i + .5) * side, (j + .5) * side]);
  }
} else for (const at of say.at ?? ["2384,2794", "880,760", "2200,2938"]) windows.set(at, at.split(",").map(Number));

const server = await createServer({
  root, configFile: join(root, "vite.config.js"), logLevel: "error", cacheDir: join(tmpdir(), "feet-work" + root.replaceAll("/", "-")),
  plugins: [hooks(root), { name: "feet", enforce: "pre", transform(code, id) {
    const file = id.split("?")[0];
    // Who made a mesh is told by the first file that puts it somewhere.
    if (file === join(root, "main.js")) return `import * as __all from "three";globalThis.__three=__all;
{const add=__all.Object3D.prototype.add;__all.Object3D.prototype.add=function(...list){for(const o of list)if(o&&!o.__from){const at=(Error().stack.match(/127\\.0\\.0\\.1:\\d+\\/(?!node_modules|@)[^?:)]+(?:\\?[^:)]*)?:\\d+/g)??[]).map((s)=>s.replace(/^[^/]*\\//,"").replace(/\\?[^:]*/,""));o.__from=at.find((s)=>!s.startsWith("main.js:2"))??"";}return add.apply(this,list);};}
` + code;
    if (file === join(root, "simulation/foot-traffic.js")) return code.replace("function walkers(entry, lanes, prepared, strolls) {", "$&\n (globalThis.__lanes ??= new Map()).set(entry.key, lanes && { x: entry.x, y: entry.y, lanes });");
  } }],
  server: { port: 4395, strictPort: false, host: "127.0.0.1", hmr: false, fs: { strict: false }, watch: null },
});
await server.listen();
const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", alone] });

// In the page.
async function prepare({ side }) {
  const T = __three, { renderer, scene } = LAB, gl = renderer.getContext();
  const [terrain, spans, world, prints, { tileSize }, { forEachFootway, footwayRoom }, { packStrolls, unpackStrolls }, { apartIn }] = await Promise.all(["/terrain.js", "/island-spans.js", "/world.js", "/domain/footprints.js", "/domain/grid.js", "/domain/footway.js", "/simulation/stroll.js", "/lane-levels.js"].map((m) => import(m)));
  const n = side * 4, high = 150, limit = 1.9;
  const target = new T.WebGLRenderTarget(n, n, { type: T.FloatType, format: T.RGBAFormat, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
  const eye = new T.OrthographicCamera(-side / 2, side / 2, side / 2, -side / 2, 0, high + 60);
  eye.rotation.set(-Math.PI / 2, 0, 0);
  const feet = new T.DataTexture(new Float32Array(n * n), n, n, T.RedFormat, T.FloatType);
  const shared = { feetMap: { value: feet }, feetTop: { value: 0 }, feetRange: { value: high + 60 } };
  const fragment = `precision highp float; uniform highp sampler2D feetMap; uniform float feetTop,feetRange,feetMesh;
void main(){ float y=feetTop-gl_FragCoord.z*feetRange; if(y>texelFetch(feetMap,ivec2(gl_FragCoord.xy),0).r+${limit.toFixed(2)})discard; gl_FragColor=vec4(y,feetMesh,gl_FrontFacing?1.:0.,1.); }`;
  const plain = "void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\ngl_Position=projectionMatrix*modelViewMatrix*p;}";
  const kept = new Map(), clear = new T.Color();
  const swapped = (material) => {
    if (!kept.has(material)) {
      const own = material.isShaderMaterial, m = new T.ShaderMaterial({ vertexShader: own ? material.vertexShader : plain, fragmentShader: fragment, side: T.DoubleSide, defines: { ...material.defines } });
      m.uniforms = { ...(own ? material.uniforms : {}), ...shared, feetMesh: { value: 0 } };
      m.uniformsNeedUpdate = true;
      kept.set(material, m);
    }
    return kept.get(material);
  };
  const who = (mesh) => { const names = []; for (let o = mesh; o; o = o.parent) if (o.name) names.push(o.name); let from = ""; for (let o = mesh; o && !from; o = o.parent) from = o.__from ?? ""; return [names.join("<"), mesh.material.name, from].filter(Boolean).join(" "); };
  const living = /vegetation\.js|crowd|pedestrian|vehicle|car-fleet|street-cycles|seated|gull|bird/;
  // Asphalt and pavements write no depth, but they are what one stands on, above the lower bed of a bridge.
  const street = (material) => !!material.vertexShader?.includes("varying float kind, halfWidth");
  // The lower of two levels first, then the upper one where there is one.
  globalThis.__survey = async (cx, cz, paths) => {
    const low = await survey(cx, cz, paths, false), high = low.bridged && await survey(cx, cz, paths, true);
    if (high) {
      for (const k in low.sum) low.sum[k] += high.sum[k];
      low.places = [...low.places, ...high.places.map((p) => ({ ...p, kind: p.kind + " on a bridge" }))].sort((a, b) => b.size - a.size);
      low.above = high.png;
    }
    return low;
  };
  const survey = async (cx, cz, paths, upper) => {
    const west = cx - side / 2, north = cz - side / 2, crowd = feet.image.data, player = new Float32Array(n * n), out = [0, 0, 0];
    let top = -Infinity, bridged = 0;
    const counts = new Uint8Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = west + (i + .5) / 4, z = north + (n - j - .5) / 4, k = j * n + i;
      spans.walkingSurface(x, z, out);
      const above = terrain.topAt(x, z), two = above > out[0] + .06;
      if (two) { bridged++; if (upper) out[0] = above; }
      counts[k] = two || !upper ? 1 : 0;
      crowd[k] = out[0];
      player[k] = world.freeCameraGround(x, z, out[0] + 1.68);
      if (out[0] > top) top = out[0];
    }
    feet.needsUpdate = true;
    top = shared.feetTop.value = top + high;
    eye.position.set(cx, top, cz);
    eye.updateMatrixWorld(true);
    // A draw whose pipeline is not built yet is left out, so again until the picture is whole.
    const seen = new Float32Array(4 * n * n);
    let names;
    for (let round = 0; ; round++) {
      const swaps = [], autoClear = renderer.autoClear, { background } = scene, skipped = gl.skipped;
      names = [];
      scene.traverse((mesh) => {
        if (!mesh.isMesh || Array.isArray(mesh.material)) return;
        const label = who(mesh);
        const shown = !living.test(label) && (mesh.material.depthWrite !== false || street(mesh.material));
        swaps.push([mesh, mesh.material, mesh.onBeforeRender, mesh.layers.mask, mesh.userData.vital]);
        if (!shown) { mesh.layers.mask = 0; return; }
        // Otherwise the city leaves out what it has not drawn before.
        mesh.userData.vital = true;
        const m = swapped(mesh.material), id = names.push(label), before = mesh.onBeforeRender;
        mesh.material = m;
        mesh.onBeforeRender = function (...a) { const r = before.apply(this, a); m.uniforms.feetMesh.value = id; m.uniformsNeedUpdate = true; return r; };
      });
      scene.background = null;
      renderer.setRenderTarget(target);
      renderer.getClearColor(clear);
      const alpha = renderer.getClearAlpha();
      renderer.setClearColor(0, 0);
      renderer.autoClear = true;
      renderer.render(scene, eye);
      // The copy is ordered at once. The city gets its materials back before the pixels are here.
      const arrived = renderer.readRenderTargetPixelsAsync(target, 0, 0, n, n, seen);
      renderer.setRenderTarget(null);
      renderer.setClearColor(clear, alpha);
      renderer.autoClear = autoClear;
      scene.background = background;
      for (const [mesh, material, before, mask, vital] of swaps) { mesh.material = material; mesh.onBeforeRender = before; mesh.layers.mask = mask; mesh.userData.vital = vital; }
      await arrived;
      if (gl.skipped === skipped) break;
      if (round > 60) throw Error(`still ${gl.skipped - skipped} draws left out`);
      await gl.whole();
    }
    // What is drawn at a place: [height, mesh], if it is level enough there to stand on.
    if (globalThis.__why) { const h = {}; for (let k = 0; k < n * n; k++) { const key = seen[4 * k + 1] + " " + (names[seen[4 * k + 1] - 1] ?? "?") + " alpha " + seen[4 * k + 3]; const e = h[key] ??= [0, 1e9, -1e9]; e[0]++; e[1] = Math.min(e[1], seen[4 * k]); e[2] = Math.max(e[2], seen[4 * k]); } globalThis.__why = { h, names, glsl: gl.getError(), top }; }
    const cell = (x, z) => { const i = Math.floor((x - west) * 4), j = n - 1 - Math.floor((z - north) * 4); return i < 1 || j < 1 || i > n - 2 || j > n - 2 ? -1 : j * n + i; };
    const level = (k) => { const h = seen[4 * k]; for (const d of [1, -1, n, -n]) if (seen[4 * (k + d) + 3] && Math.abs(seen[4 * (k + d)] - h) > .14) return false; return seen[4 * k + 3] > 0; };
    // Seen from its back and high above the feet: the underside of a bridge. The ground is hidden there.
    const ceiling = (k, d) => !seen[4 * k + 2] && d > .6;
    const solid = (x, z, y) => LAB.roof(x, z) > y + .6 || prints.footprintBlocked(x, z, .05);
    const places = new Map(), sum = { lane: 0, laneWrong: 0, stroll: 0, strollWrong: 0, path: 0, pathWrong: 0, area: 0, areaWrong: 0, player: 0, unseen: 0, steep: 0, low: 0 };
    const note = (kind, x, z, d, k, size) => {
      const mesh = names[seen[4 * k + 1] - 1] ?? "?", key = kind + "|" + mesh, p = places.get(key) ?? { kind, mesh, size: 0, worst: 0, at: null };
      p.size += size;
      if (Math.abs(d) > Math.abs(p.worst)) { p.worst = d; p.at = [+x.toFixed(1), +z.toFixed(1)]; }
      places.set(key, p);
    };
    const off = .06;
    const along = (kind, x, z, u, v, raise, share = 1, storey = 0) => {
      const whole = Math.hypot(u - x, v - z) || 1, length = share * whole, steps = Math.ceil(length * 2 / share), way = [(u - x) / whole, (v - z) / whole];
      for (let s = 0; s < steps; s++) {
        const px = x + (u - x) * (s + .5) / steps, pz = z + (v - z) * (s + .5) / steps, k = cell(px, pz);
        if (k < 0) continue;
        spans.walkingSurface(px, pz, out, ...way, storey);
        if (Math.abs(out[0] - crowd[k]) > .3 || !counts[k]) continue;
        // As in crowd.js: a platform that is drawn carries already.
        const y = raise > 0 ? Math.max(out[0], terrain.heightAt(px, pz) + raise) : out[0] + raise;
        if (!seen[4 * k + 3]) { sum.unseen += length / steps; continue; }
        if (solid(px, pz, y)) continue;
        sum[kind] += length / steps;
        if (!level(k)) { sum.steep += length / steps; continue; }
        const d = seen[4 * k] - y;
        if (ceiling(k, d)) { sum.low += length / steps; note("low ceiling, " + kind, px, pz, d, k, length / steps); continue; }
        if (Math.abs(d) > off) { sum[kind + "Wrong"] += length / steps; note(kind, px, pz, d, k, length / steps); }
      }
    };
    // People spread over the width of a lane and join lanes to longer walks.
    const wide = (kind, x, z, u, v, room, raise, storey) => {
      const l = Math.hypot(u - x, v - z) || 1, a = (v - z) / l, b = (x - u) / l;
      for (const s of [-room, 0, room]) along(kind, x + a * s, z + b * s, u + a * s, v + b * s, raise, 1 / 3, storey);
    };
    for (const [key, tile] of globalThis.__lanes ?? new Map()) if (tile) {
      const ox = tile.x * tileSize, oz = tile.y * tileSize;
      if (ox > cx + side || oz > cz + side || ox + tileSize < cx - side || oz + tileSize < cz - side) continue;
      forEachFootway(tile.lanes, (x, z, u, v, density, raise, level) => wide("lane", x + ox, z + oz, u + ox, v + oz, footwayRoom(density), raise, level));
      tile.strolls ??= unpackStrolls(packStrolls(tile.lanes, apartIn(key)), ox, oz).flat();
      for (const { legs } of tile.strolls) for (const l of legs) wide("stroll", l.x, l.z, l.x + l.dx * l.length, l.z + l.dz * l.length, l.room, 0, l.level);
    }
    for (const [x, z, u, v] of paths) along("path", x, z, u, v, 0);
    const map = new Uint8ClampedArray(4 * n * n);
    for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) {
      const k = j * n + i, x = west + (i + .5) / 4, z = north + (n - j - .5) / 4, d = seen[4 * k] - crowd[k], e = player[k] - crowd[k], o = 4 * ((n - 1 - j) * n + i);
      if (!seen[4 * k + 3] || !counts[k]) continue;
      const blocked = solid(x, z, crowd[k]), flat = level(k);
      const c = blocked ? [70, 70, 70] : Math.abs(d) <= off ? [225, 225, 225] : !flat ? [180, 180, 120] : d > 0 ? [255, 160 - 100 * Math.min(1, d), 0] : [0, 110, 255];
      map.set([...c, 255], o);
      if (blocked) continue;
      if (ceiling(k, d)) continue;
      sum.area += 1 / 16;
      if (Math.abs(e) > off) { sum.player += 1 / 16; note("player apart from crowd", x, z, e, k, 1 / 16); }
      if (flat && Math.abs(d) > off) { sum.areaWrong += 1 / 16; note("area", x, z, d, k, 1 / 16); }
      // Drawn between knee and head, and nothing stops the player there.
      else if (d > .35) note("walked through", x, z, d, k, 1 / 16);
    }
    const c = document.createElement("canvas"); c.width = c.height = n;
    c.getContext("2d").putImageData(new ImageData(map, n, n), 0, 0);
    return { sum, places: [...places.values()].sort((a, b) => b.size - a.size), png: c.toDataURL("image/png").split(",")[1], meshes: names.length, bridged };
  };
}

if (process.env.COUNT) { console.log(windows.size); process.exit(); }
const [part, parts] = say.part.split("/").map(Number), all = [];
// Neighbours one after the other, so that a tile is loaded once.
const sorted = [...windows.values()].map(([x, z]) => [x, z, Math.floor(x / 1216) * 100 + Math.floor(z / 1216)]).sort((a, b) => a[2] - b[2] || a[0] - b[0] || a[1] - b[1]);
const list = sorted.slice(Math.floor(sorted.length * (part - 1) / parts), Math.floor(sorted.length * part / parts));
if (say.out) mkdirSync(say.out, { recursive: true });
const total = {};
const round = (o) => Object.entries(o).map(([k, v]) => `${k} ${v.toFixed(v < 10 ? 1 : 0)}`).join(", ");
try {
  const view = (x, z) => ({ x, z, distance: 40, elevation: .9, yaw: .5 });
  const p = await openPage(browser, server.resolvedUrls.local[0], { query: `sky=${skies.day}`, view: view(...list[0]), size: [900, 600] });
  let first = true;
  for (const [x, z] of list) {
    if (!first) await p.page.evaluate((v) => { LAB.running = true; LAB.aim = () => v; }, view(x, z));
    await settle(p, first ? 150000 : 25000).catch((e) => console.log(`${x},${z}: ${e.message}`));
    if (first) { await p.page.evaluate(prepare, { side }); if (process.env.WHY) await p.page.evaluate(() => { globalThis.__why = 1; }); }
    first = false;
    const near = paths.filter(([a, b, c, d]) => Math.min(a, c) < x + side / 2 && Math.max(a, c) > x - side / 2 && Math.min(b, d) < z + side / 2 && Math.max(b, d) > z - side / 2);
    const { png, above, ...found } = await p.page.evaluate(([x, z, near]) => __survey(x, z, near), [x, z, near]);
    for (const [k, v] of Object.entries(found.sum)) total[k] = (total[k] ?? 0) + v;
    all.push({ x, z, ...found });
    console.log(`\n${x},${z}: ${round(found.sum)}`);
    if (process.env.WHY) console.log(JSON.stringify(await p.page.evaluate(() => __why), null, 1));
    for (const r of found.places.slice(0, say.all ? 4 : 14)) console.log(`  ${r.kind}: ${r.size.toFixed(1)} ${/lane|path|stroll/.test(r.kind) ? "m" : "m2"}, up to ${r.worst.toFixed(2)} m at ${r.at}, ${r.mesh}`);
    if (say.out) { if (above) writeFileSync(join(say.out, `${x}_${z}-above.png`), Buffer.from(above, "base64")); writeFileSync(join(say.out, `${x}_${z}.png`), Buffer.from(png, "base64")); writeFileSync(join(say.out, `list-${part}.json`), JSON.stringify(all)); }
  }
  for (const fault of p.faults) console.log("FAULT", fault);
  console.log("\nAll: " + round(total));
  const wrong = total.laneWrong + total.strollWrong + total.pathWrong;
  if (wrong > 2 || total.player > 1) { console.log(`WRONG: ${wrong.toFixed(0)} m of ways apart from the ground, ${total.player.toFixed(0)} m2 where player and crowd disagree`); process.exitCode = 1; }
} finally {
  await browser.close();
  await server.close();
}
