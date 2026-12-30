import * as T from "three";
import { drawOrder } from "./domain/draw-order.js";
import plan from "./christmas-plan.json" with { type: "json" };
import { terrainLayer } from "./aerial-cache.js";
import { isChristmas } from "./domain/christmas.js";
import { carousel, huts, signs, solidFrames, spruce, stationSpruce, statue } from "./domain/christmas-square.js";
import { footprintGrid, publishFootprints } from "./domain/footprints.js";
import {
  addCarousel, addGarland, addHut, addLantern, addPresents, addSpruce, addTreeLights, addWreath, batch, lightPools, role,
} from "./presentation/christmas-models.js";
import { prepareWalkers } from "./simulation/foot-traffic.js";
import { marketFolk } from "./simulation/christmas-folk.js";
import { walkers } from "./street-population.js";
import { addStreetLamps } from "./streets.js";
import { snowCover } from "./snow.js";
import { uploadSlot } from "./uploads.js";
import { surveyBounds } from "./survey-bounds.js";
import { clipSurvey } from "./survey-view.js";
import { alsoHidden } from "./presentation/behind-houses.js";
import { inWorldCoordinates } from "./presentation/world-geometry.js";
import { bulbsDrawn, joinBulbs, plots, spreadBulbs } from "./presentation/bulb-share.js";
import { compactDevice, touchScreen } from "./device.js";
import { heightAt, loadCentre } from "./terrain.js";
import { daylight, season, lampsLit } from "./lighting.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";
import { lampGLSL, lampUniforms } from "./street-irradiance.js";
import { foliage } from "./vegetation.js";
import { sprayGLSL } from "./domain/foliage-atlas.js";
import { cardOnly, pictureOnly } from "./presentation/card-only.js";

// Christmas in the centre: the market and spruce on Senate Square, garlands
// across the shopping streets, lights in the trees of Esplanadi. Each site is
// one mesh and one cloud of bulbs, and both leave with the season.

// The carousel turns inside its site's draw. One round takes 24 seconds.
const turning = `
uniform float waveTime;
vec3 ride(vec3 p,float spin,float bob){
  if(spin<.5)return p;
  if(bob>.01)p.y+=.13*sin(waveTime*1.55+bob*6.2832);
  float a=waveTime*.262,c=cos(a),s=sin(a);
  vec2 axis=vec2(${carousel.x.toFixed(2)},${carousel.z.toFixed(2)}),d=p.xz-axis;
  return vec3(axis.x+d.x*c-d.y*s,p.y,axis.y+d.x*s+d.y*c);
}`;

const lettering = { value: null };
const solid = new T.ShaderMaterial({
  uniforms: { daylight, waveTime, lettering, foliage, ...sunUniforms, ...lampUniforms },
  side: T.DoubleSide,
  alphaToCoverage: true,
  vertexShader: `
  attribute vec4 facing,pigment;
  attribute vec2 motion;
  varying vec4 world;
  varying vec3 n,tint;
  varying vec2 st;
  flat varying float kind;
  ${turning}
  void main(){
    vec3 p=ride(position,motion.x,motion.y);
    n=facing.xyz;
    if(motion.x>.5){float a=waveTime*.262,c=cos(a),s=sin(a);n.xz=vec2(n.x*c-n.z*s,n.x*s+n.z*c);}
    world=vec4(p,max(0.,facing.w));
    tint=pigment.rgb;
    kind=floor(pigment.a*255.+.5);
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  fragmentShader: `
  uniform bool daylight;
  uniform sampler2D lettering,foliage;
  ${sprayGLSL}
  varying vec4 world;
  varying vec3 n,tint;
  varying vec2 st;
  flat varying float kind;
  ${atmosphereGLSL}
  ${sunlightGLSL}
  ${lampGLSL}
  float dust(vec2 p){
    vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);
    vec4 h=fract(sin(vec4(0.,1.,57.,58.)+dot(i,vec2(1.,57.)))*4375.85);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
  }
  void main(){
    vec3 p=world.xyz,eye=cameraPosition-p,view=normalize(eye),N=normalize(n);
    if(dot(N,view)<0.)N=-N;
    float range=length(eye),alpha=1.,glow=world.w,gloss=.08,through=0.;
    float close=1.-smoothstep(12.,45.,range);
    vec3 base=tint;
    if(daylight&&kind==${role.needles}.)base*=1.9;
    if(kind==${role.metal}.)gloss=.55;
    if(kind==${role.planks}.){
      float at=st.x/.145,aa=fwidth(at),board=floor(at),edge=abs(fract(at)-.5);
      float groove=smoothstep(.44-aa,.485,edge)*(1.-smoothstep(.25,.9,aa));
      base*=(1.-.55*groove)*(.90+.2*fract(sin(board*12.9)*43.7));
      if(close>0.)base*=1.+close*.10*sin(st.y*7.+board*2.3+3.*sin(st.y*2.1+board));
    }
    if(kind==${role.wood}.&&close>0.)base*=1.-close*.13*(.5+.5*sin(p.x*61.+p.z*57.+4.*sin(p.y*90.+p.x*7.)));
    if(kind==${role.roof}.){
      vec3 boards=vec3(.36,.30,.28)*(.88+.24*dust(p.xz*2.3));
      #ifdef SNOW
      // A dusting of snow, thinner where the boards run warm. It lies here only
      // while it lies on the square too.
      float lie=.5*dust(p.xz*2.3)+.3*dust(p.xz*7.1)+.2*dust(p.xz*19.)*close+.1*(1.-close);
      boards=mix(boards,base*.93,smoothstep(.17,.36,lie)*smoothstep(0.,.4,snowCover));
      #endif
      base=boards;gloss=.04;
    }
    if(kind==${role.sign}.){
      float cell=floor(st.x),row=floor(cell*.5);
      vec2 at=vec2((mod(cell,2.)+fract(st.x))*.5,(row+1.-st.y)/8.);
      base=mix(base,vec3(.95,.86,.62),texture2D(lettering,at).r);
    }
    if(kind==${role.stripes}.){
      float w=st.x*16.,aa=fwidth(w),s=abs(fract(w)-.5)*2.;
      base=mix(vec3(.62,.06,.05),base,smoothstep(.5-aa,.5+aa,s));
      through=.3;
    }
    if(kind==${role.mirror}.){
      vec3 r=reflect(-view,N);
      base=mix(vec3(.30,.27,.24),vec3(1.,.82,.52),.5+.5*sin(r.x*5.+3.*r.y)*sin(r.z*6.+1.));
      gloss=.8;
    }
    if(kind==${role.wire}.){
      // Thinner than a pixel from most places. Cover what it really covers.
      alpha=clamp(.012/max(1e-5,fwidth(st.x)*.006)*.5,0.,1.)*(1.-smoothstep(25.,70.,range));
      if(alpha<.02)discard;
    }
    if(kind==${role.needles}.){
      vec4 m=texture2D(foliage,leafySpray(st,2.));
      vec3 d=m.rgb/max(.03,m.a);
      float wood=smoothstep(.42,.34,d.b),light=clamp(mix((d.b-.4)*1.667,d.b*2.857,wood),0.,1.);
      base=mix(base*(.45+1.15*light),vec3(.20,.14,.10)*(.5+light),wood);
      alpha=clamp(m.a*1.6-.12,0.,1.);
      // Rime on the tips of the needles.
      base=mix(base,vec3(.62,.68,.70),.24*smoothstep(.55,.95,light)*smoothstep(.2,.8,N.y));
      through=.35;gloss=.03;
      if(alpha<.3)discard;
    }
    float sun=max(0.,dot(N,sunVector));
    sun=max(sun,through*(.35+.65*abs(dot(N,sunVector))));
    vec3 c;
    if(daylight){
      if(sun>0.)sun*=exposureAt(p,N,1.);
      c=base*(skyTone*(.80+.20*N.y)+sunTone*sun+.42*glow*glow*vec3(1.,.72,.42));
      c+=gloss*sun*pow(max(0.,dot(N,normalize(view+sunVector))),38.);
    }else{
      // The lamp hangs under the ridge, so the shelves are brighter on top.
      if(kind==${role.planks}.)glow*=.55+.35*min(1.4,st.y);
      vec3 lamps=localLamp(p,N,view,gloss*.8);
      c=base*(vec3(.23,.27,.37)*(.75+.25*N.y)+vec3(.20,.12,.06)*(1.-.4*N.y)+.72*lamps+glow*vec3(1.22,.79,.37));
      if(gloss>.3)c+=base*glow*.7*pow(max(0.,dot(reflect(-view,N),vec3(0.,.8,.6))),6.);
    }
    if(kind==${role.light}.)c=daylight?mix(tint,vec3(.9,.88,.8),.45)*.85:tint*1.6;
    #ifdef SNOW
    if(kind!=${role.light}.&&kind!=${role.needles}.&&glow<.7)c=snowOn(c,N,eye);
    if(kind==${role.needles}.)c=mix(c,c+.16*snowCover*vec3(.8,.9,1.),smoothstep(.3,.9,N.y));
    #endif
    gl_FragColor=vec4(airlight(eye,c),alpha);
  }`,
});

// One point for each bulb. Close up it is a small lit glass with a halo. A
// bulb smaller than a pixel keeps its size and gives its share of light, so
// a street of them melts into a glow and nothing shimmers.
const lens = { value: 1 };
const glow = new T.ShaderMaterial({
  uniforms: { daylight, waveTime, lens, gain: { value: 1 } },
  transparent: true,
  depthWrite: false,
  blending: T.CustomBlending,
  blendEquation: T.AddEquation,
  blendSrc: T.OneFactor,
  blendDst: T.OneMinusSrcAlphaFactor,
  vertexShader: `
  attribute vec4 glass,form;
  uniform float lens,gain;
  varying vec4 lamp;
  varying float sharp;
  ${turning}
  void main(){
    vec3 p=ride(position,form.y,0.);
    vec4 v=viewMatrix*vec4(p,1.);
    float range=max(.3,length(v.xyz)),wide=form.x*.255;
    // Pixels across the halo, six times as wide as the glass.
    float across=lens*wide*6./range,least=2.6;
    float share=min(1.,across/least);
    // A slow, small breath, each at its own pace. A flame is less steady.
    float t=waveTime*(.7+.9*glass.a)+glass.a*40.;
    float breath=1.+.10*sin(t);
    if(form.z>.5)breath=.86+.16*sin(t*7.)*sin(t*4.3+1.)+.08*sin(t*13.);
    sharp=across;
    lamp=vec4(glass.rgb*breath,gain*pow(share,1.15)*exp(-range*.00055));
    if(form.w>0.){
      // The haze over a lit street, only seen from the air.
      across=lens*form.w*25.5/range;
      sharp=0.;
      lamp=vec4(glass.rgb,.50*smoothstep(170.,420.,range)*min(1.,across/least));
      if(daylight||range<170.)lamp.a=0.;
    }
    gl_PointSize=clamp(across,least,72.);
    // Lift the light just off the twig it is tied to.
    gl_Position=projectionMatrix*vec4(v.xyz*(1.-min(.4,.05/range)),1.);
  }`,
  fragmentShader: `
  uniform bool daylight;
  varying vec4 lamp;
  varying float sharp;
  void main(){
    float r=length(gl_PointCoord-.5)*2.;
    if(r>1.)discard;
    float fade=1.-r,aa=2./max(2.,sharp);
    // The glass takes the middle sixth once it is wide enough to see.
    float seen=smoothstep(7.,16.,sharp),body=1.-smoothstep(.17-aa*.5,.17+aa*.5,r);
    if(daylight){
      float cover=body*seen*.85;
      gl_FragColor=vec4(mix(vec3(.66,.60,.46),lamp.rgb,.35)*(.75+.5*fade)*cover,cover);
    }else{
      vec3 blur=lamp.rgb*fade*fade*1.25;
      vec3 crisp=lamp.rgb*(.36*fade*fade*fade+.55*exp(-9.*r))+(lamp.rgb*.35+.75)*body;
      gl_FragColor=vec4(mix(blur,crisp,seen)*lamp.a*1.15,0.);
    }
  }`,
});

// The ground carries baked lamp light, so new lamps need a layer of their own.
// It follows the terrain and brightens what is under it. The first pass
// doubles the paving with its texture, the second adds the warm light, less
// of it where the ground is bright already. Snow is lit by the second alone
// and never burns out.
const spill = (add) => new T.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -2,
  polygonOffsetUnits: -4,
  uniforms: { snowCover },
  blending: T.CustomBlending,
  blendEquation: T.AddEquation,
  blendSrc: add ? T.OneMinusDstColorFactor : T.DstColorFactor,
  blendDst: T.OneFactor,
  vertexShader: `
  attribute float light;
  varying float level,far;
  void main(){
    float range=distance(position,cameraPosition);
    // From the air the lit street turns to gold. The terrain is coarser
    // there, so the layer lies higher.
    far=smoothstep(150.,520.,range);
    level=light*mix(1.,1.9,far);
    gl_Position=projectionMatrix*viewMatrix*vec4(position+vec3(0.,.02+.0006*range+1.2*far,0.),1.);
  }`,
  fragmentShader: `
  varying float level,far;
  uniform float snowCover;
  void main(){
    float w=level*level*(3.-2.*min(1.,level));
    gl_FragColor=vec4(${add ? "min(vec3(.92),mix(mix(vec3(.36,.20,.062),vec3(.58,.36,.13),snowCover),vec3(.80,.43,.09),far)*w)" : "min(vec3(1.),vec3(1.,.70,.36)*w*.95)*(1.-.7*far)*(1.-.9*snowCover)"},0.);
  }`,
});
function poolGeometry(pools, twice) {
  const { position, light, index } = lightPools(pools, heightAt, { twice });
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(position, 3));
  geometry.setAttribute("light", new T.BufferAttribute(light, 1));
  geometry.setIndex(new T.BufferAttribute(index, 1));
  // The shader lifts the light, the more the farther off.
  const boxes = surveyBounds(position, 3, index);
  for (let i = 4; i < boxes.length; i += 6) boxes[i] += 2;
  return { geometry, boxes };
}
function lightLayer(scene, pools) {
  const passes = [spill(false), spill(true)];
  // A mesh for each pass, as only one with a single material is cut to the view in one draw.
  const levels = (touchScreen ? [false, true] : [false]).map((twice) => {
    const { geometry, boxes } = poolGeometry(pools, twice);
    return passes.map((material, k) => {
      const mesh = new T.Mesh(geometry, material);
      mesh.name = "christmas-ground";
      mesh.visible = false;
      // Before the bulbs and every other transparent thing.
      mesh.renderOrder = k ? drawOrder.christmasWarmth : drawOrder.christmasGround;
      clipSurvey(mesh, boxes, undefined, true);
      return mesh;
    });
  }), meshes = levels.flat();
  scene.add(...meshes);
  return {
    meshes,
    show(on, high) {
      const level = high ? levels.length - 1 : 0;
      levels.forEach((pair, i) => { for (const mesh of pair) mesh.visible = on && i === level; });
    },
  };
}

function paintSigns() {
  const canvas = document.createElement("canvas"), rows = 8;
  canvas.width = 512;
  canvas.height = 32 * rows;
  const g = canvas.getContext("2d", { willReadFrequently: true });
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = "700 25px Georgia, serif";
  g.letterSpacing = "2px";
  signs.forEach((name, i) => g.fillText(name, 128 + 256 * (i % 2), 32 * (i >> 1) + 17, 236));
  const pixels = g.getImageData(0, 0, canvas.width, canvas.height).data;
  const map = pictureOnly(new T.DataTexture(Uint8Array.from({ length: pixels.length / 4 }, (_, i) => pixels[4 * i]), canvas.width, canvas.height, T.RedFormat));
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

// What turns is no part of the image that a resting view collects, see
// temporal.js. Everything else of these materials is shared.
const turned = (material) => Object.assign(material.clone(), { uniforms: material.uniforms, defines: { ...material.defines, MOVES: 1 } });

function site(name, scene, { position, facing, pigment, st, motion, index, coarse, large, bulbs, glass }, near) {
  // `show` lives on, so it must not hold the lists.
  const count = index.length;
  const parts = [], turns = motion.some(Boolean), own = turns ? turned : (material) => material;
  if (index.length) {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.BufferAttribute(position, 3));
    geometry.setAttribute("facing", new T.BufferAttribute(facing, 4, true));
    geometry.setAttribute("pigment", new T.BufferAttribute(pigment, 4, true));
    geometry.setAttribute("uv", new T.BufferAttribute(st, 2));
    geometry.setAttribute("motion", new T.BufferAttribute(motion, 2, true));
    geometry.setIndex(new T.BufferAttribute(index, 1));
    cardOnly(geometry);
    const mesh = inWorldCoordinates(new T.Mesh(geometry, own(solid)));
    mesh.name = "christmas-" + name;
    mesh.layers.enable(1);
    parts.push(mesh);
  }
  const cloud = bulbs.length ? bulbCloud(name, scene, spreadBulbs(bulbs, glass), own) : null;
  if (count) scene.add(...parts);
  const { center, radius } = cloud?.sphere ?? parts[0].geometry.boundingSphere, mesh = count ? parts[0] : null;
  return {
    // The lists go once they are joined with those of the other streets.
    take() { const spread = cloud?.spread; if (cloud) cloud.spread = undefined; return spread; },
    // All but the carousel stands still.
    fixed: mesh && !turns ? [mesh] : [],
    // `joined`: the bulbs are drawn with those of the other streets.
    show(eye, on, joined = false) {
      const range = Math.max(0, eye.distanceTo(center) - radius);
      cloud?.show(range, on && !joined);
      if (!mesh) return;
      // Garlands and lanterns are half a metre high. On a phone they go below three pixels.
      const tiny = touchScreen && large < coarse && .5 * lens.value < 3 * range;
      mesh.visible = on && range < 1500 && (large > 0 || !tiny);
      mesh.geometry.setDrawRange(0, tiny ? large : range < near ? count : coarse);
    },
  };
}
// The bulbs of one place in one draw.
function bulbCloud(name, scene, spread, own = (material) => material) {
  const { bulbs, glass } = spread, all = { haze: spread.haze, wide: spread.wide, count: bulbs.length / 3 };
  const cloud = new T.BufferGeometry(), looks = new T.InterleavedBuffer(glass, 8);
  cloud.setAttribute("position", new T.BufferAttribute(bulbs, 3));
  cloud.setAttribute("glass", new T.InterleavedBufferAttribute(looks, 4, 0, true));
  cloud.setAttribute("form", new T.InterleavedBufferAttribute(looks, 4, 4, true));
  cardOnly(cloud);
  // Each street has its own share of bulbs, and all else with the others in common.
  const paint = own(glow.clone()), gain = { value: 1 };
  paint.uniforms = { ...glow.uniforms, gain };
  const points = inWorldCoordinates(new T.Points(cloud, paint));
  points.name = "christmas-lights-" + name;
  points.renderOrder = drawOrder.bulbs;
  // Some of them are haze, up to 25 m wide.
  let widest = 2;
  for (let i = 7; i < glass.length; i += 8) widest = Math.max(widest, glass[i] / 20);
  cloud.computeBoundingBox();
  cloud.boundingBox.expandByScalar(widest);
  const sphere = cloud.boundingSphere.clone();
  cloud.boundingSphere.radius += widest;
  points.userData.roomy = true;
  alsoHidden.add(points);
  scene.add(points);
  return {
    spread, sphere,
    show(range, on) {
      points.visible = on && range < 5200 && (lampsLit() || range < 60);
      const drawn = bulbsDrawn(all, range, lens.value);
      cloud.setDrawRange(0, drawn.count);
      gain.value = drawn.light;
    },
  };
}

const tree = 0, fir = 1, wreath = 2, lantern = 3;
export async function christmas(scene, wanted) {
  await loadCentre();
  const sites = [], lamps = [], lamp = (x, z, height) => lamps.push(x, heightAt(x, z) + height, z);
  // Pools of light on the ground: x, z, radius, strength.
  const pools = [];
  // Building every site takes some hundred milliseconds. Give way to the frame
  // loop in between.
  let since = performance.now();
  const breathe = async () => {
    if (performance.now() - since < 5) return;
    await new Promise((resolve) => setTimeout(resolve));
    since = performance.now();
  };
  const build = async (name, near, fill) => {
    await uploadSlot();
    const b = batch(), later = [];
    await fill(b, (task) => later.push(task));
    b.detail();
    for (const task of later) {
      await breathe();
      task();
    }
    const done = b.done();
    if (done.index.length + done.bulbs.length) sites.push(site(name, scene, done, near));
  };
  lettering.value = paintSigns();
  await build("square", 85, async (b, detail) => {
    for (const [i, row] of huts.entries()) {
      await breathe();
      detail(addHut(b, row, heightAt(row.x, row.z), i));
    }
    const ground = heightAt(spruce.x, spruce.z);
    detail(addSpruce(b, spruce.x, ground, spruce.z, spruce.height, 4.5));
    addPresents(b, spruce.x, ground, spruce.z, spruce.radius - 0.5);
  });
  await build("carousel", 85, async (b) => addCarousel(b, carousel.x, heightAt(carousel.x, carousel.z), carousel.z));
  // Some of the huts light people and walls, all of them their own paving.
  huts.forEach(({ x, z, yaw }, i) => {
    const u = x - 2 * Math.sin(yaw), v = z + 2 * Math.cos(yaw);
    if (i % 6 === 1) lamp(u, v, 3.1);
    pools.push([u, v, 5.2, 0.5]);
  });
  pools.push([spruce.x, spruce.z, 11, 0.95], [carousel.x, carousel.z, 10.5, 1]);
  lamp(spruce.x, spruce.z + 3, 5);
  lamp(carousel.x, carousel.z, 3.4);
  // Streets come in pieces, so that one of them does not make all others near, and what
  // is out of view or behind houses is left out.
  const middle = ([x, z, u, v]) => [(x + u) / 2, (z + v) / 2], first = sites.length;
  for (const rows of plots(plan.garlands, middle, 80)) await build("streets", 260, async (b) => {
    b.small();
    for (const [row, i] of rows) {
      await breathe();
      const [x, z, u, v, grand] = row, ground = heightAt((x + u) / 2, (z + v) / 2);
      addGarland(b, row, ground, i);
      lamp((x + u) / 2, (z + v) / 2, 7);
      for (const t of grand ? [0.15, 0.5, 0.85] : [0.3, 0.7])
        pools.push([x + (u - x) * t, z + (v - z) * t, grand ? 15 : 9, grand ? 0.46 : 0.34]);
    }
  });
  const dense = compactDevice() ? 2 : 1;
  const spruceTop = [stationSpruce.x, stationSpruce.z];
  const things = [...plan.trees.map((row) => [tree, row]), [fir, spruceTop], ...plan.wreaths.map((row) => [wreath, row]), ...plan.lanterns.map((row) => [lantern, row])];
  for (const rows of plots(things, ([, row]) => row, 80)) await build("centre", 200, async (b, detail) => {
    for (const [[kind, row], i] of rows) {
      if (kind !== tree || i % dense) continue;
      await breathe();
      addTreeLights(b, row, heightAt(row[0], row[1]));
      if (i % 3 === 0) lamp(row[0], row[1], 5.5);
      pools.push([row[0], row[1], 6.5, 0.32]);
    }
    const of = (wanted) => rows.filter(([[kind]]) => kind === wanted).map(([[, row]]) => row);
    if (of(fir).length) {
      const { x, z, height } = stationSpruce;
      detail(addSpruce(b, x, heightAt(x, z), z, height, 3.4, { bulbs: 950, baubles: 60, seed: 3 }));
    }
    b.small();
    if (of(fir).length) {
      const { x, z, radius } = stationSpruce;
      addPresents(b, x, heightAt(x, z), z, radius - 0.4);
      lamp(x + 2, z + 2, 4.5);
      pools.push([x, z, 9.5, 0.9]);
    }
    for (const row of of(wreath)) addWreath(b, row, heightAt(row[0], row[1]));
    for (const [x, z, nx, nz] of of(lantern))
      for (const s of [-1.25, 1.25]) addLantern(b, x + nx * 0.42 - nz * s, heightAt(x, z), z + nz * 0.42 + nx * s);
  });
  await breathe();
  const pieces = new Set(sites.slice(first)), together = bulbCloud("together", scene, joinBulbs([...pieces].map((piece) => piece.take()).filter(Boolean)));
  for (const [x, z, nx, nz] of plan.lanterns) pools.push([x + nx * 0.6, z + nz * 0.6, 2.6, 0.55]);
  await uploadSlot();
  const ground = lightLayer(scene, pools);
  const grid = footprintGrid();
  for (const frame of solidFrames()) grid.add({ ...frame, y: heightAt(frame.x, frame.z) });
  const entry = { key: "christmas", x: 0, y: 0 }, pixels = new T.Vector2();
  let shown = false;
  function set(on) {
    if (on === shown) return;
    shown = on;
    publishFootprints("christmas", on ? grid.near : null);
    walkers(entry, null);
    if (on) walkers(entry, [], marketFolk(prepareWalkers, entry, { huts, carousel, spruce, statue }));
    addStreetLamps(on ? lamps : []);
    invalidateSun();
  }
  return (camera, ms, renderer) => {
    const on = wanted || isChristmas(ms);
    set(on);
    // The fixed day and night have no date of their own and stay in leaf.
    if (on && season.value[0]) season.value.set([0, 0]);
    lens.value = renderer.getDrawingBufferSize(pixels).y * (renderer.drawnShare || 1) * 0.5 * camera.projectionMatrix.elements[5];
    const eye = camera.position, joined = eye.y > 300;
    for (const row of sites) row.show(eye, on, joined && pieces.has(row));
    together.show(Math.max(0, eye.distanceTo(together.sphere.center) - together.sphere.radius), on && joined);
    ground.show(on && lampsLit(), eye.y > 420);
    // Light on the ground belongs under the bare trees in a cached view, and
    // over the foot of the spruce, as in any other.
    if (ground.meshes[0].parent !== terrainLayer) terrainLayer.add(...ground.meshes, ...sites.flatMap((row) => row.fixed));
  };
}
