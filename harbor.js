import { workerJob } from "./infrastructure/worker-job.js";
import { assetFetch as fetch } from "./asset-url.js";
import * as T from "three";
import { heightAt, loadCentre, centreSnapshot } from "./terrain.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";
import { cover, layer, tones } from "./domain/paving-layers.js";
import { pavingUniforms } from "./paving.js";
import { lampGLSL, lampUniforms } from "./street-irradiance.js";
import { shownFrom, widths } from "./broad-first.js";
import { sceneSize } from "./optics.js";
import { joinParts, nextLevel, record } from "./shore-batch.js";
import { layFloor, packFloor } from "./floor-grid.js";
import { cardOnly } from "./presentation/card-only.js";
import { surveyBounds, surveyClusterIndices as each } from "./survey-bounds.js";
import { openClusters } from "./survey-view.js";

const surface = new T.ShaderMaterial({
  uniforms: { daylight, waveTime, ...pavingUniforms, ...sunUniforms, ...lampUniforms },
  side: T.DoubleSide,
  vertexShader: `
    attribute float finish;
    flat varying float code;
    varying vec3 p;
    varying vec2 grain;
    varying float wet;
    void main(){
      p=(modelMatrix*vec4(position,1.)).xyz;
      grain=uv;
      code=finish;
      // Rock keeps its height over the sea beside it in the same byte.
      wet=(finish-200.)*.06-.3;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
  fragmentShader: `
    uniform bool daylight;
    ${atmosphereGLSL}
    ${sunlightGLSL}
    ${lampGLSL}
    flat varying float code;
    varying vec3 p;
    varying vec2 grain;
    varying float wet;
    uniform float waveTime;
    uniform highp sampler2DArray surfaceMap;
    float dice(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    float cloud(vec2 p){
      vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
      return mix(mix(dice(i),dice(i+vec2(1.,0.)),f.x),mix(dice(i+vec2(0.,1.)),dice(i+1.),f.x),f.y);
    }
    float joint(float u,float w){
      float a=max(.001,fwidth(u));
      return (1.-smoothstep(w-.5*a,w+.5*a,abs(fract(u+.5)-.5)))*(1.-smoothstep(.15,.83,a));
    }
    void main(){
      // Codes from 200 stand on shores that no street lamp reaches.
      bool wild=code>199.5, rock=wild&&code<239.5;
      float kind=code>248.5?code-249.:code;
      vec3 n=rock?vec3(grain.x,sqrt(max(.04,1.-dot(grain,grain))),grain.y):normalize(cross(dFdx(p),dFdy(p)));
      float aa=length(fwidth(p.xz))+.001;
      vec2 q=vec2(0.);
      float broad=0.,fine=0.,crack=0.,close=0.;
      if(rock){
        // Ice ground these shores smooth: long swells, few cracks, lichen.
        q=mat2(.86,.51,-.51,.86)*p.xz;
        broad=cloud(q*vec2(.16,.31));
        float mid=aa<.9?cloud(q*vec2(.9,1.7)+p.y):.5;
        close=1.-smoothstep(.03,.13,aa);
        fine=.5+close*(cloud(q*6.+p.y*5.)*.6+cloud(q.yx*17.)*.4-.5);
        // Two sets of joints, a few metres apart and never quite straight.
        float bend=.30*broad+.02*mid;
        crack=max(joint(q.x*.13+bend,.002+.006*mid*mid),.7*joint(q.y*.21-bend,.006*mid*mid))*(1.-smoothstep(.10,.45,aa));
        n=normalize(n+vec3(mid-.5,0.,broad-.5)*.42+(fine-.5)*vec3(.6,0.,-.45));
        broad=broad*.6+mid*.4;
      }
      float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
      vec3 light=daylight?vec3(.62,.69,.79)+vec3(.62,.52,.41)*sun:
        vec3(.165,.21,.285)*(.8+.35*n.y);
      // The lamps that light the ground beside a quay light its stone.
      // Ballast takes the light as the ground beside it does.
      if(daylight&&kind>197.5&&kind<198.5){
        float open=sunHit>0.?sunHit/max(.02,dot(n,sunVector)):0.;
        light=mix(vec3(.64,.73,.855),vec3(1.),open);
        groundSun(open);
      }
      if(!daylight&&!wild)light+=1.3*localLamp(p,n.y<0.?-n:n,normalize(cameraPosition-p),.1);
      vec3 c=vec3(.23,.245,.253);
      float grit=(fract(sin(dot(floor(p.xz*70.+p.y*43.),vec2(12.9898,78.233)))*43758.5453)-.5)*(1.-smoothstep(.007,.022,aa));
      float wear=sin(p.x*.61+p.z*.37)*sin(p.x*.23-p.z*.71+1.3);
      if(kind<.5){
        // Coursed granite, each block with its own grey or red.
        float row=grain.y*2.35;
        float shift=.5*mod(floor(row),2.);
        float u=grain.x*.76+shift;
        float gap=max(joint(row,.028),joint(u,.014));
        float block=fract(sin(dot(vec2(floor(u+.5),floor(row+.5)),vec2(41.7,17.3)))*953.7);
        c=mix(vec3(.41,.405,.40),vec3(.435,.395,.372),step(.62,block))*(.82+.34*fract(block*7.3));
        c*=1.-.45*gap+.24*grit+.07*wear;
      }else if(kind<1.5){
        float u=grain.x*.42;
        float slab=fract(sin(floor(u+.5)*91.7)*437.5);
        c=vec3(.565,.548,.515)*(.90+.18*slab)*(1.-.45*joint(u,.008))*(1.+.20*grit+.09*wear);
      }else if(rock){
        c=mix(vec3(.475,.468,.452),vec3(.585,.525,.480),smoothstep(.36,.70,broad));
        // Grey lichen on the dry crowns, pale scoured stone above the wash.
        float crust=smoothstep(.50,.85,fine*.5+(1.-broad)*.6)*smoothstep(.5,1.3,wet);
        c=mix(c,vec3(.37,.38,.345),.55*crust);
        // Speckled with feldspar and mica, and streaked along the grain.
        c*=(.93+.32*(fine-.5)+.34*grit)*(1.-.34*crack);
        c=mix(c,vec3(.24,.25,.20),.26*close*smoothstep(.50,.95,cloud(q*2.3+7.))*smoothstep(.45,.9,wet));
      }else if(kind>239.5){
        c=kind<240.5?vec3(.68,.09,.06):kind<241.5?vec3(.05,.36,.18):kind<242.5?vec3(.86,.64,.07):kind<243.5?vec3(.07,.075,.08):
          kind<245.5?vec3(.47,.50,.49):kind<246.5?vec3(.7,.1,.07):kind<247.5?vec3(.36,.25,.19):vec3(.74,.73,.68);
        c*=1.+.10*wear+.10*grit;
      }else if(kind>197.5){
        // The bare asphalt of a bridge beside its lanes, or the ballast beside its rails.
        if(kind<198.5){
          // The same crushed stone as on the ground at both ends.
          vec2 u=p.xz/3.4,ux=dFdx(u),uy=dFdy(u);
          float near=1.-smoothstep(.10,.16,3.4*max(min(length(ux),length(uy)),max(length(ux),length(uy))*.125));
          vec3 stone=vec3(0.);
          if(near>0.){
            // Packed as material() in paving.js reads it.
            vec3 texel=textureGrad(surfaceMap,vec3(u,${layer.gravel}.),ux,uy).rgb;
            float luma=dot(texel,vec3(.299,.587,.114));
            stone=near*vec3(luma-.502,(texel.rb-luma)*2.7);
          }
          float stain=cloud(p.xz*.11)*.6+cloud(p.zx*.47)*.4-.5;
          c=vec3(${tones[cover.ballast]})*(1.+1.45*stone.x+(daylight?1.1*dot(stone.yz,sunVector.xz):0.)+.22*stain);
        }else c=vec3(.206,.214,.222)*(1.+.3*grit+.08*wear);
      }else if(kind<2.5||kind>10.){
        if(!daylight&&kind>10.){
          float spacing=(kind-10.)*.1;
          vec2 off=vec2(mod(grain.x,spacing)-spacing*.5,grain.y-4.8);
          light=vec3(.21,.261,.37)+vec3(.91,.67,.435)*exp(-dot(off,off)*.053);
        }
        // Salt and sun turn the planks grey, but never all of them alike.
        float board=fract(sin(floor(grain.x*5.7+.5)*57.31)*913.7);
        float seen=1.-smoothstep(.06,.30,fwidth(grain.x));
        c=mix(vec3(.445,.43,.405),vec3(.47,.43,.375),.5+(board-.5)*seen)*(1.+(.36*board-.18)*seen);
        c*=1.-.55*joint(grain.x*5.7,.05);
        c*=1.+.10*wear+seen*(.10*sin(grain.y*23.+board*40.)*sin(grain.y*3.1+board*9.)+.12*grit);
      }else if(kind<3.5){
        // A fascia beam in the light; beneath it only the piles catch any.
        float beam=smoothstep(.0,.03,p.y-.34);
        float pile=1.-smoothstep(.10,.13,abs(fract(grain.x/2.9)-.5)*2.9);
        c=mix(mix(vec3(.10,.105,.10),vec3(.30,.28,.25),pile),vec3(.43,.40,.355)*(1.+.2*grit)*(1.-.4*joint(grain.x*.31,.006)),beam);
      }
      else if(kind<4.5)c=vec3(.135,.14,.145)*(1.+.3*grit);
      else if(kind<5.5)c=vec3(.80,.55,.13)*(1.+.12*grit);
      else if(kind<6.5)c=vec3(1.,.232,.057);
      else if(kind>8.5&&kind<9.5)c=vec3(.62,.55,.42);
      else c=vec3(.93,.93,.84);
      // Below the splash line the stone is dark, then green with weed. The
      // swell climbs it and falls back, in step with the sea beside it.
      float tide=(rock?wet+.12+.35*(broad-.5):p.y)+.10*wear+.12*grit-.09*sin(waveTime*.75+p.x*.31-p.z*.23+2.*sin(p.x*.07+p.z*.11));
      vec3 soaked=mix(vec3(.36,.50,.38),vec3(.52,.53,.52),smoothstep(.02,.30,tide));
      c*=light*mix(rock?mix(soaked,vec3(.62,.63,.60),.45):soaked,vec3(1.),smoothstep(.26,.58,tide));
      if(!daylight){
        if(kind>7.5&&kind<8.5)c=vec3(1.,.823,.53);
        // Lanterns on the sea marks blink, each in its own time.
        if(kind>243.5&&kind<244.5)c=vec3(1.,.96,.82)*step(.72,fract(waveTime*.31+dice(floor(p.xz*.1))));
        if(kind>245.5&&kind<246.5)c=vec3(1.,.13,.08);
      }
      #ifdef SNOW
      // Spray keeps the foot of the rocks bare, higher in some places.
      float lie=rock?smoothstep(.12,.42,tide-.35*(broad-.5)):step(.4,tide);
      if(lie>0.)c=mix(c,snowCap(c,cameraPosition-p),lie);
      #endif
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`,
});

const view = new T.Matrix4(), frustum = new T.Frustum(), ball = new T.Sphere();
// Many parts in one mesh. Each still changes to its lighter copy and ends at
// its own distance, a little later on the way out than on the way back.
export function mountHarbor(scene, { xyz, uv, finish, index, ranges, bounds: [x, y, z, radius] }) {
  const g = new T.BufferGeometry(), light = uv instanceof Int8Array, bytes = index.BYTES_PER_ELEMENT;
  g.setAttribute("position", new T.BufferAttribute(xyz, 3));
  g.setAttribute("uv", new T.BufferAttribute(uv, 2, light));
  g.setAttribute("finish", new T.BufferAttribute(finish, 1));
  g.setIndex(new T.BufferAttribute(index, 1));
  g.boundingSphere = new T.Sphere(new T.Vector3(x, y, z), radius);
  cardOnly(g);
  const mesh = new T.Mesh(g, surface);
  const parts = ranges.length / record;
  mesh.name = "waterfront";
  // Low rock along the water throws no shadow worth its triangles.
  if (!light) mesh.layers.enable(1);
  const level = new Uint8Array(parts), boxes = surveyBounds(xyz, 3, index);
  const most = parts + (boxes.length / 6 >> 2), starts = new Int32Array(most), counts = new Int32Array(most);
  mesh.clusters = { boxes, refits: 0 };
  let runs = 0;
  // Nothing goes to the card before one of its parts can be seen.
  mesh.visible = false;
  const choose = (camera) => {
    const e = camera.matrixWorld.elements;
    let seen = false;
    for (let i = 0, k = 0; i < parts; i++, k += record) {
      // Math.hypot makes garbage at each call, here half a megabyte a second.
      const a = e[12] - ranges[k], b = e[13] - ranges[k + 1], c = e[14] - ranges[k + 2];
      const away = Math.sqrt(a * a + b * b + c * c) / (camera.zoom || 1);
      level[i] = nextLevel(away, ranges[k + 4], ranges[k + 5], level[i]);
      seen ||= level[i] !== 2;
    }
    mesh.visible = seen;
  };
  mesh.onBeforeRender = (renderer, _, camera) => {
    frustum.setFromProjectionMatrix(view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse), camera.coordinateSystem, camera.reversedDepth);
    // The sun and the mirror take what the eye of the viewer has chosen.
    runs = 0;
    // The sun also takes what is too thin to be seen: its map stays when the eye comes nearer.
    const focal = camera.isOrthographicCamera ? Infinity : .5 * sceneSize(renderer).height * camera.projectionMatrix.elements[5], e = camera.matrixWorld.elements;
    const needed = openClusters(mesh, camera);
    for (let i = 0, k = 0; i < parts; i++, k += record) {
      ball.center.set(ranges[k], ranges[k + 1], ranges[k + 2]);
      ball.radius = ranges[k + 3];
      if (level[i] === 2 || !frustum.intersectsSphere(ball)) continue;
      const from = ranges[k + 6 + 2 * level[i]];
      // A part is up to a kilometre long but flat, so count the height of the eye in full.
      const away = Math.hypot(Math.max(0, Math.hypot(e[12] - ranges[k], e[14] - ranges[k + 2]) - ball.radius), e[13] - ranges[k + 1]);
      const count = shownFrom(ranges, away, focal, k + 10 + level[i] * (widths.length + 1));
      if (!count) continue;
      // A part lies along a whole shore. Of its clusters only those in the view, with gaps
      // of up to three, as in clipSurvey. What lies between two parts is another level.
      for (let at = from, last = from + count; at < last;) {
        const c = Math.floor(at / each), end = Math.min(last, (c + 1) * each);
        if (needed(c)) {
          const gap = runs ? at - starts[runs - 1] - counts[runs - 1] : -1;
          if (gap === 0 || gap > 0 && gap <= 3 * each && starts[runs - 1] >= from) counts[runs - 1] = end - starts[runs - 1];
          else { starts[runs] = at; counts[runs++] = end - at; }
        }
        at = end;
      }
    }
    g.setDrawRange(runs ? starts[0] : 0, runs ? counts[0] : 0);
  };
  mesh.onAfterRender = (renderer) => {
    g.setDrawRange(0, Infinity);
    if (runs < 2 || renderer.missed) return;
    const gl = renderer.getContext();
    let total = 0;
    for (let i = 1; i < runs; i++) { starts[i] *= bytes; total += counts[i]; }
    renderer.extensions.get("WEBGL_multi_draw").multiDrawElementsWEBGL(gl.TRIANGLES, counts, 1, gl.UNSIGNED_SHORT, starts, 1, runs - 1);
    renderer.info.update(total, gl.TRIANGLES, 1);
  };
  // It never moves. Work out where it stands once.
  mesh.updateMatrixWorld(true);
  mesh.updateMatrixWorld = () => {};
  // Three asks a level of detail for its choice before it looks at what is in it,
  // for the cameras that see the first layer: the viewer's, not the sun's.
  const lod = new T.LOD();
  lod.update = choose;
  lod.updateMatrixWorld = () => {};
  lod.add(mesh);
  scene.add(lod);
}

async function prepare(bytes) {
  const heights = centreSnapshot();
  // Retain the small source file for recovery if worker startup fails.
  return workerJob(
    () => new Worker(new URL("./harbor.worker.js", import.meta.url), { type: "module" }),
    { bytes, heights },
    [heights.buffer],
  );
}

// The bridges share the worker and the material.
export async function waterside(scene) {
  await furnish(scene, "/decks.json", async () => (await import("./deck-meshes.js")).deckMeshes);
  await harbor(scene);
}

export async function harbor(scene) {
  const piers = await furnish(scene, "/harbor.json", async () => (await import("./harbor-meshes.js")).harborMeshes);
  await furnish(scene, "/shore.json", async () => (await import("./shore-meshes.js")).shoreMeshes);
  if (piers) (await import("./moorings.js")).mountBoats(scene, piers(), heightAt);
}

async function furnish(scene, path, builder) {
  try {
    const response = await fetch(path);
    if (!response.ok) throw Error(response.status);
    const [bytes] = await Promise.all([response.arrayBuffer(), loadCentre()]);
    // The worker reads its own copy, so the page seldom has to.
    const data = () => JSON.parse(new TextDecoder().decode(bytes));
    let parts, floor;
    try {
      ({ parts, floor } = await prepare(bytes));
    } catch {
      const slow = [];
      let start = performance.now();
      for (const part of (await builder())(data(), heightAt)) {
        slow.push(part);
        if (performance.now() - start < 3) continue;
        await new Promise(requestAnimationFrame);
        start = performance.now();
      }
      parts = joinParts(slow);
      floor = packFloor(slow, heightAt);
      parts.slow = true;
    }
    for (const part of parts) {
      mountHarbor(scene, part);
      await new Promise(requestAnimationFrame);
    }
    layFloor(path, floor);
    invalidateSun();
    performance.mark("hsl-harbor", { detail: parts.slow ? "fallback" : "worker" });
    return data;
  } catch (error) {
    console.warn("Harbour unavailable", error);
  }
}
