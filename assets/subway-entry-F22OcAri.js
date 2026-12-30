const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/open-stairs-BNEjSv-Q.js","assets/great-hall-k5Upgz97.js","assets/index-C5yoStiM.js","assets/core-ChOuTcgi.js","assets/broad-list-uRrbIZsR.js","assets/card-only-RD6dG7wJ.js","assets/vehicle-datum-Cws8wCYW.js","assets/kauppatori-B_cxbPGx.js","assets/three-Bvh_oYfR.js","assets/carriage-materials-DwkqJ94K.js","assets/stream-prefix-T_fmCed_.js","assets/index-CXU-7X4V.css","assets/metro-way-BK3CdLT0.js"])))=>i.map(i=>d[i]);
import{af as w,D as S,o as T,ah as P,cq as R,ci as $}from"./core-ChOuTcgi.js";import{p as A}from"./card-only-RD6dG7wJ.js";import{p as h,n as i,q as k,r as M,t as q}from"./index-C5yoStiM.js";import{h as b,b as E,e as _,f as C,d as F}from"./kauppatori-B_cxbPGx.js";import{b as j}from"./three-Bvh_oYfR.js";const p=5,x=Object.fromEntries(h.map(({code:e})=>[e,{riders:{value:new Float32Array(4*p)},coats:{value:new Float32Array(3*p)},occupants:{value:0}}])),z={value:0};let f;function V(){if(f)return f;const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d");t.textBaseline="middle";for(const a of h){const o=a.signY;t.fillStyle="#f1f0e9",t.fillRect(0,o,1024,128),t.fillStyle="#cf1525",t.fillRect(0,o,1024,75),t.fillStyle="#fff",t.font="bold 66px Arial",t.fillText("M",12,o+42),t.font="48px Arial",t.fillText("Rautatientori  Järnvägstorget",91,o+41,600),t.font="33px Arial",t.fillText("Central Railway Station",715,o+43,288),t.fillStyle="#10549b",t.fillRect(0,o+75,65,53),t.fillRect(957,o+75,67,53),t.fillStyle="#fff",t.font="bold 45px Arial",t.fillText(a.code,17,o+105),t.fillText(a.code,973,o+105),t.fillStyle="#19314e",t.font="bold 31px Arial",t.fillText("↓    Asematunneli    Stationstunneln",94,o+105)}t.fillStyle="#d21b2c",t.fillRect(0,256,256,256),t.fillStyle="#fff",t.font="bold 245px Arial",t.fillText("M",25,397),t.fillStyle="#133969",t.fillRect(256,256,768,256),t.fillStyle="#faf6ed",t.fillRect(263,302,754,203),t.font="bold 28px Arial",t.fillText("Metro    •    Rautatientori",284,282),t.strokeStyle="#dd301b",t.lineWidth=7,t.beginPath(),t.moveTo(276,429),t.lineTo(425,429),t.lineTo(486,368),t.lineTo(820,368),t.lineTo(893,441),t.lineTo(993,441),t.stroke();for(const[a,o]of["Ruoholahti","Kamppi","Rautatientori","Helsingin yliopisto","Hakaniemi","Sörnäinen"].entries()){const s=[297,414,554,687,808,940][a],l=[429,429,368,368,368,441][a];t.beginPath(),t.arc(s,l,a===2?11:7,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.stroke(),t.fillStyle="#102645",t.font="bold 15px Arial",t.fillText(o,s-28,l+27,98)}return f=A(new R(e)),k(f),f.anisotropy=4,f}const N=400;let g=!1;async function O(e){const{openRoom:t,railings:a}=await $(async()=>{const{openRoom:l,railings:n}=await import("./open-stairs-BNEjSv-Q.js");return{openRoom:l,railings:n}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]));if(e.retired)return;const o=M(t),s=e.releaseConcourse;e.releaseConcourse=()=>{o(),s()},!g&&(g=!0,q(a(b)))}function J(e,t,a,o){for(const l of h)for(const n of["solid","glass","behind"]){const d=o(a[l.code][n]),c=n==="glass",u=new w({uniforms:{daylight:j,...C,treadPhase:z,...x[l.code],signs:{value:V()}},transparent:c,depthWrite:!c,side:c?S:T,vertexShader:`
uniform float treadPhase;
attribute vec4 paint;
varying vec4 tint;
varying vec3 P,N,local,toEye;
varying vec2 plate;
void main(){
plate=uv;tint=paint;
local=position;
if(paint.a==5.||paint.a==6.){
float shift=treadPhase*(paint.a==5.?-1.:1.);
float stepIndex=round((-position.z-${i.top})/${i.pitch});
local.zy-=vec2(${i.pitch},${i.rise})*shift;
local.z=clamp(local.z,-${i.top+i.pitch*i.steps+.17},-${i.top+.012});
float j=clamp(stepIndex+shift,0.,${i.steps.toFixed(1)});
local.y=position.y+stepIndex*${i.rise}-.0025+${i.landing}-j*(${i.drop}/${i.steps.toFixed(1)});
}
P=(modelMatrix*vec4(local,1.)).xyz;

if(position.z<-15.)local.z=-local.z;
toEye=(cameraPosition-P)*mat3(modelMatrix);
N=mat3(modelMatrix)*normal;
gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,fragmentShader:`
uniform sampler2D signs;
uniform vec4 riders[${p}];
uniform vec3 coats[${p}];
uniform int occupants;
uniform bool daylight;
varying vec4 tint;
varying vec3 P,N,local,toEye;
varying vec2 plate;
    ${E}
    ${_}
void main(){
vec3 eye=cameraPosition-P,V=normalize(eye);
vec3 n=gl_FrontFacing?N:-N;
float sun=max(dot(n,sunVector),0.)*exposureAt(P,n,1.);
float under=smoothstep(.03,1.3,-local.z)*(1.-smoothstep(2.75,3.,local.y));
float lamps=(.87+.13*cos((local.z+.65)*5.37))*under;
vec3 light=daylight?skyTone+sun*sunTone:vec3(.27,.34,.49);
light+=vec3(1.,.79,.52)*lamps*(daylight?.21:.73);
float depth=mix(.33,1.,smoothstep(-3.9,.35,local.y));
float tunnel=smoothstep(8.,11.,-local.z);
depth+=tunnel*(.38+.17*cos((local.z+10.)*3.59));
light=mix(light,vec3(.94,.82,.68),tunnel);
vec3 c=tint.rgb*light*depth;
float alpha=1.;
float detail=1.-smoothstep(16.,65.,length(eye));
if(tint.a>8.5){
vec2 q=2.*plate-1.;
float radius=length(q);
float mark=tint.a>9.5?max(abs(q.x)-.56,abs(q.y)-.145):min(max(abs(q.y-.31+abs(q.x)),abs(q.x)-.34),max(abs(q.x),abs(q.y+.05)-.45))-.107;
vec3 led=tint.a>9.5?vec3(1.,.04,.012):vec3(.014,.964,.509);
c=mix(vec3(.085,.091,.088),led,(1.-smoothstep(.76,.92,radius))*.29);
c+=led*(1.-smoothstep(.0,.11,mark));
}else if(tint.a>7.5){
float grooves=local.x*97.;
float ridges=cos(grooves*6.283)*(1.-smoothstep(.2,.8,fwidth(grooves)));
float panel=abs(fract(local.x*3.)-.5);
float seam=1.-smoothstep(.004,.016+fwidth(panel),panel);
c*=.81+detail*(.106*ridges-.24*seam);
c+=vec3(.12,.107,.081)*smoothstep(.35,.5,abs(plate.y-.5));
}else if(tint.a>6.5)c=texture2D(signs,plate).rgb*(local.z < -8.?.79:(daylight?.95:1.04));
else if(tint.a>4.5){
float groove=local.x*97.;
float rib=cos(groove*6.283)*(1.-smoothstep(.2,.8,fwidth(groove)));
c*=.93+.18*rib;
c+=vec3(.22,.203,.174)*smoothstep(.445,.499,abs(plate.x-.5))*depth;
c*=N.y>.9?1.18:.57;
if(N.y>.9){
float width=clamp(.5*fwidth(plate.y),.012,.35);
float nose=smoothstep(.932-width,.932+width,plate.y);
c=mix(c,vec3(.97,.684,.111)*depth,nose*detail);
}
}else if(tint.a>3.5){
vec3 r=reflect(-V,n);
float sky=smoothstep(.03,.39,r.y);
float edge=pow(1.-clamp(dot(n,V),0.,1.),4.);
c=mix(c,horizonColor(r),.22+.47*sky);
alpha=.24+.28*sky+.44*edge;
}else if(tint.a>1.5){
vec2 st=(abs(n.y)>.5?local.xz:vec2(local.x+local.z,local.y))*vec2(1.05,2.4);
vec2 fw=max(fwidth(st),vec2(.001));
vec2 joint=1.-smoothstep(vec2(0.),fw+.006,abs(fract(st+.5)-.5));
float noise=fract(52.982*fract(dot(floor(st*149.),vec2(.06711,.00584))));
c*=1.+(noise-.5)*.16*(1.-smoothstep(.004,.012,max(fw.x,fw.y)));
if(tint.a<2.5)c*=1.-.24*max(joint.x,joint.y)*detail;
else {


float runoff=sin(local.x*123.+sin(local.z*.71))*sin(local.x*53.);
float oxidation=sin(local.z*1.63+local.x*2.7)*sin(local.z*2.66-local.x*1.82);
c*=.95+(.063*runoff+.057*oxidation+.043*cos(local.x*13.))*detail;
c+=vec3(.017,.039,.028)*oxidation*detail;
}
}else if(tint.a>.5)c=tint.rgb*1.35;
else{
float spec=pow(max(0.,dot(n,normalize(V+sunVector))),52.);
c+=sun*spec*.47;
if(tint.r>.25&&local.y<1.17){
float rail=local.y-.5*local.z;
float strip=exp(-11.*abs(rail-1.51))+exp(-21.*abs(rail-1.03));
c+=(vec3(.37,.349,.307)*strip+.14*pow(abs(n.y),3.))*depth;
}
c+=vec3(.27,.19,.12)*lamps*pow(abs(dot(n,V)),8.)*depth;
if(abs(tint.r-.28)<.001 && abs(n.x)<.1 && local.z< -1.6 && local.z> -9.3 && local.y<1.){
float seam=abs(fract(local.z*.76)-.5);
c*=1.-.26*detail*(1.-smoothstep(.001,.008+fwidth(seam),seam));

vec2 slope=toEye.yz/max(.015,abs(toEye.x));
for(int i=0;i<${p};i++){
if(i>=occupants)break;
vec4 r=riders[i];
float dx=r.x-local.x;
if(dx*toEye.x<=0.||abs(dx)>1.65)continue;
vec2 uv=(local.yz-r.yz-abs(dx)*slope)/r.w;
float body=length(vec2(uv.x-clamp(uv.x,.18,1.42),uv.y));
float head=length(uv-vec2(1.66,0.));
float shape=min(body-.17,head-.12);
float blur=.12+abs(dx)*.19;
vec3 coat=mix(vec3(.128,.15,.18),coats[i],smoothstep(.77,1.,uv.x));
c=mix(c,coat*depth,.56*(1.-smoothstep(-blur,blur,shape))*detail);
}
}
}
gl_FragColor=vec4(airlight(eye,c),alpha);
}`});u.forceSinglePass=!0;const r=new P(d,u);r.rotation.y=l.yaw,r.position.set(l.x,t(l.x,l.z)+.01,l.z),c?r.renderOrder=F.entryGlass:r.layers.enable(1),n==="behind"&&(e.sham??(e.sham=[])).push(r),e.group.add(r),e.concourse.push(r);const{own:m}=a[l.code];m&&n==="solid"&&(r.onBeforeRender=(D,I,v)=>{const y=v.isOrthographicCamera||v.position.distanceTo(r.position)<N;d.setDrawRange(y?m.from:0,y?1/0:m.to)})}const s=()=>{e.nearStairs=void 0,O(e).catch(()=>{setTimeout(()=>{e.nearStairs=s},2e4)})};e.nearStairs=s}function K(e){if(!e.riding)return;const t=e.entrance,a=x[t.code],o=a.occupants.value;if(o>=p)return;a.occupants.value++;const s=e.px-t.x,l=e.pz-t.z,n=Math.cos(t.yaw),d=Math.sin(t.yaw),c=a.riders.value;c[4*o]=s*n-l*d,c[4*o+1]=e.y-(b(t.x,t.z)+.01),c[4*o+2]=s*d+l*n,c[4*o+3]=e.size,a.coats.value.set(e.coat,o*3)}function U(e){for(const t of Object.values(x))t.occupants.value=0;z.value=e/i.seconds%1}export{J as m,K as r,U as s};
