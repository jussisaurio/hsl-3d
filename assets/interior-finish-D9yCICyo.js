import{c as v,r as R,a as ie}from"./carriage-materials-KurRai1H.js";import{p as j,b as w,d as U,v as Z,c as le}from"./fleet-buffers-BHxLg-nM.js";import{bF as ce,bp as ne,bm as re,aa as fe,bg as he,bO as pe}from"./index-ry9frxLK.js";import{n as de}from"./route-stops-DhC2tVWL.js";import{cy as me,ca as ge,ax as ve,K,az as xe,ah as ye,g as J,cs as ue}from"./core-bq6CZGIr.js";import{a as Q}from"./kauppatori-CYYXgZpg.js";import{p as be}from"./three-75C2z6Or.js";import"./street-strips-DtaqybPs.js";import"/hsl-3d/assets/data-4195788fb0714d74b41be54b.js";import"./surface-BG9W0aKo.js";function we(){const t={value:null},o={value:!1},s={value:0};let e,a,c=-1/0;function i(l,n,k,u,f="#e1eff9",x=470){e.font="600 "+u+"px Arial",e.fillStyle=f,e.fillText(l,n,k,x)}function r(l,n,k,u,f){e.fillStyle=f,e.fillRect(l,n,k,u)}function L(l,n,k,u,f,x){const d=(m,y,b,$,g,I=150)=>i(m,y,b,$,g,Math.min(I,.33*$*String(m).length));r(12,524,488,232,"#060d14");for(let m=0;m<=32;m++){const y=(.75+1.5*m/32)*Math.PI,b=m%4===0,$=m*2.5<=n;r(256+63*Math.cos(y)-3,646+104*Math.sin(y)-(b?8:4),6,b?16:8,$?k:b?"#6d8593":"#294451")}const F=String(n).length;d(n,256-F*15.5,676,94,"#e7fcff"),d("km/h",238,728,28,"#a6bdc5"),d(l.line,36,624,88,k),d(l.to||"—",36,692,38,"#c6d4de",140),r(352,560,2,160,"#253c4a"),u&&d(u,370,624,44,"#ffd991",118),f&&(d(x?"SEURAAVA":"LÄHIN",370,664,26,"#a6bdc5",118),d(f[2],370,706,38,"#e1eff9",118))}function C(l,n,k,u,f){if(o.value=!!l,!l){a=void 0,s.value=0;return}if(!e){const p=document.createElement("canvas");p.width=512,p.height=768,e=p.getContext("2d");const q=new me(p);q.anisotropy=4,t.value=q}const x=l.speed==null?"–":Math.max(0,Math.round(l.speed*3.6)),d=j[l.mode],F=d.family==="rail",m=(n==null?void 0:n.id)===l.id?n.stops:void 0,y=!!f&&!!(m!=null&&m[f.index]),b=l.doors===1||y&&f.left<180&&ce(l)||s.value===1&&l.speed<3;s.value=+b;const $=a&&a.stopping===b&&a.known===y&&ne(a.service,l)&&a.stops===m&&a.speed===x&&a.priority===u;if($&&k>=c&&k-c<.25)return;c=k;const g=y?f.index:de(l,n);if($&&a.nearest===g)return;if(a={service:re(l),stops:m,speed:x,nearest:g,priority:u,stopping:b,known:y},F){r(0,0,512,768,"#edf1ee");const p="#192837",q="#087cae";if(r(0,0,512,102,"#f8f8f3"),r(13,10,89,82,"#864388"),i(l.line,32,75,63,"white",60),i(l.to||"—",120,69,55,p,382),r(0,102,512,3,"#a4abb2"),g>=0){const h=Math.min(4,n.stops.length-g);r(55,153,9,83*(h-1),"#864388");for(let A=0;A<h;A++){const V=153+83*A;e.beginPath(),e.arc(59,V,A?11:18,0,Math.PI*2),e.fillStyle="#864388",e.fill(),i(n.stops[g+A][2],102,V+15,45,p,396)}}else i(l.to||l.line,35,288,54,p,436);r(0,430,512,82,q),i(b?"Pysähtyy":g>=0?y?"Seuraava":"Lähin · arvio":"HSL",18,484,35,"white",234),i(x+" km/h",301,484,39,"white",196),r(0,512,512,256,"#060d14"),L(l,x,"#c58bf0",u,n==null?void 0:n.stops[g],y),t.value.needsUpdate=!0;return}const I=d.surface==="rail"?"#45ddba":"#51caff";r(0,0,512,768,"#08151e"),r(8,8,496,45,"#253d4d"),i("LINJA",20,39,23),u&&i(u,115,40,26,"#ffd991",226),i(l.id,354,39,23,I,136),i(l.line,18,142,87,I,143),i(l.to||"—",171,120,41,void 0,317),r(16,161,480,2,"#495968"),i(x,20,225,53),i("km/h",114,223,25,"#b5cadc");for(let p=0;p<32;p++)r(209+p*9,193,6,26,p*2.5<x?I:"#294451");if(r(8,264,496,45,"#253d4d"),i(y?"SEURAAVA · NÄSTA":"PYSÄKIT",20,295,23),b?(r(330,268,162,37,"#c3271b"),i("PYSÄHTYY",341,295,24,"#fff",140)):i("ARVIO",399,294,19,I),g>=0){const p=y?g:Math.max(0,g-1),q=Math.min(3,n.stops.length-p);r(35,345,5,(q-1)*60,I);for(let h=0;h<q;h++){const A=h+p===g,V=346+60*h;e.beginPath(),e.arc(37,V,A?13:9,0,2*Math.PI),e.fillStyle=A?I:"#c6d4de",e.fill(),i(n.stops[p+h][2],69,V+11,34,A?I:"#c6d4de",416)}}else i(l.to||"—",24,419,41);L(l,x,I,u,n==null?void 0:n.stops[g],y),t.value.needsUpdate=!0}return{uniforms:{instruments:t,riding:o,halt:s},update:C}}const S=88,Y=56,E=72,H=32,ke=1.125,O=.375,ee=Object.freeze({width:S,height:Y,depth:E,scale:H,lower:ke,overhang:O,halfWidth:S/(2*H),end:E/H-O,cells:S*Y*E}),{width:te,height:ae,depth:oe,scale:ze,lower:Ie,overhang:qe,halfWidth:Ae,end:W}=ee;function Le(t){const o=ee.cells;if(t.length!==o*2)throw Error("Incorrect coach light volume");const s=new Uint8Array(o*4);for(let a=0;a<o;a++){s[4*a+3]=255;const c=t[2*a]*256+t[2*a+1];s[4*a]=Math.round(255*(c>>10)/63),s[4*a+1]=Math.round(255*(c>>5&31)/31),s[4*a+2]=Math.round(255*(c&31)/31)}const e=new ge(s,te,ae,oe);return e.format=ve,e.magFilter=e.minFilter=K,e.needsUpdate=!0,e}function $e(t){const o={cabLight:{value:null},litCab:{value:!1}};let s=!1;async function e(){if(!s){s=!0;try{const a=await Q("/"+t+"-irradiance.bin");if(!a.ok)throw Error("Missing coach light volume");const c=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();o.cabLight.value=Le(new Uint8Array(c)),o.litCab.value=!0}catch{console.warn("Using ambient cab lighting",t)}}}return{uniforms:o,load:e}}const Ce=`
uniform highp sampler3D cabLight;
uniform bool litCab;
varying vec3 coachNormal;
vec3 insideLight(vec3 c,vec3 albedo,vec3 pos,vec3 normal,vec3 v,float key,float kind){
float depth=pos.z-(CAB_NOSE);
float seat=DRIVER_PIVOT.x;
if(!litCab||depth>=${W.toFixed(5)}||kind==${w.diffuser}.)return c;
vec3 N=normalize(coachNormal);
vec3 cell=vec3(pos.x+${Ae.toFixed(5)},pos.y-${Ie.toFixed(5)},depth+${qe.toFixed(5)});
vec3 sampleAt=(cell+N*.048)*${ze}./vec3(${te}.,${ae}.,${oe}.);
vec3 light=texture(cabLight,sampleAt).rgb;
float ao=smoothstep(.15,.94,light.r);
float openLight=light.g;
float strip=light.b;
float facing=max(0.,dot(N,normalize(vec3(-.32*pos.x,.36,-1.))));
float lateral=smoothstep(.28,1.3,abs(pos.x))*max(0.,N.x*sign(pos.x));
vec3 sky=vec3(.69,.85,1.09)*(.38+1.17*facing)*openLight;
vec3 ceiling=vec3(1.,.928,.81)*strip*(.43+.75*max(N.y,0.));
vec3 base=daylight?vec3(.346,.395,.469):vec3(.236,.224,.211);
vec3 lighting=base*(.34+.87*ao);
if(daylight){
lighting+=sky+vec3(.54,.677,.815)*lateral+.21*ceiling;
lighting+=key*vec3(.98,.85,.67)*min(1.,openLight*1.52+lateral);
}else{
lighting+=ceiling*1.42+openLight*vec3(.192,.273,.466);
float hand=length(vec3(abs(pos.x-seat)-.35,pos.y-1.69,depth-.37));
lighting+=vec3(.05,.15,.27)*exp(-hand*3.48)*(.65+.4*facing);

lighting*=mix(.42,1.,smoothstep(.7,1.35,depth));
}
vec3 result=albedo*lighting;
float mask=1.-smoothstep(1.38,${(W-.005).toFixed(5)},depth);
float rim=pow(1.-clamp(dot(normal,v),0.,1.),3.);
if(kind==${U.skin}.||kind==${U.ear}.||kind==${w.hand}.){

result*=daylight?vec3(1.04,.89,.79):vec3(1.08,1.,.95);
result+=albedo*vec3(.094,.133,.188)*(.44+.56*facing)*(1.-openLight);
result+=vec3(.036,.024,.021)*pow(facing,12.)*openLight;
}else{
float edge=pow(max(0.,dot(reflect(-v,normal),vec3(.37,.891,.26))),18.);
result+=vec3(.079,.091,.111)*(rim*.44+edge)*(.11+openLight+strip);
if(kind==${w.upholstery}.||kind==${U.hair}.)result+=.19*c;
if(kind==${Z.matte}. || kind==${w.sleeve}.){

vec2 centre=vec2(pos.x-seat, pos.z-(DRIVER_Z));
bool uniformCoat=abs(centre.x)<.26 && centre.y<.13 && centre.y>-.36 && pos.y<1.92;
if(uniformCoat){
float phase=163.*pos.y+28.*abs(centre.x)+84.*depth;
result*=.93+.065*sin(phase)*(1.-smoothstep(1.,3.,fwidth(phase)));
if(albedo.r>.28)result*=daylight?.78:.54;
result+=vec3(.015,.021,.029)*rim;
}
}
}
return mix(c,result,mask);
}`;function _e(t,o){const{width:s,height:e,signature:a}=o,c=new DataView(t);if(c.getUint32(0,!0)!==s||c.getUint32(4,!0)!==e||c.getUint32(8,!0)!==a||t.byteLength!==12+2*s*e)throw Error("Lightmap and train geometry differ");const i=new xe(new Uint8Array(t,12),s,e,ye);return i.minFilter=i.magFilter=K,i.generateMipmaps=!1,i.needsUpdate=!0,i}function Ue(t){const o={carriageLight:{value:null},litCarriage:{value:!1}};let s=!1;async function e(){if(!(s||!t)){s=!0;try{const a=await Q("/carriage-light.bin");if(!a.ok)throw Error("Train lightmap unavailable");const c=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=_e(c,t);await fe(),o.carriageLight.value=i,o.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:o,load:e}}const Ve=58,Te=3.1,Fe=.42,M=(t,o)=>Math.min(o,Math.max(-o,t));function Re(){const t={value:new Float32Array(2)},o=[0,0],s=[0,0],e=[0,0],a=[0,0],c={side:0,along:0,shake:0,heading:0};let i,r,L,C,l,n;function k(){t.value.fill(0),o[0]=o[1]=s[0]=s[1]=0,n=void 0,a[0]=a[1]=0,e[0]=e[1]=c.side=c.along=c.shake=0}function u(f,x){const d=(x-r)/1e3;if(!(f&&f.id===i)||!(d>=0&&d<.4))k();else if(d>.004){const m=Math.hypot(f.x-L,f.z-C)/d,y=((f.angle-l+540)%360-180)*Math.PI/180/d;if(m>45)k();else{const b=1-Math.exp(-d*5),$=n??m;n=$+(m-$)*b,s[0]+=(M(n*y/9.8,.3)-s[0])*b,s[1]+=(M((n-$)/d/9.8,.3)-s[1])*b;const g=Math.min(.02,n*.0016),I=[Math.sin(x*.0071)*g,Math.sin(x*.0093+1)*g];for(let p=Math.ceil(d/.02),q=d/p;p;p--)for(let h=0;h<2;h++){a[h]+=q*(30*(s[h]-e[h])-11*a[h]),e[h]+=q*a[h];const A=t.value[h];o[h]+=q*(Ve*(s[h]+I[h]-A)-Te*o[h]),t.value[h]=M(A+q*o[h],Fe)}c.heading=f.angle*Math.PI/180,c.side=e[0],c.along=e[1],c.shake=Math.min(1,n/14)}}else return;i=f==null?void 0:f.id,r=x,L=f==null?void 0:f.x,C=f==null?void 0:f.z,l=f==null?void 0:f.angle}return{uniform:t,lean:c,update:u}}const _=pe(),Se=ie.map(t=>`finish==${t}.`).join("||"),z=(...t)=>t.map(o=>`finish==${w[o]}.`).join("||"),T=t=>t.toFixed(6),P=we(),G=Re();function ct(t,o,s,e,a){G.update(t,performance.now()),P.update(t,o,s,e,a)}const Ee=matchMedia("(prefers-reduced-motion: reduce)"),N=new J,D=new J,X=new ue;function nt(t,o){const{side:s,along:e,shake:a,heading:c}=G.lean;if(Ee.matches||!(s||e||a))return;const i=a*(.6*Math.sin(o*.0043)+.4*Math.sin(o*.0101+2)),r=a*(Math.sin(o*.0127)+.5*Math.sin(o*.0311+1)),L=Math.sin(c),C=Math.cos(c);N.set(L,0,-C),D.set(C,0,L),t.position.addScaledVector(D,-.13*s+.004*i).addScaledVector(N,-.16*e),t.position.y+=.0011*r,t.quaternion.premultiply(X.setFromAxisAngle(D,.045*e+3e-4*r)).premultiply(X.setFromAxisAngle(N,-.06*s+.0012*i)),t.updateMatrixWorld()}function He(t){const{width:o,pitch:s,depth:e,segment:a,design:c}=t;return{HALF_WIDTH:T(o/2),BAY_PITCH:T(s),BAY_PHASE:T((c.bayCount-1)/2%1),CAR_PITCH:T(a),CAR_HALF:T(e/2)}}const Me=`
varying vec3 cabinX,cabinZ;
uniform vec2 sway;
#ifdef CABIN
varying vec3 room;
varying vec4 lampRay;
uniform sampler2D lampField;
uniform vec2 lampCorner;


vec3 saloonField(vec3 p,vec3 n){
vec2 a=vec2(-HALF_WIDTH-p.x,2.03-p.y),b=vec2(HALF_WIDTH-p.x,a.y);
float da=dot(a,a),db=dot(b,b);
float sky=max(0.,.34+.66*dot(n.xy,a)*inversesqrt(da+.01))/(.62+1.25*da)
+max(0.,.34+.66*dot(n.xy,b)*inversesqrt(db+.01))/(.62+1.25*db);
vec2 u=vec2(-CEILING_LIGHT.x-p.x,CEILING_LIGHT.y-p.y),w=vec2(CEILING_LIGHT.x-p.x,u.y);
float lu=inversesqrt(dot(u,u)+.012),lw=inversesqrt(dot(w,w)+.012);
float strip=max(0.,.2+.8*dot(n.xy,u)*lu)*lu+max(0.,.2+.8*dot(n.xy,w)*lw)*lw;

float low=smoothstep(.6,1.75,p.y);
float ao=(.36+.64*low)*(1.-.42*smoothstep(.36,.6,abs(p.x))*(1.-smoothstep(.72,1.12,p.y)));
return ao*vec3(sky,strip,.3-.1*n.y);
}
#endif`,Ne=`
#ifdef CABIN
if(coat.a==${w.strap}.){

vec2 swing=(${_.active}?sway:vec2(0.))+.022*vec2(sin(waveTime*2.3+p.z*5.),cos(waveTime*1.9+p.z*9.));
p.xz+=uv.y*swing;
p.y+=.5*uv.y*dot(swing,swing);
}
#endif`,De=`
cabinX=m[0].xyz;cabinZ=m[2].xyz;
#if defined(ARTICULATED) && defined(USE_INSTANCING)
cabinX=mat3(m)*vec3(joint[0].x,0.,joint[0].y);
cabinZ=mat3(m)*vec3(joint[1].x,0.,joint[1].y);
#endif
#ifdef CABIN
room=saloonField(position,normal);

lampRay=vec4(0.);
vec2 st=(wp.xz-lampCorner)/384.;
if(all(greaterThan(st,vec2(.01)))&&all(lessThan(st,vec2(.99)))){
vec4 field=textureLod(lampField,st,0.);
if(field.a>.014){
vec3 source=field.rgb/field.a;
vec3 l=vec3((source.x-.5)*36.,max(.4,source.z*128.-10.-wp.y),(source.y-.5)*36.);
lampRay=vec4(dot(l,cabinX),l.y,dot(l,cabinZ),field.a);
}
}
#endif`,B=`
varying vec3 cabinX,cabinZ;
uniform float roadFilm,halt,frost;

vec3 switchCap(vec3 c){
vec2 q=vec2(fract(mapUV.x)-.5,mapUV.y-.5),a=abs(q);
float id=floor(mapUV.x),px=length(fwidth(mapUV));
float d=id<1.?abs(length(q)-.2):id<2.?abs(max(a.x,a.y)-.17):id<3.?max(a.x-.04,a.y-.22):max(a.y-.04,a.x-.22);
float mark=1.-smoothstep(.035,.05+px,d);
return c*(.75+.5*smoothstep(.5,.36,max(a.x,a.y)))+mark*(daylight?vec3(.4,.43,.42):vec3(.3,.37,.3));
}
vec3 toCabin(vec3 d){return vec3(dot(d,cabinX),d.y,dot(d,cabinZ));}
vec3 hash3(vec2 p){
return fract(sin(vec3(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9))))*43758.5453);
}


float opening(vec3 p,vec3 d,float soft){
float s=d.x<0.?-1.:1.;
#ifdef EMU
float t=(1.59-s*p.x)/max(.001,abs(d.x));
vec2 q=vec2(p.z,p.y)+vec2(d.z,d.y)*t;
float b=soft+.006*t;
return smoothstep(1.62-b,1.66+b,q.y)*(1.-smoothstep(2.71-b,2.75+b,q.y));
#elif defined(HALF_WIDTH)
float t=(HALF_WIDTH-s*p.x)/max(.001,abs(d.x));
float ahead=(p.z-(CAB_NOSE)-.12)/max(.001,-d.z);
if(ahead<t){
vec2 screen=p.xy+d.xy*ahead;
float b=soft+.006*ahead;
return step(p.z,CAB_NOSE+1.3)*smoothstep(1.34-b,1.38+b,screen.y)*(1.-smoothstep(2.6-b,2.64+b,screen.y))
*(1.-smoothstep(1.06-b,1.1+b,abs(screen.x)));
}
vec2 q=vec2(p.z,p.y)+vec2(d.z,d.y)*t;
float b=soft+.006*t;
#ifdef ARTICULATED
float along=q.x-CAR_PITCH*floor(q.x/CAR_PITCH+.5);
#else
float along=q.x;
#endif
float post=abs(fract(along/BAY_PITCH+BAY_PHASE)-.5)*BAY_PITCH;
return smoothstep(1.38-b,1.41+b,q.y)*(1.-smoothstep(2.6-b,2.64+b,q.y))
*smoothstep(.05-b,.06+b,post)*(1.-smoothstep(CAR_HALF-.27-b,CAR_HALF-.25+b,abs(along)));
#else
return 0.;
#endif
}


vec3 lampSweep(vec3 world,vec3 p,vec3 n){
vec2 st=(world.xz-lampCorner)/384.;
if(any(lessThan(st,vec2(.01)))||any(greaterThan(st,vec2(.99))))return vec3(0.);
vec4 field=textureLod(lampField,st,0.);
if(field.a<.014)return vec3(0.);
vec3 source=field.rgb/field.a;
vec3 l=normalize(toCabin(vec3((source.x-.5)*36.,max(.4,source.z*128.-10.-world.y),(source.y-.5)*36.)));
return field.a*vec3(1.,.66,.34)*opening(p,l,.09)*(.22+max(0.,dot(n,l)));
}`,Pe=`
 ${Ce}
const float stripX=CEILING_LIGHT.x, stripY=CEILING_LIGHT.y;
varying vec3 room;
varying vec4 lampRay;
vec3 saloonLight(vec3 p,vec3 n,float key){
if(daylight){
vec3 light=vec3(.72,.82,.95)*skyLight*(.78*room.x+room.z)+vec3(.09,.081,.067)*room.y;
return key>.001?light+vec3(1.9,1.68,1.36)*sunLight*key*opening(p,toCabin(sunVector),.004):light;
}
vec3 light=vec3(1.,.83,.62)*(room.y*.3+room.z*.72);

if(lampRay.w>.014){
vec3 l=normalize(lampRay.xyz);
light+=lampRay.w*vec3(2.3,1.52,.78)*opening(p,l,.09)*(.22+max(0.,dot(n,l)));
}
return light;
}

float stripShine(vec3 p,vec3 r,float sharp){
vec2 u=vec2(-stripX-p.x,stripY-p.y),w=vec2(stripX-p.x,u.y);
vec2 a=max(vec2(0.),vec2(dot(r.xy,u),dot(r.xy,w)));
float reach=dot(r.xy,r.xy);

a=pow(a*a/(max(1.e-5,reach)*vec2(dot(u,u),dot(w,w))+1.e-6),vec2(.5*sharp));
return (a.x+a.y)*smoothstep(.01,.25,reach);
}

vec3 cabinMirror(vec3 p,vec3 r,float sharp){
vec3 out_=daylight?vec3(.82,.93,1.08)*skyLight*smoothstep(-.35,.3,r.y):vec3(.05,.06,.1);
vec3 room=daylight?vec3(.2,.22,.24)*skyLight:vec3(.17,.14,.105);
return mix(room,out_,opening(p,r,.05))+vec3(1.,.87,.66)*stripShine(p,r,sharp)*(daylight?.5:1.25);
}
#ifdef ARTICULATED
const vec3 threadA=vec3(.24,.42,.09),threadB=vec3(.5,.46,.32),cardInk=vec3(.0,.24,.13);
#else
const vec3 threadA=vec3(.14,.36,.62),threadB=vec3(.62,.25,.07),cardInk=vec3(.0,.16,.42);
#endif


vec3 moquette(vec2 q,vec3 base){
vec2 g=q*52.;
float aa=length(fwidth(g));
if(aa<1.5){
vec2 id=floor(g),f=fract(g)-.5;
vec3 h=hash3(id);
float a=floor(h.x*4.)*.7854,c=cos(a),s=sin(a);
vec2 d=abs(vec2(c*f.x+s*f.y,c*f.y-s*f.x)-vec2(0.,.12*(h.z-.5)));
float dash=(1.-smoothstep(.075-.4*aa,.085+.5*aa,d.y))*(1.-smoothstep(.29-.4*aa,.3+.5*aa,d.x));
base=mix(base,h.y<.42?threadA:h.y<.6?threadB:base*2.4,dash*step(.42,h.z)*.8*(1.-smoothstep(.6,1.5,aa)));
vec2 yarn=q*vec2(930.,1150.);
float fine=1.-smoothstep(.7,2.4,length(fwidth(yarn)));
base*=1.+fine*(.2*sin(yarn.x)*sin(yarn.y)+.1*sin(yarn.x*.31+7.*h.y));
}
return base;
}`,Be=`


if((finish==${Z.matte}.||finish==${w.sleeve}.)&&length(V)<.75
&&(local.z>DRIVER_Z-.14||abs(local.x-DRIVER_PIVOT.x)<.125))discard;
vec3 cn=normalize(coachNormal);
vec3 rl=toCabin(r);
float nail=0.;
if(finish==${w.hand}.){

float across=mapUV.x*2.-1.,t=mapUV.y;
if(t<1.01){

float mid=(t-.43)*30.,far=(t-.72)*38.;
float crease=(.55+.45*cos(mid*7.))*exp(-mid*mid)+.7*(.5+.5*cos(far*7.))*exp(-far*far);
albedo*=mix(vec3(1.),vec3(1.07,.83,.8),.75*exp(-mid*mid*.12)+.7*smoothstep(.72,.95,t));
albedo*=1.-.2*crease;
vec2 q=vec2(across/.7,(t-.905)/.068);
float d=dot(q*q,q*q),aa=fwidth(d)+.05;
nail=1.-smoothstep(1.-aa,1.+aa,d);
float rim=nail*smoothstep(.35,1.,d);
albedo=mix(albedo,mix(albedo,vec3(.62,.42,.37),.55),nail)*(1.-.28*rim);
albedo=mix(albedo,vec3(.68,.6,.53),nail*smoothstep(.55,.8,q.y)*.7);
}else{

float k=smoothstep(2.35,2.95,t),lane=across*2.35;
float ridge=cos(6.2832*lane)*k;
albedo*=(1.+.07*ridge)*mix(vec3(1.),vec3(1.05,.88,.85),k*.7);
}

vec2 pore=local.xz*1700.+local.y*900.;
albedo*=1.+.045*sin(pore.x)*sin(pore.y)*(1.-smoothstep(.7,2.4,length(fwidth(pore))));
}
vec3 fill=saloonLight(local,cn,key);
c=albedo*fill;
if(finish==${U.skin}.||finish==${U.ear}.||finish==${w.hand}.)
c*=vec3(1.1,1.05,1.);
c=insideLight(c,albedo,local,n,v,key,finish);
if(finish==${w.hand}.){

c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,vec3(.74,.76,.8));


float gloss=pow(max(0.,rl.y),mix(5.,26.,nail))*smoothstep(.15,-.5,rl.z);
c+=(daylight?vec3(.75,.85,.95)*skyLight:vec3(.1,.1,.12))*gloss*mix(.045,.2,nail);
float edge=1.-abs(dot(v,n));
c+=albedo*vec3(.13,.028,.012)*edge*edge*(daylight?1.:.25);
}`,Ge=`
if(finish==${w.diffuser}.){

float tube=1.-smoothstep(.1,.52,abs(mapUV.x-.5));
c=albedo*(daylight?1.05:1.5)*(.82+.3*tube);
if(riding&&${_.active}&&h<2.1&&coachNormal.z>.71){
#ifdef ARTICULATED
float band=abs(local.x)<.21?2.:local.x>0.?1.:0.;
#else
float band=local.x>.44?2.:0.;
#endif
vec2 q=vec2(mapUV.x,(2.-band+mapUV.y)/3.);
vec3 lcd=texture2D(instruments,q).rgb;
c=lcd*lcd*(daylight?1.06:.86)+vec3(.003,.008,.012);
c+=.05*cabinMirror(local,rl,30.)*(.4+fres);
}
}else if(${z("grip","pole")}){


bool steel=finish==${w.grip}.;
vec3 mirror=cabinMirror(local,rl,steel?26.:44.);

float brush=.45+.55*smoothstep(-.35,.5,rl.y);
c=steel?albedo*(.3*fill+.95*mirror)*brush+.2*fres*mirror
:c+mirror*(.07+.6*fres);
}else if(${z("ceiling")}){

float z=local.z*.78,x=abs(local.x);
float seam=abs(fract(z)-.5)/.78,aa=fwidth(local.z);
float gap=1.-smoothstep(.0025,.004+aa,seam);
float edge=x<.62?1.-smoothstep(.003,.006+fwidth(x),abs(x-.36)):0.;
vec2 slot=vec2(fract(local.z*64.)-.5,(x-.44)*9.);
float vent=x<.62&&abs(fract(z*.5)-.5)<.17?step(abs(slot.x),.24)*step(abs(slot.y),.38)*(1.-smoothstep(.25,.7,fwidth(local.z*64.))):0.;
float near=exp(-7.*abs(x-stripX));
c+=albedo*near*(daylight?vec3(.16,.145,.12):vec3(.5,.41,.29));
c*=1.-.55*max(gap,edge)-.6*vent;
}else if(${z("floor")}){

vec2 g=local.xz*105.;
float aa=length(fwidth(g));
vec3 chip=hash3(floor(g));
c*=1.+(1.-smoothstep(.5,1.6,aa))*(chip.x>.83?1.1*chip.y:-.2*chip.z);
float x=abs(local.x);
float rib=abs(fract(local.x*31.)-.5);
c*=1.-.32*(1.-smoothstep(.3,.6,fwidth(local.x*31.)))*(1.-smoothstep(.07,.13,rib))*(1.-smoothstep(.3,.36,x));
float gloss=.05+.5*fres;
float wet=max(roadFilm,.8*frost);
if(wet>.02){


float well=max(1.-smoothstep(.25,.5,x),smoothstep(.45,.7,-local.x)*.8);
float blot=sin(local.x*9.+2.1*sin(local.z*3.7))*sin(local.z*5.3+1.7*sin(local.x*6.1))+.35*sin(local.z*17.+3.*sin(local.x*13.));
float pool=smoothstep(.1,.35,blot)*well*wet;
c*=1.-.16*wet*well-.3*pool;
gloss+=wet*well*(.05+.3*fres)+pool*(.1+.35*fres);
float slush=frost*well*smoothstep(.75,.95,blot+.5*chip.z);
c=mix(c,fill*vec3(.5,.52,.55),.6*slush);
}
c+=gloss*cabinMirror(local,normalize(rl+vec3(0.,0.,.02*(chip.x-.5))),20.);
}else if(${z("poster")}){

vec2 q=mapUV*vec2(1.5,1.);
float px=length(fwidth(q));
c=vec3(.84,.85,.82);
c=mix(c,cardInk,smoothstep(.86-px,.86,q.y));
vec3 inks[4]=vec3[4](vec3(.0,.35,.18),vec3(.02,.24,.62),vec3(.78,.2,.05),vec3(.45,.06,.35));
for(int i=0;i<4;i++){
float k=float(i);
float y=.16+.17*k+.1*clamp((q.x-.35-.13*k)*4.,-1.,1.)*(k>1.5?-1.:1.);
float d=abs(q.y-y);
c=mix(inks[i],c,smoothstep(.011,.013+px,d));
vec2 stop_=vec2((fract(q.x*7.+.3*k)-.5)/7.,q.y-y);
c=mix(vec3(.93),c,smoothstep(.009,.011+px,length(stop_)));
}
float frame=min(min(mapUV.x,1.-mapUV.x)*1.5,min(mapUV.y,1.-mapUV.y));
c*=smoothstep(.0,.03,frame)*fill;
c+=.05*cabinMirror(local,rl,60.)*(.5+4.*fres);
}else if(${z("paper")}){


vec2 q=vec2(mapUV.x,fract(mapUV.y*2.));
float fine=1.-smoothstep(.25,.7,fwidth(q.y*46.));
float column=step(.06,abs(fract(q.x*4.)-.5)*2.-.0)*step(abs(q.x-.5),.46);
float line=step(.45,fract(q.y*46.))*step(.12,fract(sin(floor(q.y*46.)*12.9+floor(q.x*4.)*78.2)*437.5)*1.2+.5-fract(q.x*4.)*.6);
float ink=mix(.4,line,fine)*column*step(q.y,.8)*step(.05,q.y);
if(mapUV.y>.5){
vec2 photo=abs(q-vec2(.68,.55))-vec2(.25,.17);
if(max(photo.x,photo.y)<0.)ink=.45+.35*sin(q.x*19.+2.*sin(q.y*13.));
ink=max(ink,step(abs(q.y-.9),.045)*step(abs(q.x-.4),.32)*.95);
}
c*=1.-.62*ink;
}else if(${z("screen")}){
vec2 q=vec2(mapUV.x,(1.+mapUV.y)/3.);
c=riding&&${_.active}?pow(texture2D(instruments,q).rgb,vec3(2.))*(daylight?1.5:1.15):vec3(.004,.012,.018);
c+=.06*cabinMirror(local,rl,60.)*(.4+3.*fres);
}else if(${z("signal")}){

vec2 q=mapUV-.5;
float d=length(q),px=fwidth(d);
float face=step(.5,abs(cn.z));
vec3 cap=mix(vec3(.8,.52,.05),vec3(.25,.03,.02),smoothstep(.1+px,.1,max(abs(q.x)*.45,abs(q.y)*1.9)));
c=mix(c,cap*fill,face*(1.-smoothstep(.3-px,.3,d)));

bool lit=${_.active}&&halt>.5;
c+=face*(daylight?.2:.8)*(lit?2.6:1.)*vec3(1.,.13,.04)*(1.-smoothstep(.0,.04+px,abs(d-.36)));
if(lit)c+=face*vec3(.75,.16,.05)*(1.-smoothstep(.1,.42,d));
c+=.05*stripShine(local,rl,20.);
}else if(${z("strap")}){
float web=sin(mapUV.y*1450.)*(1.-smoothstep(.001,.004,fwidth(mapUV.y)));
float hem=1.-smoothstep(.0,.1,min(mapUV.x,1.-mapUV.x)-.05);
c*=1.+.22*web-.3*hem;
c+=.05*stripShine(local,rl,9.);
}else if(${z("gloss")}){
c=c*.35+(.045+.7*fres)*cabinMirror(local,rl,70.);
}else if(${z("key")}){
if(coachNormal.y>.3||coachNormal.z>.5)c=switchCap(c);
c+=.06*stripShine(local,rl,12.);
}else if(${z("dash","hide")}){

vec2 g=(abs(cn.y)>.6?local.xz:abs(cn.x)>.6?local.zy:local.xy)*1500.;
float aa=length(fwidth(g));
float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6));
c*=1.+.14*grain*(1.-smoothstep(.8,2.6,aa));
float sheen=pow(1.-abs(dot(v,n)),3.);
c+=vec3(.05,.058,.066)*(daylight?skyLight:vec3(.1))*(.4*sheen+.5*smoothstep(.55,1.,cn.y))*(1.+.3*grain*(1.-smoothstep(.8,2.6,aa)));
c+=(daylight?.045:.02)*stripShine(local,rl,8.);
if(finish==${w.hide}.){

float dash=smoothstep(.2,.35,abs(fract(mapUV.x*88.)-.5));
c+=fill*.34*dash*(1.-smoothstep(.012,.02+fwidth(mapUV.y),abs(mapUV.y-.5)));
}
}else if(${z("pad","upholstery")}){
vec2 q=vec2(local.x,abs(cn.y)>.62?local.z:local.y);
vec3 cloth=moquette(q,albedo);

float rim=1.-abs(dot(v,n));
c*=cloth/max(albedo,vec3(.004));
c*=.84+.3*rim*rim;
if(finish==${w.upholstery}.){
vec2 e=min(mapUV,1.-mapUV)*vec2(.43,.5);
float d=min(e.x,e.y),aa=max(.0008,fwidth(d));

float pipe=1.-smoothstep(.006,.006+aa,d);
float seam=1.-smoothstep(.0012,.0014+aa,abs(d-.0095));
c=mix(c,fill*albedo*.55+.05*stripShine(local,rl,6.),pipe*.85);
c*=1.-.55*seam*min(1.,.003/aa);
}
}else if(${z("moulding")}){
float px=length(fwidth(local));


if(px<.011){


vec2 du=dFdx(mapUV), dv=dFdy(mapUV);
float det=abs(du.x*dv.y-du.y*dv.x);
vec3 dx=dFdx(local), dy=dFdy(local);
vec2 size=vec2(length(dx*dv.y-dy*du.y),length(dy*du.x-dx*dv.x))/max(det,1.e-10);
vec2 edge=min(mapUV,1.-mapUV)*size;
float d=min(edge.x,edge.y);
if(d<.012){
float aa=max(.0006,.6*px);
float bevel=min(1.,.0022/aa)*(1.-smoothstep(.0022-aa,.0022+aa,d))*smoothstep(.011,.007,px);
c+=fill*(.05+.12*albedo)*bevel*((edge.y<edge.x ? mapUV.y : .39)-.15);
}
}

if(px<.00139){
vec2 g=floor((abs(cn.y)>.6?local.xz:abs(cn.x)>.6?local.zy:local.xy)*720.);
c*=1.+(1.-smoothstep(.35,1.,px*720.))*.13*(fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453)-.5);
}

c+=(.02+.2*fres)*((daylight?.4*skyLight:vec3(.12))+(daylight?.5:1.25)*vec3(1.,.87,.66)*stripShine(local,rl,9.));
}`,Ye=`
vec3 p=local;
float x=abs(p.x);
float ceiling=1.-smoothstep(.0,1.63,x);
float edge=1.-smoothstep(1.18,1.53,x);
float up=smoothstep(.86,2.88,h);
float panel=abs(fract(p.z/1.69)-.5);
vec3 cn=vec3(dot(n,cabinX),n.y,dot(n,cabinZ));
vec3 rl=toCabin(r);
float warmth=(.44+.33*up+.14*n.y+.18*ceiling)*(1.-.16*smoothstep(.36,.5,panel)*up);
float shadow=1.-.28*smoothstep(1.21,1.48,x);
shadow*=1.-.27*exp(-abs(h-2.67)*7.)*smoothstep(.97,1.37,x);
shadow*=1.-.32*exp(-abs(h-1.58)*12.)*smoothstep(1.24,1.48,x);
vec3 indirect=mix(vec3(.24,.275,.34),vec3(.44,.49,.59),edge);
vec3 lit=vec3(1.,.817,.614)*warmth*(daylight?.54:1.)+indirect*(daylight?.9*skyLight:vec3(.34));


bool baked=litCarriage&&(${Se});
if(baked){
vec2 energy=textureLod(carriageLight,mapUV,0.).rg;
vec3 skylight=energy.x*vec3(.89,1.04,1.27);
vec3 lamp=energy.y*vec3(1.,.844,.677);
lit=daylight?1.31*skylight*skyLight+.47*lamp:1.55*lamp+.12*skylight;
shadow=.95+.05*shadow;
}
vec3 surface=albedo;
vec3 coat_=vec3(0.);

vec2 lampAxis=normalize(vec2(-p.x,2.947-h)+.0001);
float lampLine=max(0.,dot(rl.xy,lampAxis));
vec3 pane=daylight?vec3(.8,.92,1.08)*skyLight*smoothstep(-.35,.3,rl.y):vec3(.04,.05,.09);
if(finish==${v.floor}.){

vec2 g=p.xz*95.;
vec3 chip=hash3(floor(g));
surface*=1.+(1.-smoothstep(.5,1.6,length(fwidth(g))))*(chip.x>.82?.7*chip.y:-.12*chip.z);
float aisle=1.-smoothstep(.18,.37,abs(p.x-.235));
if(!baked){
surface*=.43+.58*aisle;
shadow*=.53+.47*aisle;
}
coat_=(.05+.55*fres)*(pane*opening(p,rl,.12)+vec3(1.,.82,.6)*pow(lampLine,30.)*2.2);
}
if(finish==${v.upholstery}.){


float across=(p.x+(p.x<.18?.29:-.755))/.47+.5;
float centre=abs(fract(across)-.5);
vec2 q=vec2(p.x,abs(cn.y)>.62?p.z:h);
vec2 g=vec2(q.x+q.y,q.x-q.y)*74.;
float aa=length(fwidth(g));
vec2 f=abs(fract(g)-.5);
vec3 seed=hash3(floor(g));
float check=smoothstep(.36-aa,.36+aa,max(f.x,f.y));
surface*=1.+(1.-smoothstep(.4,1.2,aa))*(.34*(seed.x-.45)-.3*check);
surface=mix(surface,vec3(.42,.055,.1),(1.-smoothstep(.2,.7,aa))*step(.9,seed.y)*(1.-check)*.75);
vec2 yarn=q*1050.;
surface*=1.+.16*sin(yarn.x)*sin(yarn.y)*(1.-smoothstep(.7,2.4,length(fwidth(yarn))));
if(!baked)surface*=.65+.35*smoothstep(1.28,1.62,h);
float bolster=smoothstep(.27,.36,centre);
float seam=1.-smoothstep(.004,.007+fwidth(across),abs(centre-.335));
surface*=1.-.45*seam;
shadow*=1.-.36*smoothstep(.41,.5,centre)+.1*bolster*(1.-smoothstep(.4,.46,centre));
shadow*=1.-.44*exp(-15.*abs(h-1.809))*(1.-smoothstep(.28,.37,centre));
surface*=.88+.4*pow(1.-abs(dot(v,n)),2.);
}
if(finish==${v.headrest}.){

float centre=abs(fract((p.x+(p.x<.18?.29:-.755))/.47+.5)-.5)*.47;
vec2 g=vec2(p.x+.3*p.z,h)*520.;
float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6))*(1.-smoothstep(.8,2.6,length(fwidth(g))));
surface*=1.+.16*grain;
float px=fwidth(centre);
float row=1.-smoothstep(.0009,.0011+px,abs(centre-.138));
surface=mix(surface,vec3(.55,.36,.33),row*step(.35,fract(h*130.))*min(1.,.0018/max(px,.0002)));
coat_=vec3(1.,.85,.66)*(.1*pow(lampLine,9.)+.2*pow(lampLine,60.))*(1.+.5*grain)+pane*.1*opening(p,rl,.15)*(.3+fres);
coat_+=vec3(.039,.022,.018)*(1.-smoothstep(.0,.053,abs(h-2.059)));
}
if(finish==${v.threshold}.){
vec2 grid=p.xz*48.;
float d=length(fract(grid)-.5);
float dim=1.-smoothstep(.26,.86,length(fwidth(grid)));
surface*=.82+dim*(.17-.56*(1.-smoothstep(.18,.31,d)));
}
if(finish==${v.partition}.){
vec2 q=vec2(x-1.189,h-2.32);
float seam=max(abs(q.x)-.172,abs(q.y)-.281);
surface*=1.-.72*(1.-smoothstep(.002,.006+fwidth(seam),abs(seam)));
float latch=length(vec2(q.x-.128,q.y));
surface*=.995-.64*(1.-smoothstep(.012,.017,latch));
surface*=.7+.3*smoothstep(.637,.74,x);
coat_=.035*pane*opening(p,rl,.2);
}
if(finish==${v.metal}.){

float brush=1.+.06*sin(p.z*4200.+h*700.)*(1.-smoothstep(.0003,.0012,length(fwidth(p))));
vec3 room=daylight?vec3(.3,.32,.35)*skyLight:vec3(.3,.25,.19);
lit=lit*.22+brush*(mix(room*(.55+.6*max(0.,rl.y)),pane,opening(p,rl,.08))+vec3(1.,.85,.64)*pow(lampLine,34.)*1.5);
coat_=vec3(.12,.109,.105)*fres;
}
if(finish==${v.passenger}.||finish==${U.skin}.||finish==${U.hair}.){
shadow*=.76+.24*n.y+.13*abs(dot(n,v));
shadow*=.6+.4*smoothstep(1.3,1.81,h);
}
if(finish==${v.grille}.){
float holes=step(.73,fract(p.z*7.))*step(.59,fract(x*84.));
surface*=1.-.62*holes*(1.-smoothstep(.22,.69,fwidth(x*84.)));
}
if(finish==${v.rack}.){


float u=p.z*${R.frequency.toFixed(6)},wide=fwidth(u);
float gap=${R.halfGap}*(1.-smoothstep(.22,.6,wide));
float off=abs(fract(u)-.5);
float runner=min(abs(x-1.13),abs(x-1.33));
if(off<gap&&runner>.006&&x<${R.edge})discard;
float turn=runner<.006&&off<gap?runner/.006:clamp((.5-off)/(.5-gap),0.,1.);
float round_=sqrt(max(0.,1.-turn*turn));
surface*=mix(.42+.62*round_,.5,smoothstep(.22,.6,wide));
coat_=(daylight?vec3(.3,.33,.37)*skyLight:vec3(.3,.25,.19))*pow(round_,9.)*(1.-smoothstep(.2,.5,wide))*.6;
}
if(finish==${v.bellows}.)surface*=.78+.22*cos(p.z*56.);
if(daylight){

float rise=(1.59+sign(roofCast.x)*p.x)/max(.001,abs(roofCast.x));
float stanchion=abs(fract((p.z-roofCast.y*rise+.29)/2.055+.5)-.5);
float sun=key>.001?key*opening(p,toCabin(sunVector),.004)*smoothstep(.027,.058,stanchion):0.;
lit+=vec3(.89,.99,1.21)*skyLight*.12*smoothstep(.32,1.5,x)+vec3(2.5,2.24,1.85)*sunLight*sun;
}else lit+=2.1*lampSweep(cameraPosition-V,p,cn);
c=surface*lit*shadow+coat_;`,Oe=`
if(finish==${v.lamp}.){
float grid=cos(426.*p.z)*cos(386.*p.x)*(1.-smoothstep(.003,.013,length(fwidth(p.xz))));
c=vec3(1.58,1.19,.74)*(1.+.086*grid-.27*smoothstep(.051,.084,x));
}
if(finish==${v.monitor}.){
vec2 q=vec2(mapUV.x,(mapUV.y*2.+1.)/3.);
vec3 screen=texture2D(instruments,q).rgb;
c=${_.active} && riding?screen*screen*(daylight?1.:.76):vec3(.012,.026,.034);
c+=.02*fres+.05*pane*opening(p,rl,.03);
}
if(finish>=${v.desk}.&&finish<=${v.toggle}.){

if(!riding||!${_.active}||length(V)>3.2)discard;
vec2 g=(abs(cn.y)>.6?p.xz:p.xy)*1500.;
float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6))*(1.-smoothstep(.8,2.6,length(fwidth(g))));
float up=.5+.5*cn.y,rim=pow(1.-abs(dot(v,n)),3.);
vec3 sky=daylight?vec3(.62,.74,.9)*skyLight:vec3(.13,.145,.185);
c=albedo*(sky*(.35+.75*up)+(daylight?vec3(1.,.87,.68)*key*.8:vec3(0.)))*(1.+.13*grain);
c+=sky*(daylight?1.:.5)*(.035*rim+.03*smoothstep(.55,1.,cn.y)*(1.+.3*grain));
if(finish==${v.toggle}.)c=switchCap(c);
if(finish==${v.gauge}.){
vec3 lcd=texture2D(instruments,mapUV).rgb;
c=lcd*lcd*(daylight?.8:.36)+.03*sky;
}
}
if(finish==${v.destination}.)c=${_.active}?texture2D(trainDisplay,mapUV).rgb*1.48:vec3(.008);`,We=`
vec3 beads(vec2 q,float px,float amount,float cut){
vec2 id=floor(q),f=fract(q)-.5;
vec3 h=hash3(id);

float patch_=.5+.5*sin(id.x*cut+2.*sin(id.y*cut*.7))*sin(id.y*cut*1.3+1.7*sin(id.x*cut*.6));
float live=step(h.z,(.2+.75*amount)*(.25+.95*patch_));
if(live<.5)return vec3(0.);
vec3 k=hash3(id+31.);


vec2 a=f-(h.xy-.5)*.42,b=a-(k.xy-.5)*.5;
a+=.035*sin(a.yx*17.+h.xy*6.);
a.y*=a.y>0.?.82:1.12;
float r=.09+.23*k.z*k.z,s=r*(.4+.45*h.x);
float u=max(0.,1.-dot(a,a)/(r*r)),w=max(0.,1.-dot(b,b)/(s*s));
float body=u+w,soft=min(1.,px/r);
return vec3((u*a/r+w*b/s)/max(.02,body),smoothstep(.02,.1+soft,body))*(1.-smoothstep(.45,1.1,soft));
}
vec4 waterDrops(vec2 g,float px,float amount){
float streak=0.;
vec3 drop=beads(g*vec2(118.,109.)+3.7,px*114.,amount,.31);
drop.z*=.7;
vec3 large=beads(mat2(.96,-.28,.28,.96)*g*33.,px*33.,amount*.8,.67);
drop=mix(drop,large,step(.02,large.z));
vec2 lane=g*vec2(8.5,2.1);
vec3 s=hash3(vec2(floor(lane.x),7.));

float t=waveTime*(.05+.17*s.x)+s.y*9.;
float fall=t+.13*sin(6.2832*t);
vec3 e=hash3(vec2(floor(lane.x),floor(lane.y+fall)));
float live=step(e.y,.2+.7*amount);
if(live>.5){
float bend=.16*sin(g.y*7.+s.z*6.)+.07*sin(g.y*23.+s.x*9.);
vec2 m=vec2(fract(lane.x)-.5-bend-.3*(s.z-.5),fract(lane.y+fall)-.14-.2*e.x)/vec2(8.5,2.1);
float r=.003+.0028*e.z*e.z;
vec2 q=vec2(m.x,m.y*(m.y>0.?.55:1.))/r;
float head=1.-smoothstep(.75-px/r,1.+px/r,length(q));

float up=smoothstep(0.,.006,m.y)*(1.-smoothstep(.04,.27,m.y));
float path=(1.-smoothstep(.45*r,.95*r+px,abs(m.x)))*up;
float pearl=smoothstep(.25,.8,sin(g.y*310.+4.*sin(g.y*83.)))*smoothstep(.05,.12,m.y);
drop.z*=1.-.95*path;
drop=mix(drop,vec3(m.x/r,.35,(.5+.5*pearl)*(1.-smoothstep(.12,.27,m.y))),path);
drop=mix(drop,vec3(q,1.),head);
streak=path*(1.-head);
}
return vec4(drop,streak);
}`,Xe=B+`
uniform float waveTime;
 ${We}
#ifdef HALF_WIDTH


vec3 mirroredCabin(vec3 p,vec3 d){
float s=p.x<0.?-1.:1.;
if(d.x*s>-.02)return vec3(0.);
float inward=-d.x*s;
float far=(abs(p.x)+HALF_WIDTH)/inward;
float roof=d.y>.001?(2.66-p.y)/d.y:1.e3,ground=d.y<-.001?(p.y-.63)/-d.y:1.e3;

vec3 q=p+d*((abs(p.x)-.62)/inward);
float row=abs(fract(q.z/BAY_PITCH*2.+BAY_PHASE*2.)-.5);
float seat=(1.-smoothstep(1.76,1.8,q.y))*(1.-smoothstep(.16,.22,row));
q=p+d*((abs(p.x)-.47)/inward);
float pole=abs(fract(q.z/(BAY_PITCH*2.)+.4)-.5)*BAY_PITCH*2.;
if(pole<.018||abs(q.y-2.368)<.017)return vec3(.5,.34,.07);
float t=min(far,min(roof,ground));
q=p+d*t;
if(t==roof){
float band=abs(abs(q.x)-CEILING_LIGHT.x);
return vec3(1.,.86,.66)*(1.9*(1.-smoothstep(.05,.075,band))+.42+.3*exp(-9.*band));
}
vec3 near=vec3(.05,.075,.08);
if(t==ground)return mix(vec3(.05,.05,.052),near,seat);
float post=abs(fract(q.z/BAY_PITCH+BAY_PHASE)-.5)*BAY_PITCH;
float hole=smoothstep(1.38,1.42,q.y)*(1.-smoothstep(2.6,2.64,q.y))*smoothstep(.045,.06,post);
return mix(vec3(.3,.27,.22)*(1.-hole),near,seat);
}
#endif`,je=`
vec3 rl=toCabin(r);
vec3 film=vec3(0.);
float side=step(.5,abs(dot(n,cabinX)));
vec2 pane=vec2(mix(local.x,local.z,side),h);

float smudge=onboard?.5+.5*sin(pane.x*7.+3.1*sin(pane.y*5.3))*sin(pane.y*11.+2.3*sin(pane.x*4.1)):0.;
#ifdef HALF_WIDTH
if(onboard&&!daylight&&!rear&&side>.5)film=mirroredCabin(local,rl);
#endif
#ifdef EMU
if(onboard&&!daylight){

float across=max(.05,abs(rl.x));
float slope=rl.y/across;
float y=h+slope*1.59;
float z=local.z+rl.z/across*1.59;
float led=(1.-smoothstep(.021,.055,abs(y-2.95)))*(1.-smoothstep(.43,.49,abs(fract(z/1.69)-.5)));
float rack=1.-smoothstep(.018,.056,abs(h+2.6*slope-2.68));
float high=h+slope*.75;
float seat=(1.-smoothstep(1.92,2.08,high))*(1.-smoothstep(.13,.27,abs(fract((local.z+rl.z/across*.75)/1.065)-.5)));
film=vec3(1.,.823,.614)*(1.5*led+.3*rack+.3*exp(-abs(y-2.91)*3.)+.1*smoothstep(2.3,2.9,y));
film=mix(film,mix(vec3(.05,.05,.065),vec3(.16,.025,.035),smoothstep(1.7,1.82,high)),seat);
}
#endif
if(onboard){
if(!daylight){
film*=(.17+.7*edgeFade)*(1.+.3*smudge);
float bright=max(film.r,max(film.g,film.b));


float cover=clamp(pow(bright,.72),0.,.8);
coated=mix(coated,film/max(.001,bright),cover/(alpha+cover+.0001));
alpha+=cover*(1.-alpha);
}
float glint=daylight?pow(max(0.,dot(-v,sun)),6.)*beam:.12;
coated+=vec3(.3,.29,.26)*smudge*glint*.4;
alpha+=.06*smudge*glint;
}
#ifdef CAB_NOSE
float swept=side>.5?0.:1.-smoothstep(.95,1.06,length(vec2(local.x,h-1.29)));
#else
float swept=0.;
#endif
if(frost>.02&&onboard&&!rear){


vec2 corner=min(mapUV,1.-mapUV);
float cling=.05*sin(pane.x*13.+2.*sin(pane.y*9.))+.03*sin(pane.x*41.);
float fog=frost*max(smoothstep(.27,-.02,corner.y+cling),.8*smoothstep(.13,-.02,corner.x+cling));
vec3 breath=daylight?vec3(.6,.66,.72)*skyLight:vec3(.13,.115,.1);
coated=mix(coated,breath,.72*fog/(alpha+.72*fog+.001));
alpha+=.72*fog*(1.-alpha);
}

if(roadFilm>.02){
float px=length(fwidth(pane));
if(${_.active}&&!gl_FrontFacing&&length(V)<5.&&px<.012){
vec4 drop=waterDrops(pane,px,roadFilm*(1.-.75*swept));
if(drop.z>.004){


float bend=min(1.,length(drop.xy));
vec3 through=normalize(-v*vec3(1.,.4,1.)+vec3(0.,-drop.y*1.1,0.)-cabinZ*drop.x*.7*side);
vec3 seen=daylight?mix(vec3(.1,.105,.105),.6*skyAway*skyAway+.12,smoothstep(-.6,.5,through.y))
:mix(vec3(.012,.012,.02),vec3(.07,.062,.07),smoothstep(-.6,.5,through.y));
#ifndef PREVIEW
if(probeWeight>0.){
vec4 street=textureCube(streetscape,through);
seen=mix(seen,mix(seen,street.rgb*street.rgb*(daylight?1.:3.4),street.a),probeWeight);
}
#endif
float shade=smoothstep(.55,1.,bend)*smoothstep(-.1,.75,drop.y);
seen*=1.-.65*shade;
float shine=1.-smoothstep(.06,.2,length(drop.xy-vec2(-.28,.42)));
seen+=(daylight?vec3(.5)*skyLight:vec3(.42,.32,.2))*shine;

float wet=drop.z*clamp(.2+.16*bend*bend+.34*shade+.4*shine+.22*drop.w,0.,.8);
coated=mix(coated,seen,wet/(alpha+wet));
alpha+=wet*(1.-alpha);
}
}
}`,se={INTERIOR_VARYINGS:Me,INTERIOR_MOTION:Ne,INTERIOR_AXES:De,CABIN_DECLARE:B+Pe,CABIN_LIGHT:Be,CABIN_FINISH:Ge,CARRIAGE_DECLARE:B,CARRIAGE_LIGHT:Ye,CARRIAGE_FINISH:Oe,WINDOW_DECLARE:Xe,WINDOW_FINISH:je},Ze=new RegExp("\\b("+Object.keys(se).join("|")+");","g");function rt(t,o,s,e){const a=j[t].family==="rail",c=a?Ue(e):$e(t),{roadFilm:i}=he;for(const r of[o,s]){for(const L of["vertexShader","fragmentShader"])r[L]=r[L].replace(Ze,(C,l)=>se[l]);Object.assign(r.defines,{FURNISHED:1},!a&&He(le[t])),r.uniforms={...r.uniforms,roadFilm:i,frost:be,halt:P.uniforms.halt,sway:G.uniform,...r===o&&{...c.uniforms,...P.uniforms}}}return c.load}export{rt as furnish,ct as instruments,nt as lean};
