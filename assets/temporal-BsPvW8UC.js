import{aa as j,an as A,cr as V,b as Z,M as b,a8 as H,a9 as z,ac as Q,g as U,cs as $}from"./core-bq6CZGIr.js";import{s as J,d as W,c as _}from"./three-DqTFmQD7.js";import{a6 as B,a5 as K,a7 as N}from"./index-CfUKjgTN.js";import"./fleet-buffers-Dt0rG1h8.js";import"./street-strips-xeaxPStP.js";import"/hsl-3d/assets/data-c9e66b14965a84e475b0c229.js";import"./kauppatori-daCmSSEK.js";import"./surface-B-QZI3vF.js";import"./carriage-materials-Dy88TFHr.js";const O=`
uniform sampler2D currentImage,previousImage,glow,wide;
uniform highp sampler2D currentDepth;
uniform mat4 previousClip;
uniform vec2 size, linearize, sourceScale;
uniform bool valid;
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
gl_FragColor=vec4(finish(color,nearby(glow,p,1./size),texture2D(wide,p)),1.);
}`,X=`
uniform sampler2D currentImage;
uniform highp sampler2D currentDepth;
uniform vec2 linearize;
void main(){
ivec2 cell=ivec2(gl_FragCoord.xy);
float depth=texelFetch(currentDepth,cell,0).r;
float inverseZ=linearize.x*(2.*depth-1.)+linearize.y;
vec3 c=texelFetch(currentImage,cell,0).rgb;
gl_FragColor=vec4(c,(3.-log2(max(inverseZ,0.00001)))*.05);
}`;function se(w=.75){const S=new j;S.setAttribute("position",new A([-1,-1,0,3,-1,0,-1,3,0],3));const o=new V,l=new Z(1,1,{depthBuffer:!1}),u=new b,v=new b,I=new U,M=new $;let n=-1/0,D,C,q,F,p,T=!1;const e={dayShare:J.dayMix,...K,glow:{value:null},wide:{value:null},currentImage:{value:null},currentDepth:{value:null},previousImage:{value:null},linearize:{value:new z},size:{value:new z},sourceScale:{value:new z(1,1)},previousClip:{value:new b},valid:{value:!1}};function k(i){const t=new H({uniforms:e,depthTest:!1,depthWrite:!1,fragmentShader:i,vertexShader:`varying vec2 uvScreen;
void main(){uvScreen=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`}),c=new Q(S,t);return c.frustumCulled=!1,c}const P=k(O),E=k(X);function m(){n=-1/0}function s(i,t,c,a,d,f){const L=performance.now();p!==t.domElement&&(p=t.domElement,p.addEventListener("webglcontextrestored",m),m());const h=Math.max(1,Math.round(d*w)),g=Math.max(1,Math.round(f*w)),R=L-n<150&&D===d&&C===f&&q===W.value&&F===_()&&I.distanceToSquared(a.position)<2500&&Math.abs(M.dot(a.quaternion))>.985;D=d,C=f,l.setSize(h,g);const y=a.projectionMatrixInverse;v.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);const x=R&&u.equals(v),G=R&&T&&!x;e.valid.value=G,e.previousClip.value.copy(u).multiply(a.matrixWorld).multiply(y),e.linearize.value.set(y.elements[11],y.elements[15]),e.size.value.set(h,g),n=-1/0;try{const r=i(t,c,a,0,!0,h,g,!0);e.currentImage.value=r.frame.value,e.currentDepth.value=r.depths.value,e.glow.value=r.glow.value,e.sourceScale.value.copy(r.sourceScale.value),e.wide.value=r.wide.value,e.previousImage.value=l.texture,t.setRenderTarget(null),t.render(P,o),x||(t.setRenderTarget(l),t.render(E,o))}finally{t.setRenderTarget(null)}T=!x,I.copy(a.position),M.copy(a.quaternion),u.copy(v),q=W.value,F=_(),n=L}return s.reset=m,s.prepare=i=>Promise.all([B(i,[P],o,null),B(i,[E],o,l)]).then(()=>s),s}export{se as temporalCity};
