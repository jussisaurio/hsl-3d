import { linkReady } from "./optics.js";
import { fleetBodies } from "./domain/fleet.js";
import { latitude, longitude } from "./domain/grid.js";
import * as T from "three";
import { rainCover } from "./rain-cover.mjs";
import { rainSplash } from "./rain-splash.mjs";
import { rainVeil } from "./rain-veil.mjs";
import { tyreSpray } from "./tyre-spray.mjs";
import { umbrellas } from "./umbrellas.mjs";
import { seenUniforms } from "./wet-street.js";
import { intensity } from "./fmi-weather.mjs";
import { sky } from "./lighting.js";
import { cityHouses } from "./city-light.js";
import { lampUniforms } from "./street-irradiance.js";
import { foggy } from "./weather-air.js";
import { lampAir, lampAirGLSL } from "./finish.js";
import { lightAir, prepareLampAir, rest } from "./lamp-air.js";

// Fixed world-space cubes of 11, 22 and 44 m, repeated at the camera's
// nearest periodic image. Fade before crossing an edge. Drift wraps at the
// largest. Latitude/longitude are the actual eye's ground coordinates,
// never the tracked target.
const side = 44;
const maxAge = 30 * 60 * 1000;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const tau = 2 * Math.PI;
const origin = { x: 0, y: 0, z: 0 };

export function conditions(grid, station, latitude, longitude, now, preview) {
  const rate = preview
    ? preview.rate
    : intensity(grid, latitude, longitude, now);
  if (!Number.isFinite(rate) || rate <= 0) return null;
  const fresh = station && station.time <= now && now - station.time <= maxAge;
  const reading = preview ?? (fresh ? station : null);
  const { t2m, ws_10min, wd_10min } = reading || {};
  const wind =
    Number.isFinite(ws_10min) &&
    ws_10min > 0 &&
    Number.isFinite(wd_10min) &&
    wd_10min >= 0 &&
    wd_10min <= 360
      ? Math.min(ws_10min, 25)
      : 0;
  const from = wind ? (wd_10min * tau) / 360 : 0;
  // Station temperature is a proxy for phase, not measured precipitation
  // type. No station means generic liquid rendering without inferred wind.
  const snow = Number.isFinite(t2m) ? clamp((2 - t2m) / 3, 0, 1) : 0;
  return {
    rate,
    snow,
    windX: -Math.sin(from) * wind,
    windZ: Math.cos(from) * wind,
    source: preview ? "Preview" : "Radar",
    hasStation: !!fresh && !preview,
  };
}

export function atEye(grid, station, eye, now = Date.now(), preview = null) {
  const lat = latitude(eye.z), lon = longitude(eye.x);
  return conditions(grid, station, lat, lon, now, preview);
}

export function density(rate) {
  return Number.isFinite(rate) && rate > 0
    ? Math.min(1, Math.sqrt(rate / 10))
    : 0;
}

const vertexShader = `
attribute vec4 seed;
uniform sampler2D coverMap,seenImage,houseTops,lampField;
uniform highp sampler3D airLight;
uniform vec3 houseFrame;
uniform float seenReady;
uniform vec2 coverOrigin,lampCorner;
uniform vec2 wind;
uniform vec2 drift;
uniform vec2 viewport;
uniform float cycle;
uniform float flurry;
uniform float mixSnow;
uniform float brightness;
uniform float densityAlpha;
uniform float exclusion;
uniform vec3 shade;
uniform float lamps;
uniform vec4 cabinBox;
uniform vec2 forwardDir;
varying vec4 particle;
varying vec4 tint;
${lampAirGLSL}
void main(){
 float snow=1.0-step(mixSnow,seed.w);
 float variant=fract(seed.w*93.71);
 float size=fract(seed.w*19.07);
 // Three nested cubes. Few flakes fall close by and many further out, and
 // each cube moves across the view at its own pace.
 float pick=fract(seed.w*41.3);
 float box=22.0*(pick<mix(0.0,0.22,snow)?0.5:pick>mix(0.62,0.60,snow)?2.0:1.0);
 float scale=box/22.0;
 // Integer cycle counts make a 44 second phase reset continuous. The
 // resulting speeds are 7–9 m/s for drops and 0.7–1.6 m/s for flakes.
 float cycles=snow>0.5?floor(mix(1.4,3.2,variant)/scale+0.5):floor((14.0+variant*5.0)/scale+0.5);
 cycles=max(1.0,cycles);
 vec3 delta=seed.xyz*box+vec3(drift.x,-box*fract(cycle*cycles),drift.y);
 if(snow>0.5){
   float phase=flurry*(1.0+floor(variant*3.0))+seed.x*6.2831853;
   delta.xz+=vec2(sin(phase),cos(phase+seed.z*6.2831853))*(0.16+0.22*size);
 }
 // Centre the cube ahead of the lens. Around the eye itself nine drops in
 // ten would fall out of view.
 vec3 ahead=-0.33*box*vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
 vec3 inside=mod(delta-cameraPosition-ahead+0.5*box,box)-0.5*box;
 vec3 relative=inside+ahead;
 // Eddies as wide as a street carry whole swarms of flakes along.
 vec2 eddy=(relative.xz+cameraPosition.xz)*.41+relative.y*.23+cameraPosition.y*.23;
 relative.xz+=snow*(.22+.035*length(wind))*vec2(sin(eddy.y+flurry),cos(eddy.x-flurry));
 vec3 eye=mat3(viewMatrix)*relative;
 float r2=dot(relative,relative);
 float nearFalloff=smoothstep(exclusion*exclusion,(exclusion+0.75)*(exclusion+0.75),r2);
 if(cabinBox.z>0.0){
   vec2 offsetFromVehicle=relative.xz+cameraPosition.xz-cabinBox.xy;
   vec2 localXZ=vec2(dot(offsetFromVehicle,forwardDir),dot(offsetFromVehicle,vec2(-forwardDir.y,forwardDir.x)));
   vec2 beyond=abs(localXZ)-cabinBox.zw;
   nearFalloff*=smoothstep(0.0,0.3,max(beyond.x,beyond.y));
 }
 float alpha=nearFalloff*(1.0-smoothstep(49.0,119.0,dot(inside,inside)/(scale*scale)));
 vec3 world=relative+cameraPosition;
 vec2 coverUV=(world.xz-coverOrigin)/32.0;
 float roof=texture2D(coverMap,coverUV).r;
 if(max(abs(coverUV.x-0.5),abs(coverUV.y-0.5))>0.5)roof=-1000.0;
 // The map of the stops is small. Further out the houses of the city light count.
 if(houseFrame.z>0.0)roof=max(roof,textureLod(houseTops,(world.xz-houseFrame.xy)*houseFrame.z,0.0).r);
 if(eye.z> -0.22 || alpha<=0.0 || world.y<roof+0.07) {
   gl_Position=vec4(2.0,2.0,2.0,1.0);
   particle=vec4(0.0);tint=vec4(0.0);return;
 }
 vec4 clip=projectionMatrix*vec4(eye,1.0);
 // Project velocity into the image plane, including foreshortening
 // along the viewing direction. Preserve off-centre camera projections.
 vec3 velocity=mat3(viewMatrix)*vec3(wind.x,-cycles*0.5*scale,wind.y);
 vec2 pixels=0.5*viewport*vec2(projectionMatrix[0][0],projectionMatrix[1][1])/(-eye.z);
 vec2 flow=(velocity.xy-velocity.z*eye.xy/eye.z)*pixels;
 float speed=length(flow);
 vec2 axis=speed>0.001 ? flow/speed : vec2(0.0,-1.0);
 vec2 sideAxis=vec2(-axis.y,axis.x);
 float width=mix(0.0022+size*0.0018,0.0075+size*size*0.0165,snow)*pixels.y;
 float radius=clamp(width,mix(0.75,1.15,snow),mix(1.8,viewport.y*0.0055,snow));
 float halfLength=min(speed*mix(0.013,0.004,snow),mix(viewport.y*0.085,radius*0.25,snow));
 // A drop at arm's length is out of focus: wide, soft and faint.
 float close=(1.-snow)*(1.-smoothstep(1.2,4.5,-eye.z));
 radius*=1.+3.2*close*close+.35*(1.-snow);
 halfLength*=mix(.55+.95*variant,1.,snow);
 vec2 local=position.xy*vec2(radius,halfLength+radius);
 vec2 offset=sideAxis*local.x+axis*local.y;
 clip.xy+=2.0*offset*clip.w/viewport;
 gl_Position=clip;
 // Large flakes are close and out of focus.
 float blur=snow*smoothstep(3.0,9.0,radius);
 particle=vec4(local/radius,halfLength/radius,blur);
 vec3 ray=normalize(relative);
 // Against the sky a flake is a grey speck, against a wall it is white.
 vec3 color=mix(vec3(0.71,0.84,0.94),vec3(0.98,0.985,1.0)*(1.0-0.22*smoothstep(0.02,0.35,ray.y)*(1.0-lamps)),snow)*shade;
 // Between the lamps a flake is as dark as the night.
 color*=1.0-.38*lamps*airSpan.z;
 // Against the light of the street behind it a drop is hardly brighter. What
 // makes it visible is the sky or the lamp that it bends towards the eye.
 if(snow<.5&&seenReady>0.){
   vec3 behind=sqrt(textureLod(seenImage,clip.xy/clip.w*.5+.5,4.).rgb);
   color=mix(color,behind*1.45+.05,.35+.35*lamps);
 }
 // In their light it shines. Without the volume of lamp-air.js only the nearest counts.
 if(airSpan.z>0.0)color+=mix(.55,.8,snow)*textureLod(airLight,vec3(clip.xy/clip.w*.5+.5,airSlice(length(relative))),0.0).rgb;
 else if(lamps>0.0){
   vec2 uv=(world.xz-lampCorner)/384.0;
   vec4 s=max(abs(uv.x-0.5),abs(uv.y-0.5))<0.49?texture2D(lampField,uv):vec4(0.0);
   if(s.a>0.014){
     vec3 at=s.rgb/s.a;
     vec3 toLamp=vec3((at.x-0.5)*36.0,at.z*128.0-10.0-world.y,(at.y-0.5)*36.0);
     float cone=s.a*smoothstep(-0.3,0.9,toLamp.y/max(0.3,length(toLamp)))/(0.45+0.018*dot(toLamp,toLamp));
     float through=0.55+0.9*pow(max(0.0,dot(ray,normalize(toLamp))),3.0);
     color+=lamps*vec3(1.0,0.72,0.42)*min(1.6,cone*through);
   }
 }
 float opacity=mix(0.46+.12*lamps,0.95,snow)*min(1.0,width/radius)*(1.0-0.62*blur);
 // One that catches no light covers nothing of the bright street behind it.
 opacity*=mix(1.0,smoothstep(.05,.55,max(color.r,max(color.g,color.b))),lamps*snow*airSpan.z);
 tint=vec4(color,opacity*alpha*brightness*densityAlpha);
}
`;
const greyed = new T.Vector3();
const fragmentShader = `
varying vec4 particle;
varying vec4 tint;
void main(){
 float blur=particle.w;
 vec2 d=vec2(particle.x,max(0.0,abs(particle.y)-particle.z));
 float r2=dot(d,d);
 float edge=(1.0-smoothstep(mix(0.10,0.55,blur),1.0,r2))*(1.0+0.35*blur*smoothstep(0.35,0.8,r2));
 // A streak starts and ends softly.
 float along=min(1.,abs(particle.y)/max(1.,particle.z+1.));
 if(particle.z>2.)edge*=1.-.85*along*along;
 gl_FragColor=vec4(tint.rgb,tint.a*edge);
}
`;

export function precipitation({ compact = false, noise = null } = {}) {
  const count = compact ? 9000 : 60000;
  const geometry = new T.InstancedBufferGeometry();
  geometry.setIndex([0, 1, 2, 2, 1, 3]);
  geometry.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3),
  );
  const seeds = new Float32Array(count * 4);
  let random = 0x5bad5eed;
  for (let i = 0; i < seeds.length; i++) {
    random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
    seeds[i] = (random >>> 8) / 16777216;
  }
  geometry.setAttribute("seed", new T.InstancedBufferAttribute(seeds, 4));
  const cover = rainCover();
  const u = {
    coverMap: { value: cover.texture },
    coverOrigin: { value: cover.origin },
    lamps: sky.lampMix,
    ...lampUniforms,
    houseTops: { value: null },
    houseFrame: { value: new T.Vector3() },
    ...lampAir,
    ...seenUniforms,
  };
  for (const k of [
    "cycle",
    "flurry",
    "mixSnow",
    "brightness",
    "densityAlpha",
    "exclusion",
  ])
    u[k] = { value: 0 };
  for (const k of ["wind", "drift", "viewport"])
    u[k] = { value: new T.Vector2() };
  u.shade = { value: new T.Vector3() };
  u.cabinBox = { value: new T.Vector4(0, 0, 0, 0) };
  u.forwardDir = { value: new T.Vector2() };
  const material = new T.ShaderMaterial({
    defines: { MOVES: 1 },
    uniforms: u,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    toneMapped: false,
    side: T.DoubleSide,
    forceSinglePass: true,
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.name = "Local precipitation";
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.renderOrder = 899;
  const splash = rainSplash(compact, cover, u.viewport);
  mesh.add(splash.mesh);
  const veil = noise && rainVeil(noise);
  if (veil) mesh.add(veil.mesh);
  let last,
    source = null,
    disposed = false;
  function update(
    now,
    weather,
    width,
    height,
    altitude,
    { indoor = false, cabin = null, day = true, eye = origin, air } = {},
  ) {
    const amount = density(weather?.rate);
    mesh.visible = false;
    if (
      disposed ||
      indoor ||
      !(amount > 0) ||
      !(altitude >= 0 && altitude < 180) ||
      !(width > 0 && height > 0) ||
      !Number.isFinite(now)
    ) {
      last = undefined;
      return rest();
    }
    const fresh = last === undefined || now < last || source !== weather.source;
    const dt = fresh ? 0 : (now - last) * 0.001;
    source = weather.source;
    last = now;
    const wind = u.wind.value,
      drift = u.drift.value;
    const approach = fresh ? 1 : 1 - Math.exp(-dt * 0.5);
    wind.x += (weather.windX - wind.x) * approach;
    wind.y += (weather.windZ - wind.y) * approach;
    drift.x = (drift.x + wind.x * dt) % side;
    drift.y = (drift.y + wind.y * dt) % side;
    u.viewport.value.set(width, height);
    u.cycle.value = (now % 44000) / 44000;
    u.flurry.value = (tau * (now % 8000)) / 8000;
    u.mixSnow.value += (weather.snow - u.mixSnow.value) * approach;
    if (cabin) {
      const dimensions = fleetBodies[cabin.mode];
      if (
        !dimensions ||
        !Number.isFinite(cabin.angle) ||
        !Number.isFinite(cabin.x) ||
        !Number.isFinite(cabin.z)
      )
        return false;
      const a = (cabin.angle * tau) / 360;
      u.forwardDir.value.set(Math.sin(a), -Math.cos(a));
      u.cabinBox.value.set(
        cabin.x,
        cabin.z,
        dimensions.length * 0.5 + 0.25,
        dimensions.width * 0.5 + 0.25,
      );
    } else u.cabinBox.value.z = 0;
    u.exclusion.value = cabin ? 1.15 : 0.65;
    u.brightness.value = (day ? 1 : 0.8) * clamp((180 - altitude) / 75, 0, 1);
    // Skylight on the particles, by the current sun.
    const [r, g, b] = sky.skyLight.value, mix = sky.dayMix.value;
    u.shade.value.set(0.52 + (Math.min(1, r) - 0.52) * mix, 0.58 + (Math.min(1, g) - 0.58) * mix,
      0.72 + (Math.min(1, b) - 0.72) * mix);
    // A flake is white. It carries the brightness of the dusk, not its blue.
    if (weather.snow) {
      const grey = 0.3 * u.shade.value.x + 0.55 * u.shade.value.y + 0.15 * u.shade.value.z;
      u.shade.value.lerp(greyed.set(grey, grey, grey * 1.03), Math.min(1, 1.5 * weather.snow));
    }
    u.densityAlpha.value = Math.min(1, amount / 0.09);
    // Slow flakes need more of them than rain for the same water.
    geometry.instanceCount = Math.ceil(count * Math.min(1, Math.max(0.09, amount * (1 + 0.4 * weather.snow))));
    splash.update(now, amount * (1 - weather.snow), u.brightness.value, altitude, eye);
    veil?.update(now, amount * (1 - weather.snow), wind, u.shade.value, altitude);
    const houses = cityHouses();
    if (houses) {
      const { x, z, size } = houses.frame;
      u.houseTops.value = houses.city;
      u.houseFrame.value.set(x, z, 1 / size);
    } else u.houseFrame.value.z = 0;
    if (air) lightAir(air.renderer, air.view, { ...air, gather: !foggy(), thick: amount * (0.010 + 0.034 * weather.snow) * u.brightness.value });
    mesh.visible = true;
    return true;
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    mesh.visible = false;
    mesh.removeFromParent();
    splash.dispose();
    veil?.dispose();
    cover.ground.dispose();
    cover.texture.dispose();
    geometry.dispose();
    material.dispose();
  }
  return { mesh, update, dispose, cover };
}

export { tyreSpray, umbrellas, rest };
// Everything that rain draws, for the driver to meet before the first drop.
export function rainSamples({ compact, noise, heightAt, roofAt }) {
  const found = [];
  for (const { mesh } of [precipitation({ compact, noise }), tyreSpray(compact, heightAt, roofAt), umbrellas(compact, roofAt)])
    mesh.traverse((part) => { if (part.material) found.push(part); });
  return found;
}
// Links the programs of the rain, so that its first drop costs no pause.
export function linkRain(renderer, { mesh }, camera, scene) {
  prepareLampAir(renderer);
  const parts = [];
  mesh.traverse((part) => parts.push(part));
  return linkReady(renderer, parts, camera, 1, scene);
}
export { wetMirror } from "./wet-mirror.js";
