import{aa as B,an as G,cr as j,b as V,M as b,a8 as Z,a9 as z,ac as $,g as H,cs as Q}from"./core-Dw9skMP8.js";import{s as U,d as W,c as _}from"./three-BaNCZ3QB.js";import{_ as J,$ as K}from"./index-BOexdHbE.js";import"./fleet-buffers-DvJ3di5k.js";import"./street-strips-DtaqybPs.js";import"/hsl-3d/assets/data-9699b511ff91c616d4b2f4c7.js";import"./kauppatori-BvHKKPJq.js";import"./surface-pO7-YlmH.js";import"./carriage-materials-DDEOH7pK.js";const N=`
uniform sampler2D currentImage,previousImage,glow,wide;
uniform highp sampler2D currentDepth;
uniform mat4 previousClip;
uniform vec2 size, linearize, sourceScale;
uniform bool valid;
${K}
varying vec2 uvScreen;


vec3 scene(vec2 uv){return texture2D(currentImage,min(uv,1.-.5/size)*sourceScale).rgb;}
void main(){
vec2 p=uvScreen;


vec2 pixel=p*size-.5;
vec2 f=fract(pixel), origin=floor(pixel)+.5;
vec2 phase=f*(1.-f);
vec2 l=.5*phase*(1.-f),r=.5*phase*f;
vec2 center=p+.45*phase*(2.*f-1.)/size;
vec3 c=scene(center);
vec3 a=scene(vec2((origin.x-1.)/size.x,center.y));
vec3 b=scene(vec2((origin.x+2.)/size.x,center.y));
vec3 d=scene(vec2(center.x,(origin.y-1.)/size.y));
vec3 e=scene(vec2(center.x,(origin.y+2.)/size.y));
vec3 lo=min(c,min(min(a,b),min(d,e)));
vec3 hi=max(c,max(max(a,b),max(d,e)));
vec3 detail=(c-a)*l.x+(c-b)*r.x+(c-d)*l.y+(c-e)*r.y;
vec3 color=c+clamp(detail+.23*(c-(a+b+d+e)*.25),-.08,.08);
if(valid){
ivec2 cell=clamp(ivec2(p*size),ivec2(0),ivec2(size)-1);
float depth=texelFetch(currentDepth,cell,0).r;
float z=1./(linearize.x*(2.*depth-1.)+linearize.y);
if(depth<1.){
vec4 old=previousClip*vec4(uvScreen*2.-1.,depth*2.-1.,1.);
vec2 q=old.xy/old.w*.5+.5;
vec2 drift=(uvScreen-q)*size;
float speed2=dot(drift,drift);
if(old.w>0. && speed2<144. && speed2>.002 && all(lessThan(abs(q-.5),vec2(.5)))){
vec4 history=textureLod(previousImage,q,0.);
float err=abs(history.a*20.-3.-log2(old.w*z));
vec3 bounded=clamp(history.rgb,lo,hi);
vec3 delta=abs(history.rgb-c);
float change=max(delta.x,max(delta.y,delta.z));
float moving=smoothstep(.002,.25,speed2)*(1.-smoothstep(16.,144.,speed2));



vec2 oldPhase=fract(q*size-.5);
vec2 benefit=phase-oldPhase*(1.-oldPhase);
float reliability=smoothstep(-.05,.17,benefit.x+benefit.y);
float keep=.80*reliability*moving*(1.-smoothstep(.041,.092,err))*(1.-smoothstep(.035,.18,change));


color+=keep*(bounded-mix(c,color,.45));
}
}
}
gl_FragColor=vec4(finish(color,nearby(glow,p,1./size),texture2D(wide,p)),1.);
}`,O=`
uniform sampler2D currentImage;
uniform highp sampler2D currentDepth;
uniform vec2 linearize;
void main(){
ivec2 cell=ivec2(gl_FragCoord.xy);
float depth=texelFetch(currentDepth,cell,0).r;
float inverseZ=linearize.x*(2.*depth-1.)+linearize.y;
vec3 c=texelFetch(currentImage,cell,0).rgb;
gl_FragColor=vec4(c,(3.-log2(max(inverseZ,0.00001)))*.05);
}`;function ne(w=.75){const S=new B;S.setAttribute("position",new G([-1,-1,0,3,-1,0,-1,3,0],3));const l=new j,n=new V(1,1,{depthBuffer:!1}),u=new b,p=new b,I=new H,M=new Q;let s=-1/0,D,T,C,q,v,R=!1;const t={dayShare:U.dayMix,...J,glow:{value:null},wide:{value:null},currentImage:{value:null},currentDepth:{value:null},previousImage:{value:null},linearize:{value:new z},size:{value:new z},sourceScale:{value:new z(1,1)},previousClip:{value:new b},valid:{value:!1}};function F(a){const e=new Z({uniforms:t,depthTest:!1,depthWrite:!1,fragmentShader:a,vertexShader:`varying vec2 uvScreen;
void main(){uvScreen=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`}),o=new $(S,e);return o.frustumCulled=!1,o}const k=F(N),E=F(O);function m(){s=-1/0}function c(a,e,o,i,d,f){const L=performance.now();v!==e.domElement&&(v=e.domElement,v.addEventListener("webglcontextrestored",m),m());const h=Math.max(1,Math.round(d*w)),g=Math.max(1,Math.round(f*w)),P=L-s<150&&D===d&&T===f&&C===W.value&&q===_()&&I.distanceToSquared(i.position)<2500&&Math.abs(M.dot(i.quaternion))>.985;D=d,T=f,n.setSize(h,g);const y=i.projectionMatrixInverse;p.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);const x=P&&u.equals(p),A=P&&R&&!x;t.valid.value=A,t.previousClip.value.copy(u).multiply(i.matrixWorld).multiply(y),t.linearize.value.set(y.elements[11],y.elements[15]),t.size.value.set(h,g),s=-1/0;try{const r=a(e,o,i,0,!0,h,g,!0);t.currentImage.value=r.frame.value,t.currentDepth.value=r.depths.value,t.glow.value=r.glow.value,t.sourceScale.value.copy(r.sourceScale.value),t.wide.value=r.wide.value,t.previousImage.value=n.texture,e.setRenderTarget(null),e.render(k,l),x||(e.setRenderTarget(n),e.render(E,l))}finally{e.setRenderTarget(null)}R=!x,I.copy(i.position),M.copy(i.quaternion),u.copy(p),C=W.value,q=_(),s=L}return c.reset=m,c.prepare=a=>{const e=a.getRenderTarget();try{a.setRenderTarget(null);const o=a.compileAsync(k,l);return a.setRenderTarget(n),Promise.all([o,a.compileAsync(E,l)]).then(()=>c)}finally{a.setRenderTarget(e)}},c}export{ne as temporalCity};
