import{aa as L,an as j,cH as k,b as A,M as x,a8 as G,a9 as E,ac as H,g as V,cg as Z}from"./core-Cl0FQNoU.js";import{i as y}from"./index-vQZUi0aw.js";import"./three-B8_Cmz9H.js";import"/hsl-3d/assets/data-e2f6677fdf6aef3c4a381788.js";import"./vehicle-model-dSlxAUi4.js";const Q=`
uniform sampler2D currentImage,previousImage,glow,wide;
uniform bool daylight;
uniform highp sampler2D currentDepth;
uniform mat4 previousClip;
uniform vec2 size, linearize;
uniform bool valid;
varying vec2 uvScreen;
void main(){
  vec2 p=uvScreen;
  vec2 f=fract(p*size-.5);
  vec2 sharpened=p+.38*f*(1.-f)*(2.*f-1.)/size;
  vec3 c=texture2D(currentImage,sharpened).rgb;
  vec2 dx=vec2(1.35)/size,dy=vec2(dx.x,-dx.y);
  vec3 a=texture2D(currentImage,p+dx).rgb;
  vec3 b=texture2D(currentImage,p-dx).rgb;
  vec3 d=texture2D(currentImage,p+dy).rgb;
  vec3 e=texture2D(currentImage,p-dy).rgb;
  vec3 lo=min(c,min(min(a,b),min(d,e)));
  vec3 hi=max(c,max(max(a,b),max(d,e)));
  vec3 mean=(a+b+d+e)*.25;
  vec3 color=c+clamp(.21*(c-mean),-.04,.04);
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
        vec2 benefit=f*(1.-f)-oldPhase*(1.-oldPhase);
        float reliability=smoothstep(.01,.21,benefit.x+benefit.y);
        float keep=.68*reliability*moving*(1.-smoothstep(.041,.092,err))*(1.-smoothstep(.016,.09,change));
        color+=keep*(bounded-c);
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
}`;function Y(b=.75){const w=new L;w.setAttribute("position",new j([-1,-1,0,3,-1,0,-1,3,0],3));const z=new k,o=new A(1,1,{depthBuffer:!1}),n=new x,c=new x,D=new V,I=new Z;let r=-1/0,M,C,S,s,q=!1;const e={daylight:y,glow:{value:null},wide:{value:null},currentImage:{value:null},currentDepth:{value:null},previousImage:{value:null},linearize:{value:new E},size:{value:new E},previousClip:{value:new x},valid:{value:!1}};function F(v){const t=new G({uniforms:e,depthTest:!1,depthWrite:!1,fragmentShader:v,vertexShader:`varying vec2 uvScreen;
void main(){uvScreen=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`}),l=new H(w,t);return l.frustumCulled=!1,l}const P=F(Q),_=F(J);function u(){r=-1/0}function T(v,t,l,a,d,p){const R=performance.now();s!==t.domElement&&(s=t.domElement,s.addEventListener("webglcontextrestored",u),u());const m=Math.max(1,Math.round(d*b)),f=Math.max(1,Math.round(p*b)),W=R-r<150&&M===d&&C===p&&S===y.value&&D.distanceToSquared(a.position)<2500&&Math.abs(I.dot(a.quaternion))>.985;M=d,C=p,o.setSize(m,f);const g=a.projectionMatrixInverse;c.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);const h=W&&n.equals(c),B=W&&q&&!h;e.valid.value=B,e.previousClip.value.copy(n).multiply(a.matrixWorld).multiply(g),e.linearize.value.set(g.elements[11],g.elements[15]),e.size.value.set(m,f),r=-1/0;try{const i=v(t,l,a,0,!0,m,f,!0);e.currentImage.value=i.frame.value,e.currentDepth.value=i.depths.value,e.glow.value=i.glow.value,e.wide.value=i.wide.value,e.previousImage.value=o.texture,t.setRenderTarget(null),t.render(P,z),h||(t.setRenderTarget(o),t.render(_,z))}finally{t.setRenderTarget(null)}q=!h,D.copy(a.position),I.copy(a.quaternion),n.copy(c),S=y.value,r=R}return T.reset=u,T}export{Y as temporalCity};
