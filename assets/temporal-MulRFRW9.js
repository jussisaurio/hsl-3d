import{aa as G,an as j,cp as A,b as Q,M as x,a8 as V,a9 as P,ac as Z,g as H,cq as U}from"./core-C0Ud3q4D.js";import{s as $,d as y,b as R}from"./three-BRPfiO1v.js";import{P as J,Q as K}from"./index-DkUrbdjj.js";import"./fleet-buffers-BLeO4foa.js";import"./surface-dgjo6nXr.js";import"/hsl-3d/assets/data-d52cd71bd946897896d005d0.js";import"./carriage-materials-CAifVH7i.js";const N=`
uniform sampler2D currentImage,previousImage,glow,wide;
uniform bool daylight;
uniform highp sampler2D currentDepth;
uniform mat4 previousClip;
uniform vec2 size, linearize;
uniform bool valid;
uniform float dayShare;
${K}
varying vec2 uvScreen;
void main(){
vec2 p=uvScreen;



vec2 pixel=p*size-.5;
vec2 f=fract(pixel), origin=floor(pixel)+.5;
vec2 phase=f*(1.-f);
vec2 l=.5*phase*(1.-f),r=.5*phase*f;
vec2 center=p+.45*phase*(2.*f-1.)/size;
vec3 c=texture2D(currentImage,center).rgb;
vec3 a=texture2D(currentImage,vec2((origin.x-1.)/size.x,center.y)).rgb;
vec3 b=texture2D(currentImage,vec2((origin.x+2.)/size.x,center.y)).rgb;
vec3 d=texture2D(currentImage,vec2(center.x,(origin.y-1.)/size.y)).rgb;
vec3 e=texture2D(currentImage,vec2(center.x,(origin.y+2.)/size.y)).rgb;
vec2 dx=vec2(1.35)/size,dy=vec2(dx.x,-dx.y);
vec3 lo=min(c,min(min(a,b),min(d,e)));
vec3 hi=max(c,max(max(a,b),max(d,e)));
vec3 detail=(c-a)*l.x+(c-b)*r.x+(c-d)*l.y+(c-e)*r.y;
vec3 color=c+clamp(detail+.19*(c-(a+b+d+e)*.25),-.075,.075);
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
vec4 filtered=.25*(texture2D(glow,p+dx)+texture2D(glow,p-dx)+texture2D(glow,p+dy)+texture2D(glow,p-dy));
vec4 far=texture2D(wide,p);
vec3 scatter=far.rgb;
color*=vec3(1.)-filtered.a*(daylight?vec3(.84,.80,.72):vec3(.65,.66,.69));
vec3 spill=daylight?.045*filtered.rgb+.117*scatter:.21*filtered.rgb+.68*scatter;
color+=spill*max(1.-color,0.);
gl_FragColor=vec4(grade(color,far.a,dayShare),1.);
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
}`;function oe(b=.75){const z=new G;z.setAttribute("position",new j([-1,-1,0,3,-1,0,-1,3,0],3));const w=new A,l=new Q(1,1,{depthBuffer:!1}),n=new x,c=new x,D=new H,I=new U;let r=-1/0,S,M,q,C,s,F=!1;const e={daylight:y,dayShare:$.dayMix,...J,glow:{value:null},wide:{value:null},currentImage:{value:null},currentDepth:{value:null},previousImage:{value:null},linearize:{value:new P},size:{value:new P},previousClip:{value:new x},valid:{value:!1}};function T(v){const t=new V({uniforms:e,depthTest:!1,depthWrite:!1,fragmentShader:v,vertexShader:`varying vec2 uvScreen;
void main(){uvScreen=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`}),i=new Z(z,t);return i.frustumCulled=!1,i}const W=T(N),_=T(O);function u(){r=-1/0}function k(v,t,i,a,p,d){const E=performance.now();s!==t.domElement&&(s=t.domElement,s.addEventListener("webglcontextrestored",u),u());const m=Math.max(1,Math.round(p*b)),f=Math.max(1,Math.round(d*b)),L=E-r<150&&S===p&&M===d&&q===y.value&&C===R()&&D.distanceToSquared(a.position)<2500&&Math.abs(I.dot(a.quaternion))>.985;S=p,M=d,l.setSize(m,f);const g=a.projectionMatrixInverse;c.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);const h=L&&n.equals(c),B=L&&F&&!h;e.valid.value=B,e.previousClip.value.copy(n).multiply(a.matrixWorld).multiply(g),e.linearize.value.set(g.elements[11],g.elements[15]),e.size.value.set(m,f),r=-1/0;try{const o=v(t,i,a,0,!0,m,f,!0);e.currentImage.value=o.frame.value,e.currentDepth.value=o.depths.value,e.glow.value=o.glow.value,e.wide.value=o.wide.value,e.previousImage.value=l.texture,t.setRenderTarget(null),t.render(W,w),h||(t.setRenderTarget(l),t.render(_,w))}finally{t.setRenderTarget(null)}F=!h,D.copy(a.position),I.copy(a.quaternion),n.copy(c),q=y.value,C=R(),r=E}return k.reset=u,k}export{oe as temporalCity};
