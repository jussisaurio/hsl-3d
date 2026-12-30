import{aP as U}from"./index-EQ6oLl0X.js";import{b2 as z,cn as G,af as k,cp as R,C as q,cq as D,cB as I,cA as _,M as $,V as C}from"./core-ChOuTcgi.js";import{b as j,e as N,f as O,g as Q,i as W}from"./kauppatori-CjxHMb_m.js";import{b as X}from"./three-kWXabk0O.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-246ab6d8a0e4cd4c3542ad64.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";const v=10266285,u=13949146,w=3621709,T=9868431;function Y(r=U){const n=[];function f(t,a,i,p,m,l,g,x=0,d=0,M=0){const h=new I().setFromEuler(new _(0,-r.yaw-x,d,"YXZ")),[S,s]=r.toScene(t,i),A=new $().compose(new C(S,a,s),h,new C(p,m,l));n.push({mat:A,color:g,emit:M})}for(const{from:t,to:a,piers:i=[]}of r.faces){let s=function(c,b,y,L,P,V,B,F=0,E=0){f(p+(g-p)*c-Math.sin(M)*y,b,m+(x-m)*c+Math.cos(M)*y,L,P,V,B,M,F,E)};const[p,m,l]=t,[g,x,d]=a,M=Math.atan2(x-m,g-p),h=Math.hypot(g-p,x-m),S=Math.round(h/1.56);s(.5,11.67,.04,h,.33,.41,w),s(.5,11.91,.16,h,.14,.21,u);const A=Math.atan2(d-l,h);s(.5,(l+d)/2-.32,.1,Math.hypot(h,d-l),.57,.3,v,A),s(.5,(l+d)/2-.63,.18,Math.hypot(h,d-l),.058,.09,u,A,1);for(let c=0;c<S;c++){const b=c/S,y=l+(d-l)*b;s(b,(y+11.62)/2,.035,.063,y-11.62,.145,w),c%4===0&&s(b,(y+11.7)/2,.158,.104,y-11.7,.22,v)}for(const c of i)s(c,6.45,-3,.82,10.48,1.08,T),s(c,11.18,-3,1.38,.96,2.1,w),s(c,3.06,-3,1.09,1.12,1.37,T),s(c,3.72,-3,.93,.27,1.16,15181359)}const{entrance:o}=r,e=(t,a,i,p,m,l,g=.18,x=0)=>f(o.x+t,a,o.z+o.slope*t-g,i,p,m,l,o.slope,0,x);for(let t=-o.baysPerSide;t<=o.baysPerSide;t++)e(t*o.pitch,11.3,.085,16.35,.18,t%3===0?v:w,.088),t%3===0&&e(t*o.pitch,15.28,.14,8.48,.36,u,.24);for(const t of o.transoms)e(0,t,29.88,.124,.23,v,.12);e(0,11.38,29.94,1.15,.42,7424050,.24);for(let t=-95;t<=95;t++)e(t*.155,11.38,.129,1.12,.055,t%3?11500626:11633755,.474);e(0,10.84,29.92,.057,.086,u,.49,1),e(0,19.6,30.2,.23,.44,u,.16);for(const t of o.doorBays){const a=t*o.pitch;e(a,6.23,4.76,.64,1.26,w,.72),e(a,5.92,4.54,.08,.23,u,1.2,1),e(a,6.22,4.4,.54,.05,9887476,1.37,2);for(const i of[-1,1])e(a+i*2.25,4.48,.14,3.08,1.25,v,.72),e(a+i*.045,4.48,.075,2.92,.122,v,.33),e(a+i*1.12,3.34,2.19,.24,.135,v,.33),e(a+i*1.12,4.44,2.19,.078,.135,u,.33),e(a+i*.17,4.4,.046,.64,.077,u,.44)}return n}function Z(){const r=document.createElement("canvas");r.width=1024,r.height=128;const n=r.getContext("2d");n.fillStyle="#063558",n.fillRect(0,0,1024,128),n.fillStyle="#0078ad",n.fillRect(0,0,160,128),n.textAlign="center",n.fillStyle="#ffffff",n.font="700 91px Arial",n.fillText("T2",80,96),n.font="600 65px Arial",n.fillText("Länsiterminaali",521,87,652),n.font="bold 100px Arial",n.fillText("↑",938,93);const f=new D(r);return f.anisotropy=4,f}function st(r=Z()){const n=Y(),f=new z;f.setAttribute("emit",new G(Float32Array.from(n,t=>t.emit),1));const o=new k({uniforms:{daylight:X,signMap:{value:r},...O},vertexShader:`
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
    ${N}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
float sunlight=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
vec3 c=pigment*(daylight?skyTone+sunTone*sunlight:vec3(.26,.32,.44));
if(strip>0.)c=strip>1.?texture2D(signMap,panelUV).rgb*(daylight?1.:1.15):vec3(1.,.79,.57)*(daylight?1.:1.65);
#ifdef SNOW
c=snowCap(c,cameraPosition-p);
#endif
gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
}`});o.addEventListener("dispose",()=>r.dispose());const e=new R(f,o,n.length);return n.forEach(({mat:t,color:a},i)=>{e.setMatrixAt(i,t),e.setColorAt(i,new q(a).convertLinearToSRGB())}),e.computeBoundingSphere(),e.layers.enable(1),e.layers.enable(2),Q(e,8)(W(e,8)),e}export{st as terminalFrame,Y as terminalParts};
