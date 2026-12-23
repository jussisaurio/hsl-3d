import { ferryLayout } from "./domain/ferry.js";
import { workerJob } from "./infrastructure/worker-job.js";
import files from "./asset-index.js";
import { decodeTexture } from "./decode-map.js";
import { facadeMask } from "./facade-mask.js";
import { assetURL, assetFetch as fetch } from "./asset-url.js";
import { compactDevice } from "./device.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import "./lit-shader.js";
import { skyUniforms, starsGLSL, waveTime } from "./sky-uniforms.js";
export { skyUniforms, waveTime };

// Keep the light mask independent from albedo. A warm window surrounded by
// cool stucco still contributes light at a distance after mip filtering.
export function facadeTexture() {
  const atlas = new T.DataTexture(new Uint8Array([107, 114, 132, 0]), 1, 1);
  atlas.flipY = true;
  atlas.anisotropy = 4;
  atlas.generateMipmaps = true;
  atlas.minFilter = T.LinearMipmapLinearFilter;
  atlas.magFilter = T.LinearFilter;
  atlas.needsUpdate = true;
  const full = "/facades.webp";
  const small = "/facades-small.webp";
  let requested = false, retryAfter = 0;
  let source;
  const canvas = globalThis.document?.getElementById?.("city");
  const placeholder = atlas.image;
  function apply(image, blob) {
    // A quick dive can complete the full atlas before the preview.
    if (image.width <= atlas.image.width) return;
    atlas.dispose();
    source = blob;
    atlas.image = image;
    atlas.source.dataReady = true;
    atlas.needsUpdate = true;
  }
  if (canvas && typeof createImageBitmap === "function") {
    // The compressed Blob survives context loss. Only the worker path
    // has this recovery source, so retain pixels on the ImageLoader path.
    atlas.onUpdate = () => {
      if (!source || atlas.image === placeholder) return;
      atlas.image.data = null;
      atlas.source.dataReady = false;
    };
    // Detach Three's old disposal callback before the renderer creates a
    // fresh context. Deleting the previous context's handle there is invalid.
    canvas.addEventListener("webglcontextlost", () => atlas.dispose());
    canvas.addEventListener("webglcontextrestored", async () => {
      if (atlas.image.data || !source) return;
      const blob = source;
      atlas.image = placeholder;
      atlas.source.dataReady = true;
      atlas.needsUpdate = true;
      try {
        const image = await createImageBitmap(blob);
        try {
          const surface = new OffscreenCanvas(image.width, image.height);
          apply(facadeMask(surface.getContext("2d"), image), blob);
        } finally {
          image.close();
        }
      } catch {
        if (source !== blob) return;
        requested = false;
        retryAfter = 0;
        atlas.userData.upgrade();
      }
    });
  }
  function load(path) {
    function failed() {
      if (path === small) atlas.userData.upgrade();
      else { requested = false; retryAfter = performance.now() + 30000; }
    }
    function fallback() {
      new T.ImageLoader().load(assetURL(path), (image) => {
        const canvas = document.createElement("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        apply(facadeMask(canvas.getContext("2d"), image));
      }, undefined, failed);
    }
    if (typeof OffscreenCanvas === "undefined") return fallback();
    fetch(path).then(r => r.blob()).then(async blob => {
      const data = await workerJob(
        () => new Worker(new URL("./facade.worker.js", import.meta.url), { type: "module" }),
        blob,
      );
      if (data) apply(data, blob);
      else fallback();
    }).catch(fallback);
  }
  atlas.userData.upgrade = () => {
    if (requested || performance.now() < retryAfter) return;
    requested = true;
    load(full);
  };
  if (files?.[small] && compactDevice()) load(small);
  else atlas.userData.upgrade();
  return atlas;
}

// All map materials use display-referred colours. Keep the sky, distant base
// map and current vector tiles on the same horizon at a low camera angle.
export const atmosphereGLSL = `
vec3 horizonColor(vec3 ray) {
 if(!daylight) {
   float facing = max(0.,dot(ray.xz,vec2(.8,.6)));
   float lobe = facing*facing;
   return mix(vec3(.122,.196,.321),vec3(.335,.232,.262),lobe*lobe);
 }
 float facing = max(0.,dot(ray.xz,sunSide));
 float lobe = facing*facing;
 // Low light spreads further around the horizon than a midday glow.
 return mix(skyAway,skyGlow,mix(lobe*lobe,lobe,skyParams.y));
}
// Materials are calibrated for one midday sun. Recover the ratio between
// that light and the current sun and sky at the same exposure and shadow.
vec3 relight() {
 if(skyParams.z>=1.)return vec3(1.);
 const vec3 fill=vec3(.65,.73,.83), key=vec3(.55,.46,.35);
 return mix((fill*skyLight+sunHit*key*sunLight)/(fill+sunUsed*key),vec3(1.),selfLit);
}
vec3 airlight(vec3 eye, vec3 color) {
 float rangeXZ=length(eye.xz);
 vec3 ray=-eye*inversesqrt(max(1.,dot(eye,eye)));
 // A shallow view traverses far more of the marine boundary layer than
 // an aerial view. Vertical zooming should never wash out the whole map.
 float haze=1.-exp2(-rangeXZ*(.000235+.00022*(1.-abs(ray.y))));
 float aerial=smoothstep(.45,.94,-ray.y)*smoothstep(600.,2600.,cameraPosition.y);
 haze=mix(haze, haze*.28,aerial);
 haze=mix(haze,1.,smoothstep(3500.,9400.,rangeXZ)*(1.-aerial));
 if(daylight) {
   // From the street, set the far end of a block apart from its corner.
   haze=1.-(1.-haze)*exp2(-rangeXZ*.00042*(1.-smoothstep(40.,320.,cameraPosition.y)));
   color*=relight();
   // Shade is lit by what it faces: roofs and streets by blue sky, walls
   // half by warm paving, soffits by nothing else. Surfaces without their
   // own sun term keep the default exposure in between.
   float lit=smoothstep(0.,.58,sunHit);
   vec2 p=(cameraPosition-eye).xz;
   float up=upward(eye);
   vec3 shade=mix(vec3(.88,.81,.765),vec3(.69,.70,.74),up);
   // The street throws its warm light a few storeys up.
   shade+=vec3(.21,.15,.07)*(1.-up)*exp2(-.13*max(0.,cameraPosition.y-eye.y));
   color*=mix(mix(shade,vec3(1.085,1.045,.99),lit),vec3(1.),selfLit);
   // Broken cloud cover projected in world coordinates across tile boundaries.
   float shadow=sin(dot(p,vec2(.0031,-.002)))+.57*sin(dot(p,vec2(.0028,.0067)));
   color*=mix(vec3(1.02,1.,.968),vec3(.76,.802,.866),smoothstep(.38,1.52,shadow)*(1.-skyParams.y));
   color=max(vec3(.008),1.116*color-vec3(.066,.058,.046)*skyLight);
   // Looking into a low sun, the lit air hides the far end of the street.
   if(skyParams.y>0.){
   float forward=pow(max(0.,dot(ray,sunRay)),6.);
   float low=(1.-smoothstep(60.,420.,cameraPosition.y))*(1.-smoothstep(.2,.8,abs(ray.y)));
   haze=1.-(1.-haze)*exp2(-rangeXZ*skyParams.y*low*(.0006+.0036*forward));
   }
   // Roll the brightest channel off and carry the others with it. Rolling
   // each one off by itself turns every sunlit plaster to the same cream.
   float peak=max(color.r,max(color.g,color.b)),over=max(peak-.7,0.);
   float top=peak-over+over/(1.+over*2.5);
   color=mix(color*(top/peak),vec3(top),.22*smoothstep(.1,1.2,over));
 }else{
   color=max(vec3(.006),color*vec3(1.065,1.072,1.14)-vec3(.025,.022,.021));
   // Amber lamps over blue skylight sum to magenta in display colour.
   // Real eyes and film both read that mixture as neutral stone.
   float mauve=max(0.,.5*(color.r+color.b)-color.g);
   color.g+=.62*min(mauve,.16*(color.r+color.g+color.b)*.6);
   vec3 excess=max(color-.78,vec3(0.));
   color=min(color,vec3(.78))+excess/(1.+excess*4.4);
 }
 return mix(color,horizonColor(ray),haze);
}
`;

// Position and direction are shared across water tiles, including at the seam.
const wakeCapacity = 4;
export const wakeUniforms = {
  waveField: { value: null },
  ferries: { value: Array.from({ length: wakeCapacity }, () => new T.Vector4()) },
  bends: { value:new Float32Array(wakeCapacity) },
  speeds: { value: new Float32Array(wakeCapacity) },
  boatCount: { value: 0 },
};
export function updateWakes(vehicles, x, z) {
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
export const domeGLSL = `
uniform sampler2D cloudDome;
uniform bool domeReady;
vec3 photographedSky(vec3 ray,float lod){
  // Turn the photographed dome with the sun so its highlights stay
  // aligned with the directional shadow map. Constrain slow cloud drift
  // near the sun for the same reason.
  vec2 azimuth=daylight?sunSide:vec2(.8,.6);
  vec3 photoSun=normalize(vec3(azimuth.x,1.11111,azimuth.y));
  vec2 wind=vec2(sin(waveTime*.018),cos(waveTime*.013))*.077;
  vec3 at=normalize(ray+vec3(wind.x,0.,wind.y)*ray.y*(1.-smoothstep(.82,.99,dot(ray,photoSun))));
  vec2 axis=vec2(dot(at.xz,azimuth),dot(at.xz,vec2(-azimuth.y,azimuth.x)));
  vec2 uv=vec2(.5+atan(axis.y,axis.x)*.15915494,asin(clamp(at.y,0.,1.))*.63661977);
  vec3 radiance=textureLod(cloudDome,uv,lod).rgb;
  vec3 horizon=horizonColor(at);
  // Separate neutral cloud from blue air.
  float overcast=1.-smoothstep(.02,.31,radiance.b-radiance.r);
  if(daylight&&skyParams.x<1.){
    // Grading a low sun would amplify block edges in the photograph.
    vec3 soft=textureLod(cloudDome,uv,max(lod,2.6)).rgb;
    radiance=mix(radiance,soft,.55*(1.-skyParams.x));
    overcast=mix(overcast,1.-smoothstep(.0,.36,soft.b-soft.r),1.-skyParams.x);
  }
  if(!daylight){
    // At night the underside picks up city light while the upper sky
    // remains dark.
    vec3 clear=mix(vec3(.066,.099,.19),vec3(.013,.026,.072),smoothstep(.0,.63,at.y));
    vec3 bounce=mix(vec3(.28,.211,.195),vec3(.085,.096,.156),smoothstep(.0,.47,at.y));
    radiance=mix(clear,bounce*(1.34-.62*radiance.g),overcast);
    return mix(horizon,radiance,smoothstep(.002,.145,at.y));
  }
  if(skyParams.x<1.){
    float cosine=dot(ray,sunRay), glow=max(0.,cosine);
    float height=clamp(at.y,0.,1.);
    // Each colour band climbs from the horizon. The antisolar side turns
    // pink above the rising blue shadow of the Earth.
    vec3 clear=mix(horizon,skyZenith,smoothstep(0.,.62,height));
    float facing=.5+.5*dot(normalize(at.xz+.0001),azimuth);
    float band=exp(-pow((height-.17)*8.,2.));
    clear+=vec3(.15,.035,.05)*skyParams.y*band*(1.-facing);
    clear+=(skyGlow-clear)*skyParams.y*.55*pow(facing,3.)*exp(-height*4.6);
    clear+=(vec3(.2,.13,.07)*pow(glow,20.)+vec3(.2,.17,.12)*pow(glow,240.))*(.25+.75*min(1.,sunLight.r));
    // Sunlight grazes the cloud base from below as it nears the horizon.
    float bright=smoothstep(.35,.98,radiance.g);
    float under=pow(facing,1.5);
    vec3 shade=mix(skyZenith,skyAway,.62)*.82;
    vec3 fire=mix(skyAway,skyGlow,.35+.65*under)*(.82+.32*under);
    vec3 cloud=mix(shade,fire,bright*(.4+.6*under));
    clear=mix(clear,cloud,overcast*.86);
    radiance=mix(clear,radiance,skyParams.x);
    radiance=mix(horizon,radiance,smoothstep(.0,.05+.095*skyParams.x,at.y));
    float disc=smoothstep(.99994,.99998,cosine)*min(1.,sunLight.r)*(1.-.8*overcast);
    return mix(radiance,vec3(1.,.97,.86),disc);
  }
  return mix(horizon,radiance,smoothstep(.002,.145,at.y));
}
`;
export const waterGLSL = `
uniform int boatCount;
uniform vec4 ferries[${wakeCapacity}];
uniform float speeds[${wakeCapacity}],bends[${wakeCapacity}];
uniform float waveTime,shoreStrength;
uniform sampler2D shoreImage,waveField;
uniform mat4 shoreProject;
${domeGLSL}
vec3 harbor(vec3 eye, sampler2D noise, vec3 base, float weight) {
 // Periodic world-space wind waves and capillary ripples. The mip chain
 // filters wave normals rather than sampling unresolved glints at distance.
 vec2 p=(cameraPosition-eye).xz;
 vec2 wind=vec2(dot(p,vec2(.8,.6)),dot(p,vec2(-.6,.8)));
 // Compute gradients before branching at the shoreline.
 vec2 dx=dFdx(wind),dy=dFdy(wind);
 if(weight<=.001)return base;
 // Three bands travel at different phase velocities. Preserve the derivative
 // direction when rotating the short chop back into wind coordinates.
 vec2 drift=vec2(1.,.12)*waveTime;
 vec4 longWave=textureGrad(waveField,(wind-drift*2.7)/86.,dx/86.,dy/86.)-.5;
 vec4 chop=textureGrad(waveField,(wind-drift*1.1)/24.,dx/24.,dy/24.)-.5;
 mat2 skew=mat2(.8,-.6,.6,.8);
 vec4 fine=textureGrad(waveField,(skew*wind-drift*.53)/6.,skew*dx/6.,skew*dy/6.)-.5;
 vec2 slope=.21*longWave.xy+.32*chop.xy+.31*(fine.xy*skew);
 vec3 normal=normalize(vec3(dot(slope,vec2(-.8,.6)),1.,dot(slope,vec2(-.6,-.8))));
 vec3 view=normalize(eye);
 vec3 reflection=reflect(-view,normal);
 // Unresolved facets at grazing angles still scatter skylight. A slower
 // wind field makes long streaks visible across otherwise flat open water.
 vec2 band=vec2(840.,362.);
 vec4 gust=textureGrad(waveField,(wind-drift*4.6)/band,dx/band,dy/band)-.5;
 float breeze=clamp(.5+gust.z*1.52,0.,1.);
 float footprint=max(length(dx),length(dy));
 float rough=smoothstep(.3,8.,footprint);
 float fresnel=pow(1.-clamp(dot(view,normal),0.,1.),4.);
 fresnel*=1.-rough*(.094+.19*breeze);
 // On a dated night the moon takes over the glitter path, by its phase.
 bool moonlit=!daylight&&moonRay.y>-.99;
 float facing=max(0.,dot(reflection,moonlit?moonRay:sunVector));
 float glint=pow(facing,35.)*.16+pow(facing,310.)*1.65;
 vec3 sky=mix(horizonColor(reflection),daylight?mix(skyZenith,skyZenith*.7+vec3(.167,.184,.245),skyParams.x):vec3(.045,.065,.132),smoothstep(.0,.77,reflection.y));
 if(domeReady&&fresnel>.01) sky=mix(sky,photographedSky(reflection,3.8),smoothstep(.01,.08,fresnel));
 float windStreaks=.28*longWave.z+.41*chop.z+.13*fine.w;
 vec3 sea=daylight ? vec3(.047,.227,.268)*skyLight : vec3(.032,.077,.124);
 sea+=windStreaks*(daylight?.21*skyLight.g:.067);
 sea=mix(sea,sky,.106+.79*fresnel);
 #ifndef AERIAL_ATLAS
 if(shoreStrength>0.){
   vec4 projection=shoreProject*vec4(p.x,0.,p.y,1.);
   vec2 lookup=.5+.5*projection.xy/max(.01,projection.w);
   float falloff=smoothstep(.04,.11,min(min(lookup.x,lookup.y),min(1.-lookup.x,1.-lookup.y)));
   // The mipmapped normal converges to vertical at grazing angles.
   // Preserve the unresolved roughness by broadening the reflected image
   // over the wave footprint instead of reverting to a perfect mirror.
   float lod=rough*(1.24+1.31*smoothstep(8.,95.,footprint)+.58*breeze);
   vec2 offset=vec2(.059,.174)*slope+rough*vec2(.006,.019)*gust.xy;
   vec4 shore=textureLod(shoreImage,lookup+offset,lod);
   vec4 smear=textureLod(shoreImage,lookup+offset*.72,lod+.58);
   vec4 reflected=mix(shore,smear,.36);
   vec3 tint=daylight?vec3(.67,.756,.805):vec3(.91,.855,.769);
   // Transparent black clear gives premultiplied samples across silhouettes.
   float strength=shoreStrength*falloff*(.46+.47*fresnel)*(1.-.24*rough);
   sea+=strength*(reflected.rgb*tint-reflected.a*sea);
   if(!daylight)sea+=shoreStrength*falloff*max(reflected.rgb-.27,vec3(0.))*.44;
 }
 #endif
 sea+=glint*(daylight?vec3(1.,.968,.852)*sunLight:!moonlit?vec3(.081,.109,.137):vec3(.46,.47,.45)*smoothstep(-.02,.05,moonRay.y)*(.5-.5*dot(moonRay,sunRay)));
 selfLit=max(selfLit,weight);
 for(int i=0;i<boatCount;i++){
   vec2 delta=p-ferries[i].xy;
   vec2 aft=ferries[i].zw;
   float along=dot(delta,aft);
   const float halfLength=${ferryLayout.lower.halfLength.toFixed(6)};
   const float halfBeam=${ferryLayout.lower.halfWidth.toFixed(6)};
   float track=max(0.,along-(halfLength-1.9));
   float across=abs(dot(delta,vec2(aft.y,-aft.x))-bends[i]*track*track);
   float s=speeds[i];
   float t=along+halfLength-.9;
   float lengthM=54.+112.*s;
   if(t< -9.||t>lengthM||across>62.)continue;
   float gap=length(vec2(across,max(0.,abs(along)-(halfLength-halfBeam-.65))))-halfBeam;
   sea*=1.-.56*exp(-max(0.,gap)*.57);
   if(s==0.||t<0.)continue;
   vec2 local=vec2(dot(delta,vec2(aft.y,-aft.x)),along-waveTime*2.4);
   float foam=textureGrad(noise,local*.048,dx*.048,dy*.048).r;
   float bubbles=textureGrad(noise,local*.016,dx*.016,dy*.016).r;
   float rough=chop.z+.54*longWave.z+.5*fine.w;
   float crest=across-min(halfBeam-1.05,t*1.25)-t*.30+(.87+.033*t)*rough;
   float wash=exp(-abs(crest)/(.64+.023*t))*(.67+.33*cos(crest*3.1));
   float trail=across-(halfBeam-2.57)+rough*(1.2+.034*track);
   float churn=exp(-abs(trail)/(1.46+.085*track))*smoothstep(halfLength-2.9,halfLength+.1,along);
   float froth=clamp(foam+bubbles*.63+rough*.5-.24,.0,1.3);
   float run=s*smoothstep(.0,3.,t)*(1.-smoothstep(26.,lengthM,t));
   sea+=vec3(.045,.21,.185)*(daylight?1.:.32)*churn*run;
   sea=mix(sea,daylight?vec3(.93,.985,.99)*skyLight:vec3(.36,.44,.53),clamp((wash+1.6*churn)*run*froth,0.,.98));
 }
 return mix(base,sea,weight);
}
`;

// Keep the baked version as a fallback for blocked module workers.
async function waterTexture() {
  try {
    return await workerJob(
      () => new Worker(new URL("./sea.worker.js", import.meta.url), { type: "module" }),
    );
  } catch {
    const response = await fetch("/waves.bin");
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
  const weather = new T.DataTexture(texels, 256, 256, T.RedFormat);
  weather.wrapS = weather.wrapT = T.RepeatWrapping;
  weather.generateMipmaps = true;
  weather.magFilter = T.LinearFilter;
  weather.minFilter = T.LinearMipMapLinearFilter;
  weather.needsUpdate = true;
  const compact = compactDevice();
  decodeTexture(compact ? "/sky-2048.webp" : "/sky-4096.webp")
    .then(image => {
      const texture = new T.Texture(image);
      texture.wrapS = T.RepeatWrapping;
      texture.needsUpdate = true;
      skyUniforms.cloudDome.value = texture;
      skyUniforms.domeReady.value = true;
    })
    .catch(() => console.warn("Using procedural cloud cover"));
  const sky = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      depthWrite: false,
      uniforms: { daylight, waveTime, ...skyUniforms, weather: { value: weather } },
      vertexShader: `
      varying vec3 direction;
      void main(){
       vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
       direction=ray*mat3(viewMatrix);
       gl_Position=vec4(position.xy,1.,1.);
      }`,
      fragmentShader: `
      uniform bool daylight;
      uniform sampler2D weather;
      uniform float waveTime;
      float clouds(vec2 uv){
        mat2 r=mat2(1.71,1.19,-1.19,1.71);
        float sum=0.,amp=.48;
        for(int i=0;i<6;i++){
          sum+=amp*texture2D(weather,uv).r;
          uv=r*uv;
          amp*=.535;
        }
        return sum;
      }
      varying vec3 direction;
      ${atmosphereGLSL}
      ${domeGLSL}
      ${starsGLSL}
      void main(){
       vec3 ray=normalize(direction);
       if(domeReady){
         gl_FragColor=vec4(nightLights(ray,photographedSky(ray,0.)),1.);
         return;
       }
       vec3 horizon=horizonColor(ray);
       vec3 zenith=daylight?skyZenith:vec3(.018,.035,.092);
       vec3 sky=mix(horizon,zenith,sqrt(clamp(ray.y*1.7,0.,1.)));
       if(daylight)sky+=vec3(.31,.22,.11)*sunLight*pow(max(0.,dot(ray,sunVector)),16.);
       vec2 p=(cameraPosition.xz+ray.xz*1350./max(.045,ray.y+.035)+vec2(8.,3.)*waveTime)/184000.;
       float layer=clouds(p);
       float depth=smoothstep(.45,.7,layer)*smoothstep(.0,.11,ray.y);
       float shade=clamp(.75+3.*(layer-clouds(p+.00062))-.63*(layer-.44),0.,1.);
       vec3 vapor=daylight?mix(vec3(.58,.68,.78),vec3(1.,.992,.956),shade)*skyLight:mix(vec3(.19,.168,.197),vec3(.086,.112,.173),shade);
       sky=mix(sky,vapor,depth*.94);
       gl_FragColor=vec4(sky,1.);
      }`,
    }),
  );
  sky.renderOrder = 100;
  sky.frustumCulled = false;
  scene.add(sky);
  return weather;
}
