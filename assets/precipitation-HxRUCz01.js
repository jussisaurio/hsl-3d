import{ck as j,an as k,cf as _,a9 as D,a8 as L,D as X,ac as Z,V as C}from"./core-DudhUuZ5.js";import{i as T}from"./atmosphere-JSB-N_7D.js";import"./index-DtKpt6vk.js";import"./three-BODjcqbo.js";import"/hsl-3d/assets/data-3bac1e264f5636b45167a164.js";import"./vehicle-model-BjLbid1a.js";const N=22,q=1800*1e3,I=(a,n,i)=>Math.min(i,Math.max(n,a)),z=2*Math.PI;function E(a,n,i,f,r,e){const l=e?e.rate:T(a,i,f,r);if(!Number.isFinite(l)||l<=0)return null;const o=n&&n.time<=r&&r-n.time<=q,u=e??(o?n:null),{t2m:x,ws_10min:d,wd_10min:v}=u||{},p=Number.isFinite(d)&&d>0&&Number.isFinite(v)&&v>=0&&v<=360?Math.min(d,25):0,t=p?v*z/360:0,s=Number.isFinite(x)?I((2-x)/3,0,1):0;return{rate:l,snow:s,windX:-Math.sin(t)*p,windZ:Math.cos(t)*p,source:e?"Preview":"Radar",hasStation:!!o&&!e}}function Y(a,n,i,f=Date.now(),r=null){const e=Math.atan(Math.sinh(Math.PI*(1-(4742+i.z/1216)/8192)))*180/Math.PI,l=(i.x/1216+9327-8192)*360/16384;return E(a,n,e,l,f,r)}function G(a){return Number.isFinite(a)&&a>0?Math.min(1,Math.sqrt(a/10)):0}const O=`
attribute vec4 seed;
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
 if(eye.z> -0.22 || alpha<=0.0) {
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
`,R=`
varying vec3 particle;
varying vec4 tint;
void main(){
 vec2 d=vec2(particle.x,max(0.0,abs(particle.y)-particle.z));
 float edge=1.0-smoothstep(0.04,1.0,dot(d,d));
 gl_FragColor=vec4(tint.rgb,tint.a*edge);
}
`;function $({compact:a=!1}={}){const n=a?2304:6144,i=new j;i.setIndex([0,1,2,2,1,3]),i.setAttribute("position",new k([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));const f=new Float32Array(n*4);let r=1538088685;for(let t=0;t<f.length;t++)r=Math.imul(r,1664525)+1013904223>>>0,f[t]=(r>>>8)/16777216;i.setAttribute("seed",new _(f,4));const e={};for(const t of["cycle","flurry","mixSnow","brightness","densityAlpha","exclusion","shade"])e[t]={value:0};for(const t of["wind","drift","viewport"])e[t]={value:new D};e.cabinBox={value:new C(0,0,0,0)},e.forwardDir={value:new D};const l=new L({uniforms:e,vertexShader:O,fragmentShader:R,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:X,forceSinglePass:!0}),o=new Z(i,l);o.name="Local precipitation",o.frustumCulled=!1,o.visible=!1,o.renderOrder=899;let u,x=null,d=!1;function v(t,s,F,A,y,{indoor:V=!1,cabin:c=null,dimensions:w=null,day:P=!0}={}){const g=G(s==null?void 0:s.rate);if(o.visible=!1,d||V||!(g>0)||!(y>=0&&y<180)||!(F>0&&A>0)||!Number.isFinite(t))return u=void 0,!1;const S=u===void 0||t<u||x!==s.source,b=S?0:(t-u)*.001;x=s.source,u=t;const m=e.wind.value,h=e.drift.value,M=S?1:1-Math.exp(-b*.5);if(m.x+=(s.windX-m.x)*M,m.y+=(s.windZ-m.y)*M,h.x=(h.x+m.x*b)%N,h.y=(h.y+m.y*b)%N,e.viewport.value.set(F,A),e.cycle.value=t%44e3/44e3,e.flurry.value=z*(t%8e3)/8e3,e.mixSnow.value+=(s.snow-e.mixSnow.value)*M,c){if(!w||!Number.isFinite(c.angle)||!Number.isFinite(c.x)||!Number.isFinite(c.z))return!1;const B=c.angle*z/360;e.forwardDir.value.set(Math.sin(B),-Math.cos(B)),e.cabinBox.value.set(c.x,c.z,w[0]*.5+.25,w[1]*.5+.25)}else e.cabinBox.value.z=0;return e.exclusion.value=c?1.15:.65,e.brightness.value=(P?1:.62)*I((180-y)/75,0,1),e.shade.value=P?1:.69,e.densityAlpha.value=Math.min(1,g/.09),i.instanceCount=Math.ceil(n*Math.max(.09,g)),o.visible=!0,!0}function p(){d||(d=!0,o.visible=!1,o.removeFromParent(),i.dispose(),l.dispose())}return{mesh:o,update:v,dispose:p}}export{Y as atEye,E as conditions,G as density,$ as precipitation};
