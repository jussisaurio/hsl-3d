import * as T from "three";
import { cloudGround, cloudMatter, cloudSky, deck, earth, skyRayGLSL, skyShare } from "./cloud-sky.js";
import { cloudNoise, noiseSize } from "./cloud-noise.js";
import { compactDevice, touchScreen } from "./device.js";
import { workerJob } from "./infrastructure/worker-job.js";
import { celestial, sky } from "./lighting.js";
import { placed } from "./weather-air.js";
import { linkPasses } from "./presentation/program-ready.js";

// Clouds with volume, marched through a block of noise into two maps: the sky
// as it looks from the ground, and the sun that reaches the ground. One tile of
// a map each frame, so that no frame notices. A finished map fades in over the
// last one, and the next is begun when it has.
//
// Kilometres and kilometres of height above the sea in here.
const matter = `
uniform highp sampler3D noise;
uniform vec4 deck;    // underside, top, share of the sky (above 1 without a gap), 0 heaps to 1 sheet
uniform vec4 matter;  // thickness of the fog in it, how it is grouped, age, veil of ice above
uniform vec2 eye,drift;
uniform vec4 showerA,showerB; // metres
const float ground=${earth}.;
float height(vec3 p){return p.y+dot(p.xz-eye,p.xz-eye)*${(0.5 / earth).toFixed(9)};}
// The far view of a cloud, without its cauliflower. x: matter, y: height in the deck
vec2 body(vec3 p){
 float h=(height(p)-deck.x)/(deck.y-deck.x);
 if(h<=0.||h>=1.)return vec2(0.,h);
 vec2 at=p.xz-drift;
 float group=textureLod(noise,vec3(at/23.,.31+.02*matter.z),0.).r;
 float share=min(deck.z,1.)+(group-.5)*matter.y;
 // A shower falls out of a cloud of its own.
 if(showerA.w>0.)share=max(share,1.15-.75*smoothstep(.75,1.7,distance(p.xz*1e3,showerA.xy)/showerA.z));
 if(showerB.w>0.)share=max(share,1.15-.75*smoothstep(.75,1.7,distance(p.xz*1e3,showerB.xy)/showerB.z));
 share=clamp(share,0.,1.1);
 // Heaps are smaller than the bulges of a sheet.
 float wide=mix(4.3,6.1,deck.w);
 // Two sizes that never meet again keep the pattern from showing.
 vec2 turned=vec2(dot(at,vec2(.83,.56)),dot(at,vec2(-.56,.83)));
 float form=textureLod(noise,vec3(at.x/wide,h*.23*(1.+.5*deck.w)+matter.z*.11,at.y/wide),0.).r;
 form=.70*form+.30*textureLod(noise,vec3(turned.x/(.553*wide),h*.21+.5+matter.z*.13,turned.y/(.553*wide)),0.).r;
 // A heap stands on a flat base and narrows upwards. A sheet is even.
 float need=1.-share+mix(.52*h*h+.14*h,.25*abs(h-.35),deck.w);
 float d=(form-need)*mix(2.3,2.,deck.w);
 return vec2(clamp(d,0.,1.)*smoothstep(0.,mix(.045,.30,deck.w),h-(1.-form)*.45*deck.w),h);
}
// lod: 0 where a texel of the larger noise, thirty metres, is worth drawing.
float cloud(vec3 p,float lod){
 vec2 b=body(p);
 if(b.x<=0.)return 0.;
 vec3 at=vec3(p.x-drift.x,p.y,p.z-drift.y);
 float fine=.58*textureLod(noise,at/1.37+vec3(0.,.17*matter.z,0.),lod).g;
 fine+=.42*textureLod(noise,at.zxy/.47+vec3(0.,.5*matter.z,0.),lod+.7).g;
 // Wisps hang below, heaps swell above.
 fine=mix(1.-fine,fine,smoothstep(.0,.22,b.y));
 // Little is eaten from the base of a heap, which stays flat.
 float d=b.x-(1.-b.x)*(1.-fine)*mix(.74*smoothstep(-.10,.15,b.y),.30,deck.w);
 d=max(d,1.7*(deck.z-1.)*smoothstep(.12,.55,b.y)*smoothstep(1.,.6,b.y));
 // Thin at the rim, so that it ends in wisps.
 d=clamp(d/mix(.5,.9,deck.w),0.,1.);
 return d*d*(1.6-.6*d)*matter.x;
}
`;
const vertexShader = "varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";
const viewGLSL = (steps) => `
precision highp float;
varying vec2 st;
uniform vec4 tile;
uniform vec3 lamp;
${matter}
${skyRayGLSL}
float reach(float y,float up){return ground*(sqrt(y*y+2.*up/ground)-y);}
// How deep the light has to come: optical depth from here towards the lamp.
float depthTo(vec3 p,float lod){
 float sum=0.,step=.045,t=step*.6;
 for(int i=0;i<6;i++){
  sum+=cloud(p+lamp*t,max(lod,min(3.,float(i)*.5)))*step;
  t+=step*(.5+.85);
  step*=1.7;
 }
 return sum;
}
void main(){
 vec2 at=(tile.xy+st*tile.zw);
 vec3 ray=rayAt(at);
 float from=reach(ray.y,deck.x),to=min(reach(ray.y,deck.y),from+34.);
 vec3 start=vec3(eye.x,0.,eye.y);
 float noisy=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
 float left=1.;
 vec3 light=vec3(0.);
 // Long strides through clear air, short ones from where a cloud begins.
 float stride=(to-from)/${steps}.,fine=max(.03,max(stride*.14,from*.009)),t=from+noisy*stride,pace=fine;
 bool near=false,inside=false;
 int clear=0;
 for(int i=0;i<${3 * steps};i++){
  if(t>to)break;
  vec3 p=start+ray*t;
  if(!near){
   if(body(p).x>0.){near=true;clear=0;t=max(from,t-stride*(.5+.5*noisy));}
   else t+=stride;
   continue;
  }
  float lod=max(0.,log2(t*.07)),d=cloud(p,lod);
  fine=max(fine,.014*t);
  if(d<=0.){if(++clear>9)near=false;inside=false;t+=fine;continue;}
  clear=0;
  if(!inside){
   // Find the skin itself, or every texel lights another depth of it.
   float a=max(from,t-fine),b=t;
   for(int k=0;k<4;k++){float c=.5*(a+b);if(cloud(start+ray*c,lod)>0.)b=c;else a=c;}
   inside=true;
   pace=.03;
   t=b+.4*pace;
   p=start+ray*t;
   d=cloud(p,lod);
  }
  float h=(height(p)-deck.x)/(deck.y-deck.x);
  float deep=depthTo(p,lod);
  // Light that has been scattered many times gets further, and weaker.
  float sun=.46*exp(-deep)+.28*exp(-.22*deep)+.26*exp(-.035*deep);
  // Folds are darker than bulges: less light has gathered in thin matter.
  sun*=mix(.74,1.,smoothstep(.0,.7,d/matter.x));
  // Skylight comes from above, through what lies there.
  float over=cloud(p+vec3(0.,.10,0.),lod+1.)*.16+cloud(p+vec3(0.,.32,0.),lod+2.)*.30;
  float open=(.47+.44*exp(-.34*over)+.09*h)*(1.-.18*d/matter.x);
  float below=exp(-mix(2.4,3.2,deck.w)*h);
  float pass=exp(-d*pace);
  light+=left*(1.-pass)*vec3(sun,open,below);
  left*=pass;
  t+=pace;
  // Deep inside nothing changes much.
  pace=min(pace*(1.22+.16*noisy),fine);
  if(left<.012){left=0.;break;}
 }
 // A closed deck has no gap, wherever the steps ran out.
 if(deck.z>1.){light=left<.9?light/(1.-left):vec3(.12,.62,.5);left=0.;}
 // Seen from below, a sheet is a pattern of thick and thin.
 if(deck.w>0.){
  vec2 q=(start+ray*from).xz-drift;
  float lod=max(0.,log2(from*.05));
  float relief=.62*textureLod(noise,vec3(q.x/5.3,.13+matter.z*.09,q.y/3.9),lod).r+.38*textureLod(noise,vec3(q.y/1.7,.57+matter.z*.15,q.x/2.3),lod).r;
  light*=1.+deck.w*.62*(smoothstep(.1,.9,relief)-.5);
 }
 // Ice, eight kilometres up: combed by the wind, thin enough to see through.
 if(matter.w>0.&&left>0.){
  vec2 q=(start+ray*reach(ray.y,8.)).xz-eye-(drift-eye)*8./deck.x;
  vec2 comb=vec2(dot(q,vec2(.86,.51)),dot(q,vec2(-.51,.86)));
  float bend=textureLod(noise,vec3(comb/71.,.77),0.).r;
  comb.y+=3.5*bend;
  float bank=textureLod(noise,vec3(comb/vec2(118.,74.),.42+.01*matter.z),0.).r;
  float hair=textureLod(noise,vec3(comb/vec2(46.,9.),.12),0.).r*.55+textureLod(noise,vec3(comb/vec2(21.,3.1),.61),0.).g*.45;
  float a=matter.w*smoothstep(.46,.95,bank)*smoothstep(.30,.95,hair*(.55+.6*bank))*.62;
  light+=left*a*vec3(.92,1.,.35);
  left*=1.-a;
 }
 gl_FragColor=vec4(light,1.-left);
}`;
const shadeGLSL = `
precision highp float;
varying vec2 st;
uniform vec4 tile;
uniform vec3 lamp;
uniform float side;
uniform sampler2D last;
uniform vec2 shift;
${matter}
void main(){
 vec2 at=eye+(tile.xy+st*tile.zw-.5)*side;
 vec3 slope=vec3(lamp.x/lamp.y,1.,lamp.z/lamp.y);
 float gap=(deck.y-deck.x)/10.,sun=0.;
 // Wide and soft at the edge: light also comes round it, out of the cloud.
 for(int k=0;k<5;k++){
  vec2 aside=k==4?vec2(0.):.13*vec2(k<2?1:-1,k%2==0?1:-1);
  float sum=0.;
  for(int i=0;i<10;i++)sum+=cloud(vec3(at.x+aside.x,0.,at.y+aside.y)+slope*(deck.x+(float(i)+.5)*gap),2.);
  sun+=.2*exp(-sum*gap*length(slope)*.35);
 }
 // Red keeps what is on show, seen from where this map stands.
 at=clamp(tile.xy+st*tile.zw+shift,.003,.997);
 gl_FragColor=vec4(textureLod(last,vec2(mix(${skyShare.toFixed(8)},1.,at.x),at.y),0.).g,sun,0.,1.);
}`;

const triangle = new T.BufferGeometry();
triangle.setAttribute("position", new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const camera = new T.Camera();
function pass(fragmentShader, uniforms) {
  const mesh = new T.Mesh(triangle, new T.ShaderMaterial({
    vertexShader, fragmentShader, uniforms, depthTest: false, depthWrite: false,
  }));
  mesh.frustumCulled = false;
  return mesh;
}

// Whether two readings would give skies that differ at a glance.
const deckApart = (a, b) => Math.abs(a.share - b.share) > .1 || Math.abs(a.sheet - b.sheet) > .2 || Math.abs(a.low - b.low) > .2;
// Seconds for the next sky to fade in. After a jump of the clock it is over
// within the 90 frames that tools/stage.js waits, or two pages at one instant
// would still show their different pasts.
const turning = 1.6, turningBack = .7;
// Where the wind starts, in kilometres. From here the usual sky of an opening
// shades 27 % of the centre in June, 23 % on a December noon and 13 % in
// February. At zero no shadow comes for an hour.
const origin = new T.Vector2(-9, -19);
export async function createClouds(renderer, { compact = compactDevice(), touch = touchScreen } = {}) {
  const wide = compact ? 1728 : 3456, tall = compact ? 384 : 768;
  const columns = compact ? 8 : 15, rows = compact ? 8 : 16, side = 24;
  let data;
  try {
    data = await workerJob(() => new Worker(new URL("./clouds.worker.js", import.meta.url), { type: "module" }));
  } catch {
    data = cloudNoise();
  }
  const noise = new T.Data3DTexture(data, noiseSize, noiseSize, noiseSize);
  noise.format = T.RGFormat;
  noise.wrapS = noise.wrapT = noise.wrapR = T.RepeatWrapping;
  noise.minFilter = T.LinearMipmapLinearFilter;
  noise.magFilter = T.LinearFilter;
  noise.generateMipmaps = true;
  noise.unpackAlignment = 1;
  noise.needsUpdate = true;
  cloudMatter.value = noise;
  const sheet = () => new T.WebGLRenderTarget(wide, tall, {
    depthBuffer: false, magFilter: T.LinearFilter, minFilter: T.LinearMipmapLinearFilter, generateMipmaps: true,
  });
  const u = {
    noise: { value: noise }, deck: { value: new T.Vector4() }, matter: { value: new T.Vector4() },
    eye: { value: new T.Vector2() }, drift: { value: new T.Vector2() }, lamp: { value: new T.Vector3() },
    tile: { value: new T.Vector4() }, side: { value: side }, showerA: { value: new Float32Array(4) }, showerB: { value: new Float32Array(4) }, last: { value: null }, shift: { value: new T.Vector2() },
  };
  const view = pass(viewGLSL(compact ? 36 : 64), u), shade = pass(shadeGLSL, u);
  const maps = [sheet(), sheet()];
  await linkPasses(renderer, [view, shade], camera, maps[0]);

  // How far the wind has carried everything, in kilometres. The clock alone
  // decides it, so the same instant always has the same clouds.
  const wind = new T.Vector2(), here = new T.Vector2(), speed = new T.Vector2(), offset = new T.Vector2();
  // When and where each map saw the sky. The first is on show.
  let marks = [], step = 0, turn = 1, shown = 0, last, hurry = true, back = false, now = 0;
  // A tile costs a phone as much as half the city. So a finished map stays for
  // a while there, and only the wind moves it. A new sky does not wait for that.
  const pause = touch ? 10 : 0;
  let since = 0, beat = 0;
  // How many tiles this picture draws. A phone never draws more than one, and
  // that in every second picture unless somebody waits for the sky.
  const share = () => {
    const wanted = back || marks[1]?.back ? 7 : hurry ? 4 : 1;
    return !touch ? wanted : wanted > 1 ? 1 : ++beat % 2;
  };
  const count = columns * rows, shades = 8;
  function blow(jumped) {
    const before = wind.clone(), { windX, windZ } = deck.asked;
    if (jumped) offset.set(0, 0);
    // A new wind takes over where the last one left the clouds.
    else if (speed.x !== windX || speed.y !== windZ) offset.x += (speed.x - windX) * now, offset.y += (speed.y - windZ) * now;
    speed.set(windX, windZ);
    wind.copy(speed).multiplyScalar(now).add(offset).multiplyScalar(.001).add(origin);
    // What is on show stays where it is.
    if (jumped) marks[0]?.wind.add(wind).sub(before);
  }
  // Another sky than the one on show, or on its way, was asked for.
  function outdated() {
    const mark = step ? marks[1] : marks[0];
    if (!mark) return false;
    const [x, y, z] = lamp();
    return mark.deck !== deck.asked && deckApart(mark.deck, deck.asked) || mark.eye.distanceTo(here) > 2 ||
      mark.lamp[0] * x + mark.lamp[1] * y + mark.lamp[2] * z < .985;
  }
  const lamp = () => sky.sunRay.value[1] > -.07 ? sky.sunRay.value : celestial.moonRay.value;
  function begin() {
    const { share, sheet: even, low, high, thick, groups, ice } = deck.asked;
    u.deck.value.set(low, high, share, even);
    u.matter.value.set(thick, groups, now / 330, ice);
    u.eye.value.copy(here);
    u.drift.value.copy(wind);
    // A map takes many frames. The cloud must not move between its tiles.
    u.showerA.value.set(placed.showerA.value);
    u.showerB.value.set(placed.showerB.value);
    const light = lamp();
    u.lamp.value.set(...light);
    marks[1] = { back, eye: here.clone(), wind: wind.clone(), low: low + .15, deck: deck.asked, lamp: [...light] };
    back = false;
    const before = marks[0] ?? marks[1];
    u.last.value = maps[0].texture;
    u.shift.value.copy(before.wind).sub(wind).add(here).sub(before.eye).divideScalar(side);
  }
  // A tile of the strip that starts at `left` and is `share` of the map wide.
  function draw(mesh, left, share, x, y, w, h) {
    const to = maps[1];
    // Mipmaps once, with the last tile.
    to.texture.generateMipmaps = step === count + shades - 1;
    to.viewport.set((left + x * share) * wide, y * tall, w * share * wide, h * tall);
    to.scissor.copy(to.viewport);
    to.scissorTest = true;
    u.tile.value.set(x, y, w, h);
    const before = renderer.getRenderTarget(), clear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setRenderTarget(to);
    renderer.render(mesh, camera);
    renderer.setRenderTarget(before);
    renderer.autoClear = clear;
  }
  function work() {
    if (!step) begin();
    if (step < count) {
      draw(view, 0, skyShare, (step % columns) / columns, Math.floor(step / columns) / rows, 1 / columns, 1 / rows);
    } else {
      const row = step - count, lamp = u.lamp.value, y = lamp.y;
      // Shadows of a sun on the horizon would leave the map.
      lamp.y = Math.max(y, .1);
      draw(shade, skyShare, 1 - skyShare, 0, row / shades, 1, 1 / shades);
      lamp.y = y;
    }
    if (++step < count + shades) return;
    step = 0;
    hurry = false;
    turn = 0;
    cloudSky.cloudNow.value = maps[0].texture;
    cloudSky.cloudNext.value = maps[1].texture;
    if (!marks[0]) { turn = 1; settle(); }
  }
  function settle() {
    // The next one is all that shows now. Its place is free for another.
    maps.reverse();
    marks = [marks[1]];
    since = now;
    cloudSky.cloudNow.value = cloudSky.cloudNext.value = maps[0].texture;
  }
  // `seen` is false below the ground: the wind goes on, but no tile is drawn.
  return function update(at, position, seen = true) {
    const gone = (at - last) / 1000;
    last = at;
    now = at / 1000;
    // The clock jumps when a tab has slept, for example, and at the start.
    const jumped = !(gone >= 0 && gone <= 3), dt = Math.min(Math.max(gone, 0) || 0, .5);
    if (jumped && turn < 1) { turn = 1; settle(); }
    blow(jumped);
    here.set(position.x, position.z).multiplyScalar(.001);
    if (turn < 1) {
      turn = Math.min(1, turn + dt / (marks[1].back ? turningBack : turning));
      if (turn === 1) settle();
    } else {
      // One that is late already may finish first, or none ever would.
      if (jumped || !hurry && outdated()) { step = 0; hurry = true; back ||= jumped && marks.length > 0; }
      const resting = !seen || !step && !hurry && now - since < pause;
      for (let i = resting ? 0 : share(); i > 0 && turn === 1; i--) work();
    }
    if (marks[0]) shown = Math.min(1, shown + dt / .8);
    const [a, b = a] = turn < 1 ? marks : [marks[0]];
    const height = b?.low;
    if (!a) { cloudSky.cloudBlend.value.y = cloudGround.cloudFrame.value.w = 0; return; }
    const from = (m) => [(here.x - m.eye.x - wind.x + m.wind.x) / height, (here.y - m.eye.y - wind.y + m.wind.y) / height];
    cloudSky.cloudDrift.value.set(...from(a), ...from(b));
    cloudSky.cloudWind.value.copy(here).sub(wind).divideScalar(height);
    const blend = cloudSky.cloudBlend.value;
    blend.set(turn * turn * (3 - 2 * turn), shown, (2 * height) / earth, blend.w);
    // From metres to the map, whose middle has moved with the wind.
    const g = marks.at(turn < 1 ? 1 : 0), scale = 1 / side;
    const [, up] = sky.sunRay.value;
    cloudGround.cloudFrame.value.set(
      .5 - (g.eye.x + wind.x - g.wind.x) * scale, .5 - (g.eye.y + wind.y - g.wind.y) * scale, scale * .001,
      shown * T.MathUtils.smoothstep(up, 0, .1));
    cloudGround.cloudTurn.value = blend.x;
  };
}
