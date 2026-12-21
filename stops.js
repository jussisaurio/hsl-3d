import { compileStopFurniture } from "./presentation/stop-furniture.js";
import { shelterLayout } from "./domain/shelter.js";
import { finish, floorGLSL } from "./presentation/stop-surfaces.js";
import { departureSigns } from "./application/departure-signs.js";
import { stopReference } from "./domain/stop-reference.js";
import { stopLabelCache } from "./presentation/stop-label-cache.js";
import { workerJob } from "./infrastructure/worker-job.js";
import { streetRegister } from "./street-register.js";
import { nearestStops } from "./domain/street-stop.js";
import { stopRadius, stopRefreshDistance } from "./domain/street.js";
import { paintDepartures } from "./stop-led.js";
import { stopCard } from "./presentation/stop-card.js";
import { paintLabel } from "./stop-label.js";
import { uploadInstances } from "./fleet-buffers.js";
import { assetFetch as fetch } from "./asset-url.js";
import { withinDetail } from "./domain/fleet-detail.js";
import { navigating, zooming } from "./uploads.js";
import { compactDevice } from "./device.js";
import {streetPhoto} from "./street-photo.js";
import { boardUniforms, updateGuides } from "./boards.js";
import { glazingUniforms, glazingGLSL, setGlass, facade } from "./glazing.js";
import { installIslands, updateIslands, stopLift } from "./islands.js";
import { heightAt, loadCentre } from "./terrain.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { invalidateSun, sunUniforms, sunlightGLSL } from "./sunlight.js";

const { glass } = shelterLayout;
const maximum = 64;
const print = { value: null },
  printed = { value: false };
let requestedMap = false, mapNearby = false, warmRenderer;
export function hasMap(x, z) {
  return Math.abs(x) < 1170 && Math.abs(z) < 1550;
}
let nearby = [];
const furnished = new Set();
export function benchVisible(row) {
  return group?.visible && furnished.has(row.code);
}
let paintRevision=-1;
const labels = new Array(maximum);
let previousX = Infinity,
  previousZ = Infinity,
  group,
  atlas, words,
  ctx;
const hardware = compileStopFurniture();
let batches;
const palette = new Map();


// All nearby stops share five draw calls.
function batch(name, geometry, count, transparent = false) {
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
      if(surface.x==${finish.light}.)base=tint*(daylight?.93:1.55);
      if(surface.x==${finish.pole}.||surface.x==${finish.departure}.){
        vec2 uv=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);
        vec2 custom=surface.x==${finish.pole}.?${stopCard.plate.origin}+uv*${stopCard.plate.scale}:${stopCard.display.origin}+uv*${stopCard.display.scale};
        base=texture(labels,vec3(custom.x,1.-custom.y,surface.y)).rgb;
        if(surface.x==${finish.departure}.)base=vec3(.065,.067,.067)+base*vec3(1.43,.816,.09);
        else if(!daylight)base*=.84;
      }
      if(surface.x==${finish.timetable}.||surface.x==${finish.header}.){
        vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
        bool strip=surface.x==${finish.header}.;
        vec2 custom=${stopCard.plate.origin}+vec2(uv.x,strip?uv.y:clamp(uv.y*3.-2.,0.,1.))*${stopCard.plate.scale};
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
      if(surface.x==${finish.rearGlass}.||surface.x==${finish.sideGlass}.){
        vec3 r=reflect(-view,N);
        float edge=pow(1.-abs(dot(N,view)),3.);
        // Frosted safety ribbon and repeated cutouts at seated eye level.
        vec2 motif=vec2((st.x-.5)*(surface.x==${finish.sideGlass}.?15.:51.),(st.y-.32)*61.);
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
      if(surface.x==${finish.map}.){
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
      ${floorGLSL}
      if(surface.x==${finish.contact}.){
        vec2 q=abs(st*2.-1.);
        alpha=(1.-smoothstep(.52,1.,max(q.x,q.y)))*.5;
        base=vec3(.01,.022,.035);
      }
      gl_FragColor=vec4(airlight(eye,base),alpha);
    }`,
  });
  const mesh = new T.InstancedMesh(geometry, mat, count);
  mesh.name = name;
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
  const texture = new T.DataArrayTexture(new Uint8Array(maximum * stopCard.bytes), stopCard.width, stopCard.height, maximum);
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
  canvas.width = stopCard.width;
  canvas.height = stopCard.height;
  ctx = canvas.getContext("2d", { alpha: false, willReadFrequently: true });
  atlas = createStopTexture(document.getElementById?.("city"));
  words = new Uint32Array(atlas.image.data.buffer);
  const allocate = (name, geometry, transparent = false) =>
    batch("stop-" + name, geometry, maximum * hardware.capacity[name], transparent);
  batches = {
    frame: allocate("frame", new T.BoxGeometry()),
    poles: allocate("poles", new T.CylinderGeometry(0.5, 0.5, 1, 10)),
    glass: allocate("glass", new T.PlaneGeometry(), true),
    signs: allocate("signs", new T.PlaneGeometry()),
    contacts: allocate("contacts", new T.PlaneGeometry().rotateX(-Math.PI / 2), true),
  };
  Promise.all([fetch("/islands.json").then((res) => res.json()), loadCentre()])
    .then(async ([polygons]) => {
      await installIslands(scene, polygons);
      previousX = Infinity;
    })
    .catch((e) => console.warn("Platform detail unavailable", e));
}

const prepared = stopLabelCache({
  registry: streetRegister,
  compact: compactDevice,
  available: () => globalThis.OffscreenCanvas && globalThis.Worker,
  idle: () => !document.hidden && !navigating(),
  paint: (rows, signal) => workerJob(
    () => new Worker(new URL("./stop-label.worker.js", import.meta.url), { type: "module" }),
    rows, [], signal,
  ),
});
export const cancelStopLabels = prepared.cancel;

export function refreshStopBoard(ref) {
  const slot = labels.findIndex(row => row?.shelter?.display && stopReference(row) === ref);
  if(slot<0)return;
  label(slot,labels[slot]);
  atlas.needsUpdate=true;
}
function label(i,row) {
  const cached = prepared.get(row);
  const start = i * stopCard.pixels;
  if (cached) stopCard.restore(words, start, cached.layer, cached.palette);
  else atlas.image.data.set(paintLabel(ctx,row), i * stopCard.bytes);
  const departures=departureSigns.read(row)?.lines;
  if(departures)paintDepartures(words.subarray(start,start + stopCard.pixels),departures);
  atlas.addLayerUpdate(i);
}

function furniture(row, slot) {
  const { angle, shelter } = row;
  const c = Math.cos(angle), s = Math.sin(angle);
  place(hardware.pole(row), row, slot, angle, c, s);
  if (!shelter) return;
  const map = hasMap(shelter.x, shelter.z);
  if (map) mapNearby = true;
  place(hardware.shelter(shelter, map), shelter, slot, angle, c, s);
}

function place(parts, { x: ox, z: oz }, slot, a, c, s) {
  const ground = heightAt(ox, oz) + stopLift(ox, oz);
  for (const { batch, x, y, z, w, h, d, hex, kind, turn } of parts) {
    const mesh = batches[batch];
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
    mesh.geometry.attributes.kind.setXY(n, kind, slot);
  }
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
export function primeStops(renderer, x, z, dist) {
  if (!streetRegister.count || !group || group.visible) return false;
  warmRenderer = renderer;
  updateStops(x,z,dist,true);
  if (print.value) renderer.initTexture(print.value);
  renderer.initTexture(atlas);
  return group;
}
export function updateStops(x, z, dist, warm=false) {
  if (!group) return;
  streetRegister.prepare(x,z);
  prepared.prepare(x,z,dist,warm);
  // @ride islands
  updateIslands(x, z, dist);
  const visible = withinDetail(dist, stopRadius, group.visible, 55);
  if (group.visible !== visible) invalidateSun();
  group.visible = visible;
  if (!requestedMap) preparePoster(dist);
  if (!group.visible && !warm) return;
  // The resident stop set spans 540 m. Keep its GPU label sheet while
  // crossing intermediate scales and repaint once the user settles.
  const shift = paintRevision === streetRegister.revision ? Math.hypot(previousX - x, previousZ - z) : Infinity;
  if (!warm && zooming() && shift < 245) return;
  if (shift < stopRefreshDistance) {
    updateGuides(nearby, x, z, dist, labels);
    return;
  }
  previousX = x;
  previousZ = z;
  paintRevision = streetRegister.revision;
  // The GPU label sheet limits furniture, never boarding or walking routes.
  // @ride nearest
  nearby = nearestStops(streetRegister.candidates(x,z,stopRadius),x,z,stopRadius).slice(0,maximum);
  // Keep the old cell for every stop still in range. Only paint newcomers.
  // @ride labels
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
  // @ride guides
  updateGuides(nearby, x, z, dist, labels);
  const mirrors = [];
  for (const { angle, shelter } of nearby) {
    if (!shelter) continue;
    const { x: sx, z: sz } = shelter;
    const c = Math.cos(angle), s = Math.sin(angle);
    const ground = heightAt(sx, sz) + stopLift(sx, sz);
    for (const dir of [-1, 1])
      for (const pane of glass.panes)
        mirrors.push(facade(
          sx + pane.x*c - pane.z*s,
          sz + pane.x*s + pane.z*c,
          (pane.side ? c : -s)*dir, (pane.side ? s : c)*dir,
          pane.width, ground + glass.bottom, ground + glass.top, pane.density,
        ));
  }
  // @ride shelter-glass
  setGlass(group, mirrors);
  furnished.clear();
  for (const mesh of group.children) mesh.count = 0;
  mapNearby = false;
  // @ride furniture
  for (const row of nearby) {
    furniture(row, labels.indexOf(row));
    if (row.shelter?.bench) furnished.add(row.code);
  }
  preparePoster(dist);
  invalidateSun();
  // @ride atlas
  if (changed) atlas.needsUpdate = true;
  for (const mesh of group.children) {
    mesh.visible = mesh.count > 0;
    if (!mesh.count) continue;
    uploadInstances(mesh.instanceMatrix, mesh.count);
    uploadInstances(mesh.instanceColor, mesh.count);
    uploadInstances(mesh.geometry.attributes.kind, mesh.count);
  }
}
