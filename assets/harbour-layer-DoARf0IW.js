const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ship-card-D-OnFl8b.js","assets/ship-details-DoP9Et-2.js","assets/ais-feed-CrXzDH7w.js","assets/ship-card-DeN-GYk-.css"])))=>i.map(i=>d[i]);
import{f as Q,H as it,b as ot,_ as at}from"./index-D8W-qWRI.js";import{m as X,f as rt,s as ct}from"./ais-feed-CrXzDH7w.js";import{b0 as lt,a8 as tt,cg as et,cf as ft,cr as J,cu as st,C as nt,cv as ut,D as ht,cw as dt,aa as pt,ab as q}from"./core-p8pmgOef.js";function mt(){const s=new lt(1,1);s.rotateX(-Math.PI/2);const r=new tt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{waveTime:it,daylight:Q},vertexShader:`
varying vec2 st;
varying float power;
void main(){
st=position.xz+vec2(0.,.5);
power=instanceColor.r;
gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
}`,fragmentShader:`
uniform bool daylight;
uniform float waveTime;
varying float power;
varying vec2 st;
float hash(vec2 p){
vec3 a=fract(vec3(p.xyx)*.1031);
a+=dot(a,a.yzx+33.33);
return fract((a.x+a.y)*a.z);
}
float noise(vec2 p){
vec2 i=floor(p),f=fract(p);
f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
void main(){
vec2 p=st*vec2(32.,74.)-vec2(0.,waveTime*3.);
float spray=noise(p)+.5*noise(p*2.7);
float edge=abs(st.x)-st.y*.37-.075+(spray-.75)*.048;
float crest=exp(-abs(edge)*43.);
float churn=exp(-abs(abs(st.x)-.052)/(.045+.16*st.y))*(1.-st.y);
float foam=(.43*crest+churn)*spray*power*smoothstep(0.,.09,st.y)*(1.-smoothstep(.34,1.,st.y));
gl_FragColor=vec4(daylight?vec3(.8,.95,.94):vec3(.34,.48,.56),min(.82,foam));
}`}),e=new et(s,r,X);e.count=0,e.instanceColor=new ft(new Float32Array(X*3),3).setUsage(J),e.frustumCulled=!1,e.visible=!1,e.instanceMatrix.setUsage(J);const o=new st,c=new nt;function M(x,v){if(x.speed<.7||v>2600||Math.cos((x.fix.course-x.angle)*Math.PI/180)<.85)return;const i=x.angle*Math.PI/180,I=Math.min(210,x.speed*16+x.width*1.6),N=.47*x.length+.5*I;o.position.set(x.x-Math.sin(i)*N,.03,x.z+Math.cos(i)*N),o.rotation.y=-i,o.scale.set(x.width*1.85+I*.48,1,I),o.updateMatrix(),e.setMatrixAt(e.count,o.matrix),e.setColorAt(e.count++,c.setRGB(Math.min(1,(x.speed-.7)*.23)*Math.max(0,Math.min(1,(2600-v)/800)),0,0))}function P(){e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}function A(){e.dispose(),s.dispose(),r.dispose()}return{mesh:e,add:M,finish:P,dispose:A}}const K=1164,W=1592,V=6480,Z=64,xt=600;function vt(s){const r=s.trail??(s.trail={values:new Float64Array(4*Z),next:0,size:0}),e=r.next*4;r.values[e]=s.interrupted?-s.fix.time:s.fix.time,s.interrupted=!1,r.values[e+1]=s.gpsX,r.values[e+2]=s.gpsZ,r.values[e+3]=s.fix.speed??NaN,r.next=(r.next+1)%Z,r.size<Z&&r.size++}function _t(s,r){const e=[],o=s.trail;if(o)for(let c=o.size;c>0;c--){const M=(o.next-c+Z)%Z*4,P=Math.abs(o.values[M]);P>=r-xt&&P<=r&&e.push({time:P,breakAfter:o.values[M]<0,x:o.values[M+1],z:o.values[M+2],speed:Number.isFinite(o.values[M+3])?o.values[M+3]:null})}return e.push({time:s.fix.time,x:s.gpsX,z:s.gpsZ,speed:s.fix.speed}),e}function Dt(s,r){const e=r.time-s.time;return!s.breakAfter&&e>0&&e<=75&&Math.hypot(s.x-r.x,s.z-r.z)<=30+e*Math.min(26,3+Math.max(s.speed??22,r.speed??22))}function Ut(s,r){const e=V/r,o=Math.max(K-V/2,Math.min(K+V/2-e,((s==null?void 0:s.x)??K)-e/2)),c=Math.max(W-V/2,Math.min(W+V/2-e,((s==null?void 0:s.z)??W)-e/2));return{left:o,top:c,width:e}}const H=Math.PI/180;function gt(s){const r=s.name.toUpperCase().replace(/^M\/?S\s+/,"").trim(),{length:e,width:o,type:c}=s;if(!/^(SUOMENLINNA (II|2)|SUOKKI|EHRENSV(A|Ä|AE)RD|TOR)$/.test(r)&&!(!e||!o||e<7||e>400||o<2||o>64||e/o<1.6||e/o>12))return c>=60&&c<=69&&e>=80?"liner":c>=70&&c<=89?c>=80?"tanker":"cargo":c===52||c===31||c===32?"tug":c===36?"sail":e>=55?"utility":"launch"}function yt(s,r){if(s.length>55)return!1;for(const e of r){const o=e.x-s.x,c=e.z-s.z;if(o*o+c*c<2025)return!0}return!1}function Mt(s,r,e){if(s.fix&&s.fix.time>=r.time)return;const[o,c]=e(r.lat,r.lon);!Number.isFinite(o)||!Number.isFinite(c)||(s.fix&&vt(s),s.gpsX=o,s.gpsZ=c,s.fix=r,s.changed=!0)}function bt(s,r){const e=s.fix,o=s.meta,c=e.heading??(e.speed>.6?e.course:null)??s.bearing;if(!Number.isFinite(c))return!1;s.bearing=c;const M=Math.sin(c*H),P=Math.cos(c*H),A=(o.a-o.b)*.5,x=(o.d-o.c)*.5,v=Math.max(0,r-e.time),i=e.course!==null&&e.speed>.3&&e.speed<=25&&e.status!==5&&e.status!==1,I=i?e.speed*Math.min(v,8):0,N=s.gpsX+A*M+x*P+I*Math.sin(e.course*H),z=s.gpsZ-A*P+x*M-I*Math.cos(e.course*H);if(s.changed){s.changed=!1;const S=r-s.updated<.6&&r>=s.updated&&Math.hypot(s.x-N,s.z-z)<80;s.dx=S?s.x-N:0,s.dz=S?s.z-z:0,s.turn=S?(s.angle-c+540)%360-180:0,s.start=r}const D=Math.max(0,1-(r-s.start)/2);return s.x=N+s.dx*D*D,s.z=z+s.dz*D*D,s.angle=(c+s.turn*D*D+360)%360,s.speed=i?e.speed*Math.min(1,Math.max(0,8-v)):0,s.updated=r,!0}const wt={liner:[190,32],cargo:[160,25],tanker:[160,25],tug:[30,11],launch:[28,7],sail:[26,6],utility:[75,16]},b=15723744,E=11780032,$=7634557,L=1385520,Y=10108468,zt=15430194,R=2178386;function kt(s,r){const[e,o]=wt[s],c=[],M=[],P=[];let A=0;function x([t,n,a],f,d){n>A&&(A=n),c.push(t,n,a),M.push(f>>16,f>>8&255,f&255,d)}function v(t,n,a,f,d,m=0){const h=c.length/3;x(t,d,m),x(n,d,m),x(a,d,m),x(f,d,m),P.push(h,h+1,h+2,h,h+2,h+3)}function i(t,n,a,f,d,m,h,F=0,O=0,k=h){const y=(U,T)=>[[t-f/2,n+U,a+T-m/2],[t+f/2,n+U,a+T-m/2],[t+f/2,n+U,a+T+m/2],[t-f/2,n+U,a+T+m/2]],_=y(0,0),j=y(d,O);for(let U=0;U<4;U++){const T=(U+1)%4;v(_[U],_[T],j[T],j[U],h,F)}v(...j,k),r&&v(..._,h)}function I(t,n,a,f,d,m,h){const F=f-t,O=d-a,k=Math.ceil(Math.hypot(F,O)/h),y=(j,U)=>[t+j*F,n+U*m,a+j*O];for(const j of[.52,1])v(y(0,j-.075),y(1,j-.075),y(1,j),y(0,j),b);const _=.05*m/Math.hypot(F,O);for(let j=0;j<=k;j++){const U=j/k;v(y(U-_,0),y(U+_,0),y(U+_,1),y(U-_,1),E)}}function N(t,n){const a=(h,F,O)=>{const k=(y,_)=>[t*14.93+h*y,F,n+O*_];return[k(-.45,-1),k(.45,-1),k(1,-.72),k(1,.72),k(.45,1),k(-.45,1),k(-1,.72),k(-1,-.72)]},f=a(.56,18.65,5.2),d=a(1.05,19.77,6),m=a(.68,20.72,4.7);for(let h=0;h<8;h++){const F=(h+1)%8;v(f[h],f[F],d[F],d[h],zt),v(d[h],d[F],m[F],m[h],16751175)}for(const h of[f,m])v(h[0],h[1],h[2],h[7],b),v(h[7],h[2],h[3],h[6],b),v(h[6],h[3],h[4],h[5],b);i(t*15.88,19.7,n,.17,.14,8.6,L),i(t*15.76,20.07,n,.17,.25,6.6,R,1)}function z(t,n,a,f,d,m,h=f,F=0){const O=r?10:5,k=(y,_)=>[t+(_?h:f)*Math.cos(2*Math.PI*y/O),n+_*d,a+(_?h:f)*Math.sin(2*Math.PI*y/O)];for(let y=0;y<O;y++)if(v(k(y,0),k(y+1,0),k(y+1,1),k(y,1),m,F),h>0){const _=c.length/3;x([t,n+d,a],m,F),x(k(y,1),m,F),x(k(y+1,1),m,F),P.push(_,_+1,_+2)}}function D(t,n,a){if(i(0,n,t,.026*a,a,.026*a,b),!!r){for(const f of[.34,.61,.8])i(0,n+f*a,t,Math.min(o*.79,(1-f)*a*.46),.022*a,.05*a,b);i(0,n+a,t,.05*a,.045*a,.05*a,16770754,3)}}const S=s==="liner",G=s==="cargo"||s==="tanker",B=s==="tug",p=s==="utility",w=s==="sail",g=S?10:G?9:B?2.45:p?5.8:1.75,C=r?[[-.5,.002,.82,.22],[-.485,.17,.55,.16],[-.46,.38,.38,.1],[-.425,.62,.22,.05],[-.37,.84,.12,.02],[-.3,.96,.04,0],[-.21,1,.02,0],[.26,1,.02,0],[.41,.97,.07,0],[.474,.9,.2,0],[.5,.76,.35,0]]:[[-.5,.002,.65,.22],[-.43,.61,.22,.05],[-.3,.96,.04,0],[.4,.97,.07,0],[.5,.76,.35,0]];function u(t,n,a){const[f,d,m,h]=C[t];return[n*d*o*.5*(1-m*(1-a)),g*a*(1+h),e*(f-f*.064*(1-a)*m)]}const l=r?[[-.5,.06,Y,0],[.06,.14,L,0],[.14,.72,S||w?b:L,S||w?0:5],[.72,1,S?b:L,S?2:5]]:[[-.5,.14,Y,0],[.14,1,S||w?b:L,S||w?0:5]];S&&l.splice(r?2:1,1,[.14,.43,b,0],[.43,.63,L,5],[.63,r?.72:1,b,0]);for(let t=1;t<C.length;t++){for(const n of[-1,1])for(const[a,f,d,m]of l)v(u(t-1,n,a),u(t,n,a),u(t,n,f),u(t-1,n,f),d,m);v(u(t-1,-1,1),u(t-1,1,1),u(t,1,1),u(t,-1,1),$,7)}for(const t of[0,C.length-1])for(const[n,a,f,d]of l)v(u(t,-1,n),u(t,1,n),u(t,1,a),u(t,-1,a),f,d);if(S){if(i(0,10,9,29,9,154,b,6,0,$),i(0,19,6,27.8,2.4,144,R,1),i(0,21.4,6,29.3,.6,145,b),i(0,22,6,27.8,6,141,b,6,0,$),i(0,28,2,27,2.4,128,R,1),i(0,30.4,2,28,.55,129,b,0,0,10198418),i(0,28,-63,31.7,2.2,9,R,1,-1.3),i(0,30.2,-64.3,32,.5,9.5,b),i(0,31,34,11,7,13,L,5,3),i(0,38,37,11.3,1.8,13.3,L),D(-53,30.95,9),r){for(const t of[-1,1]){for(let n=0;n<6;n++){const a=-36+n*16;i(t*14,18.3,a,.5,3.8,14,E),N(t,a);for(const f of[-5,5])i(t*14.9,20.65,a+f,.17,1.4,.32,E)}I(t*13.8,30.95,-61,t*13.8,66,1.08,2.7),I(t*14.25,19,78,t*14.25,85.8,1,2),I(t*13.6,28,66.1,t*13.6,76.4,1,2),z(t*3,39.8,37,1.75,1.3,L),i(t*6,10.62,-78,2,1.35,3,E),i(t*15.65,29.5,-68,.5,.5,.75,t<0?16726048:4390811,3),z(t*8,30.95,-30,1.45,1.75,b),z(t*8,32.7,-30,1.45,.95,b,.48);for(let n=0;n<3;n++)i(t*11,31,5+n*4,2,1.2,3,E);for(let n=0;n<12;n++)i(t*5.55,36.8,31+n,.15,.75,.47,L);for(const n of[13,16,25,28])i(t*(n<20?14.52:13.92),n,6,.08,.23,n<20?145:137,E)}I(-14.25,19,85.8,14.25,85.8,1,2),I(-13.6,28,76.4,13.6,76.4,1,2),I(-13.8,30.95,66,13.8,66,1.08,2.7),i(0,30.95,55,14,1.4,13,b),i(0,32.35,55,13,1.3,12,R,1),i(0,33.65,55,14,.32,13,b),i(0,31,-12,7,1.7,26,b),i(0,32.7,-12,6,.8,25,R,1),i(0,10,87,19,.6,5,E),D(-86,11.8,6)}}else if(G)if(i(0,9,51,17,11,16,b,6),i(0,20,51,24,2.6,13,R,1,-.8),i(0,22.6,50.2,24.5,.5,14,b),i(-4,9,66,6,16,7,L,5),i(-4,25,66,6,1.5,7,L),D(48,23.1,8),s==="cargo"){const t=[9323572,5862265,3361376,2254184,11558729,10394757];for(let n=0;n<8;n++){const a=-49+12*n,f=2.6*(n===0?2:n%3===0?4:3),d=r?8:1;for(let m=0;m<d;m++)i((m-(d-1)/2)*2.46,9,a,r?2.41:19.6,f,11.8,t[(n*5+m*3)%6],4)}}else{for(let t=0;t<7;t++)i(0,9,-49+13*t,19,.55,11,Y);if(i(0,9.5,-6,2,1.3,110,E),r)for(const t of[-1,1])for(let n=0;n<9;n++)z(6*t,9.55,-51+n*11,1.1,.5,E)}else{const t=p?2.8:B?1.9:1.55,n=B?-3:p?-11:0;if(i(0,g,n,.73*o,t,.46*e,b,p?6:8),i(0,g+t,n-e*.09,.82*o,t,.23*e,R,1,-t*.23),i(0,g+t*2,n-e*.09-t*.23,.87*o,.18*t,.25*e,b),D(n-e*.1,g+t*2.18,w?23:t*2.7),w)r&&i(0,g+5,n+4,.22,.25,13,E);else{for(const a of[-1,1])if(i(a*o*.21,g+t,n+e*.16,.13*o,1.6*t,.11*e,L,5,.3),r){const f=a*.46*o,d=t*.46;I(f,g,-.26*e,f,.36*e,d,1.75),I(f,g,.36*e,a*.37*o,.493*e,d,1.75),I(f,g,-.26*e,a*.35*o,-.39*e,d,1.75),i(a*o*.21,g+t*2.6,n+e*.16+.3,.14*o,.14*t,.115*e,L),z(a*o*.25,g,e*.39,.17*t,.48*t,L),i(a*o*.25,g+.48*t,e*.39,.45*t,.08*t,.43*t,E);for(let m=0;m<8;m++)i(a*.49*o,g*.55,e*(-.22+m*.065),.22,.72,.44,L);i(a*o*.41,g+t*1.7,n-e*.1,.26,.24,.25,a<0?16725287:5177219,3)}r&&(I(-.37*o,g,.493*e,.37*o,.493*e,t*.46,1.75),i(0,g,e*.32,o*.36,t*.34,e*.11,E),i(0,g+t*.34,e*.32,o*.37,t*.08,e*.115,L),i(0,g+t*2.18,n-.05*e,.35,.55,.35,E),i(0,g+t*2.18+.55,n-.05*e,o*.38,.17,.23,b))}}return{length:e,beam:o,airDraft:A,positions:new Float32Array(c),finish:new Uint8Array(M),indices:new Uint16Array(P)}}function At(){return new tt({side:ht,uniforms:{daylight:Q},vertexShader:`
attribute vec4 finish;
varying vec3 p,local;
flat varying vec3 paint;
flat varying float kind;
void main(){
local=position;
kind=finish.a;
paint=kind==5.?instanceColor:finish.rgb/255.;
vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
p=world.xyz;
gl_Position=projectionMatrix*viewMatrix*world;
}`,fragmentShader:`
uniform bool daylight;
    ${ot}
varying vec3 p,local;
flat varying vec3 paint;
flat varying float kind;
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
vec3 view=cameraPosition-p;
vec3 sun=vec3(.62,.54,.42)*max(0.,dot(n,sunVector));
vec3 c=paint*(daylight?vec3(.54,.62,.7)+sun+.19*n.y:vec3(.21,.32,.49)+.13*n.y);
if(kind==3.) c=paint;
if(kind==4.){
float u=local.x+local.z;
c*=1.-.19*step(.6,fract(u*4.))*(1.-smoothstep(.06,.18,fwidth(u)));
c*=.77+.23*smoothstep(.03,.12,fract((local.y-9.)/2.6));
}
if(kind==7.) c*=.9+.08*cos(local.x*14.)*(1.-smoothstep(.10,.33,fwidth(local.x)));
if(kind==1.||kind==2.||kind==6.||kind==8.){

vec2 st=kind==8.?vec2((local.z+local.x)/1.52,(local.y-1.82)/1.68):
vec2((local.z+local.x)/(kind==1.?1.45:2.5), (local.y-10.)/3.);
vec2 cell=abs(fract(st)-.5);
vec2 blur=min(vec2(.49),.5*fwidth(st)+.001);
float mask=kind==1.?1.-smoothstep(.462-blur.x,.462+blur.x,cell.x):
kind==2.?1.-smoothstep(.14-blur.x,.14+blur.x,length(cell)):
(1.-smoothstep(.24-blur.x,.24+blur.x,cell.x))*(1.-smoothstep(.22-blur.y,.22+blur.y,cell.y));
float rnd=fract(52.982*fract(dot(floor(st),vec2(.06711,.005837))));
vec3 reflection=reflect(-normalize(view),n);
vec3 pane=vec3(.075,.166,.208)+vec3(.27,.29,.31)*smoothstep(-.45,.52,reflection.y);
pane*=.82+.30*rnd;
if(kind==6.||kind==8.) {

float edge=max(cell.x-.24,cell.y-.22);
float aa=max(blur.x,blur.y);
c*=.77+.23*smoothstep(-aa,.045+aa,edge);
mask*=1.-.24*smoothstep(-.075-aa,aa,edge);
}
if(!daylight){
float lit=step(kind==1.?.22:.48,rnd);
pane=.4*pane+vec3(1.,.71,.41)*lit*(.7+.3*rnd);
}
c=mix(c,pane,mask);
}
c*=.58+.42*smoothstep(.0,.75,p.y);
gl_FragColor=vec4(airlight(view,c),1.);
}`})}function It(s,r){const e=new Map,o=new Map,c=new Map,M=[],P=At(),A=new st,x=new nt,v=new ut;s.add(v);const i=mt();v.add(i.mesh);function I(p,w){const g=p+(w?1:0);let C=o.get(g);if(C)return C;const u=kt(p,w),l=new pt;l.setAttribute("position",new q(u.positions,3)),l.setAttribute("finish",new q(u.finish,4)),l.setIndex(new q(u.indices,1));const t=new et(l,P,X);return t.layers.enable(2),t.frustumCulled=!1,t.count=0,t.instanceMatrix.setUsage(J),v.add(t),C={mesh:t,instances:[],length:u.length,width:u.beam,airDraft:u.airDraft},o.set(g,C),C}function N(p){let w=e.get(p.mmsi);if(!w){if(e.size>=X)return;w={visible:!1,meta:c.get(p.mmsi)},e.set(p.mmsi,w)}Mt(w,p,r)}function z(p){c.size>=X*2&&c.delete(c.keys().next().value),c.set(p.mmsi,p);const w=e.get(p.mmsi);w&&(w.meta=p)}function D(p,w,g=Date.now()/1e3){if(!e.size)return;i.mesh.count=0,M.length=0;for(const u of w)u.mode==="ferry"&&M.push(u);for(const{mesh:u}of o.values())u.count=0;const C=p.position;for(const[u,l]of e){if(l.visible=!1,!l.fix||!rt(l.fix,g)){e.delete(u);continue}const t=l.meta;if(!t||(l.model!==t&&(l.model=t,l.kind=gt(t),l.length=t.length,l.width=t.width,l.changed=!0),!l.kind||!bt(l,g)||yt(l,M)))continue;const n=Math.hypot(C.x-l.x,C.y,C.z-l.z);if(n>Math.min(8e3,Math.max(1500,l.length*80)))continue;l.near=n<Math.max(250,l.length*6)*(l.near?1.18:1);const{mesh:a,instances:f,length:d,width:m,airDraft:h}=I(l.kind,l.near),F=l.length/d,O=Math.sqrt(F*l.width/m),k=g*1.1+u%149;l.airDraft=h*O,A.scale.set(l.width/m,O,F),A.position.set(l.x,.045*Math.sin(k),l.z),A.rotation.set(.08*Math.cos(k)/l.length,-l.angle*Math.PI/180,.054*Math.sin(.71*k)/l.width,"YXZ"),A.updateMatrix(),f[a.count]=l,a.setMatrixAt(a.count,A.matrix);const y=/VIKING/.test(t.name)||u%5===1;x.setRGB(y?.64:.105,y?.15:.225,y?.13:.315),a.setColorAt(a.count++,x),l.visible=!0,i.add(l,n)}i.finish();for(const{mesh:u}of o.values())u.visible=u.count>0,u.visible&&(u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0)}function S(p,w,g,C){if(!e.size)return;const u=new dt;u.setFromCamera({x:w,y:g},p),u.near=p.near,u.far=p.far;const l=[];let t,n;for(const{mesh:a,instances:f}of o.values())if(!(!a.visible||!a.count)){a.computeBoundingSphere(),l.length=0,a.raycast(u,l);for(const d of l)d.distance>=u.far||d.point.y<0||(u.far=d.distance,t=f[d.instanceId],n=d.point)}if(t!=null&&t.visible&&!(C!=null&&C(p.position,n)))return t}function G(){e.clear(),c.clear(),i.mesh.count=0,i.finish();for(const{mesh:p}of o.values())p.count=0,p.visible=!1}function B(){G(),v.removeFromParent();for(const{mesh:p}of o.values())p.geometry.dispose(),p.dispose();o.clear(),P.dispose(),i.dispose()}return{tracks:e,onLocation:N,onMetadata:z,update:D,pick:S,clear:G,dispose:B}}function Ft(s,r,e=document,o=ct){const c=It(s,r);let M,P=!1,A,x;function v(){return A?(A=null,x==null||x.dispose(),x=null,!0):!1}const i={ships:c,status:"waiting",panel:!1,id:null,priority:null,explicit:!1,dismiss:v,inspect(z,D,S,G,B){const p=c.pick(z,D,S,G);if(!p)return v();if(v(),i.id=p.fix.mmsi,i.selectHull)return i.selectHull(p),!0;const w=A={vessel:p};return at(async()=>{const{shipCard:g}=await import("./ship-card-D-OnFl8b.js");return{shipCard:g}},__vite__mapDeps([0,1,2,3])).then(({shipCard:g})=>{A===w&&(x=g(p,z,v,(C,u)=>{A!==w||!p.visible||(v(),B(C,p,c.tracks,u))}))}).catch(()=>{A===w&&v()}),!0},update(z,D,S){if(c.update(z,D,S),!A)return;const{vessel:G}=A;!G.visible||c.tracks.get(G.fix.mmsi)!==G?v():x==null||x.update()},dispose(){P||(P=!0,v(),e.removeEventListener("visibilitychange",N),M==null||M(),c.dispose())}};function I(){for(const z of c.tracks.values())z.interrupted=!0}function N(){M&&I(),M==null||M(),M=null,i.status="waiting",e.hidden||(M=o({takePriority(){const z=i.priority;return i.priority=null,c.tracks.has(z)?z:null},onLocation:c.onLocation,onMetadata:c.onMetadata,onStatus:z=>{i.status==="stream"&&z!=="stream"&&I(),i.status=z}}))}return e.addEventListener("visibilitychange",N),N(),i}const Lt=Object.freeze(Object.defineProperty({__proto__:null,harbourLayer:Ft},Symbol.toStringTag,{value:"Module"}));export{W as a,Lt as b,Ut as c,K as e,Ft as h,Dt as l,_t as r,V as s};
