import * as T from "three";
import { shelterLayout } from "./domain/shelter.js";
import { sky } from "./lighting.js";
import { lampUniforms } from "./street-irradiance.js";
import { lampAir, lampAirGLSL } from "./finish.js";

// Where rain lands: rings that spread on wet ground, the crown of droplets
// each one throws up, and drops falling from the eaves of the nearest stop.
const { roof } = shelterLayout;
const vertexShader = `
attribute vec4 seed;
uniform sampler2D coverMap,lampField;
uniform highp sampler3D airLight;
uniform highp sampler2D groundMap;
uniform vec2 coverOrigin,lampCorner,viewport;
uniform float seconds,day,power,lamps;
uniform vec4 eave;   // x, z, underside of the roof, ground
uniform vec2 eaveTurn;
varying vec4 shape;  // card position, kind, softness
varying vec4 tint;
${lampAirGLSL}
float ground(vec2 at){
 vec2 q=(at-coverOrigin)/2.-.5,i=floor(q),f=q-i;
 ivec2 k=ivec2(clamp(i,0.,14.));
 float a=texelFetch(groundMap,k,0).r,b=texelFetch(groundMap,k+ivec2(1,0),0).r;
 float c=texelFetch(groundMap,k+ivec2(0,1),0).r,d=texelFetch(groundMap,k+ivec2(1,1),0).r;
 return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
void main(){
 gl_Position=vec4(2.,2.,2.,1.);shape=tint=vec4(0.);
 float rate=1.6+seed.z,time=seconds*rate+seed.w*7.,life=fract(time),turn=floor(time);
 float kind=seed.w<.12?2.:seed.w<.55?1.:0.;
 vec3 p;vec2 size;float alpha;
 vec2 card=position.xy;
 if(kind>1.5){
   if(eave.w<-900.)return;
   // Water gathers along the front and back edge and lets go in drops.
   float along=(floor(seed.x*41.)+.5)/41.*2.-1.,side=seed.y<.72?-1.:1.;
   vec2 q=vec2(along*${roof.halfLength.toFixed(3)},side*${roof.halfDepth.toFixed(3)});
   p.xz=eave.xy+vec2(q.x*eaveTurn.x-q.y*eaveTurn.y,q.x*eaveTurn.y+q.y*eaveTurn.x);
   float hang=.35,fall=max(0.,life-hang)/(1.-hang)*.78;
   p.y=eave.z-4.9*fall*fall;
   if(p.y<eave.w)return;
   size=vec2(.0045,.0045+.030*fall);
   alpha=.85*smoothstep(0.,hang,life);
 }else{
   // A new spot for each drop, on a lattice that repeats every 24 m.
   vec2 jump=fract(seed.xy+turn*vec2(.7548777,.5698403));
   vec2 relative=mod(jump*24.-cameraPosition.xz+12.,24.)-12.;
   p.xz=cameraPosition.xz+relative;
   float y=ground(p.xz);
   if(texture2D(coverMap,(p.xz-coverOrigin)/32.).r>y+1.)return;
   float reach=length(vec3(relative.x,cameraPosition.y-y,relative.y));
   alpha=(1.-smoothstep(8.,12.,length(relative)))*(1.-smoothstep(9.,22.,reach));
   if(alpha<=0.)return;
   p.y=y+.045;
   if(kind<.5){
     size=vec2(.012+.066*life*(.6+.8*seed.z));
     alpha*=(1.-life)*(1.-life)*.34;
     p.xz+=card*size;
   }else{
     float hop=min(1.,life*2.6);
     if(hop>=1.)return;
     size=vec2(.024+.034*hop,.014+.062*hop*(1.-.5*hop));
     p.y+=size.y;
     alpha*=(1.-hop)*.85;
   }
 }
 vec4 eye=viewMatrix*vec4(p,1.);
 if(kind>.5)eye.xy+=card*size;
 gl_Position=projectionMatrix*eye;
 shape=vec4(card,kind>.5&&kind<1.5?1.+.4*fract(seed.x*7.3+turn*.618):kind,life);
 vec3 light=mix(vec3(.30,.36,.48),vec3(.80,.87,.93),day);
 if(airSpan.z>0.)light+=textureLod(airLight,vec3(gl_Position.xy/gl_Position.w*.5+.5,airSlice(length(eye.xyz))),0.).rgb;
 else if(lamps>0.){
   vec2 uv=(p.xz-lampCorner)/384.;
   float a=max(abs(uv.x-.5),abs(uv.y-.5))<.49?texture2D(lampField,uv).a:0.;
   light+=lamps*a*vec3(1.,.70,.40);
 }
 tint=vec4(light,alpha*power);
}`;
const fragmentShader = `
varying vec4 shape;
varying vec4 tint;
void main(){
 vec2 p=shape.xy;
 float r=length(p),a;
 if(shape.z<.5){
   float w=max(.10,fwidth(r)*1.2);
   a=(1.-smoothstep(0.,w,abs(r-.86)))+.5*(1.-smoothstep(0.,w,abs(r-.50)))*step(shape.w,.6);
 }else if(shape.z<1.5){
   // A thin crown that tears into a few droplets, no two alike.
   float odd=(shape.z-1.)*15.7,flying=min(1.,shape.w*2.6);
   vec2 q=p+vec2(.22*sin(odd*3.),0.);
   float wall=abs(abs(q.x)-(.34+.30*(q.y+1.)*flying));
   a=.55*(1.-smoothstep(.03,.22,wall))*(1.-smoothstep(-1.,.2-.9*flying,q.y));
   for(int i=0;i<4;i++){
     float k=float(i),s=sin(odd+k*2.4);
     vec2 at=vec2((k-1.5)*.42+.16*s,.05+.55*abs(sin(odd*1.7+k*1.9)));
     a+=(.5+.5*abs(s))*(1.-smoothstep(.03,.15+.05*s,length((p-at)*vec2(1.,.75))));
   }
   a=min(1.,a);
 }else a=1.-smoothstep(.35,1.,r);
 gl_FragColor=vec4(tint.rgb,tint.a*a);
}`;

export function rainSplash(compact, cover, viewport) {
  const count = compact ? 700 : 3200;
  const geometry = new T.InstancedBufferGeometry();
  geometry.setIndex([0, 1, 2, 2, 1, 3]);
  geometry.setAttribute("position",
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3));
  const seeds = new Float32Array(count * 4);
  let state = 0x2f6e2b1;
  for (let i = 0; i < seeds.length; i++) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    seeds[i] = (state >>> 8) / 16777216;
  }
  geometry.setAttribute("seed", new T.InstancedBufferAttribute(seeds, 4));
  const uniforms = {
    coverMap: { value: cover.texture },
    coverOrigin: { value: cover.origin },
    groundMap: { value: cover.ground },
    viewport,
    ...lampAir,
    ...lampUniforms,
    lamps: sky.lampMix,
    day: sky.dayMix,
    seconds: { value: 0 },
    power: { value: 0 },
    eave: { value: new T.Vector4(0, 0, 0, -1000) },
    eaveTurn: { value: new T.Vector2(1, 0) },
  };
  const material = new T.ShaderMaterial({
    defines: { MOVES: 1 },
    uniforms, vertexShader, fragmentShader,
    transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
  });
  const mesh = new T.Mesh(geometry, material);
  mesh.name = "Rain on the ground";
  mesh.frustumCulled = false;
  return {
    mesh,
    update(now, amount, brightness, altitude, eye) {
      mesh.visible = amount > 0 && altitude < 22;
      if (!mesh.visible) return;
      // Wrap on a whole number of lattice turns so nothing visibly jumps.
      uniforms.seconds.value = (now * 0.001) % 3600;
      uniforms.power.value = brightness * Math.min(1, amount * 2.2);
      geometry.instanceCount = Math.ceil(count * Math.min(1, 0.25 + amount));
      const stop = cover.nearest(eye);
      uniforms.eave.value.w = -1000;
      if (stop) {
        uniforms.eave.value.set(stop.x, stop.z, stop.base + roof.top - 0.06, stop.base + 0.02);
        uniforms.eaveTurn.value.set(stop.c, stop.s);
      }
    },
    dispose() {
      material.dispose();
      geometry.dispose();
    },
  };
}
