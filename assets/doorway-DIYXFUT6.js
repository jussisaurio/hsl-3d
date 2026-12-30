import{aY as U,aZ as $,a_ as O,m as E,i as V}from"./index-CK_sgxzH.js";import{h as A,e as W,b as Y,f as Z,d as q,g as H,i as J}from"./kauppatori-CjxHMb_m.js";import{o as P,d as K,a as Q,b as R,c as X}from"./rooms-CRUw_4wP.js";import{b2 as t0,cn as o0,af as e0,cp as s0,M as a0,C as r0}from"./core-ChOuTcgi.js";import"./glazing-Z4A7pQGe.js";import{b as i0}from"./three-kWXabk0O.js";import"./broad-list-uRrbIZsR.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-246ab6d8a0e4cd4c3542ad64.js";import"./carriage-materials-DwkqJ94K.js";import"./stream-prefix-T_fmCed_.js";const g=[.78,.738,.646],b=[.51,.475,.436],N=[.57,.368,.197],M=[.42,.284,.152],n0=[.8,.614,.338],z=[.68,.718,.746],j=[.13,.17,.202],S=[.087,.077,.063];function k0(D,C,G){const k=[];function w(e,n,r,i){return(t,o,f,s,h,c,p,l=0,m=0)=>{k.push([e+i*t+r*f,o,n-r*t+i*f,r,i,s,h,c,p,l,m])}}function T(e,n,r,i){const f=n-.43,s=Math.atan2(.43,1.16);e(0,n,.09,r,.134,.18,z,2),e(0,n-.43/2,.055+1.16/2,r,.036,Math.hypot(1.16,.43),i,0,s),e(0,f-.067,.055+1.16,r,.151,.034,i),e(0,f-.132,.055+1.16,r,.022,.042,g);for(const h of[-1,1]){const c=h*(r/2-.078);e(c,n-.24,.087,.055,.34,.11,z,2),e(c,n-.43/2-.049,.055+1.16/2,.037,.044,Math.hypot(1.16,.43),z,2,s)}}function L(e,n,r,i,t){for(const o of[-.26,.26])e(n,r+o,i,.065,.09,.024,S),e(n,r+o,i+.045,.032,.038,.084,t,2);e(n,r,i+.092,.035,.68,.038,t,2)}const d=U(D);if(d!=null&&d.stationFront){const{normal:[e,n],originMetres:[r,i]}=d.stationFront,t=w(r,i,e,n);for(const{u:o,pitch:f,head:s,pier:h}of $(d.stationFront)){const c=A(r+n*o,i-e*o),p=s!==void 0;t(o,7.36,.002,f,11.16,.046,g,4),p||t(o,6,.101,2.4,.108,.223,g),t(o,10.43,.094,2.32,.092,.205,g);for(let a=0;a<5;a++)for(const v of p?[-1,1]:[0])t(o+v*1.561,2.02+a*.465,.044,p?.61:f-.018,.456,.072,b);if(h){const a=o-f/2;t(a,8.52,.118,.854,8.69,.258,g),t(a,8.57,.246,.625,8.41,.054,[.745,.695,.598]),t(a,4.164,.162,1.012,.194,.357,b),t(a,12.875,.155,1.043,.182,.349,g),t(a,8.52,.273,.044,8.4,.026,g)}if(!p)continue;const l=c+.05,m=l+2.64;t(o,(s+c)/2-.085,.008,2.5,s-c+.16,.079,S);for(const a of[-1,1])t(o+a*1.17,(s+c)/2,.126,.214,s-c+.26,.3,g),t(o+a*1.058,(s+c)/2,.124,.044,s-c+.1,.194,M,2);t(o,s-.099,.136,2.54,.2,.311,g),t(o,l-.067,.123,2.2,.15,.272,b);const y=s-.2-m;t(o,m+y/2,.055,2.07,y,.026,j,3);for(let a=-2;a<=2;a++)t(o+a*.415,m+y/2,.094,.045,y,.066,M,2);for(let a=1;a<4;a++)t(o,m+y*a/4,.083,2.07,.043,.038,M,2);t(o,m,.116,2.12,.154,.134,N,1);for(const a of[-1,1]){const v=o+a*.518;t(v,l+1.31,.062,1.02,2.62,.026,j,3);for(const x of[-1,0,1])t(v+x*.447,l+1.31,.123,x?.125:.078,2.6,.103,N,1);for(let x=0;x<=5;x++)t(v,l+.227+x*.47,.11,.786,.091,.092,N,1);t(v,l+.106,.16,.996,.184,.042,M,2),L(t,o+a*.105,l+1.16,.183,n0)}}}else for(let e=0;e<C.length;e+=P){if(C[e]>=0)continue;const[n,r,i,t,o,f,s,h]=C.subarray(e,e+P),c=R(n);if(c===K){const y=O(d==null?void 0:d.awning,X(n),r,t);if(y){const a=Math.max(i+h/2+.19,A(r,t)+3.02);T(w(r,t,o,f),a,s+.055,y)}}if(c!==Q)continue;const p=w(r,t,o,f),l=Math.max(i-h/2,A(r,t)+.015),m=d==null?void 0:d.sliding;p(0,l+.112,.098,s-.053,.15,.082,z,2),p(0,i+h*.31,.146,s,.11,.114,b,2),m?p(0,i+h*.31-.038,.205,s*.24,.041,.045,S):(L(p,s*.5-.133,l+1.1,.105,z),p(s*.5-.133,l+1.1,.085,.064,.66,.036,M,2))}if(!k.length)return null;const F=new t0;F.setAttribute("finish",new o0(new Uint8Array(k.map(e=>e[9])),1));const _=new e0({transparent:!0,depthWrite:!0,uniforms:{grain:G,daylight:i0,...Z,...V},vertexShader:`
attribute float finish;
varying vec3 pos,N,tint;
flat varying float kind;
void main(){
pos=(instanceMatrix*vec4(position,1.)).xyz;
if(distance(cameraPosition,instanceMatrix[3].xyz)>106.){
gl_Position=vec4(2.,2.,2.,1.);return;
}
N=normalize(mat3(instanceMatrix)*normal);
tint=instanceColor;
kind=finish;
gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,fragmentShader:`
uniform sampler2D grain;
uniform bool daylight;
varying vec3 pos,N,tint;
flat varying float kind;
    ${E}
    ${W}
    ${Y}
void main(){
vec3 eye=cameraPosition-pos;
vec3 ray=reflect(-normalize(eye),N);
vec2 uv=vec2(pos.x*.86-pos.z,pos.y);
float sun=exposureAt(pos,N,1.)*max(0.,dot(N,sunVector));
vec3 light=daylight?skyTone+sun*sunTone:vec3(.37,.4,.52);
float grit=texture2D(grain,uv*.29).r-.5;
float streak=texture2D(grain,uv*vec2(.55,.018)).r-.5;
vec3 c=tint*light*(1.+.14*grit+.09*streak);
if(kind==0.&&tint.b>.4&&tint.r<.6)c*=.77+.23*smoothstep(2.42,3.04,pos.y);
if(kind==4.){
float u=dot(pos.xz-vec2(192.55645,323.1119),vec2(-.05238971,-.99862672));
float side=mod(u-4.25+1.871875,3.74375);
float contact=1.-smoothstep(.42,.64,min(side,3.74375-side));
c*=1.-.24*contact-.19*sun*(1.-smoothstep(.48,.91,side));
}
if(kind==1.)c*=1.+.32*streak;
if(kind==2.)c+=tint*horizonColor(ray)*(.14+.34*smoothstep(-.2,.2,ray.y));
if(kind==3.){
float sky=smoothstep(.04,.44,ray.y);
vec2 rear=vec2(pos.z,pos.y)+vec2(-eye.z,-eye.y)*1.62/max(dot(eye,N),.24);
float slat=smoothstep(.14,.28,abs(fract(rear.x*.67)-.5));
c=daylight?mix(c*(.8+.51*slat),horizonColor(ray)*.74,sky)
:mix(vec3(.74,.455,.237),vec3(.27,.19,.125),slat*.55+sky*.36);
float rail=1.-smoothstep(.017,.048,abs(rear.y-3.63));
c*=1.-.56*rail;
c=mix(c,streetImage(c,pos,N,vec2(0.)),daylight?.53:.18);
}
float alpha=1.-smoothstep(66.,96.,length(eye));
if(alpha<.005)discard;
gl_FragColor=vec4(airlight(eye,c),alpha);
}`}),u=new s0(F,_,k.length),B=new a0,I=new r0;return k.forEach(([e,n,r,i,t,o,f,s,h,,c],p)=>{const l=Math.cos(c),m=Math.sin(c);u.setMatrixAt(p,B.set(t*o,i*f*m,i*s*l,e,0,f*l,-s*m,n,-i*o,t*f*m,t*s*l,r,0,0,0,1)),u.setColorAt(p,I.fromArray(h))}),u.renderOrder=q.doors,u.name="Street doors",H(u,8,null,107)(J(u,8)),u}export{k0 as doorwayDetails};
