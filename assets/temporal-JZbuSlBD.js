import{aa as B,an as L,ci as k,b as A,M as x,a8 as G,a9 as E,ac as V,g as Z,cj as H}from"./core-CVm3kkks.js";import{y}from"./index-B9x9lNtP.js";import"./fleet-buffers-b44kti3V.js";import"./surface-CTfowg72.js";import"/hsl-3d/assets/data-d52cd71bd946897896d005d0.js";import"./three-DyrxqdTD.js";import"./carriage-materials-BHFT2z7r.js";const Q=`
uniform sampler2D currentImage,previousImage,glow,wide;
uniform bool daylight;
uniform highp sampler2D currentDepth;
uniform mat4 previousClip;
uniform vec2 size, linearize;
uniform bool valid;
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
vec3 scatter=texture2D(wide,p).rgb;
color*=vec3(1.)-filtered.a*(daylight?vec3(.84,.80,.72):vec3(.65,.66,.69));
vec3 spill=daylight?.045*filtered.rgb+.117*scatter:.21*filtered.rgb+.68*scatter;
color+=spill*max(1.-color,0.);
gl_FragColor=vec4(color,1.);
}`,J=`
uniform sampler2D currentImage;
uniform highp sampler2D currentDepth;
uniform vec2 linearize;
void main(){
ivec2 cell=ivec2(gl_FragCoord.xy);
float depth=texelFetch(currentDepth,cell,0).r;
float inverseZ=linearize.x*(2.*depth-1.)+linearize.y;
vec3 c=texelFetch(currentImage,cell,0).rgb;
gl_FragColor=vec4(c,(3.-log2(max(inverseZ,0.00001)))*.05);
}`;function ee(b=.75){const z=new B;z.setAttribute("position",new L([-1,-1,0,3,-1,0,-1,3,0],3));const w=new k,o=new A(1,1,{depthBuffer:!1}),n=new x,c=new x,D=new Z,I=new H;let a=-1/0,M,C,S,s,q=!1;const e={daylight:y,glow:{value:null},wide:{value:null},currentImage:{value:null},currentDepth:{value:null},previousImage:{value:null},linearize:{value:new E},size:{value:new E},previousClip:{value:new x},valid:{value:!1}};function F(v){const t=new G({uniforms:e,depthTest:!1,depthWrite:!1,fragmentShader:v,vertexShader:`varying vec2 uvScreen;
void main(){uvScreen=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`}),i=new V(z,t);return i.frustumCulled=!1,i}const P=F(Q),_=F(J);function u(){a=-1/0}function T(v,t,i,r,p,d){const R=performance.now();s!==t.domElement&&(s=t.domElement,s.addEventListener("webglcontextrestored",u),u());const m=Math.max(1,Math.round(p*b)),f=Math.max(1,Math.round(d*b)),W=R-a<150&&M===p&&C===d&&S===y.value&&D.distanceToSquared(r.position)<2500&&Math.abs(I.dot(r.quaternion))>.985;M=p,C=d,o.setSize(m,f);const g=r.projectionMatrixInverse;c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);const h=W&&n.equals(c),j=W&&q&&!h;e.valid.value=j,e.previousClip.value.copy(n).multiply(r.matrixWorld).multiply(g),e.linearize.value.set(g.elements[11],g.elements[15]),e.size.value.set(m,f),a=-1/0;try{const l=v(t,i,r,0,!0,m,f,!0);e.currentImage.value=l.frame.value,e.currentDepth.value=l.depths.value,e.glow.value=l.glow.value,e.wide.value=l.wide.value,e.previousImage.value=o.texture,t.setRenderTarget(null),t.render(P,w),h||(t.setRenderTarget(o),t.render(_,w))}finally{t.setRenderTarget(null)}q=!h,D.copy(r.position),I.copy(r.quaternion),n.copy(c),S=y.value,a=R}return T.reset=u,T}export{ee as temporalCity};
