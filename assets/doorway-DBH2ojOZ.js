import{a_ as U,cf as $,a8 as B,cg as E,M as F,C as O}from"./core-5oVeKtH8.js";import{h as L,g as V,a as W,b as q,c as H,d as J,e as K}from"./index-D_CRqIrK.js";import"./three-BEVOIndP.js";import"/hsl-3d/assets/data-c3bfd0091c83dded85f7a164.js";import"./vehicle-model-Dya8botP.js";const g=[.78,.738,.646],z=[.51,.475,.436],b=[.57,.368,.197],k=[.42,.284,.152],Q=[.8,.614,.338],j=[.68,.718,.746],D=[.13,.17,.202],M=[.087,.077,.063];function t0(w,A,G){const d=[];function N(i,f,n,r){return(t,s,o,a,m,c,l,h=0)=>{d.push([i+r*t+n*o,s,f-n*t+r*o,n,r,a,m,c,l,h])}}function C(i,f,n,r,t){for(const s of[-.26,.26])i(f,n+s,r,.065,.09,.024,M),i(f,n+s,r+.045,.032,.038,.084,t,2);i(f,n,r+.092,.035,.68,.038,t,2)}if(w==="18-149234-75875"){const i=.99862672,f=-.05238971,n=192.55645,r=323.1119,t=N(n,r,i,f);for(let s=0;s<18;s++){const o=(68+59.9*s)/16,a=L(n+f*o,r-i*o),m=s===0||s===8||s===9||s===17,c=59.9/16;t(o,7.36,.002,c,11.16,.046,g,4),m||t(o,6,.101,2.4,.108,.223,g),t(o,10.43,.094,2.32,.092,.205,g);for(let e=0;e<5;e++)for(const p of m?[-1,1]:[0])t(o+p*1.561,2.02+e*.465,.044,m?.61:c-.018,.456,.072,z);if(s){const e=o-c/2;t(e,8.52,.118,.854,8.69,.258,g),t(e,8.57,.246,.625,8.41,.054,[.745,.695,.598]),t(e,4.164,.162,1.012,.194,.357,z),t(e,12.875,.155,1.043,.182,.349,g),t(e,8.52,.273,.044,8.4,.026,g)}if(!m)continue;const l=s===0||s===17?8.23:8.1,h=a+.05,v=h+2.64;t(o,(l+a)/2-.085,.008,2.5,l-a+.16,.079,M);for(const e of[-1,1])t(o+e*1.17,(l+a)/2,.126,.214,l-a+.26,.3,g),t(o+e*1.058,(l+a)/2,.124,.044,l-a+.1,.194,k,2);t(o,l-.099,.136,2.54,.2,.311,g),t(o,h-.067,.123,2.2,.15,.272,z);const x=l-.2-v;t(o,v+x/2,.055,2.07,x,.026,D,3);for(let e=-2;e<=2;e++)t(o+e*.415,v+x/2,.094,.045,x,.066,k,2);for(let e=1;e<4;e++)t(o,v+x*e/4,.083,2.07,.043,.038,k,2);t(o,v,.116,2.12,.154,.134,b,1);for(const e of[-1,1]){const p=o+e*.518;t(p,h+1.31,.062,1.02,2.62,.026,D,3);for(const y of[-1,0,1])t(p+y*.447,h+1.31,.123,y?.125:.078,2.6,.103,b,1);for(let y=0;y<=5;y++)t(p,h+.227+y*.47,.11,.786,.091,.092,b,1);t(p,h+.106,.16,.996,.184,.042,k,2),C(t,o+e*.105,h+1.16,.183,Q)}}}else for(let i=0;i<A.length;i+=8){const[f,n,r,t,s,o,a,m]=A.subarray(i,i+8);if(f>=0||(~f&3)!==2)continue;const c=N(n,t,s,o),l=Math.max(r-m/2,L(n,t)+.015),h=w==="17-74619-37942";c(0,l+.112,.098,a-.053,.15,.082,j,2),c(0,r+m*.31,.146,a,.11,.114,z,2),h?c(0,r+m*.31-.038,.205,a*.24,.041,.045,M):(C(c,a*.5-.133,l+1.1,.105,j),c(a*.5-.133,l+1.1,.085,.064,.66,.036,k,2))}if(!d.length)return null;const S=new U;S.setAttribute("finish",new $(new Uint8Array(d.map(i=>i[9])),1));const P=new B({transparent:!0,depthWrite:!0,uniforms:{grain:G,daylight:K,...J,...H},vertexShader:`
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
    ${V}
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
}`}),u=new E(S,P,d.length),_=new F,I=new O;return d.forEach(([i,f,n,r,t,s,o,a,m],c)=>{u.setMatrixAt(c,_.set(t*s,0,r*a,i,0,o,0,f,-r*s,0,t*a,n,0,0,0,1)),u.setColorAt(c,I.fromArray(m))}),u.renderOrder=-3,u.name="Street doors",u}export{t0 as doorwayDetails};
