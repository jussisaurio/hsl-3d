import{c as g,r as N,a as fe}from"./carriage-materials-DrGggX4B.js";import{p as ee,b as z,d as H,v as te,c as he}from"./fleet-buffers-X_6k7_md.js";import{bt as de,bq as pe,bJ as me,ae as ge,aA as ve,bT as xe}from"./index-fZNi-tGK.js";import{n as ye}from"./route-stops-CLSw02S1.js";import{cy as ue,ca as be,ax as we,K as ae,az as ke,ah as ze,g as oe,cs as Ae}from"./core-BeBOqBH0.js";import{a as se}from"./kauppatori-D4q3aOS4.js";import{n as Ie}from"./three-CkKr9rKU.js";import"./street-strips-xeaxPStP.js";import"/hsl-3d/assets/data-c9e66b14965a84e475b0c229.js";import"./surface-B-QZI3vF.js";function qe(){const a={value:null},i={value:!1},l={value:0};let t,o,c=-1/0,f={},d={};function r(e,s,n,u,p="#e1eff9",A=470){t.font="600 "+u+"px Arial",t.fillStyle=p,t.fillText(e,s,n,A)}function h(e,s,n,u,p){t.fillStyle=p,t.fillRect(e,s,n,u)}function U(e,s,n,u,p,A){const k=(b,y,q,w,m,v=150)=>r(b,y,q,w,m,Math.min(v,.33*w*String(b).length));h(12,524,488,232,"#060d14");for(let b=0;b<=32;b++){const y=(.75+1.5*b/32)*Math.PI,q=b%4===0,w=b*2.5<=s;h(256+63*Math.cos(y)-3,646+104*Math.sin(y)-(q?8:4),6,q?16:8,w?n:q?"#6d8593":"#294451")}const V=String(s).length;k(s,256-V*15.5,676,94,"#e7fcff"),k("km/h",238,728,28,"#a6bdc5"),k(e.line,36,624,88,n),k(e.to||"—",36,692,38,"#c6d4de",140),h(352,560,2,160,"#253c4a"),u&&k(u,370,624,44,"#ffd991",118),p&&(k(A?"SEURAAVA":"LÄHIN",370,664,26,"#a6bdc5",118),k(p[2],370,706,38,"#e1eff9",118))}function L(e,s,n){if(!n||!(s!=null&&s[n.index]))return void(f={});const p=f.stops===s&&f.id===e.id&&f.to===e.to&&n.index===f.index+1&&(n.past<14||n.past<40&&e.speed<2.5);return p||(f={stops:s,id:e.id,to:e.to,index:n.index}),{index:f.index,left:p?0:n.left,waiting:p,requested:n.requested}}function S(e,s){return Number.isFinite(e.acceleration)?me(e):(d.id!==e.id||!(s-d.at<5)||s<d.at?d={id:e.id,at:s,speed:e.speed,rate:0}:s-d.at>=1&&(d={id:e.id,at:s,speed:e.speed,rate:(e.speed-d.speed)/(s-d.at)}),e.speed>=.7&&d.rate<=-.4)}function M(e,s,n,u,p){if(i.value=!!e,!e){o=void 0,l.value=0,f={};return}if(!t){const x=document.createElement("canvas");x.width=512,x.height=768,t=x.getContext("2d");const F=new ue(x);F.anisotropy=4,a.value=F}const A=e.speed==null?"–":Math.max(0,Math.round(e.speed*3.6)),k=ee[e.mode],V=k.family==="rail",b=(s==null?void 0:s.id)===e.id?s.stops:void 0;p=L(e,b,p);const y=!!p,q=S(e,n),w=e.doors===1||y&&(p.waiting||p.requested||p.left<180&&q)||l.value===1&&e.speed<3;l.value=+w;const m=o&&o.stopping===w&&o.known===y&&de(o.service,e)&&o.stops===b&&o.speed===A&&o.priority===u;if(m&&n>=c&&n-c<.25)return;c=n;const v=y?p.index:ye(e,s);if(m&&o.nearest===v)return;if(o={service:pe(e),stops:b,speed:A,nearest:v,priority:u,stopping:w,known:y},V){h(0,0,512,768,"#edf1ee");const x="#192837",F="#087cae";if(h(0,0,512,102,"#f8f8f3"),h(13,10,89,82,"#864388"),r(e.line,32,75,63,"white",60),r(e.to||"—",120,69,55,x,382),h(0,102,512,3,"#a4abb2"),v>=0){const _=Math.min(4,s.stops.length-v);h(55,153,9,83*(_-1),"#864388");for(let C=0;C<_;C++){const R=153+83*C;t.beginPath(),t.arc(59,R,C?11:18,0,Math.PI*2),t.fillStyle="#864388",t.fill(),r(s.stops[v+C][2],102,R+15,45,x,396)}}else r(e.to||e.line,35,288,54,x,436);h(0,430,512,82,F),r(w?"Pysähtyy":v>=0?y?"Seuraava":"Lähin · arvio":"HSL",18,484,35,"white",234),r(A+" km/h",301,484,39,"white",196),h(0,512,512,256,"#060d14"),U(e,A,"#c58bf0",u,s==null?void 0:s.stops[v],y),a.value.needsUpdate=!0;return}const $=k.surface==="rail"?"#45ddba":"#51caff";h(0,0,512,768,"#08151e"),h(8,8,496,45,"#253d4d"),r("LINJA",20,39,23),u&&r(u,115,40,26,"#ffd991",226),r(e.id,354,39,23,$,136),r(e.line,18,142,87,$,143),r(e.to||"—",171,120,41,void 0,317),h(16,161,480,2,"#495968"),r(A,20,225,53),r("km/h",114,223,25,"#b5cadc");for(let x=0;x<32;x++)h(209+x*9,193,6,26,x*2.5<A?$:"#294451");if(h(8,264,496,45,"#253d4d"),r(y?"SEURAAVA · NÄSTA":"PYSÄKIT",20,295,23),w?(h(330,268,162,37,"#c3271b"),r("PYSÄHTYY",341,295,24,"#fff",140)):r("ARVIO",399,294,19,$),v>=0){const x=y?v:Math.max(0,v-1),F=Math.min(3,s.stops.length-x);h(35,345,5,(F-1)*60,$);for(let _=0;_<F;_++){const C=_+x===v,R=346+60*_;t.beginPath(),t.arc(37,R,C?13:9,0,2*Math.PI),t.fillStyle=C?$:"#c6d4de",t.fill(),r(s.stops[x+_][2],69,R+11,34,C?$:"#c6d4de",416)}}else r(e.to||"—",24,419,41);U(e,A,$,u,s==null?void 0:s.stops[v],y),a.value.needsUpdate=!0}return{uniforms:{instruments:a,riding:i,halt:l},update:M}}const D=88,Z=56,P=72,B=32,Le=1.125,J=.375,ie=Object.freeze({width:D,height:Z,depth:P,scale:B,lower:Le,overhang:J,halfWidth:D/(2*B),end:P/B-J,cells:D*Z*P}),{width:le,height:ce,depth:ne,scale:Ce,lower:$e,overhang:_e,halfWidth:Te,end:K}=ie;function Ue(a){const i=ie.cells;if(a.length!==i*2)throw Error("Incorrect coach light volume");const l=new Uint8Array(i*4);for(let o=0;o<i;o++){l[4*o+3]=255;const c=a[2*o]*256+a[2*o+1];l[4*o]=Math.round(255*(c>>10)/63),l[4*o+1]=Math.round(255*(c>>5&31)/31),l[4*o+2]=Math.round(255*(c&31)/31)}const t=new be(l,le,ce,ne);return t.format=we,t.magFilter=t.minFilter=ae,t.needsUpdate=!0,t}function Ve(a){const i={cabLight:{value:null},litCab:{value:!1}};let l=!1;async function t(){if(!l){l=!0;try{const o=await se("/"+a+"-irradiance.bin");if(!o.ok)throw Error("Missing coach light volume");const c=await new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();i.cabLight.value=Ue(new Uint8Array(c)),i.litCab.value=!0}catch{console.warn("Using ambient cab lighting",a)}}}return{uniforms:i,load:t}}const Fe=`
uniform highp sampler3D cabLight;
uniform bool litCab;
varying vec3 coachNormal;
vec3 insideLight(vec3 c,vec3 albedo,vec3 pos,vec3 normal,vec3 v,float key,float kind){
float depth=pos.z-(CAB_NOSE);
float seat=DRIVER_PIVOT.x;
if(!litCab||depth>=${K.toFixed(5)}||kind==${z.diffuser}.)return c;
vec3 N=normalize(coachNormal);
vec3 cell=vec3(pos.x+${Te.toFixed(5)},pos.y-${$e.toFixed(5)},depth+${_e.toFixed(5)});
vec3 sampleAt=(cell+N*.048)*${Ce}./vec3(${le}.,${ce}.,${ne}.);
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
float mask=1.-smoothstep(1.38,${(K-.005).toFixed(5)},depth);
float rim=pow(1.-clamp(dot(normal,v),0.,1.),3.);
if(kind==${H.skin}.||kind==${H.ear}.||kind==${z.hand}.){

result*=daylight?vec3(1.04,.89,.79):vec3(1.08,1.,.95);
result+=albedo*vec3(.094,.133,.188)*(.44+.56*facing)*(1.-openLight);
result+=vec3(.036,.024,.021)*pow(facing,12.)*openLight;
}else{
float edge=pow(max(0.,dot(reflect(-v,normal),vec3(.37,.891,.26))),18.);
result+=vec3(.079,.091,.111)*(rim*.44+edge)*(.11+openLight+strip);
if(kind==${z.upholstery}.||kind==${H.hair}.)result+=.19*c;
if(kind==${te.matte}. || kind==${z.sleeve}.){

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
}`;function He(a,i){const{width:l,height:t,signature:o}=i,c=new DataView(a);if(c.getUint32(0,!0)!==l||c.getUint32(4,!0)!==t||c.getUint32(8,!0)!==o||a.byteLength!==12+2*l*t)throw Error("Lightmap and train geometry differ");const f=new ke(new Uint8Array(a,12),l,t,ze);return f.minFilter=f.magFilter=ae,f.generateMipmaps=!1,f.needsUpdate=!0,f}function Re(a){const i={carriageLight:{value:null},litCarriage:{value:!1}};let l=!1;async function t(){if(!(l||!a)){l=!0;try{const o=await se("/carriage-light.bin");if(!o.ok)throw Error("Train lightmap unavailable");const c=await new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),f=He(c,a);await ge(),i.carriageLight.value=f,i.litCarriage.value=!0}catch{console.warn("Using ambient carriage lighting")}}}return{uniforms:i,load:t}}const Ee=58,Se=3.1,Me=.42,G=(a,i)=>Math.min(i,Math.max(-i,a));function Ne(){const a={value:new Float32Array(2)},i=[0,0],l=[0,0],t=[0,0],o=[0,0],c={side:0,along:0,shake:0,heading:0};let f,d,r,h,U,L;function S(){a.value.fill(0),i[0]=i[1]=l[0]=l[1]=0,L=void 0,o[0]=o[1]=0,t[0]=t[1]=c.side=c.along=c.shake=0}function M(e,s){const n=(s-d)/1e3;if(!(e&&e.id===f)||!(n>=0&&n<.4))S();else if(n>.004){const p=Math.hypot(e.x-r,e.z-h)/n,A=((e.angle-U+540)%360-180)*Math.PI/180/n;if(p>45)S();else{const k=1-Math.exp(-n*5),V=L??p;L=V+(p-V)*k,l[0]+=(G(L*A/9.8,.3)-l[0])*k,l[1]+=(G((L-V)/n/9.8,.3)-l[1])*k;const b=Math.min(.02,L*.0016),y=[Math.sin(s*.0071)*b,Math.sin(s*.0093+1)*b];for(let q=Math.ceil(n/.02),w=n/q;q;q--)for(let m=0;m<2;m++){o[m]+=w*(30*(l[m]-t[m])-11*o[m]),t[m]+=w*o[m];const v=a.value[m];i[m]+=w*(Ee*(l[m]+y[m]-v)-Se*i[m]),a.value[m]=G(v+w*i[m],Me)}c.heading=e.angle*Math.PI/180,c.side=t[0],c.along=t[1],c.shake=Math.min(1,L/14)}}else return;f=e==null?void 0:e.id,d=s,r=e==null?void 0:e.x,h=e==null?void 0:e.z,U=e==null?void 0:e.angle}return{uniform:a,lean:c,update:M}}const T=xe(),De=fe.map(a=>`finish==${a}.`).join("||"),I=(...a)=>a.map(i=>`finish==${z[i]}.`).join("||"),E=a=>a.toFixed(6),O=qe(),j=Ne();function dt(a,i,l,t,o){j.update(a,performance.now()),O.update(a,i,l,t,o)}const Pe=matchMedia("(prefers-reduced-motion: reduce)"),Y=new oe,W=new oe,Q=new Ae;function pt(a,i){const{side:l,along:t,shake:o,heading:c}=j.lean;if(Pe.matches||!(l||t||o))return;const f=o*(.6*Math.sin(i*.0043)+.4*Math.sin(i*.0101+2)),d=o*(Math.sin(i*.0127)+.5*Math.sin(i*.0311+1)),r=Math.sin(c),h=Math.cos(c);Y.set(r,0,-h),W.set(h,0,r),a.position.addScaledVector(W,-.13*l+.004*f).addScaledVector(Y,-.16*t),a.position.y+=.0011*d,a.quaternion.premultiply(Q.setFromAxisAngle(W,.045*t+3e-4*d)).premultiply(Q.setFromAxisAngle(Y,-.06*l+.0012*f)),a.updateMatrixWorld()}function Be(a){const{width:i,pitch:l,depth:t,segment:o,design:c}=a;return{HALF_WIDTH:E(i/2),BAY_PITCH:E(l),BAY_PHASE:E((c.bayCount-1)/2%1),CAR_PITCH:E(o),CAR_HALF:E(t/2)}}const Ge=`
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
#endif`,Ye=`
#ifdef CABIN
if(coat.a==${z.strap}.){

vec2 swing=(${T.active}?sway:vec2(0.))+.022*vec2(sin(waveTime*2.3+p.z*5.),cos(waveTime*1.9+p.z*9.));
p.xz+=uv.y*swing;
p.y+=.5*uv.y*dot(swing,swing);
}
#endif`,We=`
cabinX=m[0].xyz;cabinZ=m[2].xyz;
#if defined(ARTICULATED) && defined(USE_INSTANCING)
cabinX=mat3(m)*vec3(joint[0].x,0.,joint[0].y);
cabinZ=mat3(m)*vec3(joint[1].x,0.,joint[1].y);
#endif
#ifdef CABIN


room=saloonField(normal.y<-.9&&abs(position.x)<.6?vec3(.3*position.x,position.yz):position,normal);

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
#endif`,X=`
varying vec3 cabinX,cabinZ;
uniform float roadFilm,halt,frost;

vec3 switchCap(vec3 c){
vec2 q=vec2(fract(mapUV.x)-.5,mapUV.y-.5),a=abs(q);
float id=floor(mapUV.x),px=length(fwidth(mapUV));
float d=id<1.?abs(length(q)-.2):id<2.?abs(max(a.x,a.y)-.17):id<3.?max(a.x-.04,a.y-.22):max(a.y-.04,a.x-.22);
float mark=1.-smoothstep(.035,.05+px,d);
return c*(.75+.5*smoothstep(.5,.36,max(a.x,a.y)))+mark*(daylight?vec3(.4,.43,.42):vec3(.3,.37,.3));
}


float newsprint(){
vec2 q=vec2(mapUV.x,fract(mapUV.y*2.));
float fine=1.-smoothstep(.25,.7,fwidth(q.y*46.));
float column=step(abs(fract(q.x*4.)-.5),.455)*step(abs(q.x-.5),.46);
float line=step(.45,fract(q.y*46.))*step(.12,fract(sin(floor(q.y*46.)*12.9+floor(q.x*4.)*78.2)*437.5)*1.2+.5-fract(q.x*4.)*.6);
float ink=mix(.4,line,fine)*column*step(q.y,.8)*step(.05,q.y);
if(mapUV.y>.5){
vec2 photo=abs(q-vec2(.68,.55))-vec2(.25,.17);
if(max(photo.x,photo.y)<0.)ink=.45+.35*sin(q.x*19.+2.*sin(q.y*13.));
ink=max(ink,step(abs(q.y-.9),.045)*step(abs(q.x-.4),.32)*.95);
}
return ink;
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
}`,Oe=`
 ${Fe}
const float stripX=CEILING_LIGHT.x, stripY=CEILING_LIGHT.y;
varying vec3 room;
varying vec4 lampRay;
vec3 saloonLight(vec3 p,vec3 n,float key){
if(daylight){

vec3 light=vec3(.63,.72,.835)*skyLight*(.78*room.x+room.z)+vec3(.09,.081,.067)*room.y;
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
}`,Xe=`


if((finish==${te.matte}.||finish==${z.sleeve}.)&&length(V)<.75
&&(local.z>DRIVER_Z-.14||abs(local.x-DRIVER_PIVOT.x)<.125))discard;
vec3 cn=normalize(coachNormal);
vec3 rl=toCabin(r);
float nail=0.;
if(finish==${z.hand}.){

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
if(finish==${H.skin}.||finish==${H.ear}.||finish==${z.hand}.)
c*=vec3(1.1,1.05,1.);
c=insideLight(c,albedo,local,n,v,key,finish);
if(finish==${z.hand}.){

c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,vec3(.74,.76,.8));


float gloss=pow(max(0.,rl.y),mix(5.,26.,nail))*smoothstep(.15,-.5,rl.z);
c+=(daylight?vec3(.75,.85,.95)*skyLight:vec3(.1,.1,.12))*gloss*mix(.045,.2,nail);
float edge=1.-abs(dot(v,n));
c+=albedo*vec3(.13,.028,.012)*edge*edge*(daylight?1.:.25);
}`,je=`
if(finish==${z.diffuser}.){

float tube=1.-smoothstep(.1,.52,abs(mapUV.x-.5));
c=albedo*(daylight?1.05:1.5)*(.82+.3*tube);
if(riding&&${T.active}&&h<2.1&&coachNormal.z>.71){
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
}else if(${I("grip","pole")}){


bool steel=finish==${z.grip}.;
vec3 mirror=cabinMirror(local,rl,steel?26.:44.);

float brush=.45+.55*smoothstep(-.35,.5,rl.y);
c=steel?albedo*(.3*fill+.95*mirror)*brush+.2*fres*mirror
:c+mirror*(.07+.6*fres);
}else if(${I("ceiling")}){

float z=local.z*.78,x=abs(local.x);
float seam=abs(fract(z)-.5)/.78,aa=fwidth(local.z);
float gap=1.-smoothstep(.0025,.004+aa,seam);
float edge=x<.62?1.-smoothstep(.003,.006+fwidth(x),abs(x-.36)):0.;
vec2 slot=vec2(fract(local.z*64.)-.5,(x-.44)*9.);
float vent=x<.62&&abs(fract(z*.5)-.5)<.17?step(abs(slot.x),.24)*step(abs(slot.y),.38)*(1.-smoothstep(.25,.7,fwidth(local.z*64.))):0.;
float near=exp(-7.*abs(x-stripX));
c+=albedo*near*(daylight?vec3(.16,.145,.12):vec3(.5,.41,.29));
c*=1.-.55*max(gap,edge)-.6*vent;
}else if(${I("floor")}){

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

float pool=smoothstep(-.1,1.,blot)*well*wet;
c*=1.-.14*wet*well-.13*pool;
gloss+=wet*well*(.04+.3*fres)+pool*(.05+.4*fres);
float slush=frost*well*smoothstep(.75,.95,blot+.5*chip.z);
c=mix(c,fill*vec3(.5,.52,.55),.6*slush);
}
c+=gloss*cabinMirror(local,normalize(rl+vec3(0.,0.,.02*(chip.x-.5))),20.);
}else if(${I("poster")}){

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
}else if(${I("paper")}){
c*=1.-.62*newsprint();
}else if(${I("screen")}){
vec2 q=vec2(mapUV.x,(1.+mapUV.y)/3.);
c=riding&&${T.active}?pow(texture2D(instruments,q).rgb,vec3(2.))*(daylight?1.5:1.15):vec3(.004,.012,.018);
c+=.06*cabinMirror(local,rl,60.)*(.4+3.*fres);
}else if(${I("signal")}){

vec2 q=mapUV-.5;
float d=length(q),px=fwidth(d);
float face=step(.5,abs(cn.z));
vec3 cap=mix(vec3(.8,.52,.05),vec3(.25,.03,.02),smoothstep(.1+px,.1,max(abs(q.x)*.45,abs(q.y)*1.9)));
c=mix(c,cap*fill,face*(1.-smoothstep(.3-px,.3,d)));

bool lit=${T.active}&&halt>.5;
c+=face*(daylight?.2:.8)*(lit?2.6:1.)*vec3(1.,.13,.04)*(1.-smoothstep(.0,.04+px,abs(d-.36)));
if(lit)c+=face*vec3(.75,.16,.05)*(1.-smoothstep(.1,.42,d));
c+=.05*stripShine(local,rl,20.);
}else if(${I("strap")}){
float web=sin(mapUV.y*1450.)*(1.-smoothstep(.001,.004,fwidth(mapUV.y)));
float hem=1.-smoothstep(.0,.1,min(mapUV.x,1.-mapUV.x)-.05);
c*=1.+.22*web-.3*hem;
c+=.05*stripShine(local,rl,9.);
}else if(${I("gloss")}){
c=c*.35+(.045+.7*fres)*cabinMirror(local,rl,70.);
}else if(${I("key")}){
if(coachNormal.y>.3||coachNormal.z>.5)c=switchCap(c);
c+=.06*stripShine(local,rl,12.);
}else if(${I("dash","hide")}){

vec2 g=(abs(cn.y)>.6?local.xz:abs(cn.x)>.6?local.zy:local.xy)*1500.;
float aa=length(fwidth(g));
float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6));
c*=1.+.14*grain*(1.-smoothstep(.8,2.6,aa));
float sheen=pow(1.-abs(dot(v,n)),3.);
c+=vec3(.05,.058,.066)*(daylight?skyLight:vec3(.1))*(.4*sheen+.5*smoothstep(.55,1.,cn.y))*(1.+.3*grain*(1.-smoothstep(.8,2.6,aa)));
c+=(daylight?.045:.02)*stripShine(local,rl,8.);
if(finish==${z.hide}.){

float dash=smoothstep(.2,.35,abs(fract(mapUV.x*88.)-.5));
c+=fill*.34*dash*(1.-smoothstep(.012,.02+fwidth(mapUV.y),abs(mapUV.y-.5)));
}
}else if(${I("pad","upholstery")}){
vec2 q=vec2(local.x,abs(cn.y)>.62?local.z:local.y);
vec3 cloth=moquette(q,albedo);

float rim=1.-abs(dot(v,n));
c*=cloth/max(albedo,vec3(.004));
c*=.84+.3*rim*rim;
if(finish==${z.upholstery}.){
vec2 e=min(mapUV,1.-mapUV)*vec2(.43,.5);
float d=min(e.x,e.y),aa=max(.0008,fwidth(d));

float pipe=1.-smoothstep(.006,.006+aa,d);
float seam=1.-smoothstep(.0012,.0014+aa,abs(d-.0095));
c=mix(c,fill*albedo*.55+.05*stripShine(local,rl,6.),pipe*.85);
c*=1.-.55*seam*min(1.,.003/aa);
}
}else if(${I("moulding")}){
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
}`,Ze=`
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


bool baked=litCarriage&&(${De});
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
if(finish==${g.floor}.){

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
if(finish==${g.upholstery}.){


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
if(finish==${g.headrest}.){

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
if(finish==${g.paper}.)surface*=1.-.62*newsprint();
if(finish==${g.threshold}.){
vec2 grid=p.xz*48.;
float d=length(fract(grid)-.5);
float dim=1.-smoothstep(.26,.86,length(fwidth(grid)));
surface*=.82+dim*(.17-.56*(1.-smoothstep(.18,.31,d)));
}
if(finish==${g.partition}.){
vec2 q=vec2(x-1.189,h-2.32);
float seam=max(abs(q.x)-.172,abs(q.y)-.281);
surface*=1.-.72*(1.-smoothstep(.002,.006+fwidth(seam),abs(seam)));
float latch=length(vec2(q.x-.128,q.y));
surface*=.995-.64*(1.-smoothstep(.012,.017,latch));
surface*=.7+.3*smoothstep(.637,.74,x);
coat_=.035*pane*opening(p,rl,.2);
}
if(finish==${g.metal}.){

float brush=1.+.06*sin(p.z*4200.+h*700.)*(1.-smoothstep(.0003,.0012,length(fwidth(p))));
vec3 room=daylight?vec3(.3,.32,.35)*skyLight:vec3(.3,.25,.19);
lit=lit*.22+brush*(mix(room*(.55+.6*max(0.,rl.y)),pane,opening(p,rl,.08))+vec3(1.,.85,.64)*pow(lampLine,34.)*1.5);
coat_=vec3(.12,.109,.105)*fres;
}
if(finish==${g.passenger}.||finish==${H.skin}.||finish==${H.hair}.){
shadow*=.76+.24*n.y+.13*abs(dot(n,v));
shadow*=.6+.4*smoothstep(1.3,1.81,h);
}
if(finish==${g.grille}.){
float holes=step(.73,fract(p.z*7.))*step(.59,fract(x*84.));
surface*=1.-.62*holes*(1.-smoothstep(.22,.69,fwidth(x*84.)));
}
if(finish==${g.rack}.){


float u=p.z*${N.frequency.toFixed(6)},wide=fwidth(u);
float gap=${N.halfGap}*(1.-smoothstep(.22,.6,wide));
float off=abs(fract(u)-.5);
float runner=min(abs(x-1.13),abs(x-1.33));
if(off<gap&&runner>.006&&x<${N.edge})discard;
float turn=runner<.006&&off<gap?runner/.006:clamp((.5-off)/(.5-gap),0.,1.);
float round_=sqrt(max(0.,1.-turn*turn));
surface*=mix(.42+.62*round_,.5,smoothstep(.22,.6,wide));
coat_=(daylight?vec3(.3,.33,.37)*skyLight:vec3(.3,.25,.19))*pow(round_,9.)*(1.-smoothstep(.2,.5,wide))*.6;
}
if(finish==${g.bellows}.)surface*=.78+.22*cos(p.z*56.);
if(daylight){

float rise=(1.59+sign(roofCast.x)*p.x)/max(.001,abs(roofCast.x));
float stanchion=abs(fract((p.z-roofCast.y*rise+.29)/2.055+.5)-.5);
float sun=key>.001?key*opening(p,toCabin(sunVector),.004)*smoothstep(.027,.058,stanchion):0.;
lit+=vec3(.89,.99,1.21)*skyLight*.12*smoothstep(.32,1.5,x)+vec3(2.5,2.24,1.85)*sunLight*sun;
}else lit+=2.1*lampSweep(cameraPosition-V,p,cn);
c=surface*lit*shadow+coat_;`,Je=`
if(finish==${g.lamp}.){
float grid=cos(426.*p.z)*cos(386.*p.x)*(1.-smoothstep(.003,.013,length(fwidth(p.xz))));
c=vec3(1.58,1.19,.74)*(1.+.086*grid-.27*smoothstep(.051,.084,x));
}
if(finish==${g.monitor}.){
vec2 q=vec2(mapUV.x,(mapUV.y*2.+1.)/3.);
vec3 screen=texture2D(instruments,q).rgb;
c=${T.active} && riding?screen*screen*(daylight?1.:.76):vec3(.012,.026,.034);
c+=.02*fres+.05*pane*opening(p,rl,.03);
}
if(finish>=${g.desk}.&&finish<=${g.toggle}.){

if(!riding||!${T.active}||length(V)>3.2)discard;
vec2 g=(abs(cn.y)>.6?p.xz:p.xy)*1500.;
float grain=sin(g.x+1.7*sin(g.y*.7))*sin(g.y+1.3*sin(g.x*.6))*(1.-smoothstep(.8,2.6,length(fwidth(g))));
float up=.5+.5*cn.y,rim=pow(1.-abs(dot(v,n)),3.);
vec3 sky=daylight?vec3(.62,.74,.9)*skyLight:vec3(.13,.145,.185);
c=albedo*(sky*(.35+.75*up)+(daylight?vec3(1.,.87,.68)*key*.8:vec3(0.)))*(1.+.13*grain);
c+=sky*(daylight?1.:.5)*(.035*rim+.03*smoothstep(.55,1.,cn.y)*(1.+.3*grain));
if(finish==${g.toggle}.)c=switchCap(c);
if(finish==${g.gauge}.){
vec3 lcd=texture2D(instruments,mapUV).rgb;
c=lcd*lcd*(daylight?.8:.36)+.03*sky;
}
}
if(finish==${g.destination}.)c=${T.active}?texture2D(trainDisplay,mapUV).rgb*1.48:vec3(.008);`,Ke=`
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
}`,Qe=X+`
uniform float waveTime;
 ${Ke}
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
#endif`,et=`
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


float cling=.05*sin(pane.x*13.+2.*sin(pane.y*9.))+.02*sin(pane.x*41.);
vec2 rim=vec2(min(mapUV.x,1.-mapUV.x)*1.3,h-1.4);
#if defined(HALF_WIDTH) && !defined(EMU)

#ifdef ARTICULATED
float along=local.z-CAR_PITCH*floor(local.z/CAR_PITCH+.5);
#else
float along=local.z;
#endif
if(side>.5)rim.x=min(rim.x,abs(fract(along/BAY_PITCH+BAY_PHASE)-.5)*BAY_PITCH);
#elif defined(EMU)
rim.y=h-1.66;
#endif
float fog=frost*max(smoothstep(.34,.02,rim.y+cling),.85*smoothstep(.24,.04,rim.x+cling-.12*smoothstep(1.2,.2,rim.y)));
vec3 breath=daylight?vec3(.6,.66,.72)*skyLight:vec3(.13,.115,.1);
coated=mix(coated,breath,.72*fog/(alpha+.72*fog+.001));
alpha+=.72*fog*(1.-alpha);
}

if(roadFilm>.02){
float px=length(fwidth(pane));
if(${T.active}&&!gl_FrontFacing&&length(V)<5.&&px<.012){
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
}`,re={INTERIOR_VARYINGS:Ge,INTERIOR_MOTION:Ye,INTERIOR_AXES:We,CABIN_DECLARE:X+Oe,CABIN_LIGHT:Xe,CABIN_FINISH:je,CARRIAGE_DECLARE:X,CARRIAGE_LIGHT:Ze,CARRIAGE_FINISH:Je,WINDOW_DECLARE:Qe,WINDOW_FINISH:et},tt=new RegExp("\\b("+Object.keys(re).join("|")+");","g");function mt(a,i,l,t){const o=ee[a].family==="rail",c=o?Re(t):Ve(a),{roadFilm:f}=ve;for(const d of[i,l]){for(const r of["vertexShader","fragmentShader"])d[r]=d[r].replace(tt,(h,U)=>re[U]);Object.assign(d.defines,{FURNISHED:1},!o&&Be(he[a])),d.uniforms={...d.uniforms,roadFilm:f,frost:Ie,halt:O.uniforms.halt,sway:j.uniform,...d===i&&{...c.uniforms,...O.uniforms}}}return c.load}export{mt as furnish,dt as instruments,pt as lean};
