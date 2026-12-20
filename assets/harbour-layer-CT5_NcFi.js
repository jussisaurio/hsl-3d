const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ship-card-D-OnFl8b.js","assets/ship-details-DoP9Et-2.js","assets/ais-feed-CrXzDH7w.js","assets/ship-card-DeN-GYk-.css"])))=>i.map(i=>d[i]);
import{f as Q,O as ot,b as at,_ as rt}from"./index-Dsag-Uqr.js";import{m as T,f as ct,s as ft}from"./ais-feed-CrXzDH7w.js";import{b0 as lt,a8 as tt,cg as et,cf as ut,cr as J,cu as it,C as nt,cv as dt,D as ht,cw as pt,aa as mt,ab as K}from"./core-p8pmgOef.js";function xt(){const i=new lt(1,1);i.rotateX(-Math.PI/2);const r=new tt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{waveTime:ot,daylight:Q},vertexShader:`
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
}`}),e=new et(i,r,T);e.count=0,e.instanceColor=new ut(new Float32Array(T*3),3).setUsage(J),e.frustumCulled=!1,e.visible=!1,e.instanceMatrix.setUsage(J);const o=new it,u=new nt;function M(c,m){if(c.speed<.7||m>2600||Math.cos((c.fix.course-c.angle)*Math.PI/180)<.85)return;const n=c.angle*Math.PI/180,z=Math.min(210,c.speed*16+c.width*1.6),U=.47*c.length+.5*z;o.position.set(c.x-Math.sin(n)*U,.03,c.z+Math.cos(n)*U),o.rotation.y=-n,o.scale.set(c.width*1.85+z*.48,1,z),o.updateMatrix(),e.setMatrixAt(e.count,o.matrix),e.setColorAt(e.count++,u.setRGB(Math.min(1,(c.speed-.7)*.23)*Math.max(0,Math.min(1,(2600-m)/800)),0,0))}function w(){e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}function p(){e.dispose(),i.dispose(),r.dispose()}return{mesh:e,add:M,finish:w,dispose:p}}const q=1164,H=1592,Z=6480,V=64,gt=600;function vt(i){const r=i.trail??(i.trail={values:new Float64Array(4*V),next:0,size:0}),e=r.next*4;r.values[e]=i.interrupted?-i.fix.time:i.fix.time,i.interrupted=!1,r.values[e+1]=i.gpsX,r.values[e+2]=i.gpsZ,r.values[e+3]=i.fix.speed??NaN,r.next=(r.next+1)%V,r.size<V&&r.size++}function Ut(i,r){const e=[],o=i.trail;if(o)for(let u=o.size;u>0;u--){const M=(o.next-u+V)%V*4,w=Math.abs(o.values[M]);w>=r-gt&&w<=r&&e.push({time:w,breakAfter:o.values[M]<0,x:o.values[M+1],z:o.values[M+2],speed:Number.isFinite(o.values[M+3])?o.values[M+3]:null})}return e.push({time:i.fix.time,x:i.gpsX,z:i.gpsZ,speed:i.fix.speed}),e}function Lt(i,r){const e=r.time-i.time;return!i.breakAfter&&e>0&&e<=75&&Math.hypot(i.x-r.x,i.z-r.z)<=30+e*Math.min(26,3+Math.max(i.speed??22,r.speed??22))}function Nt(i,r){const e=Z/r,o=Math.max(q-Z/2,Math.min(q+Z/2-e,((i==null?void 0:i.x)??q)-e/2)),u=Math.max(H-Z/2,Math.min(H+Z/2-e,((i==null?void 0:i.z)??H)-e/2));return{left:o,top:u,width:e}}const W=Math.PI/180;function st(i=""){return i=i.toUpperCase().replace(/^M\/?S\s+/,"").trim(),/^(SUOMENLINNA (II|2)|SUOKKI|EHRENSV(A|Ä|AE)RD|TOR)$/.test(i)}function yt(i){const{length:r,width:e,type:o}=i;if(!st(i.name)&&!(!r||!e||r<7||r>400||e<2||e>64||r/e<1.6||r/e>12))return o>=60&&o<=69&&r>=80?"liner":o>=70&&o<=89?o>=80?"tanker":"cargo":o===52||o===31||o===32?"tug":o===36?"sail":r>=55?"utility":"launch"}function Mt(i,r){if(i.length>55)return!1;for(const e of r){const o=e.x-i.x,u=e.z-i.z;if(o*o+u*u<2025)return!0}return!1}function bt(i,r,e){if(i.fix&&i.fix.time>=r.time)return;const[o,u]=e(r.lat,r.lon);!Number.isFinite(o)||!Number.isFinite(u)||(i.fix&&vt(i),i.gpsX=o,i.gpsZ=u,i.fix=r,i.changed=!0)}function wt(i,r){const e=i.fix,o=i.meta,u=e.heading??(e.speed>.6?e.course:null)??i.bearing;if(!Number.isFinite(u))return!1;i.bearing=u;const M=Math.sin(u*W),w=Math.cos(u*W),p=(o.a-o.b)*.5,c=(o.d-o.c)*.5,m=Math.max(0,r-e.time),n=e.course!==null&&e.speed>.3&&e.speed<=25&&e.status!==5&&e.status!==1,z=n?e.speed*Math.min(m,8):0,U=i.gpsX+p*M+c*w+z*Math.sin(e.course*W),I=i.gpsZ-p*w+c*M-z*Math.cos(e.course*W);if(i.changed){i.changed=!1;const C=r-i.updated<.6&&r>=i.updated&&Math.hypot(i.x-U,i.z-I)<80;i.dx=C?i.x-U:0,i.dz=C?i.z-I:0,i.turn=C?(i.angle-u+540)%360-180:0,i.start=r}const P=Math.max(0,1-(r-i.start)/2);return i.x=U+i.dx*P*P,i.z=I+i.dz*P*P,i.angle=(u+i.turn*P*P+360)%360,i.speed=n?e.speed*Math.min(1,Math.max(0,8-m)):0,i.updated=r,!0}const zt={liner:[190,32],cargo:[160,25],tanker:[160,25],tug:[30,11],launch:[28,7],sail:[26,6],utility:[75,16]},A=15723744,G=11780032,$=7634557,N=1385520,Y=10108468,kt=15430194,X=2178386;function It(i,r){const[e,o]=zt[i],u=[],M=[],w=[];let p=0;function c([t,s,a],d,g){s>p&&(p=s),u.push(t,s,a),M.push(d>>16,d>>8&255,d&255,g)}function m(t,s,a,d,g,y=0){const h=u.length/3;c(t,g,y),c(s,g,y),c(a,g,y),c(d,g,y),w.push(h,h+1,h+2,h,h+2,h+3)}function n(t,s,a,d,g,y,h,_=0,E=0,S=h){const b=(L,B)=>[[t-d/2,s+L,a+B-y/2],[t+d/2,s+L,a+B-y/2],[t+d/2,s+L,a+B+y/2],[t-d/2,s+L,a+B+y/2]],D=b(0,0),O=b(g,E);for(let L=0;L<4;L++){const B=(L+1)%4;m(D[L],D[B],O[B],O[L],h,_)}m(...O,S),r&&m(...D,h)}function z(t,s,a,d,g,y,h){const _=d-t,E=g-a,S=Math.ceil(Math.hypot(_,E)/h),b=(O,L)=>[t+O*_,s+L*y,a+O*E];for(const O of[.52,1])m(b(0,O-.075),b(1,O-.075),b(1,O),b(0,O),A);const D=.05*y/Math.hypot(_,E);for(let O=0;O<=S;O++){const L=O/S;m(b(L-D,0),b(L+D,0),b(L+D,1),b(L-D,1),G)}}function U(t,s){const a=(h,_,E)=>{const S=(b,D)=>[t*14.93+h*b,_,s+E*D];return[S(-.45,-1),S(.45,-1),S(1,-.72),S(1,.72),S(.45,1),S(-.45,1),S(-1,.72),S(-1,-.72)]},d=a(.56,18.65,5.2),g=a(1.05,19.77,6),y=a(.68,20.72,4.7);for(let h=0;h<8;h++){const _=(h+1)%8;m(d[h],d[_],g[_],g[h],kt),m(g[h],g[_],y[_],y[h],16751175)}for(const h of[d,y])m(h[0],h[1],h[2],h[7],A),m(h[7],h[2],h[3],h[6],A),m(h[6],h[3],h[4],h[5],A);n(t*15.88,19.7,s,.17,.14,8.6,N),n(t*15.76,20.07,s,.17,.25,6.6,X,1)}function I(t,s,a,d,g,y,h=d,_=0){const E=r?10:5,S=(b,D)=>[t+(D?h:d)*Math.cos(2*Math.PI*b/E),s+D*g,a+(D?h:d)*Math.sin(2*Math.PI*b/E)];for(let b=0;b<E;b++)if(m(S(b,0),S(b+1,0),S(b+1,1),S(b,1),y,_),h>0){const D=u.length/3;c([t,s+g,a],y,_),c(S(b,1),y,_),c(S(b+1,1),y,_),w.push(D,D+1,D+2)}}function P(t,s,a){if(n(0,s,t,.026*a,a,.026*a,A),!!r){for(const d of[.34,.61,.8])n(0,s+d*a,t,Math.min(o*.79,(1-d)*a*.46),.022*a,.05*a,A);n(0,s+a,t,.05*a,.045*a,.05*a,16770754,3)}}const C=i==="liner",j=i==="cargo"||i==="tanker",R=i==="tug",x=i==="utility",k=i==="sail",v=C?10:j?9:R?2.45:x?5.8:1.75,F=r?[[-.5,.002,.82,.22],[-.485,.17,.55,.16],[-.46,.38,.38,.1],[-.425,.62,.22,.05],[-.37,.84,.12,.02],[-.3,.96,.04,0],[-.21,1,.02,0],[.26,1,.02,0],[.41,.97,.07,0],[.474,.9,.2,0],[.5,.76,.35,0]]:[[-.5,.002,.65,.22],[-.43,.61,.22,.05],[-.3,.96,.04,0],[.4,.97,.07,0],[.5,.76,.35,0]];function f(t,s,a){const[d,g,y,h]=F[t];return[s*g*o*.5*(1-y*(1-a)),v*a*(1+h),e*(d-d*.064*(1-a)*y)]}const l=r?[[-.5,.06,Y,0],[.06,.14,N,0],[.14,.72,C||k?A:N,C||k?0:5],[.72,1,C?A:N,C?2:5]]:[[-.5,.14,Y,0],[.14,1,C||k?A:N,C||k?0:5]];C&&l.splice(r?2:1,1,[.14,.43,A,0],[.43,.63,N,5],[.63,r?.72:1,A,0]);for(let t=1;t<F.length;t++){for(const s of[-1,1])for(const[a,d,g,y]of l)m(f(t-1,s,a),f(t,s,a),f(t,s,d),f(t-1,s,d),g,y);m(f(t-1,-1,1),f(t-1,1,1),f(t,1,1),f(t,-1,1),$,7)}for(const t of[0,F.length-1])for(const[s,a,d,g]of l)m(f(t,-1,s),f(t,1,s),f(t,1,a),f(t,-1,a),d,g);if(C){if(n(0,10,9,29,9,154,A,6,0,$),n(0,19,6,27.8,2.4,144,X,1),n(0,21.4,6,29.3,.6,145,A),n(0,22,6,27.8,6,141,A,6,0,$),n(0,28,2,27,2.4,128,X,1),n(0,30.4,2,28,.55,129,A,0,0,10198418),n(0,28,-63,31.7,2.2,9,X,1,-1.3),n(0,30.2,-64.3,32,.5,9.5,A),n(0,31,34,11,7,13,N,5,3),n(0,38,37,11.3,1.8,13.3,N),P(-53,30.95,9),r){for(const t of[-1,1]){for(let s=0;s<6;s++){const a=-36+s*16;n(t*14,18.3,a,.5,3.8,14,G),U(t,a);for(const d of[-5,5])n(t*14.9,20.65,a+d,.17,1.4,.32,G)}z(t*13.8,30.95,-61,t*13.8,66,1.08,2.7),z(t*14.25,19,78,t*14.25,85.8,1,2),z(t*13.6,28,66.1,t*13.6,76.4,1,2),I(t*3,39.8,37,1.75,1.3,N),n(t*6,10.62,-78,2,1.35,3,G),n(t*15.65,29.5,-68,.5,.5,.75,t<0?16726048:4390811,3),I(t*8,30.95,-30,1.45,1.75,A),I(t*8,32.7,-30,1.45,.95,A,.48);for(let s=0;s<3;s++)n(t*11,31,5+s*4,2,1.2,3,G);for(let s=0;s<12;s++)n(t*5.55,36.8,31+s,.15,.75,.47,N);for(const s of[13,16,25,28])n(t*(s<20?14.52:13.92),s,6,.08,.23,s<20?145:137,G)}z(-14.25,19,85.8,14.25,85.8,1,2),z(-13.6,28,76.4,13.6,76.4,1,2),z(-13.8,30.95,66,13.8,66,1.08,2.7),n(0,30.95,55,14,1.4,13,A),n(0,32.35,55,13,1.3,12,X,1),n(0,33.65,55,14,.32,13,A),n(0,31,-12,7,1.7,26,A),n(0,32.7,-12,6,.8,25,X,1),n(0,10,87,19,.6,5,G),P(-86,11.8,6)}}else if(j)if(n(0,9,51,17,11,16,A,6),n(0,20,51,24,2.6,13,X,1,-.8),n(0,22.6,50.2,24.5,.5,14,A),n(-4,9,66,6,16,7,N,5),n(-4,25,66,6,1.5,7,N),P(48,23.1,8),i==="cargo"){const t=[9323572,5862265,3361376,2254184,11558729,10394757];for(let s=0;s<8;s++){const a=-49+12*s,d=2.6*(s===0?2:s%3===0?4:3),g=r?8:1;for(let y=0;y<g;y++)n((y-(g-1)/2)*2.46,9,a,r?2.41:19.6,d,11.8,t[(s*5+y*3)%6],4)}}else{for(let t=0;t<7;t++)n(0,9,-49+13*t,19,.55,11,Y);if(n(0,9.5,-6,2,1.3,110,G),r)for(const t of[-1,1])for(let s=0;s<9;s++)I(6*t,9.55,-51+s*11,1.1,.5,G)}else{const t=x?2.8:R?1.9:1.55,s=R?-3:x?-11:0;if(n(0,v,s,.73*o,t,.46*e,A,x?6:8),n(0,v+t,s-e*.09,.82*o,t,.23*e,X,1,-t*.23),n(0,v+t*2,s-e*.09-t*.23,.87*o,.18*t,.25*e,A),P(s-e*.1,v+t*2.18,k?23:t*2.7),k)r&&n(0,v+5,s+4,.22,.25,13,G);else{for(const a of[-1,1])if(n(a*o*.21,v+t,s+e*.16,.13*o,1.6*t,.11*e,N,5,.3),r){const d=a*.46*o,g=t*.46;z(d,v,-.26*e,d,.36*e,g,1.75),z(d,v,.36*e,a*.37*o,.493*e,g,1.75),z(d,v,-.26*e,a*.35*o,-.39*e,g,1.75),n(a*o*.21,v+t*2.6,s+e*.16+.3,.14*o,.14*t,.115*e,N),I(a*o*.25,v,e*.39,.17*t,.48*t,N),n(a*o*.25,v+.48*t,e*.39,.45*t,.08*t,.43*t,G);for(let y=0;y<8;y++)n(a*.49*o,v*.55,e*(-.22+y*.065),.22,.72,.44,N);n(a*o*.41,v+t*1.7,s-e*.1,.26,.24,.25,a<0?16725287:5177219,3)}r&&(z(-.37*o,v,.493*e,.37*o,.493*e,t*.46,1.75),n(0,v,e*.32,o*.36,t*.34,e*.11,G),n(0,v+t*.34,e*.32,o*.37,t*.08,e*.115,N),n(0,v+t*2.18,s-.05*e,.35,.55,.35,G),n(0,v+t*2.18+.55,s-.05*e,o*.38,.17,.23,A))}}return{length:e,beam:o,airDraft:p,positions:new Float32Array(u),finish:new Uint8Array(M),indices:new Uint16Array(w)}}function At(){return new tt({side:ht,uniforms:{daylight:Q},vertexShader:`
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
    ${at}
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
}`})}function Ft(i,r){const e=new Map,o=new Map,u=new Map,M=[],w=At(),p=new it,c=new nt,m=new dt;i.add(m);const n=xt();m.add(n.mesh);function z(x,k){const v=x+(k?1:0);let F=o.get(v);if(F)return F;const f=It(x,k),l=new mt;l.setAttribute("position",new K(f.positions,3)),l.setAttribute("finish",new K(f.finish,4)),l.setIndex(new K(f.indices,1));const t=new et(l,w,T);return t.layers.enable(2),t.frustumCulled=!1,t.count=0,t.instanceMatrix.setUsage(J),m.add(t),F={mesh:t,instances:[],length:f.length,width:f.beam,airDraft:f.airDraft},o.set(v,F),F}function U(x){let k=e.get(x.mmsi);if(!k){if(e.size>=T)return;k={visible:!1,meta:u.get(x.mmsi)},e.set(x.mmsi,k)}bt(k,x,r)}function I(x){u.size>=T*2&&u.delete(u.keys().next().value),u.set(x.mmsi,x);const k=e.get(x.mmsi);k&&(k.meta=x)}function P(x,k,v=Date.now()/1e3){if(!e.size)return;n.mesh.count=0,M.length=0;for(const f of k)f.mode==="ferry"&&M.push(f);for(const{mesh:f}of o.values())f.count=0;const F=x.position;for(const[f,l]of e){if(l.visible=!1,!l.fix||!ct(l.fix,v)){e.delete(f);continue}const t=l.meta;if(!t||(l.model!==t&&(l.model=t,l.kind=yt(t),l.length=t.length,l.width=t.width,l.changed=!0),!l.kind||!wt(l,v)||Mt(l,M)))continue;const s=Math.hypot(F.x-l.x,F.y,F.z-l.z);if(s>Math.min(8e3,Math.max(1500,l.length*80)))continue;l.near=s<Math.max(250,l.length*6)*(l.near?1.18:1);const{mesh:a,instances:d,length:g,width:y,airDraft:h}=z(l.kind,l.near),_=l.length/g,E=Math.sqrt(_*l.width/y),S=v*1.1+f%149;l.airDraft=h*E,p.scale.set(l.width/y,E,_),p.position.set(l.x,.045*Math.sin(S),l.z),p.rotation.set(.08*Math.cos(S)/l.length,-l.angle*Math.PI/180,.054*Math.sin(.71*S)/l.width,"YXZ"),p.updateMatrix(),d[a.count]=l,a.setMatrixAt(a.count,p.matrix);const b=/VIKING/.test(t.name)||f%5===1;c.setRGB(b?.64:.105,b?.15:.225,b?.13:.315),a.setColorAt(a.count++,c),l.visible=!0,n.add(l,s)}n.finish();for(const{mesh:f}of o.values())f.visible=f.count>0,f.visible&&(f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0)}function C(x,k,v,F){if(!e.size)return;const f=new pt;f.setFromCamera({x:k,y:v},x),f.near=x.near,f.far=x.far;const l=[];let t,s;for(const{mesh:a,instances:d}of o.values())if(!(!a.visible||!a.count)){a.computeBoundingSphere(),l.length=0,a.raycast(f,l);for(const g of l)g.distance>=f.far||g.point.y<0||(f.far=g.distance,t=d[g.instanceId],s=g.point)}if(t!=null&&t.visible&&!(F!=null&&F(x.position,s)))return t}function j(){e.clear(),u.clear(),n.mesh.count=0,n.finish();for(const{mesh:x}of o.values())x.count=0,x.visible=!1}function R(){j(),m.removeFromParent();for(const{mesh:x}of o.values())x.geometry.dispose(),x.dispose();o.clear(),w.dispose(),n.dispose()}return{tracks:e,onLocation:U,onMetadata:I,update:P,pick:C,clear:j,dispose:R}}function St(i,r){const e=[r(60.16725,24.95579),r(60.14927,24.98389)],o=new WeakMap;return function(M,w){var x,k;const p=M.hfp;if(!p||p.line!=="19"||w-p.time>240)return;let c=o.get(M);if((!c||w<c.checked||w-c.checked>35)&&(c={checked:-1/0,matched:-1/0},o.set(M,c)),w-c.checked<.25)return;if(c.checked=w,w-c.matched>240&&(c.id=void 0),c.report!==p&&w-p.time<16)for(const[v,F]of i){const f=F.fix;if(!(!f||Math.abs(f.time-p.time)>.75||F.interrupted)&&!(v!==230985490&&!st((x=F.meta)==null?void 0:x.name))){if(Math.hypot(F.gpsX-p.x,F.gpsZ-p.z)>4){c.id===v&&(c.id=void 0);continue}c.report=p,c.id!==v||p.time-c.matched>35?(c.id=v,c.confirmed=!1):p.time-c.matched>=2&&(c.confirmed=!0),c.matched=p.time;break}}if(!c.id||!c.confirmed)return;const m=i.get(c.id),n=m==null?void 0:m.fix;if(!n||m.interrupted||n.heading==null||n.speed==null||n.speed>3)return;const z=M.points.at(-1),U=w-n.time;if(w-p.time<8||U<2.5||U>12||n.time<=z.time||n.time-z.time>25)return;const I=p.to==="Kauppatori"?e[0]:(k=p.to)!=null&&k.startsWith("Suomenlinna")?e[1]:null;if(!I)return;const[P,C]=I,j=m.gpsX,R=m.gpsZ;if(!(Math.hypot(P-j,C-R)>=50||Math.hypot(P-p.x,C-p.z)>=65)&&!(Math.hypot(z.x-j,z.z-R)>4*(n.time-z.time)+4))return n}}function Ct(i,r,e=document,o=ft){const u=Ft(i,r);let M,w=!1,p,c;function m(){return p?(p=null,c==null||c.dispose(),c=null,!0):!1}const n={ships:u,ferry:St(u.tracks,r),status:"waiting",panel:!1,id:null,priority:null,explicit:!1,dismiss:m,inspect(I,P,C,j,R){const x=u.pick(I,P,C,j);if(!x)return m();if(m(),n.id=x.fix.mmsi,n.selectHull)return n.selectHull(x),!0;const k=p={vessel:x};return rt(async()=>{const{shipCard:v}=await import("./ship-card-D-OnFl8b.js");return{shipCard:v}},__vite__mapDeps([0,1,2,3])).then(({shipCard:v})=>{p===k&&(c=v(x,I,m,(F,f)=>{p!==k||!x.visible||(m(),R(F,x,u.tracks,f))}))}).catch(()=>{p===k&&m()}),!0},update(I,P,C){if(u.update(I,P,C),!p)return;const{vessel:j}=p;!j.visible||u.tracks.get(j.fix.mmsi)!==j?m():c==null||c.update()},dispose(){w||(w=!0,m(),e.removeEventListener("visibilitychange",U),M==null||M(),u.dispose())}};function z(){for(const I of u.tracks.values())I.interrupted=!0}function U(){M&&z(),M==null||M(),M=null,n.status="waiting",e.hidden||(M=o({takePriority(){const I=n.priority;return n.priority=null,u.tracks.has(I)?I:null},onLocation:u.onLocation,onMetadata:u.onMetadata,onStatus:I=>{n.status==="stream"&&I!=="stream"&&z(),n.status=I}}))}return e.addEventListener("visibilitychange",U),U(),n}const Ot=Object.freeze(Object.defineProperty({__proto__:null,harbourLayer:Ct},Symbol.toStringTag,{value:"Module"}));export{H as a,Ot as b,Nt as c,q as e,Ct as h,Lt as l,Ut as r,Z as s};
