import{r as $,u as T,h as N,v as F,x as E,y as O,z as V,A as W,s as q,d as H,B as J,e as K,C as Q,D as R}from"./index-B1F3-yNQ.js";import{a_ as X,ch as Y,a8 as Z,cg as t0,M as o0,C as e0}from"./core-BUJlJlbb.js";import{d as s0}from"./three-2Fxn8Uml.js";import"./fleet-buffers-BlZl0uUR.js";import"./surface-6ZDxenCH.js";import"/hsl-3d/assets/data-d52cd71bd946897896d005d0.js";import"./carriage-materials-89tyif0Y.js";const d=[.78,.738,.646],A=[.51,.475,.436],S=[.57,.368,.197],M=[.42,.284,.152],a0=[.8,.614,.338],z=[.68,.718,.746],P=[.13,.17,.202],b=[.087,.077,.063];function h0(j,C,B){const x=[];function w(e,i,r,n){return(t,o,f,s,m,c,p,l=0,h=0)=>{x.push([e+n*t+r*f,o,i-r*t+n*f,r,n,s,m,c,p,l,h])}}function G(e,i,r,n){const f=i-.43,s=Math.atan2(.43,1.16);e(0,i,.09,r,.134,.18,z,2),e(0,i-.43/2,.055+1.16/2,r,.036,Math.hypot(1.16,.43),n,0,s),e(0,f-.067,.055+1.16,r,.151,.034,n),e(0,f-.132,.055+1.16,r,.022,.042,d);for(const m of[-1,1]){const c=m*(r/2-.078);e(c,i-.24,.087,.055,.34,.11,z,2),e(c,i-.43/2-.049,.055+1.16/2,.037,.044,Math.hypot(1.16,.43),z,2,s)}}function L(e,i,r,n,t){for(const o of[-.26,.26])e(i,r+o,n,.065,.09,.024,b),e(i,r+o,n+.045,.032,.038,.084,t,2);e(i,r,n+.092,.035,.68,.038,t,2)}const g=$(j);if(g!=null&&g.stationFront){const{normal:[e,i],originMetres:[r,n]}=g.stationFront,t=w(r,n,e,i);for(const{u:o,pitch:f,head:s,pier:m}of T(g.stationFront)){const c=N(r+i*o,n-e*o),p=s!==void 0;t(o,7.36,.002,f,11.16,.046,d,4),p||t(o,6,.101,2.4,.108,.223,d),t(o,10.43,.094,2.32,.092,.205,d);for(let a=0;a<5;a++)for(const u of p?[-1,1]:[0])t(o+u*1.561,2.02+a*.465,.044,p?.61:f-.018,.456,.072,A);if(m){const a=o-f/2;t(a,8.52,.118,.854,8.69,.258,d),t(a,8.57,.246,.625,8.41,.054,[.745,.695,.598]),t(a,4.164,.162,1.012,.194,.357,A),t(a,12.875,.155,1.043,.182,.349,d),t(a,8.52,.273,.044,8.4,.026,d)}if(!p)continue;const l=c+.05,h=l+2.64;t(o,(s+c)/2-.085,.008,2.5,s-c+.16,.079,b);for(const a of[-1,1])t(o+a*1.17,(s+c)/2,.126,.214,s-c+.26,.3,d),t(o+a*1.058,(s+c)/2,.124,.044,s-c+.1,.194,M,2);t(o,s-.099,.136,2.54,.2,.311,d),t(o,l-.067,.123,2.2,.15,.272,A);const y=s-.2-h;t(o,h+y/2,.055,2.07,y,.026,P,3);for(let a=-2;a<=2;a++)t(o+a*.415,h+y/2,.094,.045,y,.066,M,2);for(let a=1;a<4;a++)t(o,h+y*a/4,.083,2.07,.043,.038,M,2);t(o,h,.116,2.12,.154,.134,S,1);for(const a of[-1,1]){const u=o+a*.518;t(u,l+1.31,.062,1.02,2.62,.026,P,3);for(const v of[-1,0,1])t(u+v*.447,l+1.31,.123,v?.125:.078,2.6,.103,S,1);for(let v=0;v<=5;v++)t(u,l+.227+v*.47,.11,.786,.091,.092,S,1);t(u,l+.106,.16,.996,.184,.042,M,2),L(t,o+a*.105,l+1.16,.183,a0)}}}else for(let e=0;e<C.length;e+=F){if(C[e]>=0)continue;const[i,r,n,t,o,f,s,m]=C.subarray(e,e+F),c=Q(i);if(c===E){const y=O(g==null?void 0:g.awning,R(i),r,t);if(y){const a=Math.max(n+m/2+.19,N(r,t)+3.02);G(w(r,t,o,f),a,s+.055,y)}}if(c!==V)continue;const p=w(r,t,o,f),l=Math.max(n-m/2,N(r,t)+.015),h=g==null?void 0:g.sliding;p(0,l+.112,.098,s-.053,.15,.082,z,2),p(0,n+m*.31,.146,s,.11,.114,A,2),h?p(0,n+m*.31-.038,.205,s*.24,.041,.045,b):(L(p,s*.5-.133,l+1.1,.105,z),p(s*.5-.133,l+1.1,.085,.064,.66,.036,M,2))}if(!x.length)return null;const D=new X;D.setAttribute("finish",new Y(new Uint8Array(x.map(e=>e[9])),1));const _=new Z({transparent:!0,depthWrite:!0,uniforms:{grain:B,daylight:s0,...K,...J},vertexShader:`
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
    ${W}
    ${q}
    ${H}
void main(){
vec3 eye=cameraPosition-pos;
vec3 ray=reflect(-normalize(eye),N);
vec2 uv=vec2(pos.x*.86-pos.z,pos.y);
float sun=exposureAt(pos,N,1.)*max(0.,dot(N,sunVector));
vec3 light=daylight?vec3(.69,.75,.83)+sun*vec3(.49,.39,.27):vec3(.37,.4,.52);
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
}`}),k=new t0(D,_,x.length),I=new o0,U=new e0;return x.forEach(([e,i,r,n,t,o,f,s,m,,c],p)=>{const l=Math.cos(c),h=Math.sin(c);k.setMatrixAt(p,I.set(t*o,n*f*h,n*s*l,e,0,f*l,-s*h,i,-n*o,t*f*h,t*s*l,r,0,0,0,1)),k.setColorAt(p,U.fromArray(m))}),k.renderOrder=-3,k.name="Street doors",k}export{h0 as doorwayDetails};
