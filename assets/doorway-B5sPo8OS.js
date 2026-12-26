import{aS as _,aT as $,aU as O,m as E,i as V}from"./index-wLSZc6DE.js";import{h as S,e as W,b as q,f as H,d as J,g as K,i as Q}from"./kauppatori-CpVgDY_H.js";import{o as P,d as R,a as X,b as Y,c as Z}from"./rooms-B8co8hE2.js";import{b2 as t0,cn as o0,af as e0,cp as a0,M as s0,C as r0}from"./core-ChOuTcgi.js";import"./glazing-DlUoxPZ1.js";import{b as i0}from"./three-DWDGjvkb.js";import"./broad-list-C_Dn5mp3.js";import"./card-only-RD6dG7wJ.js";import"./vehicle-datum-Cws8wCYW.js";import"/hsl-3d/assets/data-1492fef4a28c7b732f680d0f.js";import"./carriage-materials-pilaA_pG.js";const g=[.78,.738,.646],b=[.51,.475,.436],A=[.57,.368,.197],M=[.42,.284,.152],n0=[.8,.614,.338],z=[.68,.718,.746],j=[.13,.17,.202],N=[.087,.077,.063];function x0(D,C,G){const k=[];function w(e,n,r,i){return(t,o,f,a,h,c,p,l=0,m=0)=>{k.push([e+i*t+r*f,o,n-r*t+i*f,r,i,a,h,c,p,l,m])}}function U(e,n,r,i){const f=n-.43,a=Math.atan2(.43,1.16);e(0,n,.09,r,.134,.18,z,2),e(0,n-.43/2,.055+1.16/2,r,.036,Math.hypot(1.16,.43),i,0,a),e(0,f-.067,.055+1.16,r,.151,.034,i),e(0,f-.132,.055+1.16,r,.022,.042,g);for(const h of[-1,1]){const c=h*(r/2-.078);e(c,n-.24,.087,.055,.34,.11,z,2),e(c,n-.43/2-.049,.055+1.16/2,.037,.044,Math.hypot(1.16,.43),z,2,a)}}function L(e,n,r,i,t){for(const o of[-.26,.26])e(n,r+o,i,.065,.09,.024,N),e(n,r+o,i+.045,.032,.038,.084,t,2);e(n,r,i+.092,.035,.68,.038,t,2)}const d=_(D);if(d!=null&&d.stationFront){const{normal:[e,n],originMetres:[r,i]}=d.stationFront,t=w(r,i,e,n);for(const{u:o,pitch:f,head:a,pier:h}of $(d.stationFront)){const c=S(r+n*o,i-e*o),p=a!==void 0;t(o,7.36,.002,f,11.16,.046,g,4),p||t(o,6,.101,2.4,.108,.223,g),t(o,10.43,.094,2.32,.092,.205,g);for(let s=0;s<5;s++)for(const v of p?[-1,1]:[0])t(o+v*1.561,2.02+s*.465,.044,p?.61:f-.018,.456,.072,b);if(h){const s=o-f/2;t(s,8.52,.118,.854,8.69,.258,g),t(s,8.57,.246,.625,8.41,.054,[.745,.695,.598]),t(s,4.164,.162,1.012,.194,.357,b),t(s,12.875,.155,1.043,.182,.349,g),t(s,8.52,.273,.044,8.4,.026,g)}if(!p)continue;const l=c+.05,m=l+2.64;t(o,(a+c)/2-.085,.008,2.5,a-c+.16,.079,N);for(const s of[-1,1])t(o+s*1.17,(a+c)/2,.126,.214,a-c+.26,.3,g),t(o+s*1.058,(a+c)/2,.124,.044,a-c+.1,.194,M,2);t(o,a-.099,.136,2.54,.2,.311,g),t(o,l-.067,.123,2.2,.15,.272,b);const y=a-.2-m;t(o,m+y/2,.055,2.07,y,.026,j,3);for(let s=-2;s<=2;s++)t(o+s*.415,m+y/2,.094,.045,y,.066,M,2);for(let s=1;s<4;s++)t(o,m+y*s/4,.083,2.07,.043,.038,M,2);t(o,m,.116,2.12,.154,.134,A,1);for(const s of[-1,1]){const v=o+s*.518;t(v,l+1.31,.062,1.02,2.62,.026,j,3);for(const x of[-1,0,1])t(v+x*.447,l+1.31,.123,x?.125:.078,2.6,.103,A,1);for(let x=0;x<=5;x++)t(v,l+.227+x*.47,.11,.786,.091,.092,A,1);t(v,l+.106,.16,.996,.184,.042,M,2),L(t,o+s*.105,l+1.16,.183,n0)}}}else for(let e=0;e<C.length;e+=P){if(C[e]>=0)continue;const[n,r,i,t,o,f,a,h]=C.subarray(e,e+P),c=Y(n);if(c===R){const y=O(d==null?void 0:d.awning,Z(n),r,t);if(y){const s=Math.max(i+h/2+.19,S(r,t)+3.02);U(w(r,t,o,f),s,a+.055,y)}}if(c!==X)continue;const p=w(r,t,o,f),l=Math.max(i-h/2,S(r,t)+.015),m=d==null?void 0:d.sliding;p(0,l+.112,.098,a-.053,.15,.082,z,2),p(0,i+h*.31,.146,a,.11,.114,b,2),m?p(0,i+h*.31-.038,.205,a*.24,.041,.045,N):(L(p,a*.5-.133,l+1.1,.105,z),p(a*.5-.133,l+1.1,.085,.064,.66,.036,M,2))}if(!k.length)return null;const F=new t0;F.setAttribute("finish",new o0(new Uint8Array(k.map(e=>e[9])),1));const B=new e0({transparent:!0,depthWrite:!0,uniforms:{grain:G,daylight:i0,...H,...V},vertexShader:`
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
    ${q}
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
}`}),u=new a0(F,B,k.length),I=new s0,T=new r0;return k.forEach(([e,n,r,i,t,o,f,a,h,,c],p)=>{const l=Math.cos(c),m=Math.sin(c);u.setMatrixAt(p,I.set(t*o,i*f*m,i*a*l,e,0,f*l,-a*m,n,-i*o,t*f*m,t*a*l,r,0,0,0,1)),u.setColorAt(p,T.fromArray(h))}),u.renderOrder=J.doors,u.name="Street doors",K(u,8,null,107)(Q(u,8)),u}export{x0 as doorwayDetails};
