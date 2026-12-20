import { stopRadius } from "./domain/street.js";
import { paintDepartures } from "./stop-led.js";
import { paintLabel, restoreLabel } from "./stop-label.js";
import { uploadInstances } from "./fleet-buffers.js";
import files from "./asset-index.js";
import { stopGrid } from "./stop-grid.js";
import { assetFetch as fetch } from "./asset-url.js";
import { withinDetail } from "./visibility.js";
import {primeHiddenMesh} from "./prime-mesh.js";
import { navigating, zooming } from "./uploads.js";
import { compactDevice } from "./device.js";
import {streetPhoto} from "./street-photo.js";
import { boardUniforms, updateGuides } from "./boards.js";
import { placeShelters } from "./shelter-life.js";
import { glazingUniforms, glazingGLSL, setGlass, facade } from "./glazing.js";
import { installIslands, updateIslands, stopLift } from "./islands.js";
import { heightAt, loadCentre } from "./terrain.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { invalidateSun, sunUniforms, sunlightGLSL } from "./sunlight.js";

const maximum = 64;
const print = { value: null },
  printed = { value: false };
let requestedMap = false, mapNearby = false, warmRenderer;
export function hasMap(x, z) {
  return Math.abs(x) < 1170 && Math.abs(z) < 1550;
}
let nearby = [];
export let nearbyStops = [];
// The onboard list can read ahead without moving the street renderer's window.
export const stopCount = () => grid ? loaded : index.length;
export const stopsAt = (x,z) => grid ? grid.nearby(x,z,100,true) : index;
const labels = new Array(maximum);
let grid, loaded = 0, index = [],
  previousX = Infinity,
  previousZ = Infinity,
  group,
  atlas, words,
  ctx;
let metal, poles, glazing, signs, contacts;
const palette = new Map();


// All nearby stops share five draw calls. Surface 1 is an illuminated strip,
// 2 a printed sign, 3 a departure board and 4 a glass panel.
function batch(geometry, count, transparent = false) {
  const kind = new T.InstancedBufferAttribute(new Float32Array(count * 2), 2);
  geometry.setAttribute("kind", kind);
  const mat = new T.ShaderMaterial({
    uniforms: {
      daylight,
      ...glazingUniforms,
      ...boardUniforms,
      ...sunUniforms,
      labels: { value: atlas },
      board: print,
      printed,
    },
    transparent,
    depthWrite: !transparent,
    side: T.DoubleSide,
    forceSinglePass: true,
    vertexShader: `
    attribute vec2 kind;
    varying vec3 world,n,tint;
    varying vec2 st;
    flat varying vec2 surface;
    void main(){
      vec4 p=instanceMatrix*vec4(position,1.);
      world=p.xyz;
      n=normalize(mat3(instanceMatrix)*normal);
      st=uv;
      tint=instanceColor;
      surface=kind;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,
    fragmentShader: `
    uniform bool daylight;
    uniform sampler2D board,guideSheet;
    uniform highp sampler2DArray labels;
    uniform vec4 guideSlots;
    uniform bool printed;
    varying vec3 world,n,tint;
    varying vec2 st;
    flat varying vec2 surface;
    ${atmosphereGLSL}
    ${sunlightGLSL}
    ${glazingGLSL}
    void main(){
      vec3 eye=cameraPosition-world;
      vec3 view=normalize(eye);
      vec3 N=gl_FrontFacing?n:-n;
      float sun=max(0.,dot(N,sunVector));
      if(daylight && sun>0.)sun*=exposureAt(world,N,1.);
      vec3 halfVector=normalize(view+sunVector);
      float glint=pow(max(0.,dot(N,halfVector)),29.);
      vec3 light=daylight ? vec3(.638,.705,.79)+vec3(.69,.57,.45)*sun : vec3(.38,.47,.61)+max(0.,-N.y)*vec3(.28,.164,.085);
      vec3 base=tint*light+.16*glint;
      float alpha=1.;
      if(surface.x==1.)base=tint*(daylight?.93:1.55);
      if(surface.x==2.||surface.x==3.){
        vec2 uv=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);
        vec2 custom=surface.x==2.?vec2(.02,.53)+uv*vec2(.96,.45):vec2(.02,.06)+uv*vec2(.96,.39);
        base=texture(labels,vec3(custom.x,1.-custom.y,surface.y)).rgb;
        if(surface.x==3.)base=vec3(.065,.067,.067)+base*vec3(1.43,.816,.09);
        else if(!daylight)base*=.84;
      }
      if(surface.x==7.||surface.x==8.){
        vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
        bool strip=surface.x==8.;
        vec2 custom=vec2(.02,.53)+vec2(uv.x,strip?uv.y:clamp(uv.y*3.-2.,0.,1.))*vec2(.96,.45);
        base=texture(labels,vec3(custom.x,1.-custom.y,surface.y)).rgb;
        if(!strip&&uv.y<.666){
          float row=abs(fract(uv.y*22.)-.5);
          base=mix(vec3(.864,.903,.924),vec3(.397,.483,.598),step(.39,row)*step(.09,uv.x)*step(uv.x,.9));
        }
        for(int i=0;i<4;i++)if(surface.y==guideSlots[i]){
          vec2 offset=vec2(mod(float(i),2.),1.-floor(float(i)*.5));
          vec2 texel=strip?vec2(363.+80.*(1.-uv.y),3.+506.*uv.x):vec2(2.+338.*uv.x,3.+506.*uv.y);
          base=texture2D(guideSheet,(offset+texel/512.)*.5).rgb;
        }
        base*=strip?(daylight?.91:.78):(daylight?.94:.84);
        base*=.98+.02*cos(uv.x*3.86);
        base+=.043*glint;
      }
      if(surface.x==4.){
        vec3 r=reflect(-view,N);
        float edge=pow(1.-abs(dot(N,view)),3.);
        // Frosted safety ribbon and repeated cutouts at seated eye level.
        vec2 motif=vec2((st.x-.5)*(surface.y<0.?15.:51.),(st.y-.32)*61.);
        float stripe=1.-smoothstep(.86,.95+fwidth(motif.y),abs(motif.y));
        float wing=abs(abs(fract(motif.x)-.5)-.238);
        float mark=abs(motif.y-.39+3.1*wing);
        float cut=1.-smoothstep(.161,.191+.5*fwidth(mark),mark);
        stripe*=1.-.86*cut*(1.-smoothstep(.11,.46,fwidth(motif.x)));
        vec2 border=min(st,1.-st);
        float grime=exp(-19.*border.y)+.61*exp(-49.*border.x);
        float streak=sin(233.*st.x+sin(54.*st.x))*.018;
        float dust=grime*(.105+streak);
        base=mix(vec3(.073,.164,.186),horizonColor(r),smoothstep(-.4,.15,r.y))+.26*glint;
        base=streetImage(base,world,N,vec2(0.))*vec3(.871,.974,.989);
        base=mix(base,vec3(.895,.925,.914)*(daylight?.94:.52),stripe);
        base+=dust*vec3(.41,.364,.266);
        alpha=min(.91,.18+.48*edge+.52*stripe+dust);
      }
      if(surface.x==6.){
        // The red dot belongs to this shelter, projected in the same frame
        // as the printed street grid, independent of the viewing angle.
        vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
        vec2 pin=(uv*vec2(1024.,1536.)-vec2(512.,752.))-world.xz*vec2(.4,-.4);
        float d=length(pin);
        float aa=max(1.,fwidth(d));
        vec3 paper=printed?texture2D(board,uv).rgb:vec3(.152,.299,.268);
        if(printed){
          paper=mix(paper,vec3(1.),1.-smoothstep(15.-aa,16.+aa,d));
          paper=mix(paper,vec3(.878,.035,.111),1.-smoothstep(11.-aa,12.+aa,d));
        }
        base=paper*(daylight?vec3(.87,.884,.914)+sun*.08:vec3(.59,.62,.654));
        base*=.88+.12*smoothstep(0.,.04,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
        base+=.09*glint;
      }
      if(surface.x==9.&&N.y>.9){
        vec2 q=(st-.5)*vec2(4.14,-1.36);
        float seam=abs(fract(q.x/1.035+.5)-.5);
        float fine=1.-smoothstep(.007,.009+.6*fwidth(q.x),seam);
        float grit=fract(52.982*fract(dot(floor(q*245.),vec2(.06711,.00584))))-.5;
        float cover=exp(-max(0.,abs(q.x-.46)-1.12)*6.-abs(q.y-.25)*3.);
        vec2 support=abs(vec2(abs(q.x-.449)-.821,q.y-.23));
        float feet=length(max(support-vec2(.042,.16),0.));
        base*=1.-.23*fine-.37*cover-.27*exp(-9.*feet)+grit*.17*(1.-smoothstep(.003,.012,fwidth(q.x)));
        if(!daylight)base+=vec3(.143,.157,.165)*(1.-.8*cover)*(.85+.15*cos(q.x*1.5));
      }
      if(surface.x==5.){
        vec2 q=abs(st*2.-1.);
        alpha=(1.-smoothstep(.52,1.,max(q.x,q.y)))*.5;
        base=vec3(.01,.022,.035);
      }
      gl_FragColor=vec4(airlight(eye,base),alpha);
    }`,
  });
  const mesh = new T.InstancedMesh(geometry, mat, count);
  // Allocate before compileAsync so Three declares instanceColor even
  // while this batch is hidden and has no populated instances.
  mesh.setColorAt(0, new T.Color());
  mesh.count = 0;
  mesh.visible = false;
  if (!transparent) mesh.layers.enable(1);
  mesh.frustumCulled = false;
  group.add(mesh);
  return mesh;
}

export function createStopTexture(canvas) {
  const texture = new T.DataArrayTexture(new Uint8Array(maximum * 128 * 128 * 4), 128, 128, maximum);
  texture.generateMipmaps = true;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.anisotropy = 4;
  // A partial upload after context loss would leave unchanged layers empty.
  canvas?.addEventListener("webglcontextrestored", () => {
    for (let i = 0; i < maximum; i++) texture.addLayerUpdate(i);
    texture.needsUpdate = true;
  });
  return texture;
}

export function installStops(scene) {
  group = new T.Group();
  scene.add(group);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  ctx = canvas.getContext("2d", { alpha: false, willReadFrequently: true });
  atlas = createStopTexture(document.getElementById?.("city"));
  words = new Uint32Array(atlas.image.data.buffer);
  metal = batch(new T.BoxGeometry(), maximum * 90);
  poles = batch(new T.CylinderGeometry(0.5, 0.5, 1, 10), maximum * 8);
  glazing = batch(new T.PlaneGeometry(), maximum * 3, true);
  signs = batch(new T.PlaneGeometry(), maximum * 6);
  contacts = batch(
    new T.PlaneGeometry().rotateX(-Math.PI / 2),
    maximum * 2,
    true,
  );
  Promise.all([fetch("/islands.json").then((res) => res.json()), loadCentre()])
    .then(async ([polygons]) => {
      await installIslands(scene, polygons);
      previousX = Infinity;
    })
    .catch((e) => console.warn("Platform detail unavailable", e));
  if (files) {
    grid = stopGrid(async path => {
      if (!files[path]) return [];
      const response = await fetch(path);
      if (!response.ok) throw Error(response.status);
      return response.json();
    }, count => {
      loaded += count;
      previousX = Infinity;
    });
    return;
  }
  fetch("/stops.json")
    .then((res) => res.json())
    .then((data) => {
      index = data;
      previousX = Infinity;
      // Development serves unpacked stops. Pages embeds the occupied pole IDs.
      return fetch("/stop-ids.json").then(r => r.json()).then(ids => {
        for (const row of data) row.poleId = ids[row[4]];
        previousX = Infinity;
      });
    })
    .catch((e) => console.warn("Stop detail unavailable", e));
}

// Keep the GPU working set at 64 signs. Prepare the next neighbourhood
// from already loaded records without initiating speculative map fetches.
const prepared = new Map();
let busy = false, unavailable = false, warmed = false;
let warmX = Infinity, warmZ = Infinity, warmCount = -1;
function prepareLabels(x, z, dist, warm) {
  const count = grid ? loaded : index.length;
  if (!count || busy || unavailable || dist > 1600 ||
      !globalThis.OffscreenCanvas || !globalThis.Worker ||
      !globalThis.requestIdleCallback) return;
  if (warmCount === count && (x-warmX)**2+(z-warmZ)**2 < 700**2) return;
  // Do not race the mobile opening meshes. primeStops runs on idle.
  const compact = compactDevice();
  warmed ||= warm || dist < 540;
  if ((compact && !warmed) || navigating()) return;
  busy = true;
  requestIdleCallback(() => {
    busy = false;
    if (document.hidden || navigating()) return;
    warmX = x;
    warmZ = z;
    warmCount = count;
    // The central overview is the departure point for random rides.
    // The ride selector prefers vehicles within 2150 m of the origin.
    const central = !compact && x*x+z*z < 900**2;
    const reach = central ? 2700 : 1400;
    const a = central ? 0 : x, b = central ? 0 : z;
    const range = r => (r[0]-a)**2+(r[1]-b)**2;
    const rows = grid ? grid.nearby(a,b,reach) : index;
    const limit = compact ? 128 : 448;
    const next = rows.filter(r => range(r) <= reach**2)
      .sort((l,r) => range(l)-range(r)).slice(0,limit);
    const batch = next.filter(r => !prepared.has(r[4]));
    if (!batch.length) return;
    let worker;
    function done() {
      worker?.terminate();
      busy = false;
    }
    function failed() {
      unavailable = true;
      done();
    }
    try {
      busy = true;
      worker = new Worker(new URL("./stop-label.worker.js", import.meta.url), {type:"module"});
      worker.onmessage = ({data}) => {
        // Refresh recency for retained signs before admitting newcomers.
        for (const row of next) {
          const code = row[4], stored = prepared.get(code);
          if (!stored) continue;
          prepared.delete(code);
          prepared.set(code, stored);
        }
        for (const [code,layer] of data.layers) {
          if (prepared.size >= limit) prepared.delete(prepared.keys().next().value);
          prepared.set(code,{layer,palette:data.palette});
        }
        done();
      };
      worker.onerror = worker.onmessageerror = failed;
      worker.postMessage(batch);
    } catch { failed(); }
  });
}

const liveBoards=new Map();
export const nextDeparture = code => liveBoards.get(code)?.next;
export function setStopBoard(code,lines,next) {
  if(lines)liveBoards.set(code,{lines,next});
  else liveBoards.delete(code);
  const slot=labels.findIndex(row=>row?.[4]===code && (row[3]&8));
  if(slot<0)return;
  label(slot,labels[slot]);
  atlas.needsUpdate=true;
}
function label(i,row) {
  const cached = prepared.get(row[4]);
  const start = i*128*128;
  if (cached) restoreLabel(words,start,cached.layer,cached.palette);
  else atlas.image.data.set(paintLabel(ctx,row), start*4);
  const departures=liveBoards.get(row[4])?.lines;
  if(departures)paintDepartures(words.subarray(start,start+16384),departures);
  atlas.addLayerUpdate(i);
}

function furniture(row, slot) {
  const [x, z, a, flags, , , , sx, sz] = row;
  const c = Math.cos(a),
    s = Math.sin(a);
  let ox = x,
    oz = z,
    ground = heightAt(x, z) + stopLift(x, z);
  const steel = 0x205249,
    trim = 0x668781,
    enamel = 0xe6e5d7,
    dark = 0x18272a;
  function piece(mesh, x, y, z, w, h, d, hex, kind = 0, turn = 0) {
    const n = mesh.count++;
    // Furniture is upright. All the frame pieces share one heading.
    const cos = turn ? Math.cos(turn - a) : c;
    const sin = turn ? Math.sin(turn - a) : -s;
    // InstancedMesh starts with identity matrices. Upright furniture
    // only changes these eight lanes, even when a slot is reassigned.
    const m = mesh.instanceMatrix.array, k = n * 16;
    m[k] = cos * w;
    m[k + 2] = -sin * w;
    m[k + 5] = h;
    m[k + 8] = sin * d;
    m[k + 10] = cos * d;
    m[k + 12] = ox + x * c - z * s;
    m[k + 13] = ground + y;
    m[k + 14] = oz + x * s + z * c;
    let color = palette.get(hex);
    if (!color) {
      color = new T.Color(hex).convertLinearToSRGB();
      palette.set(hex, color);
    }
    mesh.setColorAt(n, color);
    mesh.geometry.attributes.kind.setXY(
      n,
      kind,
      kind === 4 && turn !== 0 ? -1 : slot,
    );
  }
  const box = (x, y, z, w, h, d, colour, kind = 0) =>
    piece(metal, x, y, z, w, h, d, colour, kind);
  const pole = (x, y, z, r, h, colour) =>
    piece(poles, x, y, z, r * 2, h, r * 2, colour);
  const panel = (x, y, z, w, h, kind, rot = Math.PI) =>
    piece(signs, x, y, z, w, h, 1, enamel, kind, rot);
  pole(0, 1.52, 0, 0.052, 3.54, 0x939fa1);
  pole(0, 0.29, 0, 0.076, 0.75, 0x596062);
  pole(0, 3.31, 0, 0.071, 0.084, steel);
  box(0, 2.95, 0, 0.092, 0.535, 0.72, steel);
  box(0, 3.31, 0, 0.091, 0.171, 0.72, flags & 1 ? 0x00985f : 0x007ac9);
  for (const sign of [-1, 1])
    panel(sign * 0.049, 2.95, 0, 0.685, 0.48, 2, (sign * Math.PI) / 2);
  box(0, 1.56, 0, 0.28, 0.515, 0.14, steel);
  box(0, 1.56, -0.075, 0.248, 0.476, 0.017, enamel);
  if (flags & 16) {
    pole(0.25, 0.68, 0.18, 0.174, 0.61, steel);
    pole(0.25, 1, 0.18, 0.187, 0.055, trim);
    pole(0.25, 1.027, 0.18, 0.141, 0.009, dark);
    pole(0.25, 0.498, 0.18, 0.176, 0.039, trim);
  }
  if (!(flags & 2)) return;
  ox = sx;
  oz = sz;
  ground = heightAt(sx, sz) + stopLift(sx, sz);
  // Open toward the roadway. The platform and posts extend into the ground
  // to accommodate mild gradients without levitating the bench.
  box(0, -0.106, 0, 4.14, 0.36, 1.36, 0x89857e, 9);
  box(0, 2.528, 0, 4.18, 0.111, 1.42, steel);
  box(0, 2.461, 0, 4.087, 0.026, 1.367, 0xb5b7aa);
  for (const z of [-0.69, 0.69]) box(0, 2.567, z, 4.21, 0.021, 0.058, trim);
  box(0, 2.619, 0, 3.96, 0.053, 1.21, trim);
  box(0, 2.515, -0.722, 4.19, 0.046, 0.026, trim);
  for (const x of [-1.935, -0.645, 0.645, 1.935]) {
    box(x, 1.276, 0.586, 0.068, 2.404, 0.076, steel);
    box(x, 0.183, 0.586, 0.093, 0.142, 0.093, trim);
    box(x, 2.421, 0, 0.069, 0.083, 1.35, steel);
  }
  for (const sign of [-1, 1]) {
    const x = sign * 1.94;
    box(x, 1.3, -0.596, 0.061, 2.41, 0.063, steel);
    for (const z of [-0.529, 0.519])
      for (const y of [0.309, 0.937, 2.239]) {
        box(x, y, z, 0.041, 0.092, 0.081, 0x939fa1);
        box(x, y, z, 0.052, 0.026, 0.026, 0x445252);
      }
    piece(glazing, x, 1.324, 0, 1.121, 2.14, 1, enamel, 4, Math.PI / 2);
  }
  piece(glazing, 0, 1.324, 0.586, 3.81, 2.14, 1, enamel, 4);
  box(0, 0.248, 0.585, 3.9, 0.05, 0.058, steel);
  for (const x of [-1.87, -0.71, -0.58, 0.58, 0.71, 1.87])
    box(x, 0.937, 0.586, 0.084, 0.093, 0.043, 0xa9aba8);
  box(0, 2.441, -0.28, 3.34, 0.033, 0.104, 0xffebc3, 1);
  box(0, 2.37, -0.742, 1.76, 0.309, 0.065, steel);
  panel(0, 2.368, -0.779, 1.69, 0.27, 8);
  // Printed district diagram on the outer face of the timetable case.
  if (hasMap(sx, sz)) {
    mapNearby = true;
    panel(-1.28, 1.422, 0.573, 0.718, 1.077, 6, 0);
  }
  // Backlit timetable with the platform's own name and route numbers.
  box(-1.28, 1.422, 0.51, 0.787, 1.14, 0.116, steel);
  box(-1.28, 1.42, 0.445, 0.736, 1.073, 0.023, 0xe2e1cd, 1);
  panel(-1.28, 1.42, 0.427, 0.721, 1.06, 7);
  if (flags & 8) {
    box(1.11, 2.129, -0.581, 1.44, 0.392, 0.11, dark);
    panel(1.11, 2.129, -0.644, 1.339, 0.348, 3);
    box(1.11, 2.365, -0.581, 0.094, 0.291, 0.094, steel);
  }
  if (flags & 4) {
    for (const x of [-0.372, 1.27]) {
      box(x, 0.306, 0.23, 0.087, 0.45, 0.315, steel);
      box(x, 0.679, 0.45, 0.069, 0.573, 0.052, steel);
    }
    for (let i = 0; i < 4; i++)
      box(
        0.46,
        0.538,
        0.043 + i * 0.097,
        2.36,
        0.063,
        0.078,
        i % 2 ? 0x227260 : 0x276b5b,
      );
    for (let i = 0; i < 3; i++)
      box(0.46, 0.744 + i * 0.085, 0.42, 2.36, 0.068, 0.054, 0x266555);
    box(0.46, 0.64, 0.233, 0.038, 0.22, 0.33, steel);
  }
  piece(contacts, 0, 0.079, 0, 4.13, 1, 1.33, dark, 5);
}

// Priming hidden shelter geometry should not download the full poster
// on a phone. Start on approach, before stops become visible at 540 m.
function preparePoster(dist) {
  if (!mapNearby || requestedMap || typeof Image === "undefined" ||
      (dist > 900 && compactDevice())) return;
  requestedMap = true;
  streetPhoto("/stop-map.webp", true, (t) => {
    if (!group.visible) warmRenderer?.initTexture(t);
    print.value = t;
    printed.value = true;
  });
}
export function primeStops(renderer, scene, camera, x, z, dist) {
  if (!(loaded || index.length) || !group || group.visible) return false;
  warmRenderer = renderer;
  updateStops(x,z,dist,true);
  if (print.value) renderer.initTexture(print.value);
  renderer.initTexture(atlas);
  primeHiddenMesh(renderer, scene, camera, group);
  return true;
}
export function updateStops(x, z, dist, warm=false) {
  if (!group) return;
  grid?.prepare(x, z);
  prepareLabels(x,z,dist,warm);
  updateIslands(x, z, dist);
  const visible = withinDetail(dist, 540, group.visible, 55);
  if (group.visible !== visible) invalidateSun();
  group.visible = visible;
  if (!requestedMap) preparePoster(dist);
  if (!group.visible && !warm) return;
  // The resident stop set spans 540 m. Keep its GPU label sheet while
  // crossing intermediate scales and repaint once the user settles.
  const shift = Math.hypot(previousX - x, previousZ - z);
  if (!warm && zooming() && shift < 245) return;
  if (shift < 68) {
    updateGuides(nearby, x, z, dist, labels);
    return;
  }
  previousX = x;
  previousZ = z;
  nearbyStops = (grid ? grid.nearby(x,z) : index)
    .filter(([u, v]) => (u - x) ** 2 + (v - z) ** 2 < stopRadius ** 2)
    .sort(
      (a, b) =>
        (a[0] - x) ** 2 + (a[1] - z) ** 2 - (b[0] - x) ** 2 - (b[1] - z) ** 2 || (a.rank ?? 0) - (b.rank ?? 0),
    );
  // The GPU label sheet limits furniture, never boarding or walking routes.
  nearby = nearbyStops.slice(0, maximum);
  // Keep the old cell for every stop still in range. Only paint newcomers.
  const next = new Set(nearby);
  const fresh = nearby.filter(row => !labels.includes(row));
  let changed = false;
  for (let i=0; i<maximum; i++) {
    if (next.has(labels[i])) continue;
    labels[i] = fresh.pop();
    if (labels[i]) {
      label(i, labels[i]);
      changed = true;
    }
  }
  updateGuides(nearby, x, z, dist, labels);
  const mirrors = [];
  for (const [, , angle, flags, , , , sx, sz] of nearby) {
    if (!(flags & 2)) continue;
    const c = Math.cos(angle),
      s = Math.sin(angle),
      ground = heightAt(sx, sz) + stopLift(sx, sz);
    for (const dir of [-1, 1]) {
      mirrors.push(
        facade(
          sx - 0.586 * s,
          sz + 0.586 * c,
          -s * dir,
          c * dir,
          3.81,
          ground + 0.254,
          ground + 2.394,
          0.83,
        ),
      );
      for (const end of [-1, 1])
        mirrors.push(
          facade(
            sx + 1.94 * c * end,
            sz + 1.94 * s * end,
            c * dir,
            s * dir,
            1.121,
            ground + 0.254,
            ground + 2.394,
            0.76,
          ),
        );
    }
  }
  setGlass(group, mirrors);
  placeShelters(nearby, (x, z) => heightAt(x, z) + stopLift(x, z));
  for (const mesh of group.children) mesh.count = 0;
  mapNearby = false;
  for (const row of nearby) furniture(row, labels.indexOf(row));
  preparePoster(dist);
  invalidateSun();
  if (changed) atlas.needsUpdate = true;
  for (const mesh of group.children) {
    mesh.visible = mesh.count > 0;
    if (!mesh.count) continue;
    uploadInstances(mesh.instanceMatrix, mesh.count);
    uploadInstances(mesh.instanceColor, mesh.count);
    uploadInstances(mesh.geometry.attributes.kind, mesh.count);
  }
}
