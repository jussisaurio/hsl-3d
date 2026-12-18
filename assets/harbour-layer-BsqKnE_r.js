import{m as T,f as ie,s as oe}from"./ais-feed-CrXzDH7w.js";import{b0 as ae,a8 as Q,cg as ee,cf as re,cq as J,cu as te,C as se,cv as ce,D as le,aa as fe,ab as K}from"./core-CL2RstfI.js";import{f as ne,G as ue,b as he}from"./index-Dyd0RaYE.js";function de(){const s=new ae(1,1);s.rotateX(-Math.PI/2);const r=new Q({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{waveTime:ue,daylight:ne},vertexShader:`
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
}`}),e=new ee(s,r,T);e.count=0,e.instanceColor=new re(new Float32Array(T*3),3).setUsage(J),e.frustumCulled=!1,e.visible=!1,e.instanceMatrix.setUsage(J);const o=new te,c=new se;function x(g,m){if(g.speed<.7||m>2600||Math.cos((g.fix.course-g.angle)*Math.PI/180)<.85)return;const i=g.angle*Math.PI/180,A=Math.min(210,g.speed*16+g.width*1.6),B=.47*g.length+.5*A;o.position.set(g.x-Math.sin(i)*B,.03,g.z+Math.cos(i)*B),o.rotation.y=-i,o.scale.set(g.width*1.85+A*.48,1,A),o.updateMatrix(),e.setMatrixAt(e.count,o.matrix),e.setColorAt(e.count++,c.setRGB(Math.min(1,(g.speed-.7)*.23)*Math.max(0,Math.min(1,(2600-m)/800)),0,0))}function I(){e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}function w(){e.dispose(),s.dispose(),r.dispose()}return{mesh:e,add:x,finish:I,dispose:w}}const W=1164,$=1592,X=6480,V=64,pe=600;function me(s){const r=s.trail??(s.trail={values:new Float64Array(4*V),next:0,size:0}),e=r.next*4;r.values[e]=s.interrupted?-s.fix.time:s.fix.time,s.interrupted=!1,r.values[e+1]=s.gpsX,r.values[e+2]=s.gpsZ,r.values[e+3]=s.fix.speed??NaN,r.next=(r.next+1)%V,r.size<V&&r.size++}function Ce(s,r){const e=[],o=s.trail;if(o)for(let c=o.size;c>0;c--){const x=(o.next-c+V)%V*4,I=Math.abs(o.values[x]);I>=r-pe&&I<=r&&e.push({time:I,breakAfter:o.values[x]<0,x:o.values[x+1],z:o.values[x+2],speed:Number.isFinite(o.values[x+3])?o.values[x+3]:null})}return e.push({time:s.fix.time,x:s.gpsX,z:s.gpsZ,speed:s.fix.speed}),e}function Pe(s,r){const e=r.time-s.time;return!s.breakAfter&&e>0&&e<=75&&Math.hypot(s.x-r.x,s.z-r.z)<=30+e*Math.min(26,3+Math.max(s.speed??22,r.speed??22))}function Ue(s,r){const e=X/r,o=Math.max(W-X/2,Math.min(W+X/2-e,((s==null?void 0:s.x)??W)-e/2)),c=Math.max($-X/2,Math.min($+X/2-e,((s==null?void 0:s.z)??$)-e/2));return{left:o,top:c,width:e}}const q=Math.PI/180;function xe(s){const r=s.name.toUpperCase().replace(/^M\/?S\s+/,"").trim(),{length:e,width:o,type:c}=s;if(!/^(SUOMENLINNA (II|2)|SUOKKI|EHRENSV(A|Ä|AE)RD|TOR)$/.test(r)&&!(!e||!o||e<7||e>400||o<2||o>64||e/o<1.6||e/o>12))return c>=60&&c<=69&&e>=80?"liner":c>=70&&c<=89?c>=80?"tanker":"cargo":c===52||c===31||c===32?"tug":c===36?"sail":e>=55?"utility":"launch"}function ge(s,r){if(s.length>55)return!1;for(const e of r){const o=e.x-s.x,c=e.z-s.z;if(o*o+c*c<2025)return!0}return!1}function ve(s,r,e){if(s.fix&&s.fix.time>=r.time)return;const[o,c]=e(r.lat,r.lon);!Number.isFinite(o)||!Number.isFinite(c)||(s.fix&&me(s),s.gpsX=o,s.gpsZ=c,s.fix=r,s.changed=!0)}function ye(s,r){const e=s.fix,o=s.meta,c=e.heading??(e.speed>.6?e.course:null)??s.bearing;if(!Number.isFinite(c))return!1;s.bearing=c;const x=Math.sin(c*q),I=Math.cos(c*q),w=(o.a-o.b)*.5,g=(o.d-o.c)*.5,m=Math.max(0,r-e.time),i=e.course!==null&&e.speed>.3&&e.speed<=25&&e.status!==5&&e.status!==1,A=i?e.speed*Math.min(m,8):0,B=s.gpsX+w*x+g*I+A*Math.sin(e.course*q),_=s.gpsZ-w*I+g*x-A*Math.cos(e.course*q);if(s.changed){s.changed=!1;const D=r-s.updated<.6&&r>=s.updated&&Math.hypot(s.x-B,s.z-_)<80;s.dx=D?s.x-B:0,s.dz=D?s.z-_:0,s.turn=D?(s.angle-c+540)%360-180:0,s.start=r}const N=Math.max(0,1-(r-s.start)/2);return s.x=B+s.dx*N*N,s.z=_+s.dz*N*N,s.angle=(c+s.turn*N*N+360)%360,s.speed=i?e.speed*Math.min(1,Math.max(0,8-m)):0,s.updated=r,!0}const Me={liner:[190,32],cargo:[160,25],tanker:[160,25],tug:[30,11],launch:[28,7],sail:[26,6],utility:[75,16]},v=15723744,O=11780032,H=7634557,U=1385520,Y=10108468,be=15430194,E=2178386;function we(s,r){const[e,o]=Me[s],c=[],x=[],I=[];let w=0;function g([t,n,a],u,d){n>w&&(w=n),c.push(t,n,a),x.push(u>>16,u>>8&255,u&255,d)}function m(t,n,a,u,d,h=0){const f=c.length/3;g(t,d,h),g(n,d,h),g(a,d,h),g(u,d,h),I.push(f,f+1,f+2,f,f+2,f+3)}function i(t,n,a,u,d,h,f,z=0,j=0,k=f){const M=(P,R)=>[[t-u/2,n+P,a+R-h/2],[t+u/2,n+P,a+R-h/2],[t+u/2,n+P,a+R+h/2],[t-u/2,n+P,a+R+h/2]],S=M(0,0),L=M(d,j);for(let P=0;P<4;P++){const R=(P+1)%4;m(S[P],S[R],L[R],L[P],f,z)}m(...L,k),r&&m(...S,f)}function A(t,n,a,u,d,h,f){const z=u-t,j=d-a,k=Math.ceil(Math.hypot(z,j)/f),M=(L,P)=>[t+L*z,n+P*h,a+L*j];for(const L of[.52,1])m(M(0,L-.075),M(1,L-.075),M(1,L),M(0,L),v);const S=.05*h/Math.hypot(z,j);for(let L=0;L<=k;L++){const P=L/k;m(M(P-S,0),M(P+S,0),M(P+S,1),M(P-S,1),O)}}function B(t,n){const a=(f,z,j)=>{const k=(M,S)=>[t*14.93+f*M,z,n+j*S];return[k(-.45,-1),k(.45,-1),k(1,-.72),k(1,.72),k(.45,1),k(-.45,1),k(-1,.72),k(-1,-.72)]},u=a(.56,18.65,5.2),d=a(1.05,19.77,6),h=a(.68,20.72,4.7);for(let f=0;f<8;f++){const z=(f+1)%8;m(u[f],u[z],d[z],d[f],be),m(d[f],d[z],h[z],h[f],16751175)}for(const f of[u,h])m(f[0],f[1],f[2],f[7],v),m(f[7],f[2],f[3],f[6],v),m(f[6],f[3],f[4],f[5],v);i(t*15.88,19.7,n,.17,.14,8.6,U),i(t*15.76,20.07,n,.17,.25,6.6,E,1)}function _(t,n,a,u,d,h,f=u,z=0){const j=r?10:5,k=(M,S)=>[t+(S?f:u)*Math.cos(2*Math.PI*M/j),n+S*d,a+(S?f:u)*Math.sin(2*Math.PI*M/j)];for(let M=0;M<j;M++)if(m(k(M,0),k(M+1,0),k(M+1,1),k(M,1),h,z),f>0){const S=c.length/3;g([t,n+d,a],h,z),g(k(M,1),h,z),g(k(M+1,1),h,z),I.push(S,S+1,S+2)}}function N(t,n,a){if(i(0,n,t,.026*a,a,.026*a,v),!!r){for(const u of[.34,.61,.8])i(0,n+u*a,t,Math.min(o*.79,(1-u)*a*.46),.022*a,.05*a,v);i(0,n+a,t,.05*a,.045*a,.05*a,16770754,3)}}const D=s==="liner",Z=s==="cargo"||s==="tanker",b=s==="tug",C=s==="utility",G=s==="sail",p=D?10:Z?9:b?2.45:C?5.8:1.75,y=r?[[-.5,.002,.82,.22],[-.485,.17,.55,.16],[-.46,.38,.38,.1],[-.425,.62,.22,.05],[-.37,.84,.12,.02],[-.3,.96,.04,0],[-.21,1,.02,0],[.26,1,.02,0],[.41,.97,.07,0],[.474,.9,.2,0],[.5,.76,.35,0]]:[[-.5,.002,.65,.22],[-.43,.61,.22,.05],[-.3,.96,.04,0],[.4,.97,.07,0],[.5,.76,.35,0]];function l(t,n,a){const[u,d,h,f]=y[t];return[n*d*o*.5*(1-h*(1-a)),p*a*(1+f),e*(u-u*.064*(1-a)*h)]}const F=r?[[-.5,.06,Y,0],[.06,.14,U,0],[.14,.72,D||G?v:U,D||G?0:5],[.72,1,D?v:U,D?2:5]]:[[-.5,.14,Y,0],[.14,1,D||G?v:U,D||G?0:5]];D&&F.splice(r?2:1,1,[.14,.43,v,0],[.43,.63,U,5],[.63,r?.72:1,v,0]);for(let t=1;t<y.length;t++){for(const n of[-1,1])for(const[a,u,d,h]of F)m(l(t-1,n,a),l(t,n,a),l(t,n,u),l(t-1,n,u),d,h);m(l(t-1,-1,1),l(t-1,1,1),l(t,1,1),l(t,-1,1),H,7)}for(const t of[0,y.length-1])for(const[n,a,u,d]of F)m(l(t,-1,n),l(t,1,n),l(t,1,a),l(t,-1,a),u,d);if(D){if(i(0,10,9,29,9,154,v,6,0,H),i(0,19,6,27.8,2.4,144,E,1),i(0,21.4,6,29.3,.6,145,v),i(0,22,6,27.8,6,141,v,6,0,H),i(0,28,2,27,2.4,128,E,1),i(0,30.4,2,28,.55,129,v,0,0,10198418),i(0,28,-63,31.7,2.2,9,E,1,-1.3),i(0,30.2,-64.3,32,.5,9.5,v),i(0,31,34,11,7,13,U,5,3),i(0,38,37,11.3,1.8,13.3,U),N(-53,30.95,9),r){for(const t of[-1,1]){for(let n=0;n<6;n++){const a=-36+n*16;i(t*14,18.3,a,.5,3.8,14,O),B(t,a);for(const u of[-5,5])i(t*14.9,20.65,a+u,.17,1.4,.32,O)}A(t*13.8,30.95,-61,t*13.8,66,1.08,2.7),A(t*14.25,19,78,t*14.25,85.8,1,2),A(t*13.6,28,66.1,t*13.6,76.4,1,2),_(t*3,39.8,37,1.75,1.3,U),i(t*6,10.62,-78,2,1.35,3,O),i(t*15.65,29.5,-68,.5,.5,.75,t<0?16726048:4390811,3),_(t*8,30.95,-30,1.45,1.75,v),_(t*8,32.7,-30,1.45,.95,v,.48);for(let n=0;n<3;n++)i(t*11,31,5+n*4,2,1.2,3,O);for(let n=0;n<12;n++)i(t*5.55,36.8,31+n,.15,.75,.47,U);for(const n of[13,16,25,28])i(t*(n<20?14.52:13.92),n,6,.08,.23,n<20?145:137,O)}A(-14.25,19,85.8,14.25,85.8,1,2),A(-13.6,28,76.4,13.6,76.4,1,2),A(-13.8,30.95,66,13.8,66,1.08,2.7),i(0,30.95,55,14,1.4,13,v),i(0,32.35,55,13,1.3,12,E,1),i(0,33.65,55,14,.32,13,v),i(0,31,-12,7,1.7,26,v),i(0,32.7,-12,6,.8,25,E,1),i(0,10,87,19,.6,5,O),N(-86,11.8,6)}}else if(Z)if(i(0,9,51,17,11,16,v,6),i(0,20,51,24,2.6,13,E,1,-.8),i(0,22.6,50.2,24.5,.5,14,v),i(-4,9,66,6,16,7,U,5),i(-4,25,66,6,1.5,7,U),N(48,23.1,8),s==="cargo"){const t=[9323572,5862265,3361376,2254184,11558729,10394757];for(let n=0;n<8;n++){const a=-49+12*n,u=2.6*(n===0?2:n%3===0?4:3),d=r?8:1;for(let h=0;h<d;h++)i((h-(d-1)/2)*2.46,9,a,r?2.41:19.6,u,11.8,t[(n*5+h*3)%6],4)}}else{for(let t=0;t<7;t++)i(0,9,-49+13*t,19,.55,11,Y);if(i(0,9.5,-6,2,1.3,110,O),r)for(const t of[-1,1])for(let n=0;n<9;n++)_(6*t,9.55,-51+n*11,1.1,.5,O)}else{const t=C?2.8:b?1.9:1.55,n=b?-3:C?-11:0;if(i(0,p,n,.73*o,t,.46*e,v,C?6:8),i(0,p+t,n-e*.09,.82*o,t,.23*e,E,1,-t*.23),i(0,p+t*2,n-e*.09-t*.23,.87*o,.18*t,.25*e,v),N(n-e*.1,p+t*2.18,G?23:t*2.7),G)r&&i(0,p+5,n+4,.22,.25,13,O);else{for(const a of[-1,1])if(i(a*o*.21,p+t,n+e*.16,.13*o,1.6*t,.11*e,U,5,.3),r){const u=a*.46*o,d=t*.46;A(u,p,-.26*e,u,.36*e,d,1.75),A(u,p,.36*e,a*.37*o,.493*e,d,1.75),A(u,p,-.26*e,a*.35*o,-.39*e,d,1.75),i(a*o*.21,p+t*2.6,n+e*.16+.3,.14*o,.14*t,.115*e,U),_(a*o*.25,p,e*.39,.17*t,.48*t,U),i(a*o*.25,p+.48*t,e*.39,.45*t,.08*t,.43*t,O);for(let h=0;h<8;h++)i(a*.49*o,p*.55,e*(-.22+h*.065),.22,.72,.44,U);i(a*o*.41,p+t*1.7,n-e*.1,.26,.24,.25,a<0?16725287:5177219,3)}r&&(A(-.37*o,p,.493*e,.37*o,.493*e,t*.46,1.75),i(0,p,e*.32,o*.36,t*.34,e*.11,O),i(0,p+t*.34,e*.32,o*.37,t*.08,e*.115,U),i(0,p+t*2.18,n-.05*e,.35,.55,.35,O),i(0,p+t*2.18+.55,n-.05*e,o*.38,.17,.23,v))}}return{length:e,beam:o,airDraft:w,positions:new Float32Array(c),finish:new Uint8Array(x),indices:new Uint16Array(I)}}function ze(){return new Q({side:le,uniforms:{daylight:ne},vertexShader:`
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
    ${he}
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
}`})}function ke(s,r){const e=new Map,o=new Map,c=new Map,x=[],I=ze(),w=new te,g=new se,m=new ce;s.add(m);const i=de();m.add(i.mesh);function A(b,C){const G=b+(C?1:0);let p=o.get(G);if(p)return p;const y=we(b,C),l=new fe;l.setAttribute("position",new K(y.positions,3)),l.setAttribute("finish",new K(y.finish,4)),l.setIndex(new K(y.indices,1));const F=new ee(l,I,T);return F.layers.enable(2),F.frustumCulled=!1,F.count=0,F.instanceMatrix.setUsage(J),m.add(F),p={mesh:F,length:y.length,width:y.beam,airDraft:y.airDraft},o.set(G,p),p}function B(b){let C=e.get(b.mmsi);if(!C){if(e.size>=T)return;C={visible:!1,meta:c.get(b.mmsi)},e.set(b.mmsi,C)}ve(C,b,r)}function _(b){c.size>=T*2&&c.delete(c.keys().next().value),c.set(b.mmsi,b);const C=e.get(b.mmsi);C&&(C.meta=b)}function N(b,C,G=Date.now()/1e3){if(!e.size)return;i.mesh.count=0,x.length=0;for(const y of C)y.mode==="ferry"&&x.push(y);for(const{mesh:y}of o.values())y.count=0;const p=b.position;for(const[y,l]of e){if(l.visible=!1,!l.fix||!ie(l.fix,G)){e.delete(y);continue}const F=l.meta;if(!F||(l.model!==F&&(l.model=F,l.kind=xe(F),l.length=F.length,l.width=F.width,l.changed=!0),!l.kind||!ye(l,G)||ge(l,x)))continue;const t=Math.hypot(p.x-l.x,p.y,p.z-l.z);if(t>Math.min(8e3,Math.max(1500,l.length*80)))continue;l.near=t<Math.max(250,l.length*6)*(l.near?1.18:1);const{mesh:n,length:a,width:u,airDraft:d}=A(l.kind,l.near),h=l.length/a,f=Math.sqrt(h*l.width/u),z=G*1.1+y%149;l.airDraft=d*f,w.scale.set(l.width/u,f,h),w.position.set(l.x,.045*Math.sin(z),l.z),w.rotation.set(.08*Math.cos(z)/l.length,-l.angle*Math.PI/180,.054*Math.sin(.71*z)/l.width,"YXZ"),w.updateMatrix(),n.setMatrixAt(n.count,w.matrix);const j=/VIKING/.test(F.name)||y%5===1;g.setRGB(j?.64:.105,j?.15:.225,j?.13:.315),n.setColorAt(n.count++,g),l.visible=!0,i.add(l,t)}i.finish();for(const{mesh:y}of o.values())y.visible=y.count>0,y.visible&&(y.instanceMatrix.needsUpdate=!0,y.instanceColor.needsUpdate=!0)}function D(){e.clear(),c.clear(),i.mesh.count=0,i.finish();for(const{mesh:b}of o.values())b.count=0,b.visible=!1}function Z(){D(),m.removeFromParent();for(const{mesh:b}of o.values())b.geometry.dispose(),b.dispose();o.clear(),I.dispose(),i.dispose()}return{tracks:e,onLocation:B,onMetadata:_,update:N,clear:D,dispose:Z}}function Ae(s,r,e=document,o=oe){const c=ke(s,r);let x,I=!1;const w={ships:c,status:"waiting",panel:!1,id:null,priority:null,explicit:!1,update:c.update,dispose(){I||(I=!0,e.removeEventListener("visibilitychange",m),x==null||x(),c.dispose())}};function g(){for(const i of c.tracks.values())i.interrupted=!0}function m(){x&&g(),x==null||x(),x=null,w.status="waiting",e.hidden||(x=o({takePriority(){const i=w.priority;return w.priority=null,c.tracks.has(i)?i:null},onLocation:c.onLocation,onMetadata:c.onMetadata,onStatus:i=>{w.status==="stream"&&i!=="stream"&&g(),w.status=i}}))}return e.addEventListener("visibilitychange",m),m(),w}const De=Object.freeze(Object.defineProperty({__proto__:null,harbourLayer:Ae},Symbol.toStringTag,{value:"Module"}));export{$ as a,De as b,Ue as c,W as e,Ae as h,Pe as l,Ce as r,X as s};
