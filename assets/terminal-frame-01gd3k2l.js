import{aQ as E}from"./index-DYjnco3q.js";import{b2 as U,cm as G,af as R,co as k,C as D,cp as I,cA as Q,cz as _,M as $,V as C}from"./core-sJdwnwAa.js";import{b as j,d as q,e as N,f as O,g as W}from"./kauppatori-juChQ8wW.js";import{b as X}from"./three-yaHE6_Ww.js";import"./broad-list-WBJQaGF2.js";import"./card-only-B54GPs4d.js";import"./vehicle-datum-C00wjl4s.js";import"/hsl-3d/assets/data-2a1305bfc661ab40ac739ca7.js";import"./portrait-sheet-D5909WJT.js";import"./face-shape-hNAYFYEM.js";const y=10266285,g=13949146,w=3621709,L=9868431;function Y(r=E){const a=[];function f(t,n,i,p,m,l,u,x=0,d=0,M=0){const h=new Q().setFromEuler(new _(0,-r.yaw-x,d,"YXZ")),[S,s]=r.toScene(t,i),A=new $().compose(new C(S,n,s),h,new C(p,m,l));a.push({mat:A,color:u,emit:M})}for(const{from:t,to:n,piers:i=[]}of r.faces){let s=function(c,b,v,V,F,P,T,z=0,B=0){f(p+(u-p)*c-Math.sin(M)*v,b,m+(x-m)*c+Math.cos(M)*v,V,F,P,T,M,z,B)};const[p,m,l]=t,[u,x,d]=n,M=Math.atan2(x-m,u-p),h=Math.hypot(u-p,x-m),S=Math.round(h/1.56);s(.5,11.67,.04,h,.33,.41,w),s(.5,11.91,.16,h,.14,.21,g);const A=Math.atan2(d-l,h);s(.5,(l+d)/2-.32,.1,Math.hypot(h,d-l),.57,.3,y,A),s(.5,(l+d)/2-.63,.18,Math.hypot(h,d-l),.058,.09,g,A,1);for(let c=0;c<S;c++){const b=c/S,v=l+(d-l)*b;s(b,(v+11.62)/2,.035,.063,v-11.62,.145,w),c%4===0&&s(b,(v+11.7)/2,.158,.104,v-11.7,.22,y)}for(const c of i)s(c,6.45,-3,.82,10.48,1.08,L),s(c,11.18,-3,1.38,.96,2.1,w),s(c,3.06,-3,1.09,1.12,1.37,L),s(c,3.72,-3,.93,.27,1.16,15181359)}const{entrance:o}=r,e=(t,n,i,p,m,l,u=.18,x=0)=>f(o.x+t,n,o.z+o.slope*t-u,i,p,m,l,o.slope,0,x);for(let t=-o.baysPerSide;t<=o.baysPerSide;t++)e(t*o.pitch,11.3,.085,16.35,.18,t%3===0?y:w,.088),t%3===0&&e(t*o.pitch,15.28,.14,8.48,.36,g,.24);for(const t of o.transoms)e(0,t,29.88,.124,.23,y,.12);e(0,11.38,29.94,1.15,.42,7424050,.24);for(let t=-95;t<=95;t++)e(t*.155,11.38,.129,1.12,.055,t%3?11500626:11633755,.474);e(0,10.84,29.92,.057,.086,g,.49,1),e(0,19.6,30.2,.23,.44,g,.16);for(const t of o.doorBays){const n=t*o.pitch;e(n,6.23,4.76,.64,1.26,w,.72),e(n,5.92,4.54,.08,.23,g,1.2,1),e(n,6.22,4.4,.54,.05,9887476,1.37,2);for(const i of[-1,1])e(n+i*2.25,4.48,.14,3.08,1.25,y,.72),e(n+i*.045,4.48,.075,2.92,.122,y,.33),e(n+i*1.12,3.34,2.19,.24,.135,y,.33),e(n+i*1.12,4.44,2.19,.078,.135,g,.33),e(n+i*.17,4.4,.046,.64,.077,g,.44)}return a}function Z(){const r=document.createElement("canvas");r.width=1024,r.height=128;const a=r.getContext("2d");a.fillStyle="#063558",a.fillRect(0,0,1024,128),a.fillStyle="#0078ad",a.fillRect(0,0,160,128),a.textAlign="center",a.fillStyle="#ffffff",a.font="700 91px Arial",a.fillText("T2",80,96),a.font="600 65px Arial",a.fillText("Länsiterminaali",521,87,652),a.font="bold 100px Arial",a.fillText("↑",938,93);const f=new I(r);return f.anisotropy=4,f}function st(r=Z()){const a=Y(),f=new U;f.setAttribute("emit",new G(Float32Array.from(a,t=>t.emit),1));const o=new R({uniforms:{daylight:X,signMap:{value:r},...N},vertexShader:`
attribute float emit;
flat varying vec3 pigment;
flat varying float strip;
varying vec3 p;
varying vec2 panelUV;
void main(){
p=(instanceMatrix*vec4(position,1.)).xyz;
panelUV=uv; pigment=instanceColor; strip=emit;
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform sampler2D signMap;
flat varying vec3 pigment;
flat varying float strip;
varying vec3 p;
varying vec2 panelUV;
    ${j}
    ${q}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sunlight=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
vec3 c=pigment*(daylight?vec3(.62,.72,.84)+vec3(.57,.48,.36)*sunlight:vec3(.26,.32,.44));
if(strip>0.)c=strip>1.?texture2D(signMap,panelUV).rgb*(daylight?1.:1.15):vec3(1.,.79,.57)*(daylight?1.:1.65);
#ifdef SNOW
c=snowCap(c,cameraPosition-p);
#endif
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`});o.addEventListener("dispose",()=>r.dispose());const e=new k(f,o,a.length);return a.forEach(({mat:t,color:n},i)=>{e.setMatrixAt(i,t),e.setColorAt(i,new D(n).convertLinearToSRGB())}),e.computeBoundingSphere(),e.layers.enable(1),e.layers.enable(2),O(e,8)(W(e,8)),e}export{st as terminalFrame,Y as terminalParts};
