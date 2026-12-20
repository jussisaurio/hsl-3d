import assert from "node:assert/strict";

// An entire GPU query per frame. Rotating the treatments
// forwards and backwards balances changes in the view along the route.
const scene = process.argv.includes("--scene-cost");
const reverse = process.argv.includes("--reverse-cost");
const depth = process.argv.includes("--survey-depth-cost");
const light = process.argv.includes("--survey-light-cost");
const survey = light || process.argv.includes("--survey-cost");
const trees = process.argv.includes("--tree-cost");
const world = survey || trees || process.argv.includes("--world-cost");
const branch = process.argv.includes("--branch-pair");
const localGroves = process.argv.includes("--near-grove-pair");
const grove = localGroves || branch || process.argv.includes("--grove-pair");
const raster = process.argv.includes("--raster-cost");
const variants = depth ? ["full", "sheet prepass"] : light ? ["full", "no shadow lookup", "no atmosphere", "no generated surfaces"] : survey
  ? ["full", "photo only", "solid", "no municipal"]
  : raster
  ? ["full", "one pixel", "single sample", "copy", "copy without depth resolve"]
  : grove
  ? ["whole", "culled"]
  : trees
    ? ["full", "no fine crowns", "no boughs", "no ground shade"]
    : world
      ? ["full", "no trees", "no terrain/roads", "no survey"]
      : scene
        ? ["full", "cab first", "no cabin glass", "cab only"]
        : ["full", "no contact", "no bloom blur", "copy only"];
export function opticsLab(src, id) {
  if (depth && id.endsWith("/municipal.js")) {
    const hook = "clipSurvey(mesh, boxes, undefined, true);";
    assert(src.includes(hook));
    return src.replace(hook, hook + `
      const depthOnly = window.sheetDepth ??= new T.ShaderMaterial({
        vertexShader, fragmentShader: "void main(){gl_FragColor=vec4(0.);}",
        colorWrite: false, side: T.DoubleSide
      });
      const prepare = mesh.onBeforeRender;
      mesh.onBeforeRender = function(renderer, scene, camera, geometry, material, group) {
        prepare.call(this, renderer, scene, camera, geometry, material, group);
        if (!window.optic || material !== mat || !geometry.drawRange.count) return;
        // The visibility hook selected the first range and retained the
        // others for multi-draw. Reuse that selection for both passes.
        const {start, count} = geometry.drawRange;
        this.modelViewMatrix.multiplyMatrices(camera.matrixWorldInverse, this.matrixWorld);
        renderer.renderBufferDirect(camera, scene, geometry, depthOnly, this, group);
        this.onAfterRender(renderer, scene, camera, geometry, depthOnly, group);
        geometry.setDrawRange(start, count);
        window.sheetPasses = (window.sheetPasses || 0) + 1;
      };`);
  }
  if (survey && id.endsWith("/municipal.js")) {
    // Separate material variants allow the compiler to eliminate unused
    // vertex attributes, varyings and texture fetches in each treatment.
    const hook = "const mesh = new T.Mesh(geo, mat);";
    assert(src.includes(hook));
    // Keep material defines and the aerial compile hook in sync. Otherwise
    // an ablation could silently turn the distant shader back into the
    // general street shader, contaminating the comparison.
    if (light) return src.replace(hook, hook + `
      mesh.userData.costMaterials=[mat,...[
        fragmentShader.replace("exposureAt(world,n,openSky)", "openSky"),
        fragmentShader.replace("airlight(eye,c)","c"),
        fragmentShader.replace("if(placeholder){","if(false){")
      ].map(fs=>{
        if(fs===fragmentShader)throw Error("Missing survey shading hook");
        return new T.ShaderMaterial({uniforms:mat.uniforms,side:mat.side,defines:mat.defines,vertexShader,fragmentShader:fs});
      })];`);
    return src.replace(hook, hook + `
      mesh.userData.costMaterials = [mat, ...[
        "texture2D(photo,st)",
        "vec4(0.5,0.5,0.5,1.)"
      ].map(expr => new T.ShaderMaterial({
        uniforms: mat.uniforms, side: mat.side, vertexShader,
        fragmentShader: "uniform sampler2D photo; varying vec2 st; void main(){gl_FragColor="+expr+";}"
      }))];`);
  }
  if (branch && id.endsWith("/vegetation.js")) {
    assert(src.includes("primary === camera"));
    return src.replace("primary === camera", "primary === camera && !!window.optic");
  }
  if (grove && id.endsWith("/vegetation.js")) {
    assert(src.includes("camera === primary"));
    return src.replace(
      "camera === primary",
      localGroves ? "camera === primary && (!planted.visible || window.optic)" : "camera === primary && window.optic",
    );
  }
  if (world && id.endsWith("/survey-view.js")) {
    assert(src.includes("const groups = groupBounds(boxes);"));
    return src.replace(
      "const groups = groupBounds(boxes);",
      "mesh.userData.surveyCost = true; const groups = groupBounds(boxes);",
    );
  }
  if (scene && id.endsWith("/vehicles.js")) {
    const hook = "mesh.glazing = transparent;";
    assert(src.includes(hook));
    return src.replace(
      hook,
      hook +
        `
      mesh.layers.enable(29);
      transparent.layers.enable(29);
      (window.cabs??=[]).push(mesh);
    `,
    );
  }
  if (id.endsWith("/main.js")) {
    const hook = "    renderCity(renderer, scene, camera, quality,";
    assert(src.includes(hook));
    if (scene)
      src = src.replace(
        /    renderCity\(renderer, scene, camera, quality, .*?\);/,
        `
      const originalMask=camera.layers.mask;
      if(window.optic===3)camera.layers.set(29);
      for(const m of window.cabs??[]){
        m.renderOrder=window.optic===1?-4:0;
        m.glazing.material.visible=window.optic!==2;
      }
$&
      camera.layers.mask=originalMask;
      for(const m of window.cabs??[]){
        m.renderOrder=0;
        m.glazing.material.visible=true;
      }
    `,
      );
    if (world)
      src = src.replace(
        /    renderCity\(renderer, scene, camera, quality, .*?\);/,
        `
      const omitted=window.omitted??=[];
      // LOD.update can restore visibility during traversal. A zero layer
      // mask survives that update and is cleared before the next pass.
      scene.traverse(obj=>{
        if(!obj.isMesh)return;
        if(${survey}){
          const materials=obj.userData.costMaterials;
          if(!materials)return;
          if(${light}){
            const next=materials[window.optic];
            if(next!==materials[0]){
              materials[0].onBeforeRender(renderer,scene,camera,obj.geometry,obj);
              if(next.onBeforeCompile!==materials[0].onBeforeCompile){
                next.onBeforeCompile=materials[0].onBeforeCompile;
                next.needsUpdate=true;
              }
            }
            obj.material=next;
          }else if(window.optic===3){
            omitted.push(obj,obj.layers.mask);
            obj.layers.disableAll();
          }else obj.material=materials[window.optic];
          return;
        }
        const u=obj.material.uniforms;
        const kind=${trees} ? (u?.leaves ? 1 : u?.bough ? 2 : u?.foliage ? 3 : 4) : (u?.bough||u?.leaves||u?.foliage)?1:
          (obj.renderOrder===.5||obj.geometry.attributes.lane)?2:
          obj.userData.surveyCost?3:4;
        if(kind===window.optic){
          omitted.push(obj,obj.layers.mask);
          obj.layers.disableAll();
        }
      });

$&
      for(let j=0;j<omitted.length;j+=2)omitted[j].layers.mask=omitted[j+1];
      omitted.length=0;
      if(${survey})scene.traverse(obj=>{
        if(obj.userData.costMaterials)obj.material=obj.userData.costMaterials[0];
      });
    `,
      );
    const start = world
      ? "      const omitted=window.omitted"
      : scene
        ? "      const originalMask=camera.layers.mask;"
        : hook;
    assert(src.includes(start));
    return src.replace(
      start,
      `
      const log = window.opticsLog ??= [];
      const size = ${variants.length};
      const slot = log.length % (2*size);
      window.optic = slot<size ? slot : 2*size-1-slot;
      ${reverse ? "window.optic=size-1-window.optic;" : ""}
      log.push([now,window.optic]);
` + start,
    );
  }
  if (depth || grove || scene || world || !id.endsWith("/optics.js")) return;
  if (raster) {
    const call = "pipeline(renderer, scene, camera, still ? settling : idle, effects, width, height, false, still ? settleAge : undefined);";
    assert(src.includes(call) && src.includes("else renderer.render(scene, view);"));
    return src.replace(call, `
      const draw = window.optic === 2 ? (window.singleSample ??= createPipeline(0)) : pipeline;
      draw(renderer,scene,camera,0,window.optic < 3,width,height);`)
      .replace("else renderer.render(scene, view);", `else {
        full.resolveDepthBuffer = window.optic !== 4;
        if (window.optic === 1) {
          renderer.setScissorTest(true);
          renderer.setScissor(0,0,1,1);
        }
        renderer.render(scene,view);
        if (window.optic === 1) {
          renderer.setScissorTest(false);
          renderer.setScissor(0,0,w,h);
        }
      }`);
  }
  for (const hook of [
    "c*energy,contact()",
    "texture2D(wide,st).rgb",
    "if (!effects) {",
    "  const capture = pass(gather),",
    "renderer.render(capture, camera);",
  ])
    assert(src.includes(hook), "Missing optics hook " + hook);
  return src
    .replace(
      "  const capture = pass(gather),",
      `
    const noContact = pass(gather.replace("c*energy,contact()", "c*energy,0."));
    const noBlur = pass(finish.replace("texture2D(wide,st).rgb","vec3(0.)"));
    const capture = pass(gather),`,
    )
    .replace("if (!effects) {", "if (!effects || window.optic===3) {")
    .replace(
      "renderer.render(capture, camera);",
      `
      renderer.render(window.optic===1 ? noContact : capture,camera);
      if(window.optic===2){
        renderer.setRenderTarget(null);
        renderer.render(noBlur,camera);
        return;
      }`,
    );
}
export async function reportOptics(page, active, name) {
  if (depth) assert(await page.evaluate(() => window.sheetPasses > 0), "No depth draws");
  const log = new Map(
    await page.evaluate(() =>
      window.opticsLog.map(([t, k]) => [t.toFixed(3), k]),
    ),
  );
  assert.equal(
    new Set(active.map((row) => row.width)).size,
    1,
    "Resolution changed during ride",
  );
  for (const [k, label] of variants.entries()) {
    const values = active
      .filter((r) => log.get(r.timestamp.toFixed(3)) === k && r.gpu > 0)
      .map((r) => r.gpu)
      .sort((a, b) => a - b);
    assert(
      values.length >= Math.floor(144 / variants.length),
      "Missing GPU samples for " + label,
    );
    const q = (p) => values[Math.floor(values.length * p)];
    console.log("Ride cost", name, label, {
      samples: values.length,
      median: q(0.5),
      p95: q(0.95),
      mean: +(values.reduce((a, b) => a + b) / values.length).toFixed(3),
    });
  }
}
