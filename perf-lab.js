// Local production-build ablations. The probe is injected at build time,
// so Pages and the normal Vite build have no benchmark hooks.
import { build, preview } from "vite";
import { chromium } from "playwright";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
const outDir = await mkdtemp(join(tmpdir(), "hsl-lab-"));
const treeMirror = process.argv.includes("--tree-mirror");
const mirrorPair = treeMirror || process.argv.includes("--mirror-pair");
const paddingPair = process.argv.includes("--padding-pair");
const streetSettle = process.argv.includes("--street-settle");
const settlePair = streetSettle || paddingPair || process.argv.includes("--settle-pair");
if (paddingPair && (process.argv.includes("--desktop") || process.argv.includes("--night")))
  throw Error("Padding comparison requires compact daylight");
const desktopSettle = settlePair && process.argv.includes("--desktop");
const cadence = process.argv.includes("--cadence-pair");
const zoomPair = process.argv.includes("--zoom-pair");
const panPair = zoomPair || cadence || process.argv.includes("--pan-pair");
const desktopPan = panPair && process.argv.includes("--desktop");
const daylightPan = desktopPan && process.argv.includes("--day");
const crownPair = process.argv.includes("--crown-pair");
const coachPair = process.argv.includes("--coach-pair");
const trainPair = coachPair || process.argv.includes("--train-pair");
const contactPair = process.argv.includes("--contact-pair");
const walkerPair = contactPair || process.argv.includes("--walker-pair");
const branchPair = process.argv.includes("--branch-pair");
const localGroves = process.argv.includes("--near-grove-pair");
const grovePair = localGroves || branchPair || process.argv.includes("--grove-pair");
const streetAtlas = process.argv.includes("--street-atlas");
const sunSteps = process.argv.includes("--sun-steps");
const sunPair = sunSteps || process.argv.includes("--sun-pair");
const compactSun = sunPair && process.argv.includes("--compact");
const sunRange = compactSun && !process.argv.includes("--near-sun") ? 1300 : 900;
const groundPair = process.argv.includes("--ground-pair");
const flatPair = process.argv.includes("--flat-pair");
const atlasPair = flatPair || sunPair || groundPair || streetAtlas || process.argv.includes("--atlas-pair");
const reverseAtlas = atlasPair && process.argv.includes("--reverse");
const tilePair = process.argv.includes("--tile-pair");
const borderPair = process.argv.includes("--border-pair");
const finePair = process.argv.includes("--fine-pair");
const surfacePair = finePair || borderPair || tilePair || atlasPair || grovePair || walkerPair || crownPair || trainPair || process.argv.includes("--surface-pair");
const batchPair = surfacePair || process.argv.includes("--batch-pair");
const passes = process.argv.includes("--passes");
const canvasPair = process.argv.includes("--canvas-pair");
if ((passes || canvasPair) && process.argv.includes("--compact"))
  throw Error("Canvas comparisons require desktop settings");
if (passes && canvasPair) throw Error("Run GPU experiments separately");
const plugin = {
  name: "lab",
  enforce: "pre",
  transform(src, id) {
    if (sunPair && id.endsWith("/sunlight.js"))
      return src.replace("const reuse = !dirty", "const reuse = window.cut!=='singleDraws' && !dirty")
        .replace("if (reuse) scrollSun", "if (reuse) window.uses++; if (reuse) scrollSun");
    if (sunPair && id.endsWith("/main.js")) {
      src = 'import * as reference from "./sunlight.js?reference"; import {sunUniforms} from "./sunlight.js";\n' + src;
      if (sunSteps) src = src.replace("if (!regional) updateSun(renderer, scene, x, z, dist, zooming() || rideFrame === 1);", `
        if (!regional && !window.surfaceCheck) {
          const [sx,sy]=[[1,0],[1,1],[0,1],[0,0],[-1,0],[-1,-1],[0,-1],[0,0]][window.sunIndex??7];
          updateSun(renderer,scene,x+128*(sx*.6-sy*.8*Math.sqrt(1.81)),z+128*(-sx*.8-sy*.6*Math.sqrt(1.81)),dist);
        }`).replace("const parked = targetRate", "const parked = false && targetRate");
      src = src.replace("if (!regional) updateSun(", "if (!regional && !window.surfaceCheck) updateSun(")
        .replace("  monitor?.mark(6);", "  window.sunWork = counts.tri + window.batchTriangles; $&");
    }
    if (borderPair && id.endsWith("/optics.js")) {
      const match = "const extra = portrait || reconstruct";
      if (!src.includes(match)) throw Error("No guard band");
      return src.replace(match, "const extra = window.cut==='singleDraws' || portrait || reconstruct");
    }
    if (tilePair && id.endsWith("/aerial-cache.js")) {
      if (!src.includes("function fixedWorld() {}")) throw Error("Missing fixed tile hook");
      return src.replace("function fixedWorld() {}", `
        function fixedWorld() {
          if (window.cut==="singleDraws") {
            window.checkedTiles=(window.checkedTiles||0)+1;
            T.Object3D.prototype.updateMatrixWorld.call(this,true);
          }
        }`);
    }
    if (flatPair && id.endsWith("/aerial-atlas.js")) {
      return src.replace("function aerial(shader) {", `
        function flat(shader) {
          aerial(shader);
          for (const stage of ["vertexShader","fragmentShader"]) {
            const next = shader[stage].replace("varying vec3 world,faceNormal;", "varying vec3 world; flat varying vec3 faceNormal;");
            if (next === shader[stage]) throw Error("Missing flat survey hook");
            shader[stage] = next;
          }
        }
        function aerial(shader) {`)
        .replace("const hook = far ? aerial : general;", `
          const hook = !far ? general : terrain || window.cut==="singleDraws"
            ? aerial : (window.uses++, flat);`);
    }
    if (atlasPair && !sunPair && id.endsWith("/aerial-atlas.js"))
      return src.replace("entry.compact || entry.groundPending", groundPair ? "entry.groundPending" : "entry.compact || entry.groundPending")
        .replace("const hook = far ?", `const hook = far && (terrain!==${groundPair} || (window.cut!=="singleDraws" && (window.uses=(window.uses||0)+1))) ?`);
    if (streetSettle && desktopSettle && id.endsWith("/main.js")) {
      // Keep the rejected desktop experiment reproducible.
      const gate = "const streetCache = !renderer.sceneSamples &&";
      if (!src.includes(gate)) throw Error("Missing street cache condition");
      src = src.replace(gate, "const streetCache =");
    }
    if (desktopSettle && id.endsWith("/optics.js"))
      return src.replace("const still = settling &&", 'const still = window.cut==="cache" && settling &&')
        .replace("false, still ? settleAge : undefined);", `$&
          if(still && window.compare){
            window.compare(renderer.getContext(),false);
            pipeline(renderer,scene,camera,0,effects,width,height);
            window.compare(renderer.getContext(),true);
          }`);
    if (paddingPair && id.endsWith("/aerial-cache.js"))
      src = src.replace("daylight.value ? 0 : pad", "window.cut==='full' ? pad : 0");
    if (settlePair && id.endsWith("/aerial-cache.js"))
      return src.replace("uniforms.fresh.value = !reuse;", "window.age = same && now-cache.stamp < maxAge ? 1 : 0; window.border = border; $&");
    if (settlePair && id.endsWith("/optics.js"))
      return src.replace("else if (still) renderAerial(renderer, scene, camera, settling, null, false, settleAge);",
        `else if (still && (${paddingPair} || window.cut==="cache")) {
          renderAerial(renderer, scene, camera, settling, null, false, settleAge);
          if(window.compare){
            window.compare(renderer.getContext(),false);
            renderer.render(scene,camera);
            window.compare(renderer.getContext(),true);
          }
        }`);
    if (cadence && id.endsWith("/aerial-cache.js"))
      src = src.replace("cache.remaining > 0", "cache.remaining > (window.cut==='full'?1:0)");
    if (panPair && id.endsWith("/aerial-cache.js"))
      return src.replace("uniforms.fresh.value = !reuse;", "window.reused = reuse; window.age = reuse ? 3 - cache.remaining : 0; $&");
    if (desktopPan && id.endsWith("/optics.js"))
      return src.replace("const moving = pan", "window.reused=false; const moving = window.cut==='cache' && pan")
        .replace("if (moving) return pipeline(renderer, scene, camera, pan, effects, width, height, false, 37, true);",
          `if (moving) {
             pipeline(renderer, scene, camera, pan, effects, width, height, false, 37, true);
             if(window.compare){
               window.compare(renderer.getContext(),false);
               window.reference ??= createPipeline(renderer.sceneSamples || 4);
               window.reference(renderer, scene, camera, 0, effects, width, height);
               window.compare(renderer.getContext(),true);
             }
             return;
           }`);
    if (panPair && id.endsWith("/optics.js"))
      return src.replace("if (pan && !nativePan", cadence
        ? "window.reused=false; if (pan && !nativePan"
        : "window.reused=false; if (window.cut==='cache' && pan && !nativePan")
        .replace("renderAerial(renderer, scene, camera, pan, null, true);",
          `{ $&
            if(window.compare){
              window.compare(renderer.getContext(),false);
              renderer.render(scene,camera);
              window.compare(renderer.getContext(),true);
            }
          }`);
    if (crownPair && id.endsWith("/vegetation.js"))
      return src.replace("if (far) continue;", 'if (far && window.cut!=="singleDraws") continue;')
        .replace("if (!view.intersectsBox(bounds))", 'if (window.cut!=="singleDraws" && !view.intersectsBox(bounds))');
    if (trainPair && id.endsWith("/carriage-view.js"))
      return src.replace("used = 0;", `used = 0; if (window.cut==="singleDraws" && ${coachPair ? "g.attributes.motion" : "g.attributes.offsets"}) return;`)
        .replace("renderer.info.update(total", "window.batchDraws++; window.batchTriangles+=total/3*mesh.count; renderer.info.update(total");
    if (contactPair && id.endsWith("/crowd.js")) {
      const bound = "if(any(lessThan(offset,lo))||any(greaterThan(offset,hi)))";
      if (!src.includes(bound)) throw Error("Missing contact shadow bounds");
      return src.replace("float capsule(vec2", "uniform int clipContacts; float capsule(vec2")
        .replace(bound, "if(clipContacts!=0 && (any(lessThan(offset,lo))||any(greaterThan(offset,hi))))")
        .replace("gl_FragColor=vec4(0.);", "gl_FragColor=vec4(clipContacts==2 ? 1. : 0.);")
        .replace("batches = [walker, closeWalker, shadows];", `
          shade.uniforms.clipContacts = {value:1};
          shadows.onBeforeRender = () => {
            const clip = window.cut === "singleDraws" ? 0 : window.cut === "probe" ? 2 : 1;
            shade.uniforms.clipContacts.value = clip;
            if (clip === 1 && !daylight.value && window.surfaceCheck) window.uses += shadows.count;
          };
          batches = [walker, closeWalker, shadows];`);
    }
    if (walkerPair && id.endsWith("/crowd.js"))
      return src.replace("batches.push(middleWalker);", `
        const reduced = g.index;
        middleWalker.onBeforeRender = () =>
          g.setIndex(window.cut === "singleDraws" ? closeWalker.geometry.index : reduced);
        batches.push(middleWalker);`);
    if (branchPair && id.endsWith("/vegetation.js"))
      return src.replace("primary === camera", 'primary === camera && window.cut!=="singleDraws"');
    if (grovePair && id.endsWith("/vegetation.js")) {
      if (!src.includes("camera === primary")) throw Error("Missing grove hook");
      // Exercise the real ride switch. Force both paths only on non-ride controls.
      if (localGroves) {
        if (!src.includes("camera.userData.riding")) throw Error("Missing ride hook");
        return src.replace("camera.userData.riding",
          '((camera.userData.riding || !location.search.includes("ride=")) && window.cut!=="singleDraws")');
      }
      return src.replace("camera === primary", 'camera === primary && window.cut!=="singleDraws"');
    }
    if (localGroves && id.endsWith("/grove-view.js"))
      return src.replace("partial.instanceColor = independent(source.instanceColor);", `
        $&
        window.detachedBytes = (window.detachedBytes ?? 0)
          + partial.instanceColor.array.byteLength + partial.instanceMatrix.array.byteLength;
      `);
    if (!finePair && surfacePair && !borderPair && !tilePair && !atlasPair && !grovePair && !walkerPair && !trainPair && !crownPair && /\/(world|concourse)\.js$/.test(id)) {
      const instrumented = src.replace(/(clipSurvey\(mesh, [^;]+), true\);/, '$1, "surface");');
      if (instrumented === src) throw Error("No surface batches in " + id);
      return instrumented;
    }
    if (finePair && id.endsWith("/survey-view.js")) {
      const hook = "multi ? fine : coarse";
      if (!src.includes(hook)) throw Error("Missing survey stride hook");
      src = src.replace(hook, 'multi ? (window.cut==="singleDraws" ? 8 * 6 : fine) : coarse');
    }
    if (id.endsWith("/survey-view.js"))
      return src.replace("multi = batch &&", surfacePair
        ? 'multi = (window.cut !== "singleDraws" || batch !== "surface") && batch &&'
        : 'multi = window.cut !== "singleDraws" && batch &&').replace("if (multi) {", 'if (multi) { if (window.cut === "walls") return;')
        .replace("renderer.info.update(total", "window.batchDraws++; window.batchTriangles+=total/3; renderer.info.update(total");
    if (mirrorPair && id.endsWith("/glazing.js")) {
      const hook = "fleet?.(mirrorView);";
      if (!src.includes(hook)) throw Error("Missing mirror pass");
      return src.replace(hook, `
        ${treeMirror ? "fleet?.(mirrorView); mirror.isGlazingCamera = false;" : ""}
        const pair = window.pairs?.length < 8;
        const w = buffer.width, h = buffer.height;
        let pixels, before, controlChanges;
        if (pair) {
          pixels = new Uint8Array(4*w*h);
          renderer.setRenderTarget(buffer);
          renderer.render(scene, mirror);
          const control = new Uint8Array(pixels.length);
          renderer.readRenderTargetPixels(buffer,0,0,w,h,control);
          renderer.setRenderTarget(buffer);
          renderer.render(scene, mirror);
          before = renderer.info.render.triangles;
          renderer.readRenderTargetPixels(buffer,0,0,w,h,pixels);
          controlChanges = control.reduce((n,x,i)=>n+(x!==pixels[i]),0);
        }
        ${treeMirror ? 'mirror.isGlazingCamera = window.cut !== "wholeFleet";' : 'if (window.cut !== "wholeFleet") fleet?.(mirrorView);'}
      `).replace("    } finally {", `
        if (pair) {
          const after = renderer.info.render.triangles;
          const result = new Uint8Array(pixels.length);
          renderer.readRenderTargetPixels(buffer,0,0,w,h,result);
          let changed=0, bright=0;
          for(let i=0;i<result.length;i++) {
            if(pixels[i]!==result[i]) changed++;
            if(i%4!==3 && result[i]>60) bright++;
          }
          window.pairs.push({control:controlChanges,changed,bright,before,after,w,h});
        }
      } finally {`);
    }
    if (id.endsWith("/vegetation.js") && process.argv.includes("--groves"))
      return src.replace("camera === primary", 'camera === primary && window.cut !== "whole"');
    if ((passes || canvasPair) && id.endsWith("/main.js"))
      src = src.replace("if (next !== quality && !navigating())", "if (false)");
    if (surfacePair && id.endsWith("/main.js")) {
      const hook = "    renderCity(renderer, scene, camera, quality, parked ? now : 0, panning ? now : 0, settling ? now : 0, dist > 850 ? 100 : 46);";
      if (!src.includes(hook)) throw Error("Missing surface comparison hook");
      src=src.replace(hook, `
        if (window.surfaceCheck) {
          ${sunPair ? `
          const [sx,sy]=[[0,0],[1,0],[1,1],[0,1],[0,0],[-1,0],[-1,-1],[0,-1],[0,0]][window.sunStep++];
          const a=x+128*(sx*.6-sy*.8*Math.sqrt(1.81)), b=z+128*(-sx*.8-sy*.6*Math.sqrt(1.81));
          window.cut="full";
          updateSun(renderer,scene,a,b,${sunRange});
          reference.invalidateSun();
          reference.updateSun(renderer,scene,a,b,${sunRange});
          const swap=()=>{
            for(const k in sunUniforms) {
              const u=sunUniforms[k],v=reference.sunUniforms[k];
              [u.value,v.value]=[v.value,u.value];
            }
          };` : ""}
          window.surfaceCheck(renderer, () => {
            ${sunPair ? 'if(window.cut==="singleDraws")swap();' : ""}
            counts.tri=window.batchTriangles=0;
            renderCity(renderer,scene,camera,quality);
            ${sunPair ? 'if(window.cut==="singleDraws")swap();' : ""}
            return counts.tri+window.batchTriangles;
          });
        } else { ${hook} }
      `);
    }
    if (id.endsWith("/main.js") && !settlePair)
      src = src.replace("settling ? now : 0", "0");
    if (id.endsWith("/main.js"))
      return src
        .replace(
          "function frame(now) {",
          `
      const counts = {draws:0,tri:0};
      const submit = renderer.renderBufferDirect;
      renderer.renderBufferDirect = function(...args) {
        const material = args[3], object = args[4], geo = args[2];
        const kind = object.renderOrder === .5 ? "terrain" :
          (material.uniforms?.foliage || material.uniforms?.bough || material.uniforms?.leaves) ? "trees" :
          object.isInstancedMesh ? "instances" :
          material.uniforms?.facades ? "walls" : "rest";
        if (window.cut === kind) return;
        counts.draws++;
        const instances=object.isInstancedMesh ? object.count : geo.isInstancedBufferGeometry ? geo.instanceCount : 1;
        const vertices=Math.min(geo.drawRange.count,(geo.index || geo.attributes.position)?.count);
        counts.tri += vertices / 3 * instances;
        if(window.capture) window.capture.push([Math.round(vertices * instances / 3),kind,instances,vertices,object.name||material.name||material.type,Object.keys(geo.attributes).join(",")]);
        return submit.apply(this,args);
      };
      function frame(now) {
        window.batchDraws = window.batchTriangles = counts.draws = counts.tri = 0;
      `,
        )
        .replace("clockRate.rate(now, moving, dist)", "60")
        .replace("if (now > 2700 && !regional)", "if (false)")
        .replace(
          "renderCity(renderer, scene, camera, quality, parked ? now : 0,",
          'if(window.cut!=="city") renderCity(renderer, scene, camera, window.cut==="post"?0:quality,0,',
        )
        .replace(
          "  draw(activePath, v, inRange);",
          '  if(window.cut!=="overlay") draw(activePath, v, inRange); window.work = [window.sunWork||0,counts.draws+window.batchDraws,Math.round((counts.tri+window.batchTriangles)/1000)];',
        );
    if (id.endsWith("/frame-monitor.js"))
      return src.replace(
        "  function event(e) {",
        "  window.lab = () => ({n, ring, stride}); function event(e) {",
      );
    if (id.endsWith("/optics.js") && passes) {
      // Amplify small passes without interrupting the GPU timer. Read back
      // only once, outside the measured interval, from identical inputs.
      const end = "    renderer.render(compose, camera);";
      if (!src.includes(end)) throw Error("Missing composition pass");
      return src.replace("  const capture = pass(gather),", `
        const single = new T.WebGLRenderTarget(1,1,{depthBuffer:false});
        const multi = new T.WebGLRenderTarget(1,1,{depthBuffer:false,samples:4});
        const capture = pass(gather),`).replace(end, end + `
        if (!window.cut) return;
        single.setSize(w,h);
        multi.setSize(w,h);
        if (window.cut==="compare" && !window.comparison) {
          const a = new Uint8Array(4*w*h), b = new Uint8Array(a.length);
          for (const [target,buf] of [[single,a],[multi,b]]) {
            renderer.setRenderTarget(target);
            renderer.render(compose,camera);
            renderer.readRenderTargetPixels(target,0,0,w,h,buf);
          }
          let changed=0, max=0, bright=0;
          for(let i=0;i<a.length;i++){
            if(a[i]!==b[i]) changed++;
            max=Math.max(max,Math.abs(a[i]-b[i]));
            if(i%4!==3 && a[i]>80) bright++;
          }
          window.comparison={changed,max,bright,w,h};
        }
        for(let i=0;i<8;i++){
          if(window.cut==="single" || window.cut==="multi"){
            renderer.setRenderTarget(window.cut==="single"?single:multi);
            renderer.render(compose,camera);
          } else if(window.cut==="gather"){
            renderer.setRenderTarget(half);
            renderer.render(capture,camera);
          } else if(window.cut==="blur"){
            renderer.setRenderTarget(halo);
            renderer.render(blur1,camera);
            renderer.setRenderTarget(wide);
            renderer.render(blur2,camera);
          }
        }
        renderer.setRenderTarget(null);`);
    }
    if (id.endsWith("/optics.js"))
      return src
        .replace(
          "float contact(){",
          "uniform bool skipContact; float contact(){ if(skipContact)return 0.;",
        )
        .replace("    daylight,", "    daylight,skipContact:{value:false},")
        .replace(
          "    full.setSize",
          '    uniforms.skipContact.value=window.cut==="ao"; full.setSize',
        );
  },
};
let browser, server;
try {
  await build({ logLevel: "error", plugins: [plugin], build: { outDir } });
  server = await preview({
    build: { outDir },
    preview: { host: "127.0.0.1", port: 4196 },
  });
  browser = await chromium.launch({
    channel: "chrome",
    args: ["--ignore-gpu-blocklist"],
  });
  const compact = (settlePair && !desktopSettle) || (panPair && !desktopPan) || process.argv.includes("--compact");
  const order = paddingPair ? ["full","cache","cache","full","cache","full","full","cache"] : settlePair ? ["full","cache","full","cache"] : mirrorPair ? Array.from({length: 10}, (_,i) => i%2 ? "wholeFleet" : "full") : canvasPair ? ["full"] : passes ? ["full","gather","blur","full","multi","single"]
    : process.argv.includes("--groves")
    ? Array.from({ length: 12 }, (_, i) => i % 2 ? "whole" : "full")
    : process.argv.includes("--short")
    ? ["full"]
    : [
        "full",
        "post",
        "ao",
        "terrain",
        "walls",
        "trees",
        "instances",
        "rest",
        "overlay",
        "city",
      ];
  const views = Object.entries(contactPair ? {
    street: "station=night&view=forecourt&light=night",
    market: "harbor=night&view=market&light=night",
  } : coachPair ? {
    bus: "ride=bus&view=seat&light=night",
    tram: "ride=tram&view=seat&light=day",
    exterior: "ride=bus&view=side&light=day",
  } : trainPair || crownPair ? {
    window: "ride=train&view=window&light=night",
    seat: "ride=train&view=seat&light=day",
    side: "ride=train&view=side&light=day",
  } : {
    home: "",
    overview: "flyover=day",
    street: "station=day&view=forecourt",
    ...(streetSettle ? {
      junction: "station=day&view=junction",
      tracks: "station=day&view=westtracks",
    } : {}),
    market: streetAtlas ? "harbor=night&view=market" : "harbor=day&view=market",
    cab: "ride=bus&view=driver&light=day",
    ...(grovePair || tilePair || borderPair ? {
      rail: "ride=train&view=window&light=night",
      night: "ride=tram&view=seat&light=night",
    } : {}),
  });
  const sequence = canvasPair ? [true, false, false, true] : [null];
  for (const [view, query, aa] of views.flatMap(([view, query]) =>
    sequence.map(aa => [view, query, aa]))) {
    if (!mirrorPair && process.env.VIEWS && !process.env.VIEWS.split(",").includes(view))
      continue;
    if (mirrorPair && view !== "street") continue;
    if (streetSettle ? !["street","market","junction","tracks"].includes(view) : (panPair || settlePair) && view !== "home") continue;
    if ((sunPair || groundPair) && view !== "overview") continue;
    if (atlasPair && (streetAtlas ? view !== "street" && view !== "market" : view !== "home" && view !== "overview")) continue;
    const page = await browser.newPage({
      viewport: process.argv.includes("--portrait") ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      deviceScaleFactor: 1.5,
    });
    if (canvasPair) {
      await page.addInitScript(aa => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function(type, opts) {
          if (this.id === "city" && type === "webgl2")
            return get.call(this, type, {...opts, antialias: aa});
          return get.apply(this, arguments);
        };
      }, aa);
    }
    if (compact)
      await page.addInitScript(() =>
        Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 }),
      );
    page.on("pageerror", (e) => console.error(e.message));
    page.on("console", (m) => {
      if (m.text().includes("Shader Error"))
        console.error(m.text().slice(-300));
    });
    await page.addInitScript(() => { globalThis.__HSL_REPLAY__ = true; });
    if (mirrorPair || walkerPair) await page.addInitScript(() => {
      const start = Date.parse("2026-02-02T06:00:00Z");
      Date.now = () => start + Math.floor(performance.now());
    });
    const light = atlasPair ? (view === "overview" || view === "street" ? "day" : "night") : (settlePair && !process.argv.includes("--night")) || (panPair && process.argv.includes("--day")) ? "day" : "night";
    if (panPair || settlePair || atlasPair) await page.addInitScript(mode => localStorage.setItem("hsl3d-light", mode), light);
    await page.goto(server.resolvedUrls.local[0] + "?perf&" + (streetSettle ? query.replace("=day","="+light) : query));
    if (panPair) await page.waitForFunction(() => window.lab && window.lab().n > 1);
    if ((panPair || settlePair || atlasPair) && await page.evaluate(() => document.body.classList.contains("day")) !== (light === "day"))
      throw Error("Unexpected lighting for " + light);
    if (view === "overview") await page.click("#home");
    await page.waitForFunction(() => window.lab && window.lab().n > 300);
    if ((streetSettle || passes || canvasPair || mirrorPair || surfacePair) && view === "street")
      await page.waitForFunction(() => performance.getEntriesByName("hsl-station")[0]?.detail === 8);
    if (canvasPair) {
      const actual = await page.evaluate(() => document.getElementById("city").getContext("webgl2").getContextAttributes().antialias);
      if (actual !== aa) throw Error("Canvas antialias mismatch");
      console.log("canvas antialias", actual);
    }
    if (mirrorPair) {
      await page.evaluate(() => { window.pairs = []; });
      await page.waitForFunction(() => window.pairs.length === 8);
      const pairs = await page.evaluate(() => window.pairs);
      console.table(pairs);
      if (pairs.some(p => p.control || p.changed || !p.bright || p.after > p.before)
          || !pairs.some(p => p.before > p.after))
        throw Error("Expected identical reflections with fewer triangles");
      if (process.argv.includes("--short")) {
        await page.close();
        continue;
      }
    }
    if (passes) {
      await page.evaluate(() => { window.cut = "compare"; });
      await page.waitForFunction(() => window.comparison);
      const comparison = await page.evaluate(() => window.comparison);
      if (!comparison.bright || comparison.changed) throw Error(JSON.stringify(comparison));
      console.log(view, comparison);
    }
    if (process.argv.includes("--draws")) {
      const draws = await page.evaluate(async () => {
        await new Promise(requestAnimationFrame);
        window.capture = [];
        await new Promise(requestAnimationFrame);
        const result = window.capture;
        delete window.capture;
        return result.sort((a,b) => b[0]-a[0]);
      });
      console.log(view, "draws", draws.length, "empty", draws.filter(row => row[0]===0).length);
      for (const row of draws.slice(0,20)) console.log(...row);
    }
    if (surfacePair) {
      const result = await page.evaluate(async ([tilePair,sunPair,contactPair]) => {
        let marked = 0;
        window.sunStep=0;
        let changed = 0, control = 0, bright = 0, frames = 0, saved = 0, large = 0, channels = 0;
        const buffers = [];
        window.uses = 0;
        window.surfaceCheck = (renderer, draw) => {
          const gl = renderer.getContext();
          const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
          const render = (key, i) => {
            window.cut = key;
            const count = draw();
            const out = buffers[i] ??= new Uint8Array(w*h*4);
            gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, out);
            if (gl.getError() !== gl.NO_ERROR) throw Error("Surface readback failed");
            return count;
          };
          // Draw the cached transforms before the reference refresh can
          // overwrite a stale world matrix.
          const cached = tilePair ? render("full", 2) : 0;
          render("singleDraws", 0);
          const before = render("singleDraws", 1);
          const after = tilePair ? cached : render("full", 2);
          // Positive control: illuminate skipped fragments to prove the
          // tested early return is reached on visible pavement.
          if (contactPair) {
            render("probe", 3);
            window.cut = "full";
            for (let i=0; i<buffers[2].length; i+=4)
              if (buffers[2][i] !== buffers[3][i]) marked++;
          }
          saved += before - after;
          channels += buffers[0].length;
          for (let i=0; i<buffers[0].length; i++) {
            if (Math.abs(buffers[1][i]-buffers[2][i])>20) large++;
            if (buffers[0][i] !== buffers[1][i]) control++;
            if (buffers[1][i] !== buffers[2][i]) changed++;
            if (i%4 !== 3 && buffers[0][i] > 60) bright++;
          }
          frames++;
        };
        for (let i=0; i<(sunPair?9:5); i++) await new Promise(requestAnimationFrame);
        window.surfaceCheck = null;
        return {changed, control, bright, frames, saved, large, channels, marked};
      }, [tilePair,sunPair,contactPair]);
      if (tilePair && (!await page.evaluate(() => window.checkedTiles > 0) || result.saved !== 0))
        throw Error("Missing tile refresh or changed geometry");
      if (localGroves) {
        result.detachedBytes = await page.evaluate(() => window.detachedBytes ?? 0);
        if (query.includes("ride=") && (!result.detachedBytes || result.saved <= 0))
          throw Error("Ride did not exercise near-tile filtering");
      }
      console.log(view, "surface", result);
      if (atlasPair) {
        const uses = await page.evaluate(() => window.uses);
        if (compactSun && sunRange === 900) {
          if (uses || result.changed) throw Error("Compact shadows should use full redraws");
        } else if (!uses || (sunPair && uses < 6)) throw Error("Insufficient specialized draws");
        console.log(sunPair ? "Scrolled shadows" : "Distant draws", uses);
      }
      if (contactPair) {
        const instances = await page.evaluate(() => window.uses);
        console.log("Night contact shadows", instances);
        if (!instances || result.saved || !result.marked || result.changed)
          throw Error("Contact shadow comparison failed");
      }
      if (borderPair && result.saved !== 0) throw Error("Guard band changed geometry");
      if (result.control || (atlasPair || borderPair ? result.changed > result.channels * .0001 || result.large : walkerPair ? result.changed > result.channels*.003 || result.large > result.channels*.00025 : result.changed) || !result.bright || result.frames < 4 || result.saved < 0 || (!contactPair && !borderPair && !tilePair && !atlasPair && (view === "street" || view === "window" || view === "bus" || view === "tram") && result.saved === 0))
        throw Error("Surface comparison failed");
      if (borderPair || (compactSun && sunRange === 900) || process.argv.includes("--short")) {
        await page.close();
        continue;
      }
    }
    if (panPair || atlasPair) await page.evaluate(async ([zoom,gentle,sweep]) => {
      window.panStep = (x,y) => {
        const scale = sweep ? 5 : gentle || innerWidth < 500 ? 0.5 : 1;
        document.querySelector("#overlay").dispatchEvent(new WheelEvent("wheel", {
          ctrlKey: zoom, deltaX: zoom ? 0 : x*4*scale,
          deltaY: zoom ? x*.18 : y*1.5*scale,
          clientX: innerWidth*(zoom ? .6 : .5), clientY: innerHeight/2,
          cancelable: true, bubbles: true,
        }));
      };
      window.cut="cache";
      for(let i=0;i<16;i++){
        window.panStep(i<8?1:-1,0);
        await new Promise(requestAnimationFrame);
      }
    }, [zoomPair,process.argv.includes("--gentle"),atlasPair && process.argv.includes("--sweep")]);
    if(settlePair) await page.waitForFunction(() => performance.now() > 6100);
    if((panPair || settlePair) && process.argv.includes("--images")){
      const scores=await page.evaluate(async()=>{
        const records=[];
        window.cut="cache";
        const buffers=[];
        window.compare=(gl,ref)=>{
          const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
          const out=buffers[+ref]??=new Uint8Array(w*h*4);
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,out);
          if(!ref)return;
          let sum=0,bad=0,large=0,edges=0;
          for(let i=0;i<out.length;i+=4){
            let err=0;
            for(let c=0;c<3;c++)err+=Math.abs(out[i+c]-buffers[0][i+c]);
            sum+=err;
            if(err>90)bad++;
            if(err>210)large++;
            if(err>90 && ((i/4)%w<8||(i/4)%w>=w-8))edges++;
          }
          records.push([window.age,sum/(w*h*3),bad/(w*h),large/(w*h),edges/(16*h)]);
        };
        for(let i=0;i<48;i++){
          if(window.panStep) window.panStep(i<24?1:-1,i%16<8?1:-1);
          await new Promise(requestAnimationFrame);
        }
        window.compare=null;
        return records;
      });
      console.log("images",scores.length);
      // Two ordinary landscape steps exceed the daytime limit. The
      // gentle replay must exercise both ages, as must the pinch replay.
      const oneStep = daylightPan && !zoomPair && !process.argv.includes("--gentle") &&
        !process.argv.includes("--portrait");
      const ages = settlePair || (oneStep && !scores.some(r => r[0] === 2)) ? [0,1] : [0,1,2];
      for(const reused of ages){
        const rows=scores.filter(row=>row[0]===reused);
        const metrics = [1,2,3,4].map(k=>rows.reduce((s,r)=>s+r[k],0)/rows.length);
        console.log("reused",reused,rows.length,...metrics);
        if(rows.length<(settlePair ? 4 : 9) || metrics[0]>(settlePair ? 1 : 3) || metrics[2]>.0015 || metrics[3]>.01)
          throw Error("Aerial image comparison failed");
      }
    }
    if (streetSettle && process.argv.includes("--images") && process.argv.includes("--short")) {
      console.log("Matched street frames",view);
      await page.close();
      continue;
    }
    const summary = await page.evaluate(async ({order, paddingPair, settlePair, verify, batchPair, panPair, cadence, atlasPair, sunPair, sunSteps, reverseAtlas}) => {
      const groups = {}; let reused=0;
      const wait = async (n) => {
        while (n-- > 0) await new Promise(requestAnimationFrame);
      };
      if (batchPair || panPair) {
        // Alternate every frame in ABBA order so clock changes affect both paths.
        const samples = [];
        const variant = panPair ? "cache" : "singleDraws";
        for (let i=0; i<(panPair && !cadence ? 400 : 480); i++) {
          if (sunSteps) window.sunIndex=i%8;
          else if (atlasPair) window.panStep(i%60<30?1:-1,i%60<30?1:-1);
          if (panPair) window.panStep(i%100<50?1:-1,i%100<50?1:-1);
          // Consecutive pan frames exercise both reuse intervals. The
          // cadence comparison uses 12-frame runs divisible by 2 and 3.
          const phase = sunSteps ? Math.floor(i/8)%4 : atlasPair ? Math.floor(i / 60) % 4 : panPair ? Math.floor(i / (cadence ? 6 : 5)) % 4 : i % 4;
          const key = window.cut = ((phase === 1 || phase === 2) !== reverseAtlas) ? variant : "full";
          const start = window.lab().n;
          await wait(1);
          if(window.lab().n === start+1) {
            samples.push([key,start,window.work]); if(window.reused)reused++;
          }
        }
        await wait(8);
        const {ring,stride}=window.lab();
        for(const [key,i,work] of samples)
          (groups[key] ??= []).push([...ring.slice(i*stride,(i+1)*stride),...work]);
        if (Object.keys(groups).length!==2 || Object.values(groups).some(rows=>rows.length<(panPair ? 180 : 225)))
          throw Error("Insufficient paired frames");
      } else for (const key of [...order, ...order.slice().reverse()]) {
        window.cut = key;
        await wait(9);
        const start = window.lab().n;
        const ages = [];
        if (paddingPair) {
          for (let i=0; i<34; i++) {
            await wait(1);
            if (window.border !== (key==="full" ? 24 : 0)) throw Error("Wrong cache border");
            ages.push(window.age);
          }
          if (window.lab().n !== start+ages.length) throw Error("Missed padding sample");
        } else await wait(order.length > 1 ? 34 : 90);
        const end = window.lab().n;
        await wait(5);
        const { ring, stride } = window.lab();
        const rows = (groups[key] ??= []);
        for (let i = start; i < end; i++)
          rows.push([
            ...ring.slice(i * stride, (i + 1) * stride),
            ...(paddingPair ? [ages[i-start]] : []), ...window.work,
          ]);
      }
      const result = {};
      for (const [key, rows] of Object.entries(groups)) {
        if (verify && rows.filter(r => r[11] > 0).length < .9 * rows.length)
          throw Error("Insufficient GPU coverage for " + key);
        const q = (i, k = 0.5) => {
          const a = rows
            .map((r) => r[i])
            .filter(Number.isFinite)
            .sort((a, b) => a - b);
          return +a[Math.floor(a.length * k)]?.toFixed(2);
        };
        result[key] = [
          q(11), q(11, 0.95), q(17),
          q(10),
          q(10, 0.95),
          q(rows[0].length - 2),
          q(rows[0].length - 1),
          ...Array.from(
            { length: 7 },
            (_, i) =>
              +(rows.reduce((s, r) => s + r[i + 3], 0) / rows.length).toFixed(
                2,
              ),
          ),
        ];
      }
      if (paddingPair) {
        const {width,height} = document.querySelector("#city");
        for (const [key,rows] of Object.entries(groups)) {
          const extra = key==="full" ? 48 : 0;
          result[key].push((width+extra)*(height+extra));
          for (const age of [0,1]) {
            const subset = rows.filter(r=>r.at(-4)===age && r[11]>0);
            if (subset.length<25) throw Error("Too few padding samples");
            result[key].push(subset.length, +(subset.reduce((s,r)=>s+r[11],0)/subset.length).toFixed(3));
          }
        }
      }
      if(atlasPair || settlePair) {
        for (const [key, rows] of Object.entries(groups)) {
          const gpu = rows.map(r => r[11]).filter(x => x > 0);
          result[key].push(+(gpu.reduce((a,b)=>a+b,0)/gpu.length).toFixed(3));
        }
      }
      if (sunPair) {
        for (const [key,rows] of Object.entries(groups)) {
          const draws = rows.filter(r => r.at(-3)>0 && r[11]>0);
          if (draws.length<10) throw Error("Insufficient shadow updates");
          const mean = col => +(draws.reduce((sum,r) => sum+r.at(col),0)/draws.length).toFixed(3);
          result[key].push(draws.length,mean(-3),mean(11));
        }
      }
      if(panPair){
        if (reused < 75) throw Error("Too few reconstructed frames");
        result.reused=[reused];
        for(const [key,rows] of Object.entries(groups)){
          const gpu=rows.map(r=>r[11]).filter(Number.isFinite);
          result[key].push(+(gpu.reduce((a,b)=>a+b,0)/gpu.length).toFixed(3));
        }
      }
      return result;
    }, {order, paddingPair, settlePair, batchPair, panPair, cadence, atlasPair, sunPair, sunSteps, reverseAtlas, verify: settlePair || panPair || passes || canvasPair || mirrorPair || batchPair});
    console.log(
      view,
      "GPU GPU95 distance CPU CPU95 calls kTri feed camera tiles street fleet draw overlay" + (panPair || atlasPair || settlePair ? " GPUmean" : "") + (paddingPair ? " pixels captures captureMean restores restoreMean" : "") + (sunPair ? " sunFrames sunTriangles sunFrameMean" : ""),
    );
    for (const [name, values] of Object.entries(summary))
      console.log(name, values.join(" "));
    await page.close();
  }
} finally {
  await browser?.close();
  await server?.close();
  await rm(outDir, { recursive: true, force: true });
}
