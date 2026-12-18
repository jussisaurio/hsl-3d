import{a_ as E,cf as F,a8 as O,cg as V,M as W,C as q}from"./core-BRMnHz-2.js";import{h as C,g as H,a as J,b as K,d as Q,e as R,f as T}from"./index-B_gjsiw6.js";import"./three-DHR6tQCo.js";import"/hsl-3d/assets/data-e9d7f069789d0eaaf04eed6e.js";import"./vehicle-model-CBZ0sVOQ.js";const y=[.78,.738,.646],A=[.51,.475,.436],S=[.57,.368,.197],M=[.42,.284,.152],X=[.8,.614,.338],z=[.68,.718,.746],D=[.13,.17,.202],w=[.087,.077,.063];function s0(v,N,G){const k=[];function b(s,c,a,n){return(t,i,o,r,h,m,f,l=0,p=0)=>{k.push([s+n*t+a*o,i,c-a*t+n*o,a,n,r,h,m,f,l,p])}}function P(s,c,a,n){const o=c-.43,r=Math.atan2(.43,1.16);s(0,c,.09,a,.134,.18,z,2),s(0,c-.43/2,.055+1.16/2,a,.036,Math.hypot(1.16,.43),n,0,r),s(0,o-.067,.055+1.16,a,.151,.034,n),s(0,o-.132,.055+1.16,a,.022,.042,y);for(const h of[-1,1]){const m=h*(a/2-.078);s(m,c-.24,.087,.055,.34,.11,z,2),s(m,c-.43/2-.049,.055+1.16/2,.037,.044,Math.hypot(1.16,.43),z,2,r)}}function L(s,c,a,n,t){for(const i of[-.26,.26])s(c,a+i,n,.065,.09,.024,w),s(c,a+i,n+.045,.032,.038,.084,t,2);s(c,a,n+.092,.035,.68,.038,t,2)}if(v==="18-149234-75875"){const s=.99862672,c=-.05238971,a=192.55645,n=323.1119,t=b(a,n,s,c);for(let i=0;i<18;i++){const o=(68+59.9*i)/16,r=C(a+c*o,n-s*o),h=i===0||i===8||i===9||i===17,m=59.9/16;t(o,7.36,.002,m,11.16,.046,y,4),h||t(o,6,.101,2.4,.108,.223,y),t(o,10.43,.094,2.32,.092,.205,y);for(let e=0;e<5;e++)for(const g of h?[-1,1]:[0])t(o+g*1.561,2.02+e*.465,.044,h?.61:m-.018,.456,.072,A);if(i){const e=o-m/2;t(e,8.52,.118,.854,8.69,.258,y),t(e,8.57,.246,.625,8.41,.054,[.745,.695,.598]),t(e,4.164,.162,1.012,.194,.357,A),t(e,12.875,.155,1.043,.182,.349,y),t(e,8.52,.273,.044,8.4,.026,y)}if(!h)continue;const f=i===0||i===17?8.23:8.1,l=r+.05,p=l+2.64;t(o,(f+r)/2-.085,.008,2.5,f-r+.16,.079,w);for(const e of[-1,1])t(o+e*1.17,(f+r)/2,.126,.214,f-r+.26,.3,y),t(o+e*1.058,(f+r)/2,.124,.044,f-r+.1,.194,M,2);t(o,f-.099,.136,2.54,.2,.311,y),t(o,l-.067,.123,2.2,.15,.272,A);const u=f-.2-p;t(o,p+u/2,.055,2.07,u,.026,D,3);for(let e=-2;e<=2;e++)t(o+e*.415,p+u/2,.094,.045,u,.066,M,2);for(let e=1;e<4;e++)t(o,p+u*e/4,.083,2.07,.043,.038,M,2);t(o,p,.116,2.12,.154,.134,S,1);for(const e of[-1,1]){const g=o+e*.518;t(g,l+1.31,.062,1.02,2.62,.026,D,3);for(const d of[-1,0,1])t(g+d*.447,l+1.31,.123,d?.125:.078,2.6,.103,S,1);for(let d=0;d<=5;d++)t(g,l+.227+d*.47,.11,.786,.091,.092,S,1);t(g,l+.106,.16,.996,.184,.042,M,2),L(t,o+e*.105,l+1.16,.183,X)}}}else for(let s=0;s<N.length;s+=8){if(N[s]>=0)continue;const[c,a,n,t,i,o,r,h]=N.subarray(s,s+8),m=~c&3,f=~c>>2;if(m===0){const e=v==="9326-4742-15-18652-9484"&&f===1246&&a<-722,g=v==="9326-4741-15-18652-9482"&&f===646&&t<-658,d=v==="9326-4741-15-18652-9483"&&f===597&&t>-597;if(e||g||d){const $=Math.max(n+h/2+.19,C(a,t)+3.02),B=e?[.68,.22,.17]:g?[.74,.35,.23]:[.25,.285,.28];P(b(a,t,i,o),$,r+.055,B)}}if(m!==2)continue;const l=b(a,t,i,o),p=Math.max(n-h/2,C(a,t)+.015),u=v==="17-74619-37942";l(0,p+.112,.098,r-.053,.15,.082,z,2),l(0,n+h*.31,.146,r,.11,.114,A,2),u?l(0,n+h*.31-.038,.205,r*.24,.041,.045,w):(L(l,r*.5-.133,p+1.1,.105,z),l(r*.5-.133,p+1.1,.085,.064,.66,.036,M,2))}if(!k.length)return null;const j=new E;j.setAttribute("finish",new F(new Uint8Array(k.map(s=>s[9])),1));const _=new O({transparent:!0,depthWrite:!0,uniforms:{grain:G,daylight:T,...R,...Q},vertexShader:`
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
    ${H}
    ${J}
    ${K}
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
}`}),x=new V(j,_,k.length),I=new W,U=new q;return k.forEach(([s,c,a,n,t,i,o,r,h,,m],f)=>{const l=Math.cos(m),p=Math.sin(m);x.setMatrixAt(f,I.set(t*i,n*o*p,n*r*l,s,0,o*l,-r*p,c,-n*i,t*o*p,t*r*l,a,0,0,0,1)),x.setColorAt(f,U.fromArray(h))}),x.renderOrder=-3,x.name="Street doors",x}export{s0 as doorwayDetails};
