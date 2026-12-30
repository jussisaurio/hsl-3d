import{G as w,aU as C}from"./index-EQ6oLl0X.js";import{e as A,b as F,f as B,d as I}from"./kauppatori-CjxHMb_m.js";import{b2 as b,cC as x,ct as M,cr as L,ah as S,af as G,b4 as N,Q as k,Z as T,K as z,aX as _,C as j,ag as D}from"./core-ChOuTcgi.js";import{m as O}from"./BufferGeometryUtils-1v_JjjYa.js";import{b as P,w as Z}from"./three-kWXabk0O.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-246ab6d8a0e4cd4c3542ad64.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";function R(m){const f=m*1e3%15e3;return f<7700&&f%2500<200}function oe(){const m=[];function c(e,o,r,a,t,i=0){const l=e.index?e.toNonIndexed():e;l.translate(o,r,a);const g=l.attributes.position.count,y=new Float32Array(g*4),h=new j(t).convertLinearToSRGB();for(let u=0;u<g;u++)y.set([h.r,h.g,h.b,i],4*u);l.setAttribute("finish",new D(y,4)),m.push(l)}function s(e,o,r,a,t,i=0,l=32){c(new M(o,e,a-r,l),0,(a+r)/2,0,t,i)}for(const[e,o,r,a]of[[43.59,12.58,.13,13945534],[43.96,12.75,.28,13945534],[44.21,13.04,.22,13945534],[44.36,13.23,.1,5537916],[30.91,12.59,.18,5537916]])c(new b(o,r,o-.08),-.04,e,.1,a);for(let e=0;e<4;e++){const o=e*Math.PI/2,r=(t,i)=>[Math.sin(o)*t-.04,i,Math.cos(o)*t+.1],a=new x(1.33,.11,6,40).rotateY(o);c(a,...r(6.095,39.85),13945534);for(const t of[0,Math.PI/2])c(new b(2.36,.071,.056).rotateZ(t).rotateY(o),...r(6.155,39.85),3425863)}s(1.69,1.56,52.74,53.01,5537916),s(1.69,1.69,53.01,53.15,3425863),s(1.06,1.06,53.13,53.49,5537916),s(.89,.89,53.49,54.53,7509144,1,16),s(1.05,1.05,54.53,54.68,3425863),s(1.08,.24,54.68,55.18,5537916),s(.122,.061,55.16,56.12,3425863);for(let e=0;e<16;e++){const o=e*Math.PI/8;for(const[r,a,t,i]of[[.9,53.43,1.17,.041],[1.55,53.14,.91,.025]])c(new M(i,i,t,6),r*Math.sin(o),a+t/2,r*Math.cos(o),3425863)}for(const e of[53.53,54.04])c(new x(1.55,.026,5,32).rotateX(Math.PI/2),0,e,0,3425863);const n=new L;n.position.set(w[0],0,w[1]),n.rotation.y=-C;const v={value:0},p=new S(O(m),new G({uniforms:{daylight:P,...B,lamp:v},vertexShader:`
attribute vec4 finish;
varying vec4 pigment; varying vec3 p,N;
void main(){
p=(modelMatrix*vec4(position,1.)).xyz;
N=mat3(modelMatrix)*normal;
pigment=finish;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float lamp;
varying vec4 pigment; varying vec3 p,N;
    ${A}
    ${F}
void main(){
vec3 n=normalize(N), eye=cameraPosition-p;
float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
vec3 c=pigment.rgb*(daylight?skyTone+sunTone*sun:vec3(.24,.316,.48));
if(pigment.a>.5)c+=vec3(1.,.959,.86)*(lamp*4.+.04);
gl_FragColor=vec4(airlight(eye,c),1.);
}`}));p.layers.enable(1),p.layers.enable(2),n.add(p);const d=new S(new N(1,1),new G({uniforms:{lamp:v,daylight:P},depthWrite:!1,transparent:!0,blending:_,blendSrc:z,blendDst:k,blendSrcAlpha:T,blendDstAlpha:k,vertexShader:`varying vec2 v;
void main(){
v=uv-.5;
vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
p.z+=1.02;
p.xy+=position.xy*clamp(-p.z*.052,8.,115.);
gl_Position=projectionMatrix*p;
}`,fragmentShader:`varying vec2 v;uniform float lamp;uniform bool daylight;
void main(){
float r=dot(v,v);
float halo=exp(-r*37.)*.34+exp(-r*540.)*.92;
gl_FragColor=vec4(vec3(1.,.97,.865),halo*lamp*(daylight?.49:1.));
}`}));return d.position.y=54,d.renderOrder=I.beacon,d.layers.enable(2),n.add(d),p.userData.tick=p.onBeforeRender=()=>{v.value=R(Z.value)?1:0},n.release=()=>{for(const e of n.children)e.geometry.dispose(),e.material.dispose();n.removeFromParent()},n}export{C as bearing,w as centre,oe as churchCrown,R as flash};
