import { skipInMirrors } from "./mirror-cull.js";
import { drawOrder } from "./domain/draw-order.js";
import { shelterLayout } from "./domain/shelter.js";
import { shelterPoster } from "./domain/shelter-poster.js";
import { finish } from "./presentation/stop-surfaces.js";
import { departureSigns } from "./application/departure-signs.js";
import { stopReference } from "./domain/stop-reference.js";
import { stopLabelCache } from "./presentation/stop-label-cache.js";
import { sendAhead } from "./presentation/tile-binding.js";
import { workerJob } from "./infrastructure/worker-job.js";
import { streetRegister } from "./street-register.js";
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
import { surfaceAt, loadCentre } from "./terrain.js";
import * as T from "three";
import { boxCopies, clipCopies } from "./survey-view.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { invalidateSun, sunUniforms, sunlightGLSL } from "./sunlight.js";

const { glass } = shelterLayout;
const maximum = 64;
const print = { value: null },
  printed = { value: false };
let requestedMap = false, mapNearby = false, warmRenderer;
let nearby = [];
const furnished = new Set();
export function benchVisible(row) {
  return group?.visible && furnished.has(row.code);
}
let paintRevision=-1;
const labels = new Array(maximum);
// The next stops while their labels are painted, a few in each picture. Until all are
// done the old ones stand, and nothing of the sheet is sent.
let coming;
const paintShare = 1.5;
let previousX = Infinity,
  previousZ = Infinity,
  group,
  atlas, words,
  ctx;
// Models and print shaders arrive in their own chunk.
let hardware, batches;
const palette = new Map();


// All nearby stops share five draw calls.
function batch({ posterArtGLSL, floorGLSL, posterPinGLSL }, name, geometry, count, order) {
  const transparent = order !== undefined;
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
      // Sloping paving must not cut through the floor or its spilled light.
      // Only their depth moves toward the eye, so nothing shifts on screen.
      float pull=kind.x==${finish.pool}.?.4:kind.x==${finish.floor}.||kind.x==${finish.benchFloor}.?.16:kind.x==${finish.contact}.?.18:0.;
      if(pull>0.){
        p.xyz+=pull*normalize(cameraPosition-p.xyz);
        vec4 raised=projectionMatrix*viewMatrix*p;
        gl_Position.z=raised.z/raised.w*gl_Position.w;
      }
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
    ${posterArtGLSL}
    void main(){
      vec3 eye=cameraPosition-world;
      vec3 view=normalize(eye);
      vec3 N=gl_FrontFacing?n:-n;
      float sun=max(0.,dot(N,sunVector));
      if(daylight && sun>0.)sun*=exposureAt(world,N,1.);
      vec3 halfVector=normalize(view+sunVector);
      float glint=pow(max(0.,dot(N,halfVector)),29.);
      vec3 light=daylight ? skyTone+sunTone*sun : vec3(.38,.44,.54)+max(0.,-N.y)*vec3(.30,.20,.11)+max(0.,N.y)*vec3(.44,.35,.22);
      vec3 base=tint*light+.16*glint;
      float alpha=1.;
      if(surface.x==${finish.light}.)base=tint*(daylight?.93:1.75);
      if(surface.x==${finish.wood}.){
        float grain=sin(st.x*39.+5.*sin(st.y*7.+st.x*3.))*sin(st.y*41.);
        base*=.95+.07*grain*(1.-smoothstep(.2,1.,fwidth(st.y*41.)));
      }
      if(surface.x==${finish.poster}.){
        vec2 uv=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);
        // Even backlight, a little dimmer in the corners of the case.
        vec2 q=uv-.5;
        float lit=1.-.55*dot(q,q);
        vec3 room=reflect(-view,N);
        base=posterArt(uv,surface.y)*lit*(daylight?vec3(.90,.92,.94)+.10*sun:vec3(1.26,1.20,1.08));
        base+=daylight?.10*horizonColor(room)*pow(1.-abs(dot(N,view)),2.):vec3(0.);
        base+=.10*glint;
      }
      if(surface.x==${finish.pole}.||surface.x==${finish.departure}.){
        vec2 uv=vec2(gl_FrontFacing?st.x:1.-st.x,st.y);
        vec2 custom=surface.x==${finish.pole}.?${stopCard.plate.origin}+uv*${stopCard.plate.scale}:${stopCard.display.origin}+uv*${stopCard.display.scale};
        base=texture(labels,vec3(custom.x,1.-custom.y,surface.y)).rgb;
        if(surface.x==${finish.departure}.){
          // One diode per texel up close, an even amber line from afar.
          vec2 dots=custom*${stopCard.width}.;
          float seen=1.-smoothstep(.25,.6,fwidth(dots.y));
          float diode=1.-smoothstep(.22,.52,length(fract(dots)-.5));
          float lit=base.r*mix(1.,.35+1.25*diode,seen);
          base=vec3(.022,.024,.026)+vec3(.045,.028,.008)*diode*seen
            +vec3(1.55,.80,.09)*lit*(daylight?1.:1.35)
            +(daylight?.05:.02)*horizonColor(reflect(-view,N));
        }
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
        vec2 pin=${posterPinGLSL};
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
      if(surface.x==${finish.pool}.){
        vec2 q=(st*2.-1.)*vec2(1.,1.04);
        float reach=1.-smoothstep(.1,1.,length(q));
        alpha=daylight?0.:.30*reach*reach;
        base=vec3(1.,.80,.52);
      }
      #ifdef SNOW
      if(alpha==1.&&surface.x==${finish.frame}.)base=snowCap(base,eye);
      #endif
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
  if (transparent) mesh.renderOrder = order;
  else mesh.layers.enable(1);
  skipInMirrors(mesh);
  mesh.frustumCulled = false;
  mesh.userData.fit = clipCopies(mesh, together);
  group.add(mesh);
  return mesh;
}

function createStopTexture() {
  const texture = new T.DataArrayTexture(new Uint8Array(maximum * stopCard.bytes), stopCard.width, stopCard.height, maximum);
  texture.generateMipmaps = true;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.anisotropy = 4;
  return texture;
}

export async function installStops(scene) {
  group = new T.Group();
  group.visible = false;
  scene.add(group);
  const canvas = document.createElement("canvas");
  canvas.width = stopCard.width;
  canvas.height = stopCard.height;
  ctx = canvas.getContext("2d", { alpha: false, willReadFrequently: true });
  atlas = createStopTexture();
  words = new Uint32Array(atlas.image.data.buffer);
  const models = await import("./presentation/stop-furniture.js").catch((error) => {
    console.warn("Stop furniture unavailable", error);
  });
  if (!models) return;
  hardware = models.compileStopFurniture();
  const allocate = (name, geometry, order) =>
    batch(models, "stop-" + name, geometry, maximum * hardware.capacity[name], order);
  batches = {
    frame: allocate("frame", new T.BoxGeometry()),
    poles: allocate("poles", new T.CylinderGeometry(0.5, 0.5, 1, 10)),
    glass: allocate("glass", new T.PlaneGeometry(), drawOrder.stopGlass),
    signs: allocate("signs", new T.PlaneGeometry()),
    contacts: allocate("contacts", new T.PlaneGeometry().rotateX(-Math.PI / 2), drawOrder.stopShade),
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
  // This one is about to leave, and its place in the sheet has been painted over.
  if(slot<0||coming?.fresh.has(slot))return;
  label(slot,labels[slot]);
  atlas.addLayerUpdate(slot);
  atlas.needsUpdate=true;
}
function label(i,row) {
  const cached = prepared.get(row);
  const start = i * stopCard.pixels;
  if (cached) stopCard.restore(words, start, cached.layer, cached.palette);
  else atlas.image.data.set(paintLabel(ctx,row), i * stopCard.bytes);
  const departures=departureSigns.read(row)?.lines;
  if(departures)paintDepartures(words.subarray(start,start + stopCard.pixels),departures);
}

// Far stops drop their brackets and trims. The refresh distance keeps this
// well outside the range where one would be missed.
const fineRange = 165;
// Pieces of a stop follow each other in the lists. Only those in the view are drawn.
const together = 8;
function furniture(row, slot, near) {
  const { angle, shelter } = row;
  const c = Math.cos(angle), s = Math.sin(angle);
  place(hardware.pole(row), row, slot, angle, c, s, near);
  if (!shelter) return;
  const map = shelterPoster.covers(shelter.x, shelter.z);
  if (map) mapNearby = true;
  place(hardware.shelter(shelter, map), shelter, slot, angle, c, s, near);
}

function place(parts, { x: ox, z: oz }, slot, a, c, s, near) {
  // The angle is that of the street, which can pass under a bridge.
  const ground = surfaceAt(ox, oz, c, s) + stopLift(ox, oz);
  // Prints follow the place, so a returning visitor meets the same poster.
  const print = Math.abs(Math.round(ox * 7 + oz * 13)) % 15;
  for (const { batch, x, y, z, w, h, d, hex, kind, turn, fine } of parts) {
    if (fine && !near) continue;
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
    mesh.geometry.attributes.kind.setXY(n, kind, kind === finish.poster ? print : slot);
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
    // Half the poster is still wider than the whole picture of a phone.
  }, 4, compactDevice() ? shelterPoster.width / 2 : undefined);
}
let staged = false, inRange = false;
export function primeStops(renderer, x, z, dist) {
  if (!streetRegister.count || !batches || inRange) return false;
  warmRenderer = renderer;
  updateStops(x,z,dist,{warm:true});
  if (print.value) renderer.initTexture(print.value);
  renderer.initTexture(atlas);
  return group;
}
export function updateStops(x, z, dist, preparation) {
  if (!batches) return;
  const warm = !!preparation?.warm;
  streetRegister.prepare(x,z);
  prepared.prepare(x,z,dist,warm);
  // @ride islands
  updateIslands(x, z, dist);
  inRange = withinDetail(dist, stopRadius, inRange, 55);
  if (!inRange && group.visible) {
    group.visible = false;
    invalidateSun(true);
  }
  if (!requestedMap) preparePoster(dist);
  // The title still covers the first neighbourhood. Paint the same stops
  // in the usual small slices, then send the sheet on a separate frame.
  // An early dive can carry on painting from the very next label.
  if (!inRange && !warm) {
    if (!preparation || !streetRegister.count) return;
    const { renderer, camera } = preparation;
    if (!coming && atlas.layerUpdates.size) {
      renderer.initTexture(atlas);
      return;
    }
    if (!staged && camera && nearby.length && !coming) {
      staged = sendAhead(renderer, camera, group.children);
      return;
    }
  }
  refreshStops(x, z, dist, warm);
  // The title may have covered a different neighbourhood. Only reveal
  // the furniture when its sheet is ready for the actual landing.
  if (inRange && !group.visible && !coming) {
    group.visible = true;
    invalidateSun(true);
  }
}
function refreshStops(x, z, dist, warm) {
  // Keep the resident set through a pinch, except on entry when the
  // landing needs its first sheet. Let that batch finish in slices.
  const shift = paintRevision === streetRegister.revision ? Math.hypot(previousX - x, previousZ - z) : Infinity;
  const entering = inRange && !group.visible;
  if (!warm && !entering && nearby.length && zooming() && shift < 245) return;
  if (coming && shift < stopRefreshDistance) {
    paintComing(warm ? Infinity : paintShare);
    if (coming) return;
    furnish(x, z, dist);
    return;
  }
  if (shift < stopRefreshDistance) {
    updateGuides(nearby, x, z, dist, labels);
    return;
  }
  previousX = x;
  previousZ = z;
  paintRevision = streetRegister.revision;
  // The GPU label sheet limits furniture, never boarding or walking routes.
  // @ride nearest
  const next = streetRegister.nearest(x, z).slice(0, maximum), stay = new Set(next), known = new Set(labels), fresh = new Map();
  // Keep the old cell for every stop still in range. Only paint newcomers.
  const newcomers = next.filter(row => !known.has(row));
  for (let i=0; i<maximum; i++) if (!stay.has(labels[i])) fresh.set(i, newcomers.pop());
  coming = { next, fresh, waiting: [...fresh.keys()].filter((i) => fresh.get(i)) };
  // Nobody watches a rehearsal.
  paintComing(warm ? Infinity : paintShare);
  if (!coming) furnish(x, z, dist);
}
// @ride labels
function paintComing(share) {
  const { next, fresh, waiting } = coming, start = performance.now();
  while (waiting.length) {
    const i = waiting.pop();
    label(i, fresh.get(i));
    // If the destination changes mid-batch, this cell no longer holds
    // the old label in CPU memory. It must be painted again if needed.
    labels[i] = undefined;
    if (waiting.length && performance.now() - start > share) return;
  }
  for (const [i, row] of fresh) { labels[i] = row; if (row) { atlas.addLayerUpdate(i); atlas.needsUpdate = true; } }
  nearby = next;
  coming = undefined;
}
function furnish(x, z, dist) {
  // @ride guides
  updateGuides(nearby, x, z, dist, labels);
  const mirrors = [];
  for (const { angle, shelter } of nearby) {
    if (!shelter) continue;
    const { x: sx, z: sz } = shelter;
    const c = Math.cos(angle), s = Math.sin(angle);
    const ground = surfaceAt(sx, sz, c, s) + stopLift(sx, sz);
    for (const dir of [-1, 1])
      for (const pane of glass.panes) if (!pane.poster)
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
    furniture(row, labels.indexOf(row), Math.hypot(row.x - x, row.z - z) < fineRange);
    if (row.shelter?.bench) furnished.add(row.code);
  }
  preparePoster(dist);
  invalidateSun(true);
  // @ride atlas
  for (const mesh of group.children) {
    mesh.visible = mesh.count > 0;
    if (!mesh.count) continue;
    mesh.userData.fit(boxCopies(mesh, together));
    uploadInstances(mesh.instanceMatrix, mesh.count);
    uploadInstances(mesh.instanceColor, mesh.count);
    uploadInstances(mesh.geometry.attributes.kind, mesh.count);
  }
}
