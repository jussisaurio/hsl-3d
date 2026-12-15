import{aa as L,an as j,cH as k,M as h,b as A,a8 as G,a9 as P,ac as V,g as H,cg as Q}from"./core-Cl0FQNoU.js";import{i as x}from"./index-CEFgfg3l.js";import"./three-B8_Cmz9H.js";import"/hsl-3d/assets/data-e2f6677fdf6aef3c4a381788.js";import"./vehicle-model-dSlxAUi4.js";const J=`
uniform sampler2D currentImage,previousImage,glow,wide;
uniform bool daylight;
uniform highp sampler2D currentDepth;
uniform mat4 previousClip;
uniform vec2 size, linearize;
uniform bool valid, stationary;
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
  vec4 filtered=.25*(texture2D(glow,p+dx)+texture2D(glow,p-dx)+texture2D(glow,p+dy)+texture2D(glow,p-dy));
  vec3 scatter=texture2D(wide,p).rgb;
  color*=vec3(1.)-filtered.a*(daylight?vec3(.84,.80,.72):vec3(.65,.66,.69));
  vec3 spill=daylight?.045*filtered.rgb+.117*scatter:.21*filtered.rgb+.68*scatter;
  color+=spill*max(1.-color,0.);
  if(stationary){gl_FragColor=vec4(color,1.);return;}
  ivec2 cell=clamp(ivec2(p*size),ivec2(0),ivec2(size)-1);
  float depth=texelFetch(currentDepth,cell,0).r;
  float z=1./(linearize.x*(2.*depth-1.)+linearize.y);
  if(valid && depth<1.){
    vec4 old=previousClip*vec4(uvScreen*2.-1.,depth*2.-1.,1.);
    vec2 q=old.xy/old.w*.5+.5;
    vec2 drift=(uvScreen-q)*size;
    float speed2=dot(drift,drift);
    if(old.w>0. && speed2<144. && speed2>.002 && all(lessThan(abs(q-.5),vec2(.5)))){
      vec4 history=textureLod(previousImage,q,0.);
      float err=abs(history.a*20.-3.-log2(old.w*z));
      vec3 bounded=clamp(history.rgb,lo+color-c,hi+color-c);
      vec3 delta=abs(history.rgb-color);
      float change=max(delta.x,max(delta.y,delta.z));
      float moving=smoothstep(.002,.25,speed2)*(1.-smoothstep(16.,144.,speed2));



      vec2 oldPhase=fract(q*size-.5);
      vec2 benefit=f*(1.-f)-oldPhase*(1.-oldPhase);
      float reliability=smoothstep(.01,.21,benefit.x+benefit.y);
      float keep=.68*reliability*moving*(1.-smoothstep(.041,.092,err))*(1.-smoothstep(.016,.09,change));
      color=mix(color,bounded,keep);
    }
  }
  gl_FragColor=vec4(color,(log2(z)+3.)*.05);
}`,K=`
uniform sampler2D screenImage;
void main(){gl_FragColor=vec4(texelFetch(screenImage,ivec2(gl_FragCoord.xy),0).rgb,1.);}
`;function Z(y=.75){const b=new L;b.setAttribute("position",new j([-1,-1,0,3,-1,0,-1,3,0],3));const w=new k,I=()=>new A(1,1,{depthBuffer:!1});let r=I(),l=I();const v=new h,d=new h,z=new H,D=new Q;let n=-1/0,M,p,C=!1;const e={daylight:x,glow:{value:null},wide:{value:null},currentImage:{value:null},currentDepth:{value:null},previousImage:{value:null},screenImage:{value:null},linearize:{value:new P},size:{value:new P},previousClip:{value:new h},valid:{value:!1},stationary:{value:!1}};function S(g){const t=new G({uniforms:e,depthTest:!1,depthWrite:!1,fragmentShader:g,vertexShader:`varying vec2 uvScreen;
void main(){uvScreen=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}`}),s=new V(b,t);return s.frustumCulled=!1,s}const R=S(J),W=S(K);function m(){n=-1/0}function q(g,t,s,a,c,u){const F=performance.now();p!==t.domElement&&(p=t.domElement,p.addEventListener("webglcontextrestored",m),m());const T=Math.max(1,Math.round(c*y)),_=Math.max(1,Math.round(u*y)),E=F-n<150&&r.width===c&&r.height===u&&M===x.value&&z.distanceToSquared(a.position)<2500&&Math.abs(D.dot(a.quaternion))>.985;r.setSize(c,u),l.setSize(c,u);const f=a.projectionMatrixInverse;d.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);const i=E&&v.equals(d),B=E&&C&&!i;e.valid.value=B,e.stationary.value=i,e.previousClip.value.copy(v).multiply(a.matrixWorld).multiply(f),e.linearize.value.set(f.elements[11],f.elements[15]),e.size.value.set(T,_),n=-1/0;try{const o=g(t,s,a,0,!0,T,_,!0);e.currentImage.value=o.frame.value,e.currentDepth.value=o.depths.value,e.glow.value=o.glow.value,e.wide.value=o.wide.value,e.previousImage.value=r.texture,e.screenImage.value=l.texture,t.setRenderTarget(i?null:l),t.render(R,w)}finally{t.setRenderTarget(null)}if(!i){t.render(W,w);const o=r;r=l,l=o}C=!i,z.copy(a.position),D.copy(a.quaternion),v.copy(d),M=x.value,n=F}return q.reset=m,q}export{Z as temporalCity};
