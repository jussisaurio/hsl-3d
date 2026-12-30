import { lampBatch } from "./presentation/lamp-view.js";
import { prefixStream } from "./gpu/stream-prefix.js";
import { skipInMirrors } from "./mirror-cull.js";
import * as T from "three";
import { kit, openKit } from "./domain/street-kit.js";
import { yardRows } from "./domain/yards.js";
import { streetRegister } from "./street-register.js";
import { tileSize, localTile, tileKey } from "./domain/grid.js";
import { withinDetail } from "./domain/fleet-detail.js";
import { workerJob } from "./infrastructure/worker-job.js";
import { growthAt, leavesLie, lookOf, modelKey, standsOut, surface } from "./presentation/street-kit-models.js";
import { patch, twigs } from "./presentation/kit-surfaces.js";
import { posterArtGLSL } from "./presentation/poster-art.js";
import { boardUniforms, guideContext } from "./boards.js";
import { uploadSlot } from "./uploads.js";
import { assetFetch } from "./asset-url.js";
import { compactDevice } from "./device.js";
import { pavementChanged, publishPavement } from "./simulation/pavement.js";
import { raisedAt, standingAt } from "./terrain.js";
import { floorsLaid } from "./floor-grid.js";
import { daylight, season } from "./lighting.js";
import { snowCover } from "./snow.js";
import { surveyBounds } from "./survey-bounds.js";
import { openRanges } from "./survey-view.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";
import { lampGLSL, lampUniforms } from "./street-irradiance.js";

// All furniture around the camera is one mesh and one draw. A new selection
// copies ready-made templates into a fixed buffer, a millisecond or two of
// work every few dozen metres, and nothing in between.
const step = 26, tallRange = 340;
// Metres to the plain model and to nothing, in kit order. Small, busy pieces
// change first: a spoke or a leaf is below a pixel at forty metres.
export const spans = [[58, 210], [46, 170], [46, 190], [58, 150], [44, 200], [90, tallRange], [78, 190], [58, 190], [62, tallRange], [60, 200], [70, 240],
  // The yards, from the racks for carpets to the roofs over the doors.
  [40, 170], [40, 150], [40, 170], [45, 220], [45, 220], [50, 260], [30, 130], [28, 200], [36, 170], [55, 280],
  [45, 220], [40, 300], [36, 230], [36, 170], [45, 230], [32, 130], [36, 230]];
const capacity = 96000;

// Street names fill the spare strip beside each of the four stop guides, two
// to a strip, turned upright. The kit adds no texture of its own.
const plates = 8, plateWidth = 256, plateHeight = 64;
function nameSheet() {
  const slots = new Array(plates).fill(-1);
  let wanted = "";
  function print(ctx, slot, name) {
    const [fi, sv] = name.split("|");
    ctx.save();
    ctx.translate(512 * ((slot >> 1) % 2) + 446, 512 * (slot >> 2) + 256 * (slot & 1) + 256);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = "#000";
    ctx.fillRect(0, -1, plateWidth, plateHeight + 2);
    ctx.fillStyle = "#fff";
    ctx.textBaseline = "middle";
    const line = (text, y, size) => {
      ctx.font = `600 ${size}px Arial`;
      ctx.fillText(text, 13, y, plateWidth - 26);
    };
    if (sv) {
      line(fi, 20, 29);
      line(sv, 47, 23);
    } else line(fi, 33, 34);
    ctx.restore();
  }
  // Names stay in their cell while they remain close, so a step along the
  // street prints one or two new ones.
  return {
    show(ids, names) {
      const fresh = [];
      for (const id of ids) {
        if (slots.includes(id)) continue;
        const slot = slots.findIndex((old) => !ids.includes(old));
        slots[slot] = id;
        fresh.push(slot);
      }
      if (!fresh.length) return;
      const key = (wanted = slots.join());
      uploadSlot().then(() => {
        const ctx = guideContext();
        for (const slot of fresh) print(ctx, slot, names[slots[slot]]);
        if (key === wanted) boardUniforms.guideSheet.value.needsUpdate = true;
      });
    },
    slot: (id) => slots.indexOf(id),
  };
}

const material = () => new T.ShaderMaterial({
  uniforms: { daylight, ...sunUniforms, ...lampUniforms, guideSheet: boardUniforms.guideSheet },
  side: T.DoubleSide,
  vertexShader: `
  attribute vec4 facing,pigment;
  varying vec3 world,n,tint;
  varying vec2 st;
  flat varying vec2 role;
  void main(){
    world=position;
    n=facing.xyz;
    tint=pigment.rgb;
    st=uv;
    role=vec2(floor(pigment.a*255.+.5),floor(facing.w*127.+.5));
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  }`,
  fragmentShader: `
  uniform bool daylight;
  uniform sampler2D guideSheet;
  varying vec3 world,n,tint;
  varying vec2 st;
  flat varying vec2 role;
  ${atmosphereGLSL}
  ${sunlightGLSL}
  ${lampGLSL}
  ${posterArtGLSL}
  // The uppermost of the leaves around a point, each turned its own way, and
  // the dark between them.
  void hedgeLeaves(vec2 q,bool bare,float near,inout vec3 base,inout vec3 N){
    vec2 cell=floor(q),tilt=vec2(0.);
    float top=0.,tone=.42;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
      vec2 o=cell+vec2(i,j);
      vec3 r=fract(sin(vec3(dot(o,vec2(12.99,78.23)),dot(o,vec2(39.35,11.14)),dot(o,vec2(73.16,52.24))))*43758.55);
      float a=bare?1.57+1.3*(r.z-.5):6.283*r.z,c=cos(a),s=sin(a),order=fract(r.z*7.3+r.x)+.01;
      vec2 d=q-o-r.xy;
      d=vec2(c*d.x+s*d.y,c*d.y-s*d.x)*(bare?vec2(.62,5.):vec2(1.05,1.9));
      if(order>top&&dot(d,d)<1.){
        top=order;
        tilt=r.xy-.5+vec2(-s,c)*d.y*.4;
        tone=(.86+.46*r.y)*(1.-.25*dot(d,d));
      }
    }
    base*=mix(1.,tone,near);
    N=normalize(N+near*vec3(tilt.x,.5*tilt.y,tilt.y));
  }
  void main(){
    vec3 eye=cameraPosition-world,view=normalize(eye);
    vec3 N=normalize(n);
    float kind=role.x;
    // A hedge is a closed body. Its far edge leans away and still faces the sky.
    bool hedge=kind==${surface.leaf}.&&st.x>0.;
    if(dot(N,view)<0.&&!hedge)N=-N;
    vec3 base=tint;
    float gloss=.10,glow=0.;
    float close=1.-smoothstep(9.,30.,length(eye));
    if(kind==${surface.metal}.)gloss=.42;
    // A hedge brings metres along and round it. See yard-models.js.
    vec2 leafAt=st*${patch}.*vec2(24.,26.);
    float leafFoot=max(length(dFdx(leafAt)),length(dFdy(leafAt)));
    if(hedge){
      gloss=.03;
      float near=1.-smoothstep(.3,1.1,leafFoot);
      if(near>0.)hedgeLeaves(leafAt,st.x*${patch}.>${twigs}.,near,base,N);
    }
    if(kind==${surface.wood}.&&close>0.){
      float grain=sin(world.x*61.+world.z*57.+4.*sin(world.y*190.+world.x*7.))*.5+.5;
      base*=1.+close*(.15*grain-.10);
    }
    if(kind==${surface.stone}.&&close>0.){
      float grit=fract(52.98*fract(dot(floor(world*160.),vec3(.0671,.0058,.0419))));
      base*=1.+close*.22*(grit-.5);
    }
    if(kind==${surface.poster}.){
      // Five bills around a column, one on a cabinet door.
      vec2 uv=st;
      float bill=0.;
      if(role.y>=64.){
        float turn=st.x*5.;
        bill=floor(turn);
        uv.x=fract(turn)*1.04-.02;
        uv.y=st.y*1.05-.025;
      }
      float gap=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
      base=gap<0.?vec3(.13,.15,.15):posterArt(uv,mod(role.y,64.)+bill*4.)*.93;
      glow=role.y>=64.?.34*smoothstep(-.1,1.1,st.y):0.;
      gloss=.16;
    }
    if(kind==${surface.name}.){
      vec2 edge=min(st,1.-st)*vec2(1.12,.31);
      base=mix(base,vec3(.93,.95,.95),1.-smoothstep(.008,.013,min(edge.x,edge.y)));
      if(role.y>=0.){
        // Upright strips: along the name is up the sheet.
        float strip=floor(role.y*.5),pair=role.y-2.*strip,column=mod(strip,2.);
        vec2 at=clamp(st,.02,.98);
        vec2 cell=vec2(512.*column+446.+64.*(1.-at.y),1024.-(512.*floor(strip*.5)+256.*pair+256.)+256.*at.x);
        base=mix(base,vec3(.95,.96,.95),texture2D(guideSheet,cell/1024.).r);
      }
      gloss=.3;
    }
    // Paper behind glass, with its own small light after dark.
    if(kind==${surface.sheet}.){gloss=.35;glow=.30;}
    float sun=max(0.,dot(N,sunVector));
    // Thin leaves and canvas pass some of the light behind them.
    float through=kind==${surface.leaf}.?.45:kind==${surface.cloth}.?.38:0.;
    sun=max(sun,through*(.35+.65*abs(dot(N,sunVector))));
    vec3 c;
    if(daylight){
      if(sun>0.)sun*=exposureAt(world,N,1.);
      vec3 h=normalize(view+sunVector);
      c=base*(skyTone*(.80+.20*N.y)+sunTone*sun)+gloss*sun*pow(max(0.,dot(N,h)),38.);
      c+=gloss*.10*vec3(.62,.73,.86)*pow(1.-max(0.,dot(N,view)),4.);
    }else{
      vec3 lamps=localLamp(world,N,view,gloss*.8);
      c=base*(vec3(.25,.29,.38)*(.75+.25*N.y)+vec3(.27,.165,.08)*(1.-.4*N.y)+1.3*lamps+glow*vec3(1.4,1.2,.95));
      if(kind==${surface.cloth}.)c+=base*vec3(.62,.36,.15);
    }
    if(kind==${surface.light}.)c=daylight?tint*.8:tint*1.7;
    #ifdef SNOW
    if(kind!=${surface.light}.)c=snowOn(c,N,eye);
    #endif
    gl_FragColor=vec4(airlight(eye,c),1.);
  }`,
});

const lampMaterial = new T.ShaderMaterial({
  uniforms: { daylight, ...sunUniforms },
  side: T.DoubleSide,
  vertexShader: `
  attribute vec3 anchor,yaw;
  attribute vec4 facing,pigment;
  varying vec3 world,n,tint;
  flat varying float role;
  void main(){
    mat2 turn=mat2(yaw.x,-yaw.y,yaw.y,yaw.x);
    vec3 p=position;
    p.xz=turn*p.xz;
    world=anchor+p;
    n=vec3(turn*facing.xz,facing.y).xzy;
    tint=pigment.rgb;
    role=floor(pigment.a*255.+.5);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,
  fragmentShader: `
  uniform bool daylight;
  varying vec3 world,n,tint;
  flat varying float role;
  ${atmosphereGLSL}
  ${sunlightGLSL}
  void main(){
    vec3 eye=cameraPosition-world,view=normalize(eye),N=normalize(n);
    if(dot(N,view)<0.)N=-N;
    vec3 c;
    // By day the opal glass is as white as the sky it scatters.
    if(role==${surface.light}.)lampLit=1.,c=daylight?vec3(.76,.765,.75)*(.80+.16*N.y):tint*1.9;
    else if(daylight){
      float sun=max(0.,dot(N,sunVector));
      if(sun>0.)sun*=exposureAt(world,N,1.);
      c=tint*(skyTone*(.8+.2*N.y)+sunTone*sun)
        +.34*sun*pow(max(0.,dot(N,normalize(view+sunVector))),30.);
    }else c=tint*(vec3(.24,.29,.40)+vec3(.62,.42,.22)*(.6-.4*N.y));
    gl_FragColor=vec4(airlight(eye,c),1.);
  }`,
});
// One mesh for each family in each step, see lampSheet(). They share vertices.
function lampMeshes({ position, facing, pigment, index, ranges }) {
  const corners = new T.BufferAttribute(index, 1);
  const shared = { position: new T.BufferAttribute(position, 3), facing: new T.BufferAttribute(facing, 4, true), pigment: new T.BufferAttribute(pigment, 4, true) };
  return ranges.map(([start, count], i) => {
    const { mesh, transforms } = lampBatch(lampMaterial, [512, 512, 2048, 2048, 6000, 6000][i]);
    mesh.geometry.setIndex(corners);
    for (const name in shared) mesh.geometry.setAttribute(name, shared[name]);
    mesh.geometry.setDrawRange(start, count);
    mesh.name = "lamps " + i;
    return { mesh, transforms };
  });
}

// The camera reads displays within 32 m. Start loading their code well
// before then, without fetching stop pages or polling an empty street.
export function boardApproach(register) {
  let lastX, lastZ, revision;
  return (x, z) => {
    if (revision === register.revision && (x - lastX) ** 2 + (z - lastZ) ** 2 < 32 ** 2) return false;
    lastX = x;
    lastZ = z;
    revision = register.revision;
    return register.candidates(x, z, 96).some((row) =>
      row.shelter?.display && (row.x - x) ** 2 + (row.z - z) ** 2 < 96 ** 2);
  };
}

// `link` resolves once the programs of some meshes can draw without waiting.
// `yardOf` gives the packed yard of a resident tile.
// `treesNear` calls back for every tree within some metres of a place.
export async function streetKit(scene, resident, link, yardOf, treesNear, focus) {
  const response = await assetFetch("/street-kit.bin");
  if (!response.ok) throw Error("Street kit HTTP " + response.status);
  const bytes = await response.arrayBuffer();
  const { buffer, platforms, models, lamps } = await workerJob(
    () => new Worker(new URL("./street-kit.worker.js", import.meta.url), { type: "module" }), bytes, [bytes]);
  const { names, keys, rows } = openKit(buffer);
  const kitKeys = new Set([...keys(), ...platforms.keys()]);
  const joined = new Map(), yards = new Map();
  const pieces = {
    size: kitKeys.size,
    get(key) {
      if (!platforms.has(key) && !yards.has(key)) return rows(key);
      if (!joined.has(key)) joined.set(key, [...(rows(key) ?? []), ...(platforms.get(key) ?? []), ...(yards.has(key) ? yardRows(yards.get(key)) : [])]);
      return joined.get(key);
    },
  };
  const plate = nameSheet();
  const geometry = new T.BufferGeometry();
  const stream = (name, array, size) => {
    const attribute = new T.BufferAttribute(array, size, name !== "position");
    attribute.setUsage(T.DynamicDrawUsage);
    geometry.setAttribute(name, attribute);
    return attribute;
  };
  const position = stream("position", new Float32Array(3 * capacity), 3),
    facing = stream("facing", new Int8Array(4 * capacity), 4),
    pigment = stream("pigment", new Uint8Array(4 * capacity), 4),
    uv = stream("uv", new Uint16Array(2 * capacity), 2);
  const index = new T.BufferAttribute(new Uint32Array(2.4 * capacity), 1);
  index.setUsage(T.DynamicDrawUsage);
  for (const attribute of [position, facing, pigment, uv, index]) prefixStream(attribute);
  geometry.setIndex(index);
  const mesh = new T.Mesh(geometry, material());
  mesh.name = "street-kit";
  mesh.frustumCulled = false;
  // Three sorts by the middle of this and would walk the whole buffer for it.
  const { center } = geometry.boundingSphere = new T.Sphere(undefined, tallRange);
  mesh.layers.enable(1);
  skipInMirrors(mesh);
  mesh.visible = false;
  const standing = lampMeshes(lamps);
  // The pavement and the first visible mesh use the same decoded rows.
  // Read only immutable pieces while the programs link. The actual eye,
  // tile residency, yards and ground are all checked again at selection.
  const ticket = focus && globalThis.requestIdleCallback?.(() => {
    const { x, z } = focus;
    for (let j = Math.floor((z - tallRange) / tileSize); j <= Math.floor((z + tallRange) / tileSize); j++)
      for (let i = Math.floor((x - tallRange) / tileSize); i <= Math.floor((x + tallRange) / tileSize); i++) {
        const key = tileKey(i, j);
        if (resident(key)) rows(key);
      }
  });
  try {
    await link?.([mesh, standing[0].mesh]);
  } finally {
    if (ticket !== undefined) globalThis.cancelIdleCallback?.(ticket);
  }
  // Solid from the moment it can be seen.
  publishPavement(pieces, standingAt);
  scene.add(mesh);
  // It stands on all sides of the eye. Each camera draws the clusters that it sees.
  const open = openRanges(mesh);
  mesh.clusters = { boxes: new Float32Array(0), refits: 0 };
  mesh.onBeforeRender = (renderer, _, camera) => {
    open.begin(camera);
    open.add(0, corners);
    open.first();
  };
  mesh.onAfterRender = (renderer) => {
    geometry.setDrawRange(0, corners);
    open.rest(renderer);
  };

  let vertices = 0, corners = 0;
  function add({ points, corners: triangles, count }, x, y, z, yaw, tag) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const p = position.array, n = facing.array, q = pigment.array, t = uv.array;
    for (let i = 0, k = 0; i < count; i++, k += 12) {
      const v = vertices + i, a = points[k], b = points[k + 2], nx = points[k + 3], nz = points[k + 5];
      p[3 * v] = x + a * c - b * s;
      p[3 * v + 1] = y + points[k + 1];
      p[3 * v + 2] = z + a * s + b * c;
      n[4 * v] = 126 * (nx * c - nz * s);
      n[4 * v + 1] = 126 * points[k + 4];
      n[4 * v + 2] = 126 * (nx * s + nz * c);
      n[4 * v + 3] = tag;
      q[4 * v] = Math.min(255, 255 * points[k + 6]);
      q[4 * v + 1] = Math.min(255, 255 * points[k + 7]);
      q[4 * v + 2] = Math.min(255, 255 * points[k + 8]);
      q[4 * v + 3] = points[k + 9];
      t[2 * v] = 65535 * points[k + 10];
      t[2 * v + 1] = 65535 * points[k + 11];
    }
    for (let i = 0; i < triangles.length; i++) index.array[corners + i] = vertices + triangles[i];
    vertices += count;
    corners += triangles.length;
  }

  // A phone keeps the same street with a shorter reach.
  const reach = compactDevice() ? 0.62 : 1;
  let lastX = Infinity, lastZ = Infinity, seen = -1, growth = 0, snowy = false, littered = false;
  // Live minutes for the departure display closest to the eye.
  const here = { x: 0, z: 0 }, approaching = boardApproach(streetRegister);
  let eye = null, looked = 0, boards;
  const near = [];
  // A yard comes and goes with its tile.
  function yard(key) {
    const packed = yardOf?.(key);
    if (yards.get(key) === packed) return;
    if (packed) yards.set(key, packed), kitKeys.add(key);
    else yards.delete(key);
    joined.delete(key);
    pavementChanged(key);
  }
  function underTree(piece, x, z) {
    if (!littered || piece.raise) return false;
    if (!piece.shaded) treesNear?.(x, z, 7, () => { piece.shaded = true; });
    return piece.shaded === true;
  }
  let floors = floorsLaid();
  // A pier has come under some of them.
  function level() {
    if (floors === (floors = floorsLaid())) return;
    for (const [key, list] of joined) {
      for (const piece of list) piece.y = undefined;
      pavementChanged(key);
    }
  }
  function select(x, z) {
    near.length = 0;
    level();
    for (const key of kitKeys) {
      const [col, row] = localTile(key), ox = col * tileSize, oz = row * tileSize;
      if (x < ox - tallRange || z < oz - tallRange || x > ox + tileSize + tallRange || z > oz + tileSize + tallRange || !resident(key)) continue;
      for (const piece of pieces.get(key)) {
        const dx = piece.x + ox - x, dz = piece.z + oz - z, limit = spans[piece.kind][1] * reach;
        if (Math.abs(dx) > limit || Math.abs(dz) > limit) continue;
        const d = Math.hypot(dx, dz);
        if (d > limit || !standsOut(piece.kind, growth, snowy)) continue;
        piece.y ??= raisedAt(piece.x + ox, piece.z + oz, piece.raise);
        near.push({ piece, d, x: piece.x + ox, z: piece.z + oz });
      }
    }
    // Closest first, so a full buffer only ever loses the far end.
    near.sort((a, b) => a.d - b.d);
    const ids = [];
    for (const { piece } of near) {
      if (piece.kind !== kit.nameplate || ids.length === plates) continue;
      const id = piece.variant & 0x7fff;
      if (!ids.includes(id)) ids.push(id);
    }
    plate.show(ids, names);
    vertices = corners = 0;
    center.set(x, near[0]?.piece.y ?? 0, z);
    // What fits is laid down by the way it lies from here, so that a view needs few ranges.
    const fit = [];
    let room = capacity, left = index.array.length;
    for (const { piece, d, x, z } of near) {
      const { kind, variant, y, yaw } = piece;
      let tag = variant;
      if (kind === kit.nameplate) tag = plate.slot(variant & 0x7fff);
      else if (kind === kit.column) tag = 64 + variant;
      const fine = d < spans[kind][0] * reach;
      const look = lookOf(kind, variant, growth, kind === kit.bench && fine && underTree(piece, x, z));
      const model = models.get(modelKey(kind, look, fine));
      if (model.count > room || model.corners.length > left) continue;
      room -= model.count;
      left -= model.corners.length;
      fit.push([Math.floor(Math.atan2(z - center.z, x - center.x) * 8 / Math.PI), model, x, y, z, yaw, tag]);
    }
    fit.sort((a, b) => a[0] - b[0]);
    for (const [, model, x, y, z, yaw, tag] of fit) add(model, x, y, z, yaw, tag);
    for (const attribute of [position, facing, pigment, uv, index]) {
      const size = attribute === index ? corners : vertices * attribute.itemSize;
      attribute.clearUpdateRanges();
      if (!size) continue;
      attribute.addUpdateRange(0, size);
      attribute.needsUpdate = true;
    }
    geometry.setDrawRange(0, corners);
    mesh.clusters = { boxes: surveyBounds(position.array, 3, index.array.subarray(0, corners)), refits: mesh.clusters.refits + 1 };
  }
  return {
    mesh,
    yard,
    lamps: standing,
    update(x, z, distance, revision) {
      const visible = withinDetail(distance, 330, mesh.visible, 50);
      eye = visible && distance < 60 ? Object.assign(here, { x, z }) : null;
      looked = performance.now();
      if (eye && !boards && approaching(x, z)) boards = import("./departures.js").then(({ cameraBoards }) => cameraBoards(() => (performance.now() - looked < 5000 ? eye : null)))
        .catch((error) => console.warn("Live displays unavailable", error));
      const grown = growthAt(season.value), white = snowCover.value >= 0.1;
      const fallen = leavesLie(season.value) && !white;
      const turned = growth !== grown || snowy !== white || littered !== fallen;
      if (visible && (seen !== revision || turned || Math.hypot(x - lastX, z - lastZ) > step)) {
        const fresh = seen !== revision || turned || !mesh.visible;
        growth = grown;
        snowy = white;
        littered = fallen;
        lastX = x;
        lastZ = z;
        seen = revision;
        select(x, z);
        if (fresh) invalidateSun(true);
      }
      mesh.visible = visible && corners > 0;
    },
  };
}
