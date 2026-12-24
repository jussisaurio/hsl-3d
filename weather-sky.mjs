import * as T from "three";
import { setWeatherAir } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";

// Cloud takes the sun out of the scene and spreads its light evenly.
export function overcast(c, gloom) {
  const grey = ([r, g, b], k) => {
    const v = (0.3 * r + 0.6 * g + 0.1 * b) * k;
    return [r + (v * 0.97 - r) * gloom, g + (v - g) * gloom, b + (v * 1.04 - b) * gloom];
  };
  c.away = grey(c.away, 0.97);
  c.glow = grey(c.glow, 0.88);
  c.zenith = grey(c.zenith, 1.25);
  c.sun = c.sun.map((v) => v * (1 - 0.92 * gloom));
  c.ambient = c.ambient.map((v, i) => v * (1 + [-0.05, -0.02, -0.01][i] * gloom));
  c.veil *= 1 - gloom;
}

// Display-referred, like look.js. Only the sky plane passes depth at z = w.
const screen = `
varying vec3 direction;
void main(){
 vec3 ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
 direction=ray*mat3(viewMatrix);
 gl_Position=vec4(position.xy,1.,1.);
}`;
// A ragged low deck slides under a higher sheet. Both take their light
// from the current sky, so the same cloud works at noon, dusk and night.
const stratus = `
uniform bool daylight;
varying vec3 direction;
uniform sampler2D noiseMap;
uniform vec2 drift;
uniform float cover,mist,flakes;
${atmosphereGLSL}
float puff(vec2 uv,int octaves){
 mat2 turn=mat2(1.63,1.22,-1.22,1.63);
 float sum=0.,amp=.54;
 for(int i=0;i<octaves;i++){sum+=amp*texture2D(noiseMap,uv).r;uv=turn*uv;amp*=.5;}
 return sum;
}
void main(){
 vec3 ray=normalize(direction);
 float up=clamp(ray.y,0.,1.);
 vec2 at=ray.xz/max(.08,up+.055);
 vec2 low=(cameraPosition.xz+at*620.-drift)/64000.;
 vec2 high=(cameraPosition.xz+at*2100.-drift*.45)/190000.+.37;
 float mass=puff(low,5),sheet=puff(high,3);
 // Compare with the deck one step towards the sun: thinner there means
 // this side is lit.
 vec2 side=daylight?sunSide:vec2(.8,.6);
 float relief=clamp((mass-puff(low+side*.0011,3)-.06)*3.4,-1.,1.);
 float edge=smoothstep(.70-.42*cover,.92-.42*cover,mass+.10);
 float veil=smoothstep(.62-.5*cover,1.02-.5*cover,sheet+.12);
 float toward=max(0.,dot(ray,daylight?sunRay:moonRay));
 vec3 body,back;
 if(daylight){
   vec3 lit=mix(skyAway,skyGlow,.35+.4*pow(toward,2.))*1.03;
   vec3 dark=mix(skyZenith,skyAway,.42)*.80;
   back=mix(lit,mix(dark,lit,.55),sheet);
   body=mix(mix(dark,lit,.60),dark,smoothstep(.35,.85,mass))+relief*vec3(.085,.08,.07)*(.4+.6*skyLight);
   // The sun burns through thin cloud and rims the torn edges.
   vec3 gold=vec3(.55,.46,.33)*min(vec3(1.4),sunLight+.12);
   back+=gold*pow(toward,24.)*(1.-.7*veil);
   body+=gold*pow(toward,10.)*(4.*edge*(1.-edge))*.8;
 }else{
   // Street light, and snow that returns it, glow on the cloud base.
   float city=exp2(-3.2*up);
   vec3 glow=mix(vec3(.105,.112,.165),vec3(.292,.248,.216),city)*(1.+.28*flakes)+flakes*mix(vec3(.034,.034,.046),vec3(.105,.080,.052),city);
   back=glow*(.62+.20*sheet);
   body=glow*(.72+.62*mass+.16*relief);
   body+=vec3(.20,.22,.25)*pow(toward,40.)*(1.-edge)*step(0.,moonRay.y);
 }
 float a=1.-(1.-min(.97,cover*(.42+.62*veil)))*(1.-min(.95,cover*(.30+.75*edge)));
 vec3 c=mix(back,body,edge*(.55+.45*cover));
 float low_=exp2(-(11.-6.*mist)*up);
 c=mix(c,horizonColor(ray),low_);
 gl_FragColor=vec4(c,min(.988,max(a*smoothstep(0.,.05,up+.03),max(mist,.5*cover)*low_)));
}`;

export function skyLayer(scene, noise) {
  const uniforms = {
    noiseMap: { value: noise },
    cover: { value: 0 },
    mist: { value: 0 },
    flakes: { value: 0 },
    drift: { value: new T.Vector2() },
  };
  const material = new T.ShaderMaterial({
    vertexShader: screen,
    fragmentShader: stratus,
    uniforms,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  const sky = new T.Mesh(new T.PlaneGeometry(2, 2), material);
  sky.name = "Weather sky";
  sky.renderOrder = -11;
  sky.frustumCulled = false;
  sky.visible = false;
  scene.add(sky);
  let prev, seen = { cover: 0, mist: 0 };
  function hide() {
    sky.visible = false;
  }
  function update(now, state, altitude) {
    hide();
    const dt = prev == null ? 0 : Math.min(1, Math.max(0, now - prev) / 1000);
    prev = now;
    const blend = dt ? 1 - Math.exp(-dt * 1.35) : 1;
    const fade = Math.max(0, Math.min(1, (1300 - altitude) / 650));
    for (const k of ["cover", "mist"]) {
      const next = seen[k] + (state[k] - seen[k]) * blend;
      seen[k] = Math.abs(next - state[k]) < 0.002 ? state[k] : next;
      uniforms[k].value = seen[k] * fade;
    }
    uniforms.flakes.value = state.demo?.t2m < 0 || state.station?.t2m < 0 ? 1 : 0;
    // Broken cloud leaves the sun alone. A closed deck takes it away.
    const t = Math.max(0, Math.min(1, (seen.cover - 0.5) / 0.4));
    // Contrast falls to a twentieth at the measured visibility.
    const vis = 7500 - 7000 * seen.mist;
    setWeatherAir(t * t * (3 - 2 * t), seen.mist ? (4.3 / vis - 4.3 / 7500) * (0.2 + 0.8 * Math.max(0, 1 - altitude / 700)) : 0, overcast);
    if (uniforms.cover.value < 0.005 && uniforms.mist.value < 0.005) return;
    const d = uniforms.drift.value;
    d.x += dt * state.windX;
    d.y += dt * state.windZ;
    sky.visible = true;
  }
  function dispose() {
    setWeatherAir(0, 0);
    sky.removeFromParent();
    material.dispose();
    sky.geometry.dispose();
  }
  return { dispose, update, hide };
}
