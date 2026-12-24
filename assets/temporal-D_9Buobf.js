import{aa as B,an as j,cs as U,b as V,M as b,a8 as Z,a9 as u,g as R,ac as H,ct as Q}from"./core-ChpSasZx.js";import{s as $,b as W,h as G}from"./three-C8rxYLxJ.js";import{aa as J,a9 as K,ab as N}from"./index-7W4N_gtP.js";import{o as _}from"./kauppatori-DRjhw6On.js";import"./fleet-buffers-Bc__-a6u.js";import"./coach-BhTswhSt.js";import"./surface-zVOWyB2-.js";import"/hsl-3d/assets/data-2c0e693fcc52f8f7b816fb70.js";import"./landmarks-Bq-9-7DX.js";import"./carriage-materials-PbgZrifR.js";const X=`
uniform sampler2D currentImage,previousImage,glow,wide;
uniform highp sampler2D currentDepth;
uniform mat4 previousClip;
uniform vec2 size, linearize, sourceScale;
uniform bool valid;
uniform vec2 rayScale;
uniform vec3 rayOrigin;
${N}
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
float ends=texelFetch(currentDepth,clamp(ivec2(p*size),ivec2(0),ivec2(size)-1),0).r;
float away=length((rayOrigin+vec3(rayScale*(p*2.-1.),0.))/(linearize.x*(min(ends,.99999994)*2.-1.)+linearize.y));
gl_FragColor=vec4(finish(color,nearby(glow,p,1./size),farGlow(wide,p,away),airAt(p,away)),1.);
}`,Y=`
uniform sampler2D currentImage;
uniform highp sampler2D currentDepth;
uniform vec2 linearize;
void main(){
ivec2 cell=ivec2(gl_FragCoord.xy);
float depth=texelFetch(currentDepth,cell,0).r;
float inverseZ=linearize.x*(2.*depth-1.)+linearize.y;
vec3 c=texelFetch(currentImage,cell,0).rgb;
gl_FragColor=vec4(c,(3.-log2(max(inverseZ,0.00001)))*.05);
}`;function ue(w=.75){const S=new B;S.setAttribute("position",new j([-1,-1,0,3,-1,0,-1,3,0],3));const l=new U,o=new V(1,1,{depthBuffer:!1}),v=new b,p=new b,I=new R,M=new Q;let n=-1/0,D,C,q,F,m,T=!1;const e={dayShare:$.dayMix,...K,...J,rayScale:{value:new u},rayOrigin:{value:new R},glow:{value:null},wide:{value:null},currentImage:{value:null},currentDepth:{value:null},previousImage:{value:null},linearize:{value:new u},size:{value:new u},sourceScale:{value:new u(1,1)},previousClip:{value:new b},valid:{value:!1}};function k(r){const a=new Z({uniforms:e,depthTest:!1,depthWrite:!1,fragmentShader:r,vertexShader:`varying vec2 uvScreen;
void main(){uvScreen=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`}),c=new H(S,a);return c.frustumCulled=!1,c}const P=k(X),E=k(Y);function d(){n=-1/0}function s(r,a,c,t,f,h){const L=performance.now();m!==a.domElement&&(m=a.domElement,m.addEventListener("webglcontextrestored",d),d());const y=Math.max(1,Math.round(f*w)),g=Math.max(1,Math.round(h*w)),O=L-n<150&&D===f&&C===h&&q===W.value&&F===G()&&I.distanceToSquared(t.position)<2500&&Math.abs(M.dot(t.quaternion))>.985;D=f,C=h,o.setSize(y,g);const x=t.projectionMatrixInverse;p.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);const z=O&&v.equals(p),A=O&&T&&!z;e.valid.value=A,e.previousClip.value.copy(v).multiply(t.matrixWorld).multiply(x),e.linearize.value.set(x.elements[11],x.elements[15]),e.size.value.set(y,g),n=-1/0;try{const i=r(a,c,t,0,!0,y,g,!0);e.currentImage.value=i.frame.value,e.currentDepth.value=i.depths.value,e.glow.value=i.glow.value,e.rayScale.value.copy(i.rayScale.value),e.rayOrigin.value.copy(i.rayOrigin.value),e.sourceScale.value.copy(i.sourceScale.value),e.wide.value=i.wide.value,e.previousImage.value=o.texture,a.setRenderTarget(null),a.render(P,l),z||(a.setRenderTarget(o),a.render(E,l))}finally{a.setRenderTarget(null)}T=!z,I.copy(t.position),M.copy(t.quaternion),v.copy(p),q=W.value,F=G(),n=L}return s.reset=d,s.prepare=r=>Promise.all([_(r,[P],l,null),_(r,[E],l,o)]).then(()=>s),s}export{ue as temporalCity};
