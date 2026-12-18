import{m as T,f as tt,s as et}from"./ais-feed-B_AbHdkb.js";import{b0 as st,a8 as $,cg as H,cf as nt,cq as Z,cr as Y,C as J,cs as ot,D as it,aa as at,ab as q}from"./core-DudhUuZ5.js";import{f as Q,G as rt,b as ct}from"./index-B7GJRyGB.js";import"./three-BODjcqbo.js";import"/hsl-3d/assets/data-e9d7f069789d0eaaf04eed6e.js";import"./vehicle-model-B8rGWMq5.js";function lt(){const o=new st(1,1);o.rotateX(-Math.PI/2);const d=new $({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{waveTime:rt,daylight:Q},vertexShader:`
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
}`}),e=new H(o,d,T);e.count=0,e.instanceColor=new nt(new Float32Array(T*3),3).setUsage(Z),e.frustumCulled=!1,e.visible=!1,e.instanceMatrix.setUsage(Z);const a=new Y,f=new J;function w(p,g){if(p.speed<.7||g>2600||Math.cos((p.fix.course-p.angle)*Math.PI/180)<.85)return;const n=p.angle*Math.PI/180,I=Math.min(210,p.speed*16+p.width*1.6),E=.47*p.length+.5*I;a.position.set(p.x-Math.sin(n)*E,.03,p.z+Math.cos(n)*E),a.rotation.y=-n,a.scale.set(p.width*1.85+I*.48,1,I),a.updateMatrix(),e.setMatrixAt(e.count,a.matrix),e.setColorAt(e.count++,f.setRGB(Math.min(1,(p.speed-.7)*.23)*Math.max(0,Math.min(1,(2600-g)/800)),0,0))}function j(){e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}function k(){e.dispose(),o.dispose(),d.dispose()}return{mesh:e,add:w,finish:j,dispose:k}}const _=Math.PI/180;function ft(o){const d=o.name.toUpperCase().replace(/^M\/?S\s+/,"").trim(),{length:e,width:a,type:f}=o;if(!/^(SUOMENLINNA (II|2)|SUOKKI|EHRENSV(A|Ä|AE)RD|TOR)$/.test(d)&&!(!e||!a||e<7||e>400||a<2||a>64||e/a<1.6||e/a>12))return f>=60&&f<=69&&e>=80?"liner":f>=70&&f<=89?f>=80?"tanker":"cargo":f===52||f===31||f===32?"tug":f===36?"sail":e>=55?"utility":"launch"}function ut(o,d){if(o.length>55)return!1;for(const e of d){const a=e.x-o.x,f=e.z-o.z;if(a*a+f*f<2025)return!0}return!1}function dt(o,d,e){if(o.fix&&o.fix.time>=d.time)return;const[a,f]=e(d.lat,d.lon);!Number.isFinite(a)||!Number.isFinite(f)||(o.gpsX=a,o.gpsZ=f,o.fix=d,o.changed=!0)}function ht(o,d){const e=o.fix,a=o.meta,f=e.heading??(e.speed>.6?e.course:null)??o.bearing;if(!Number.isFinite(f))return!1;o.bearing=f;const w=Math.sin(f*_),j=Math.cos(f*_),k=(a.a-a.b)*.5,p=(a.d-a.c)*.5,g=Math.max(0,d-e.time),n=e.course!==null&&e.speed>.3&&e.speed<=25&&e.status!==5&&e.status!==1,I=n?e.speed*Math.min(g,8):0,E=o.gpsX+k*w+p*j+I*Math.sin(e.course*_),B=o.gpsZ-k*j+p*w-I*Math.cos(e.course*_);if(o.changed){o.changed=!1;const F=d-o.updated<.6&&d>=o.updated&&Math.hypot(o.x-E,o.z-B)<80;o.dx=F?o.x-E:0,o.dz=F?o.z-B:0,o.turn=F?(o.angle-f+540)%360-180:0,o.start=d}const G=Math.max(0,1-(d-o.start)/2);return o.x=E+o.dx*G*G,o.z=B+o.dz*G*G,o.angle=(f+o.turn*G*G+360)%360,o.speed=n?e.speed*Math.min(1,Math.max(0,8-g)):0,o.updated=d,!0}const mt={liner:[190,32],cargo:[160,25],tanker:[160,25],tug:[30,11],launch:[28,7],sail:[26,6],utility:[75,16]},x=15723744,O=11780032,K=7634557,D=1385520,W=10108468,pt=15430194,R=2178386;function gt(o,d){const[e,a]=mt[o],f=[],w=[],j=[];let k=0;function p([t,s,i],l,h){s>k&&(k=s),f.push(t,s,i),w.push(l>>16,l>>8&255,l&255,h)}function g(t,s,i,l,h,u=0){const c=f.length/3;p(t,h,u),p(s,h,u),p(i,h,u),p(l,h,u),j.push(c,c+1,c+2,c,c+2,c+3)}function n(t,s,i,l,h,u,c,M=0,P=0,z=c){const y=(U,V)=>[[t-l/2,s+U,i+V-u/2],[t+l/2,s+U,i+V-u/2],[t+l/2,s+U,i+V+u/2],[t-l/2,s+U,i+V+u/2]],C=y(0,0),L=y(h,P);for(let U=0;U<4;U++){const V=(U+1)%4;g(C[U],C[V],L[V],L[U],c,M)}g(...L,z),d&&g(...C,c)}function I(t,s,i,l,h,u,c){const M=l-t,P=h-i,z=Math.ceil(Math.hypot(M,P)/c),y=(L,U)=>[t+L*M,s+U*u,i+L*P];for(const L of[.52,1])g(y(0,L-.075),y(1,L-.075),y(1,L),y(0,L),x);const C=.05*u/Math.hypot(M,P);for(let L=0;L<=z;L++){const U=L/z;g(y(U-C,0),y(U+C,0),y(U+C,1),y(U-C,1),O)}}function E(t,s){const i=(c,M,P)=>{const z=(y,C)=>[t*14.93+c*y,M,s+P*C];return[z(-.45,-1),z(.45,-1),z(1,-.72),z(1,.72),z(.45,1),z(-.45,1),z(-1,.72),z(-1,-.72)]},l=i(.56,18.65,5.2),h=i(1.05,19.77,6),u=i(.68,20.72,4.7);for(let c=0;c<8;c++){const M=(c+1)%8;g(l[c],l[M],h[M],h[c],pt),g(h[c],h[M],u[M],u[c],16751175)}for(const c of[l,u])g(c[0],c[1],c[2],c[7],x),g(c[7],c[2],c[3],c[6],x),g(c[6],c[3],c[4],c[5],x);n(t*15.88,19.7,s,.17,.14,8.6,D),n(t*15.76,20.07,s,.17,.25,6.6,R,1)}function B(t,s,i,l,h,u,c=l,M=0){const P=d?10:5,z=(y,C)=>[t+(C?c:l)*Math.cos(2*Math.PI*y/P),s+C*h,i+(C?c:l)*Math.sin(2*Math.PI*y/P)];for(let y=0;y<P;y++)if(g(z(y,0),z(y+1,0),z(y+1,1),z(y,1),u,M),c>0){const C=f.length/3;p([t,s+h,i],u,M),p(z(y,1),u,M),p(z(y+1,1),u,M),j.push(C,C+1,C+2)}}function G(t,s,i){if(n(0,s,t,.026*i,i,.026*i,x),!!d){for(const l of[.34,.61,.8])n(0,s+l*i,t,Math.min(a*.79,(1-l)*i*.46),.022*i,.05*i,x);n(0,s+i,t,.05*i,.045*i,.05*i,16770754,3)}}const F=o==="liner",X=o==="cargo"||o==="tanker",b=o==="tug",S=o==="utility",N=o==="sail",m=F?10:X?9:b?2.45:S?5.8:1.75,v=d?[[-.5,.002,.82,.22],[-.485,.17,.55,.16],[-.46,.38,.38,.1],[-.425,.62,.22,.05],[-.37,.84,.12,.02],[-.3,.96,.04,0],[-.21,1,.02,0],[.26,1,.02,0],[.41,.97,.07,0],[.474,.9,.2,0],[.5,.76,.35,0]]:[[-.5,.002,.65,.22],[-.43,.61,.22,.05],[-.3,.96,.04,0],[.4,.97,.07,0],[.5,.76,.35,0]];function r(t,s,i){const[l,h,u,c]=v[t];return[s*h*a*.5*(1-u*(1-i)),m*i*(1+c),e*(l-l*.064*(1-i)*u)]}const A=d?[[-.5,.06,W,0],[.06,.14,D,0],[.14,.72,F||N?x:D,F||N?0:5],[.72,1,F?x:D,F?2:5]]:[[-.5,.14,W,0],[.14,1,F||N?x:D,F||N?0:5]];F&&A.splice(d?2:1,1,[.14,.43,x,0],[.43,.63,D,5],[.63,d?.72:1,x,0]);for(let t=1;t<v.length;t++){for(const s of[-1,1])for(const[i,l,h,u]of A)g(r(t-1,s,i),r(t,s,i),r(t,s,l),r(t-1,s,l),h,u);g(r(t-1,-1,1),r(t-1,1,1),r(t,1,1),r(t,-1,1),K,7)}for(const t of[0,v.length-1])for(const[s,i,l,h]of A)g(r(t,-1,s),r(t,1,s),r(t,1,i),r(t,-1,i),l,h);if(F){if(n(0,10,9,29,9,154,x,6,0,K),n(0,19,6,27.8,2.4,144,R,1),n(0,21.4,6,29.3,.6,145,x),n(0,22,6,27.8,6,141,x,6,0,K),n(0,28,2,27,2.4,128,R,1),n(0,30.4,2,28,.55,129,x,0,0,10198418),n(0,28,-63,31.7,2.2,9,R,1,-1.3),n(0,30.2,-64.3,32,.5,9.5,x),n(0,31,34,11,7,13,D,5,3),n(0,38,37,11.3,1.8,13.3,D),G(-53,30.95,9),d){for(const t of[-1,1]){for(let s=0;s<6;s++){const i=-36+s*16;n(t*14,18.3,i,.5,3.8,14,O),E(t,i);for(const l of[-5,5])n(t*14.9,20.65,i+l,.17,1.4,.32,O)}I(t*13.8,30.95,-61,t*13.8,66,1.08,2.7),I(t*14.25,19,78,t*14.25,85.8,1,2),I(t*13.6,28,66.1,t*13.6,76.4,1,2),B(t*3,39.8,37,1.75,1.3,D),n(t*6,10.62,-78,2,1.35,3,O),n(t*15.65,29.5,-68,.5,.5,.75,t<0?16726048:4390811,3),B(t*8,30.95,-30,1.45,1.75,x),B(t*8,32.7,-30,1.45,.95,x,.48);for(let s=0;s<3;s++)n(t*11,31,5+s*4,2,1.2,3,O);for(let s=0;s<12;s++)n(t*5.55,36.8,31+s,.15,.75,.47,D);for(const s of[13,16,25,28])n(t*(s<20?14.52:13.92),s,6,.08,.23,s<20?145:137,O)}I(-14.25,19,85.8,14.25,85.8,1,2),I(-13.6,28,76.4,13.6,76.4,1,2),I(-13.8,30.95,66,13.8,66,1.08,2.7),n(0,30.95,55,14,1.4,13,x),n(0,32.35,55,13,1.3,12,R,1),n(0,33.65,55,14,.32,13,x),n(0,31,-12,7,1.7,26,x),n(0,32.7,-12,6,.8,25,R,1),n(0,10,87,19,.6,5,O),G(-86,11.8,6)}}else if(X)if(n(0,9,51,17,11,16,x,6),n(0,20,51,24,2.6,13,R,1,-.8),n(0,22.6,50.2,24.5,.5,14,x),n(-4,9,66,6,16,7,D,5),n(-4,25,66,6,1.5,7,D),G(48,23.1,8),o==="cargo"){const t=[9323572,5862265,3361376,2254184,11558729,10394757];for(let s=0;s<8;s++){const i=-49+12*s,l=2.6*(s===0?2:s%3===0?4:3),h=d?8:1;for(let u=0;u<h;u++)n((u-(h-1)/2)*2.46,9,i,d?2.41:19.6,l,11.8,t[(s*5+u*3)%6],4)}}else{for(let t=0;t<7;t++)n(0,9,-49+13*t,19,.55,11,W);if(n(0,9.5,-6,2,1.3,110,O),d)for(const t of[-1,1])for(let s=0;s<9;s++)B(6*t,9.55,-51+s*11,1.1,.5,O)}else{const t=S?2.8:b?1.9:1.55,s=b?-3:S?-11:0;if(n(0,m,s,.73*a,t,.46*e,x,S?6:8),n(0,m+t,s-e*.09,.82*a,t,.23*e,R,1,-t*.23),n(0,m+t*2,s-e*.09-t*.23,.87*a,.18*t,.25*e,x),G(s-e*.1,m+t*2.18,N?23:t*2.7),N)d&&n(0,m+5,s+4,.22,.25,13,O);else{for(const i of[-1,1])if(n(i*a*.21,m+t,s+e*.16,.13*a,1.6*t,.11*e,D,5,.3),d){const l=i*.46*a,h=t*.46;I(l,m,-.26*e,l,.36*e,h,1.75),I(l,m,.36*e,i*.37*a,.493*e,h,1.75),I(l,m,-.26*e,i*.35*a,-.39*e,h,1.75),n(i*a*.21,m+t*2.6,s+e*.16+.3,.14*a,.14*t,.115*e,D),B(i*a*.25,m,e*.39,.17*t,.48*t,D),n(i*a*.25,m+.48*t,e*.39,.45*t,.08*t,.43*t,O);for(let u=0;u<8;u++)n(i*.49*a,m*.55,e*(-.22+u*.065),.22,.72,.44,D);n(i*a*.41,m+t*1.7,s-e*.1,.26,.24,.25,i<0?16725287:5177219,3)}d&&(I(-.37*a,m,.493*e,.37*a,.493*e,t*.46,1.75),n(0,m,e*.32,a*.36,t*.34,e*.11,O),n(0,m+t*.34,e*.32,a*.37,t*.08,e*.115,D),n(0,m+t*2.18,s-.05*e,.35,.55,.35,O),n(0,m+t*2.18+.55,s-.05*e,a*.38,.17,.23,x))}}return{length:e,beam:a,airDraft:k,positions:new Float32Array(f),finish:new Uint8Array(w),indices:new Uint16Array(j)}}function xt(){return new $({side:it,uniforms:{daylight:Q},vertexShader:`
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
    ${ct}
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
}`})}function vt(o,d){const e=new Map,a=new Map,f=new Map,w=[],j=xt(),k=new Y,p=new J,g=new ot;o.add(g);const n=lt();g.add(n.mesh);function I(b,S){const N=b+(S?1:0);let m=a.get(N);if(m)return m;const v=gt(b,S),r=new at;r.setAttribute("position",new q(v.positions,3)),r.setAttribute("finish",new q(v.finish,4)),r.setIndex(new q(v.indices,1));const A=new H(r,j,T);return A.layers.enable(2),A.frustumCulled=!1,A.count=0,A.instanceMatrix.setUsage(Z),g.add(A),m={mesh:A,length:v.length,width:v.beam,airDraft:v.airDraft},a.set(N,m),m}function E(b){let S=e.get(b.mmsi);if(!S){if(e.size>=T)return;S={visible:!1,meta:f.get(b.mmsi)},e.set(b.mmsi,S)}dt(S,b,d)}function B(b){f.size>=T*2&&f.delete(f.keys().next().value),f.set(b.mmsi,b);const S=e.get(b.mmsi);S&&(S.meta=b)}function G(b,S,N=Date.now()/1e3){if(!e.size)return;n.mesh.count=0,w.length=0;for(const v of S)v.mode==="ferry"&&w.push(v);for(const{mesh:v}of a.values())v.count=0;const m=b.position;for(const[v,r]of e){if(r.visible=!1,!r.fix||!tt(r.fix,N)){e.delete(v);continue}const A=r.meta;if(!A||(r.model!==A&&(r.model=A,r.kind=ft(A),r.length=A.length,r.width=A.width,r.changed=!0),!r.kind||!ht(r,N)||ut(r,w)))continue;const t=Math.hypot(m.x-r.x,m.y,m.z-r.z);if(t>Math.min(8e3,Math.max(1500,r.length*80)))continue;r.near=t<Math.max(250,r.length*6)*(r.near?1.18:1);const{mesh:s,length:i,width:l,airDraft:h}=I(r.kind,r.near),u=r.length/i,c=Math.sqrt(u*r.width/l),M=N*1.1+v%149;r.airDraft=h*c,k.scale.set(r.width/l,c,u),k.position.set(r.x,.045*Math.sin(M),r.z),k.rotation.set(.08*Math.cos(M)/r.length,-r.angle*Math.PI/180,.054*Math.sin(.71*M)/r.width,"YXZ"),k.updateMatrix(),s.setMatrixAt(s.count,k.matrix);const P=/VIKING/.test(A.name)||v%5===1;p.setRGB(P?.64:.105,P?.15:.225,P?.13:.315),s.setColorAt(s.count++,p),r.visible=!0,n.add(r,t)}n.finish();for(const{mesh:v}of a.values())v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0,v.instanceColor.needsUpdate=!0)}function F(){e.clear(),f.clear(),n.mesh.count=0,n.finish();for(const{mesh:b}of a.values())b.count=0,b.visible=!1}function X(){F(),g.removeFromParent();for(const{mesh:b}of a.values())b.geometry.dispose(),b.dispose();a.clear(),j.dispose(),n.dispose()}return{tracks:e,onLocation:E,onMetadata:B,update:G,clear:F,dispose:X}}function kt(o,d,e=document,a=et){const f=vt(o,d);let w,j=!1;const k={ships:f,status:"waiting",panel:!1,id:null,explicit:!1,update:f.update,dispose(){j||(j=!0,e.removeEventListener("visibilitychange",p),w==null||w(),f.dispose())}};function p(){w==null||w(),w=null,k.status="waiting",e.hidden||(w=a({onLocation:f.onLocation,onMetadata:f.onMetadata,onStatus:g=>{k.status=g}}))}return e.addEventListener("visibilitychange",p),p(),k}export{kt as harbourLayer};
