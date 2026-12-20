import { fleetBodies } from "./domain/fleet.js";
import { latitude, longitude } from "./domain/grid.js";
import * as T from "three";
import { rainCover } from "./rain-cover.mjs";
import { intensity } from "./fmi-weather.mjs";

// A fixed world-space cube of 22 m, repeated at the camera's nearest
// periodic image. Fade before crossing its edge. Latitude/longitude are
// the actual eye's ground coordinates, never the tracked target.
const side = 22;
const maxAge = 30 * 60 * 1000;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const tau = 2 * Math.PI;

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
uniform sampler2D coverMap;
uniform vec2 coverOrigin;
uniform vec2 wind;
uniform vec2 drift;
uniform vec2 viewport;
uniform float cycle;
uniform float flurry;
uniform float mixSnow;
uniform float brightness;
uniform float densityAlpha;
uniform float exclusion;
uniform float shade;
uniform vec4 cabinBox;
uniform vec2 forwardDir;
varying vec3 particle;
varying vec4 tint;

void main(){
 float snow=1.0-step(mixSnow,seed.w);
 float variant=fract(seed.w*93.71);
 float size=fract(seed.w*19.07);
 // Integer cycle counts make a 44 second phase reset continuous. The
 // resulting speeds are 5–9 m/s for drops and 0.5–1.5 m/s for flakes.
 float cycles=mix(10.0+floor(variant*9.0),1.0+floor(variant*3.0),snow);
 vec3 delta=seed.xyz*22.0+vec3(drift.x,-22.0*fract(cycle*cycles),drift.y);
 if(snow>0.5){
   float phase=flurry*(1.0+floor(variant*3.0))+seed.x*6.2831853;
   delta.xz+=vec2(sin(phase),cos(phase+seed.z*6.2831853))*0.22;
 }
 vec3 relative=mod(delta-cameraPosition+11.0,22.0)-11.0;
 vec3 eye=mat3(viewMatrix)*relative;
 float r2=dot(relative,relative);
 float nearFalloff=smoothstep(exclusion*exclusion,(exclusion+0.75)*(exclusion+0.75),r2);
 if(cabinBox.z>0.0){
   vec2 offsetFromVehicle=relative.xz+cameraPosition.xz-cabinBox.xy;
   vec2 localXZ=vec2(dot(offsetFromVehicle,forwardDir),dot(offsetFromVehicle,vec2(-forwardDir.y,forwardDir.x)));
   vec2 beyond=abs(localXZ)-cabinBox.zw;
   nearFalloff*=smoothstep(0.0,0.3,max(beyond.x,beyond.y));
 }
 float alpha=nearFalloff*(1.0-smoothstep(49.0,119.0,r2));
 vec3 world=relative+cameraPosition;
 float roof=texture2D(coverMap,(world.xz-coverOrigin)/32.0).r;
 if(eye.z> -0.22 || alpha<=0.0 || world.y<roof+0.07) {
   gl_Position=vec4(2.0,2.0,2.0,1.0);
   particle=vec3(0.0);tint=vec4(0.0);return;
 }
 vec4 clip=projectionMatrix*vec4(eye,1.0);
 // Project velocity into the image plane, including foreshortening
 // along the viewing direction. Preserve off-centre camera projections.
 vec3 velocity=mat3(viewMatrix)*vec3(wind.x,-cycles*0.5,wind.y);
 vec2 pixels=0.5*viewport*vec2(projectionMatrix[0][0],projectionMatrix[1][1])/(-eye.z);
 vec2 flow=(velocity.xy-velocity.z*eye.xy/eye.z)*pixels;
 float speed=length(flow);
 vec2 axis=speed>0.001 ? flow/speed : vec2(0.0,-1.0);
 vec2 sideAxis=vec2(-axis.y,axis.x);
 float width=mix(0.0015+size*0.0015,0.004+size*0.007,snow)*pixels.y;
 float radius=clamp(width,0.75,mix(1.7,4.0,snow));
 float halfLength=min(speed*mix(0.008,0.002,snow),mix(36.0,3.0,snow));
 vec2 local=position.xy*vec2(radius,halfLength+radius);
 vec2 offset=sideAxis*local.x+axis*local.y;
 clip.xy+=2.0*offset*clip.w/viewport;
 gl_Position=clip;
 particle=vec3(local/radius,halfLength/radius);
 vec3 color=mix(vec3(0.71,0.84,0.94),vec3(0.98,0.985,1.0),snow);
 float opacity=mix(0.48,0.88,snow)*min(1.0,width/radius);
 tint=vec4(color*shade,opacity*alpha*brightness*densityAlpha);
}
`;
const fragmentShader = `
varying vec3 particle;
varying vec4 tint;
void main(){
 vec2 d=vec2(particle.x,max(0.0,abs(particle.y)-particle.z));
 float edge=1.0-smoothstep(0.04,1.0,dot(d,d));
 gl_FragColor=vec4(tint.rgb,tint.a*edge);
}
`;

export function precipitation({ compact = false } = {}) {
  const count = compact ? 2304 : 6144;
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
  const u = { coverMap: {value:cover.texture}, coverOrigin: {value:cover.origin} };
  for (const k of [
    "cycle",
    "flurry",
    "mixSnow",
    "brightness",
    "densityAlpha",
    "exclusion",
    "shade",
  ])
    u[k] = { value: 0 };
  for (const k of ["wind", "drift", "viewport"])
    u[k] = { value: new T.Vector2() };
  u.cabinBox = { value: new T.Vector4(0, 0, 0, 0) };
  u.forwardDir = { value: new T.Vector2() };
  const material = new T.ShaderMaterial({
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
  let last,
    source = null,
    disposed = false;
  function update(
    now,
    weather,
    width,
    height,
    altitude,
    { indoor = false, cabin = null, day = true } = {},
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
      return false;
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
    u.brightness.value = (day ? 1 : 0.62) * clamp((180 - altitude) / 75, 0, 1);
    u.shade.value = day ? 1 : 0.69;
    u.densityAlpha.value = Math.min(1, amount / 0.09);
    geometry.instanceCount = Math.ceil(count * Math.max(0.09, amount));
    mesh.visible = true;
    return true;
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    mesh.visible = false;
    mesh.removeFromParent();
    cover.texture.dispose();
    geometry.dispose();
    material.dispose();
  }
  return { mesh, update, dispose, cover };
}

export { tyreSpray } from "./tyre-spray.mjs";
export { umbrellas } from "./umbrellas.mjs";
