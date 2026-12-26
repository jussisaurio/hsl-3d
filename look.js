import { pictureOnly } from "./presentation/card-only.js";
import { assetFetch } from "./asset-url.js";
import { seaIce } from "./sea-winter.js";
import { easeWind, seaWind } from "./sea-wind.js";
import { workerJob } from "./infrastructure/worker-job.js";
import { compactDevice } from "./device.js";
import * as T from "three";
import { bumpSky, daylight } from "./lighting.js";
import "./lit-shader.js";
import { cloudMapGLSL } from "./cloud-sky.js";
import { hazeGLSL, skyUniforms, starsGLSL, waveTime } from "./sky-uniforms.js";
export { skyUniforms, waveTime };

// All map materials use display-referred colours. Keep the sky, distant base
// map and current vector tiles on the same horizon at a low camera angle.
// Seen from above, the air below the horizon catches less of a low sun.
export const atmosphereGLSL = `
vec3 horizonColor(vec3 ray) {
 if(!daylight) {
   // The built-up side lies north. Nothing lights the open sea.
   float city = .5-.5*ray.z;
   return mix(mix(vec3(.092,.142,.242),vec3(.170,.168,.206),city*city),vec3(.222,.200,.186),.75*weatherAir.x);
 }
 float facing = max(0.,dot(ray.xz,sunSide));
 float lobe = facing*facing*(1.-.85*smoothstep(0.,.30,-ray.y));
 // Low light spreads further around the horizon than a midday glow.
 return mix(skyAway,skyGlow,mix(lobe*lobe,lobe,skyParams.y));
}
// Materials are calibrated for one midday sun. Recover the ratio between
// that light and the current sun and sky at the same exposure and shadow.
vec3 relight(vec4 city) {
 if(skyParams.z>=1.&&cityFrame.w<=0.)return vec3(1.);
 const vec3 fill=vec3(.65,.73,.83), key=vec3(.55,.46,.35);
 // Lit walls and paving return part of the skylight without its blue.
 vec3 around=mix(vec3(dot(skyLight,vec3(.333))),skyLight,.5);
 // These are display values: half the skylight looks like seven tenths.
 return mix((fill*around*sqrt(city.a)+.62*city.rgb+sunHit*key*sunLight)/(fill+sunUsed*key),vec3(1.),selfLit);
}
// What the light of this place and hour makes of a colour calibrated for midday.
vec3 streetLight(vec3 p, vec4 city) {
 float taken=sunHit*(1.-cloudSun(p));
 sunHit-=taken;
 // Sunlight sets the exposure, so shade falls to a clear step below it.
 // Without a sun, cloud spreads the light and the eye opens up instead.
 float lit=smoothstep(0.,.58,sunHit*(1.-weatherAir.x));
 vec3 shade=mix(vec3(1.12,1.09,1.06),vec3(1.10,1.09,1.08),weatherAir.x);
 // Out of the sun a road sees twice the sky that a wall sees.
 shade*=mix(.90,1.18,skyward);
 vec3 grade=relight(city)*mix(mix(shade,vec3(1.22,1.18,1.11),lit),vec3(1.),selfLit);
 // The eye opens up under a low sun, whose long shadows fill the streets. In
 // a December noon hardly anything else is there to set the exposure.
 grade*=1.+(1.-smoothstep(.05,.45,sunRay.y))*(.14+.34*smoothstep(-.02,.045,sunRay.y)*(1.-lit)*(1.-selfLit));
 // The cloud that takes the sun away is bright itself: its shade is lighter
 // than that of a house, and hardly blue. Where no sun was, nothing changes.
 grade*=1.+smoothstep(.2,.7,taken)*(1.-weatherAir.x)*vec3(.26,.14,0.);
 return grade*vec3(1.02,1.,.968);
}
${hazeGLSL}
// The air between the eye and a finished colour.
vec3 inAir(vec3 eye, vec3 color) {
 vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
 return mix(color,horizonColor(ray),hazeShare(eye,cameraPosition.y,daylight,skyParams.y,sunRay,weatherAir.y));
}
vec3 airlight(vec3 eye, vec3 color) {
 vec3 p=cameraPosition-eye;
 if(daylight)color*=streetLight(p,cityLight(p,facingOf(eye)));
 return inAir(eye,shown(color));
}
`;

// Position and direction are shared across water tiles, including at the seam.
export const wakeCapacity = 4;
export const wakeUniforms = {
  seaIce,
  seaWind,
  waveField: { value: null },
  // The sky as the water mirrors it, see sea-sky.js.
  skyMirror: { value: null },
  // The paths of the lamps on the water, see lamp-paths.js.
  lampPaths: { value: null },
  lampView: { value: new T.Vector4() },
  ferries: { value: Array.from({ length: wakeCapacity }, () => new T.Vector4()) },
  bends: { value:new Float32Array(wakeCapacity) },
  speeds: { value: new Float32Array(wakeCapacity) },
  boatCount: { value: 0 },
};
export function updateWakes(vehicles, x, z) {
  if (easeWind(waveTime.value)) bumpSky();
  let i = 0;
  for (const v of vehicles) {
    if (v.mode !== "ferry" || Math.hypot(x - v.x, z - v.z) > 3800) continue;
    const a = ((v.angle + (v.reverse ? 180 : 0)) * Math.PI) / 180;
    wakeUniforms.ferries.value[i].set(v.x, v.z, -Math.sin(a), Math.cos(a));
    wakeUniforms.bends.value[i]=v.bend||0;
    wakeUniforms.speeds.value[i] = T.MathUtils.smoothstep(
      v.speed || 0,
      0.35,
      5.6,
    );
    if (++i === wakeUniforms.ferries.value.length) break;
  }
  wakeUniforms.boatCount.value = i;
}
// Shaders ship with their comments, so the notes on this one stay out here.
//
// clearSky: each colour band climbs from the horizon. At dusk the antisolar
// side turns pink above the rising blue shadow of the Earth. `high` falls to
// nothing as the sun sinks: the colour shrinks into a band with pale green,
// never mauve, between orange and blue. A high moon pales the night.
// `early`: opposite a low sun the blue is deep a hand above the roofs, which is
// what makes golden walls glow.
// photographedSky: clouds in front of that. They bring how much light they
// pass on (cloud-sky.js) and take its colour from the hour here: the sun, the
// sky above, and at night the orange breath of the city from below. Thin edges
// near the sun or moon carry its light further. Far clouds sink into the haze.
export const domeGLSL = `
uniform vec3 skyFire;
${cloudMapGLSL}
vec3 clearSky(vec3 ray){
  vec3 horizon=horizonColor(ray);
  float height=clamp(ray.y,0.,1.);
  if(!daylight){
    vec3 clear=mix(vec3(.066,.099,.19),vec3(.013,.026,.072),smoothstep(.0,.63,height));
    float moon=max(0.,moonRay.y)*(.5-.5*dot(moonRay,sunRay));
    return mix(horizon,clear+vec3(.020,.034,.060)*moon,smoothstep(.002,.145,height));
  }
  float glow=max(0.,dot(ray,sunRay));
  float high=min(1.,2.*(skyParams.x+skyParams.y));
  float facing=max(0.,.5+.5*dot(normalize(ray.xz+.0001),sunSide));
  float early=(1.-skyParams.x)*min(1.,2.*skyParams.y)*(1.-facing);
  vec3 clear=mix(horizon,skyZenith,smoothstep(0.,mix(.34,.62,high)*(1.-.55*early),height));
  // A high sun leaves a blue that leans to violet, not to green.
  vec3 noon=mix(mix(horizon,vec3(.475,.60,.79),smoothstep(0.,.17,height)),vec3(.21,.375,.655),smoothstep(.08,.80,height));
  clear=mix(clear,noon+vec3(.10,.09,.07)*glow*glow*(1.-height),skyParams.x);
  if(skyParams.x<1.){
    float band=exp(-pow((height-.17)*8.,2.));
    vec3 late=band*mix(vec3(.15,.035,.05)*skyParams.y,vec3(-.02,.10,.055)*(1.-high),facing*facing);
    late+=(skyGlow-clear)*skyParams.y*.55*pow(facing,3.)*exp(-height*4.6);
    clear+=late*(1.-skyParams.x);
  }
  clear+=(vec3(.2,.13,.07)*pow(glow,20.)+vec3(.2,.17,.12)*pow(glow,240.))*(.25+.75*min(1.,sunLight.r));
  return mix(horizon,clear,smoothstep(.0,.05,height));
}
vec3 clouded(vec3 clear,vec3 ray,vec4 cloud){
  vec3 horizon=horizonColor(ray),color;
  float mist=mistAt(ray);
  if(cloud.a<=0.)return mix(clear,horizon,mist);
  if(daylight){
    float toward=max(0.,dot(ray,sunRay)),thin=1.-cloud.a;
    float sun=cloud.r*(.86+.5*pow(toward,6.)+1.6*thin*pow(toward,24.));
    vec3 above=mix(skyZenith,skyAway,.70);
    above=mix(vec3(dot(above,vec3(.3,.55,.15))),above,.48);
    // Under a high sun, streets and sea throw much light back at the bases.
    vec3 back=skyFire*vec3(.27,.29,.35)*skyParams.x*(1.-.75*weatherAir.x);
    color=skyFire*sun*vec3(.635,.62,.60)+above*(.88+.86*weatherAir.x)*(cloud.g+.26*cloud.b)+back*cloud.b;
    // A rain sky is one pale sheet, brighter than any wall below it.
    color=mix(color,above*1.22*cloud.a,.5*weatherAir.x);
  }else{
    // Contrast stays low: the eye sees little more than shapes.
    cloud*=.25+.75*cloud.a;
    float city=.5-.5*ray.z,toward=max(0.,dot(ray,moonRay));
    float moon=smoothstep(-.03,.12,moonRay.y)*(.5-.5*dot(moonRay,sunRay));
    color=mix(vec3(.125,.125,.165),vec3(.265,.200,.170),city)*(1.+.75*weatherAir.x)*(.42*cloud.g+.62*cloud.b);
    color+=vec3(.30,.34,.42)*moon*cloud.r*(.45+.6*pow(toward,6.)+2.*(1.-cloud.a)*pow(toward,30.));
  }
  float far=exp(-(.07+.04*weatherAir.x)*length(cloudPlace(ray)));
  color=mix(horizon*cloud.a,color,far);
  return mix(horizon,clear*(1.-cloud.a)+color,smoothstep(.0,.05,ray.y)*(1.-mist));
}
vec3 photographedSky(vec3 ray,float lod){
  return clouded(clearSky(ray),ray,cloudsAt(ray,lod));
}
`;
// Keep the baked version as a fallback for blocked module workers.
async function waterTexture() {
  try {
    return await workerJob(
      () => new Worker(new URL("./sea.worker.js", import.meta.url), { type: "module" }),
    );
  } catch {
    const response = await assetFetch("/waves.bin");
    if (!response.ok) throw Error(response.status);
    return new Uint8Array(await response.arrayBuffer());
  }
}

export function installLook(scene) {
  const field = new T.DataTexture(new Uint8Array([128, 128, 128, 128]), 1, 1);
  field.wrapS = field.wrapT = T.RepeatWrapping;
  field.generateMipmaps = true;
  field.anisotropy = compactDevice() ? 1 : 2;
  field.magFilter = T.LinearFilter;
  field.minFilter = T.LinearMipmapLinearFilter;
  field.needsUpdate = true;
  wakeUniforms.waveField.value = field;
  waterTexture()
    .then((data) => {
      if (data.length !== 256 * 256 * 4)
        throw Error("Invalid wave field");
      field.dispose();
      field.image = { data, width: 256, height: 256 };
      performance.mark("hsl-waves");
      field.needsUpdate = true;
    })
    .catch((e) => console.warn("Using calm water", e));
  // A far-depth quad draws only uncovered sky, avoiding intermediate
  // framebuffers and preserving the renderer's native multisample edges.
  const texels = new Uint8Array(256 * 256);
  let seed = 8125;
  for (let i = 0; i < texels.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    texels[i] = seed >>> 24;
  }
  const weather = pictureOnly(new T.DataTexture(texels, 256, 256, T.RedFormat));
  weather.wrapS = weather.wrapT = T.RepeatWrapping;
  weather.generateMipmaps = true;
  weather.magFilter = T.LinearFilter;
  weather.minFilter = T.LinearMipMapLinearFilter;
  weather.needsUpdate = true;
  const sky = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      depthWrite: false,
      uniforms: { daylight, grain: { value: weather }, ...skyUniforms },
      vertexShader: `
      varying vec3 direction;
      void main(){
       vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
       direction=ray*mat3(viewMatrix);
       gl_Position=vec4(position.xy,1.,1.);
      }`,
      fragmentShader: `
      uniform bool daylight;
      #define SKY_BLEND
      uniform sampler2D grain;
      uniform vec2 cloudWind;
      varying vec3 direction;
      ${atmosphereGLSL}
      ${domeGLSL}
      ${starsGLSL}
      void main(){
       vec3 ray=normalize(direction);
       // The map is coarser than the screen. Fray it by a texel or two, in a
       // pattern that goes with the wind and not with the map, or it jumps.
       vec2 place=cloudPlace(ray),at=(place+cloudWind)*.21;
       vec2 fray=.62*(texture(grain,at).r*vec2(1.,0.)+texture(grain,at.yx+.37).r*vec2(0.,1.));
       at=mat2(1.9,1.7,-1.7,1.9)*at;
       fray+=.38*(texture(grain,at).r*vec2(1.,0.)+texture(grain,at.yx+.71).r*vec2(0.,1.));
       fray=(fray-.5)*.004*min(1.,2.6/length(place));
       vec4 cloud=cloudsAt(normalize(ray+vec3(-ray.z,0.,ray.x)*fray.x+vec3(0.,fray.y,0.)),0.);
       vec3 clear=clearSky(ray);
       float disc=daylight?smoothstep(.99994,.99998,dot(ray,sunRay))*min(1.,sunLight.r):0.;
       clear=mix(nightLights(ray,clear),vec3(1.,.97,.86),disc);
       gl_FragColor=vec4(clouded(clear,ray,cloud),1.);
      }`,
    }),
  );
  sky.renderOrder = 100;
  sky.frustumCulled = false;
  scene.add(sky);
  return weather;
}
