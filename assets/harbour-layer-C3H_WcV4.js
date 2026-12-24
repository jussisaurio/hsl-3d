const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ship-card-BmF13fKp.js","assets/ship-details-BSH8brhH.js","assets/ais-feed-CrXzDH7w.js","assets/ship-card-BLOWQT2i.css"])))=>i.map(i=>d[i]);
import{d as ke,_ as Ie}from"./three-DZTVF_9T.js";import{m as ne,f as Pe,s as _e}from"./ais-feed-CrXzDH7w.js";import{b0 as De,a8 as ze,ck as Fe,ci as Le,cj as xe,cf as Ce,C as Ae,cm as Se,D as je,cN as Ne,aa as Ue,ab as he}from"./core-BSImhmJw.js";import{x as Xe,e as Ze,b as qe}from"./kauppatori-DEj8GmXO.js";import{bS as ge,bT as Ge}from"./index-DDmY9kEO.js";function Be(){const t=new De(1,1,1,4);t.rotateX(-Math.PI/2);const r=new ze({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{waveTime:Ze,daylight:ke,waveField:Xe.waveField},vertexShader:`
varying vec2 sea,at;
flat varying vec4 ship;
void main(){

vec2 size=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));
float t=position.z+.5;
vec3 q=position;
q.x*=mix(.16+instanceColor.g/size.x*1.6,1.,t);
ship=vec4(instanceColor.rgb,size.y);
at=vec2(q.x*size.x,t*size.y-3.);
vec4 world=modelMatrix*instanceMatrix*vec4(q,1.);
sea=world.xz;
gl_Position=projectionMatrix*viewMatrix*world;
}`,fragmentShader:`
uniform bool daylight;
uniform float waveTime;
uniform sampler2D waveField;
varying vec2 sea,at;
flat varying vec4 ship;
void main(){
float x=abs(at.x), y=at.y, power=ship.x, beam=ship.y, hull=ship.z;
float aft=max(0.,y-hull*.94), last=ship.w-hull;

vec4 lace=texture2D(waveField,sea/7.3)-.5;
vec4 torn=texture2D(waveField,sea.yx/23.+vec2(.01,-.02)*waveTime)-.5;
float grain=clamp(.42+1.5*lace.w+1.1*lace.z+1.4*torn.z,0.,1.);
float side=beam*smoothstep(-1.,hull*.17,y)*(1.-.15*smoothstep(hull*.8,hull,y));


float arm=side*.92+max(0.,y-hull*.05)*.30+torn.z*(1.5+.03*y);
float feather=.55+.45*cos((y-x*1.41)*6.2832/(5.+3.5*power*3.)+torn.w*3.);
float crest=exp(-abs(x-arm)/(.35+.10*beam+.013*y))*mix(1.,feather,smoothstep(.25,1.,y/hull));
crest*=smoothstep(-2.,2.,y)*(1.-smoothstep(hull*.6,hull+last*.75,y));
float hem=exp(-max(0.,x-side)/(.22+.07*beam))*smoothstep(0.,3.,y)*(1.-smoothstep(hull*.92,hull*1.02,y));

float width=beam*.62+aft*.05;
float race=exp(-pow(x/width,2.)*1.7)*exp(-aft/(9.+last*.13))*step(.01,aft);
float seams=exp(-abs(x-width)/(.5+.022*aft))*smoothstep(0.,beam*2.,aft)*(1.-smoothstep(last*.35,last,aft))*.6;
float foam=(crest*.95+hem*.6+race*1.5+seams)*(.25+1.15*grain);
foam=smoothstep(.16,.95,foam)*power;

float milk=power*.34*exp(-pow(x/(width*1.25),2.))*(1.-smoothstep(last*.3,last,aft))*step(.01,aft);
float alpha=min(.9,foam+milk*(1.-foam));
if(alpha<.004)discard;
vec3 white=daylight?vec3(.86,.94,.93)*skyLight:vec3(.34,.44,.52);
vec3 green=daylight?vec3(.22,.45,.42)*skyLight:vec3(.06,.12,.16);
gl_FragColor=vec4(mix(green,white,foam/max(.004,alpha)),alpha);
}`}),o=new Fe(t,r,ne);o.count=0,o.instanceColor=new Le(new Float32Array(ne*3),3).setUsage(xe),o.frustumCulled=!1,o.visible=!1,o.instanceMatrix.setUsage(xe);const l=new Ce,h=new Ae;function F(b,g){if(b.speed<.7||g>2600||Math.cos((b.fix.course-b.angle)*Math.PI/180)<.85)return;const p=b.angle*Math.PI/180,P=Math.min(420,b.speed*24+b.width*3),a=b.length+3+P,z=.5*a-.5*b.length-3;l.position.set(b.x-Math.sin(p)*z,.03,b.z+Math.cos(p)*z),l.rotation.y=-p,l.scale.set(b.width*1.3+a*.66,1,a),l.updateMatrix(),o.setMatrixAt(o.count,l.matrix),o.setColorAt(o.count++,h.setRGB(Math.min(1,(b.speed-.7)*.23)*Math.max(0,Math.min(1,(2600-g)/800)),b.width/2,b.length))}function w(){o.visible=o.count>0,o.visible&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}function v(){o.dispose(),t.dispose(),r.dispose()}return{mesh:o,add:F,finish:w,dispose:v}}const de=1164,me=1592,Q=6480,ae=64,Oe=600;function Te(t){const r=t.trail??(t.trail={values:new Float64Array(4*ae),next:0,size:0}),o=r.next*4;r.values[o]=t.interrupted?-t.fix.time:t.fix.time,t.interrupted=!1,r.values[o+1]=t.gpsX,r.values[o+2]=t.gpsZ,r.values[o+3]=t.fix.speed??NaN,r.next=(r.next+1)%ae,r.size<ae&&r.size++}function rt(t,r){const o=[],l=t.trail;if(l)for(let h=l.size;h>0;h--){const F=(l.next-h+ae)%ae*4,w=Math.abs(l.values[F]);w>=r-Oe&&w<=r&&o.push({time:w,breakAfter:l.values[F]<0,x:l.values[F+1],z:l.values[F+2],speed:Number.isFinite(l.values[F+3])?l.values[F+3]:null})}return o.push({time:t.fix.time,x:t.gpsX,z:t.gpsZ,speed:t.fix.speed}),o}function lt(t,r){const o=r.time-t.time;return!t.breakAfter&&o>0&&o<=75&&Math.hypot(t.x-r.x,t.z-r.z)<=30+o*Math.min(26,3+Math.max(t.speed??22,r.speed??22))}function ct(t,r){const o=Q/r,l=Math.max(de-Q/2,Math.min(de+Q/2-o,((t==null?void 0:t.x)??de)-o/2)),h=Math.max(me-Q/2,Math.min(me+Q/2-o,((t==null?void 0:t.z)??me)-o/2));return{left:l,top:h,width:o}}const fe=Math.PI/180;function Ve(t,r=t.mmsi){const{length:o,width:l,type:h}=t;if(!ge(r,t.name)&&!(!o||!l||o<7||o>400||l<2||l>64||o/l<1.6||o/l>12))return h>=60&&h<=69&&o>=80?"liner":h>=70&&h<=89?h>=80?"tanker":"cargo":h===52||h===31||h===32?"tug":h===36?"sail":o>=55?"utility":"launch"}function Ee(t,r){if(t.length>55)return!1;for(const o of r){const l=o.x-t.x,h=o.z-t.z;if(l*l+h*h<2025)return!0}return!1}function Re(t,r,o){if(t.fix&&t.fix.time>=r.time)return;const[l,h]=o(r.lat,r.lon);!Number.isFinite(l)||!Number.isFinite(h)||(t.fix&&Te(t),t.gpsX=l,t.gpsZ=h,t.fix=r,t.changed=!0)}function We(t,r){const o=t.fix,l=t.meta,h=o.heading??(o.speed>.6?o.course:null)??t.bearing;if(!Number.isFinite(h))return!1;t.bearing=h;const F=Math.sin(h*fe),w=Math.cos(h*fe),v=(l.a-l.b)*.5,b=(l.d-l.c)*.5,g=Math.max(0,r-o.time),p=o.course!==null&&o.speed>.3&&o.speed<=25&&o.status!==5&&o.status!==1,P=p?o.speed*Math.min(g,8):0,a=t.gpsX+v*F+b*w+P*Math.sin(o.course*fe),z=t.gpsZ-v*w+b*F-P*Math.cos(o.course*fe);if(t.changed){t.changed=!1;const C=r-t.updated<.6&&r>=t.updated&&Math.hypot(t.x-a,t.z-z)<80;t.dx=C?t.x-a:0,t.dz=C?t.z-z:0,t.turn=C?(t.angle-h+540)%360-180:0,t.start=r}const y=Math.max(0,1-(r-t.start)/2);return t.x=a+t.dx*y*y,t.z=z+t.dz*y*y,t.angle=(h+t.turn*y*y+360)%360,t.speed=p?o.speed*Math.min(1,Math.max(0,8-g)):0,t.updated=r,!0}const He={liner:[190,32],cargo:[160,25],tanker:[160,25],tug:[30,11],launch:[28,7],sail:[26,6],utility:[75,16]},$e={liner:10,cargo:9,tanker:9,tug:2.45,launch:1.75,sail:1.45,utility:5.8},x=15723744,G=11780032,R=7305852,ee=7634557,te=5861482,U=1385520,pe=1776927,ie=9189164,W=15430194,oe=9732970,H=2178386,se=16770754,we={ship:[[-.5,.002,.82,.3],[-.485,.17,.6,.27],[-.46,.38,.45,.22],[-.425,.62,.3,.15],[-.37,.84,.17,.07],[-.3,.96,.07,.02],[-.21,1,.02,0],[.26,1,.02,0],[.41,.97,.07,0],[.474,.93,.16,0],[.5,.86,.24,0]],tug:[[-.5,.3,.55,.75],[-.485,.5,.45,.7],[-.45,.7,.34,.6],[-.39,.88,.2,.45],[-.3,.98,.1,.25],[-.18,1,.05,.08],[0,1,.04,-.08],[.25,1,.05,-.16],[.41,.94,.09,-.14],[.474,.8,.15,-.12],[.5,.58,.22,-.1]],yacht:[[-.5,.002,.9,.42],[-.47,.17,.62,.38],[-.42,.37,.46,.32],[-.34,.62,.32,.22],[-.24,.83,.22,.12],[-.12,.96,.14,.05],[0,1,.1,.01],[.2,.99,.1,0],[.36,.92,.14,.03],[.46,.8,.2,.06],[.5,.7,.26,.08]]},Ke=[0,3,5,8,10];function Ye(t,r){const[o,l]=He[t],h=$e[t],F=[],w=[],v=[];let b=0;function g([e,i,s],d,n){i>b&&(b=i),F.push(e,i,s),w.push(d>>16,d>>8&255,d&255,n)}function p(e,i,s,d,n,m=0){const u=F.length/3;for(const c of[e,i,s,d])g(c,n,m);v.push(u,u+1,u+2,u,u+2,u+3)}function P(e,i,s,d,n=0){const m=F.length/3;for(const u of[e,i,s])g(u,d,n);v.push(m,m+1,m+2)}function a(e,i,s,d,n,m,u=0,{x:c=0,rake:k=0,stern:L=0,taper:D=0,ends:T=u,roof:Y=ee,flat:le=0}={}){const ye=(B,J,be,ce)=>[[c-ce,B,J],[c+ce,B,J],[c+ce,B,be],[c-ce,B,be]],ve=ye(e,s,d,n/2),ue=ye(i,s+k,d-L,n/2-D);for(let B=0;B<4;B++){const J=(B+1)%4;p(ve[B],ve[J],ue[J],ue[B],m,B%2?u:T)}p(...ue,Y,le)}const z=(e,i,s,d,n,m,u,c=0)=>a(i,i+n,s-m/2,s+m/2,d,u,c,{x:e,roof:u,flat:c===3?3:0});function y(e,i,s,d,n=0){const u=Math.abs(e[1]-i[1])<.6*Math.hypot(e[0]-i[0],e[2]-i[2])?[0,s,0]:Math.abs(e[0]-i[0])>Math.abs(e[2]-i[2])?[0,0,s]:[s*.7,0,s*.7],c=(k,L)=>k.map((D,T)=>D+L*u[T]);p(c(e,-1),c(i,-1),c(i,1),c(e,1),d,n)}function C(e,i,s){for(let d=1;d<e.length;d++){const n=e[d-1],m=e[d],u=Math.ceil(Math.hypot(n[0]-m[0],n[2]-m[2])/s),c=(k,L)=>n.map((D,T)=>D+k*(m[T]-D)+(T===1?L*i:0));for(const k of[.5,.97])y(c(0,k),c(1,k),.033*i,x);for(let k=0;k<u;k++)y(c(k/u,0),c(k/u,1),.03*i,G)}}function _(e,i,s,d,n,m,u=d,c=0,k=r?10:5){const L=(D,T,Y)=>{const le=2*Math.PI*D/k;return[e+Y*Math.cos(le),i+T*n,s+Y*Math.sin(le)]};for(let D=0;D<k;D++)u>0?(p(L(D,0,d),L(D+1,0,d),L(D+1,1,u),L(D,1,u),m,c),P([e,i+n,s],L(D,1,u),L(D+1,1,u),m,c)):P(L(D,0,d),L(D+1,0,d),[e,i+n,s],m,c)}function q(e,i,s,d,n){const u=(c,k,L)=>{const D=2*Math.PI*c/10;return[e*(i+L),s+k*Math.sin(D),d+k*Math.cos(D)]};for(let c=0;c<10;c++)p(u(c,n,0),u(c+1,n,0),u(c+1,n*.92,n*.42),u(c,n*.92,n*.42),pe,11),p(u(c,n*.92,n*.42),u(c+1,n*.92,n*.42),u(c+1,n*.5,n*.36),u(c,n*.5,n*.36),2895665,11)}function A(e,i,s,d){const n=(k,L,D)=>[[-.45,-1],[.45,-1],[1,-.7],[1,.7],[.45,1],[-.45,1],[-1,.7],[-1,-.7]].map(([T,Y])=>[e*i+k*T,s+L,d+D*Y]),m=n(.55,0,4.4),u=n(1.15,1.15,5.2),c=n(.7,2.25,4);for(let k=0;k<8;k++){const L=(k+1)%8;p(m[k],m[L],u[L],u[k],x),p(u[k],u[L],c[L],c[k],W)}p(c[0],c[1],c[4],c[5],16751175),p(c[1],c[2],c[3],c[4],16751175),p(c[5],c[6],c[7],c[0],16751175);for(const k of[-3.4,3.4])y([e*(i-1.4),s+3.3,d+k],[e*(i+.2),s+2.2,d+k],.16,G)}function I(e,i,s,d=.2){const n=.018*s;if(a(i,i+s,e-n*1.6,e+n*1.6,n*3,x,0,{taper:n*.8,rake:n,stern:n,roof:x}),z(0,i+s,e,.05*s,.035*s,.05*s,se,3),!!r){for(const[m,u]of[[.42,1],[.66,.7],[.84,.4]])z(0,i+m*s,e,d*s*u*2,.018*s,.03*s,x);z(0,i+.42*s,e-.08*s,.05*s,.05*s,.05*s,G),z(0,i+.47*s,e-.08*s,.24*s,.022*s,.03*s,16185074)}}const j=(e,i,s,d)=>{for(const n of[-1,1])z(n*e,i,s,d,d,d*1.6,n<0?16726048:4390811,3)},N=t==="tug"?"tug":t==="launch"||t==="sail"?"yacht":"ship",M=r?we[N]:Ke.map(e=>we[N][e]),f=(e,i,s,d=0)=>{const[n,m,u,c]=M[e],k=1-u*(1-s)**1.4-(s<0?.09*s*s*4:0);return[i*(m*l*.5*k+d),h*s*(s>0?1+c*s:1),o*(n-n*.064*(1-s)*u)]},S=t==="liner"||t==="sail",V=S?x:U,X=S?10:5,$={liner:[[-.5,.07,ie,10],[.07,.13,U,0],[.13,.34,x,10],[.34,.52,U,5],[.52,.76,x,10],[.76,1,x,2]],tug:[[-.5,.1,ie,10],[.1,.2,x,0],[.2,.8,U,5],[.8,1,pe,11]]}[t]??[[-.5,.08,ie,10],[.08,.17,S?2574947:x,0],[.17,.6,V,X],[.6,1,V,X]],O=r?$:$.slice(1).map((e,i)=>i?e:[-.5,e[1],ie,0]),re=t==="launch"||t==="sail"?oe:t==="liner"?te:ee;for(let e=1;e<M.length;e++){for(const i of[-1,1]){for(const[s,d,n,m]of O)p(f(e-1,i,s),f(e,i,s),f(e,i,d),f(e-1,i,d),n,m);if(r&&t!=="liner"){const s=[[.82,0],[.86,.012*l],[.93,.012*l],[.97,0]],d=(n,[m,u])=>f(n,i,m,Math.min(u,.505*l-Math.abs(f(n,1,m)[0])));for(let n=1;n<4;n++)p(d(e-1,s[n-1]),d(e,s[n-1]),d(e,s[n]),d(e-1,s[n]),t==="sail"?oe:pe,11)}}p(f(e-1,-1,1),f(e-1,1,1),f(e,1,1),f(e,-1,1),re,7)}for(const e of[0,M.length-1])for(const[i,s,d,n]of O)p(f(e,-1,i),f(e,1,i),f(e,1,s),f(e,-1,s),d,n===2?0:n);const E=(e,i,s,d=.97)=>{const n=[];for(let m=0;m<M.length;m++)if(M[m][0]>=i&&M[m][0]<=s){const u=f(m,e,1);n.push([u[0]*d,u[1],u[2]])}return n};function K(e,i,s,d){if(r)for(const n of[-1,1]){const m=E(n,-.49,e,1);for(let u=1;u<m.length;u++){const[c,k]=[m[u-1],m[u]],L=D=>[D[0],D[1]+i,D[2]];p(c,k,L(k),L(c),s,d)}}}const Z=[-1,1];if(t==="liner")if(a(10,16,-64,85,31,x,6,{rake:2.2,roof:te}),a(16,19,-58,80,26,H,1,{rake:1.4}),a(18.75,19.05,-61,84.5,31.4,x,0,{roof:te}),a(19.05,28,-59,72,31,x,9,{rake:5.5,stern:0,ends:6,roof:te}),a(28,28.5,-56,-40,32.4,x),a(28.5,30.8,-54,-43,32,H,1,{rake:-1.3}),a(30.8,31.4,-56,-42,32.4,x),a(28,31,-40,60,26,H,1,{roof:te}),a(31,31.45,-42,63,28,x,0,{roof:9279375}),a(31.45,34,-34,-8,18,x,1,{rake:3,stern:2,roof:x}),a(31.45,41,28,47,10,U,5,{rake:7,stern:-2,taper:1,roof:U}),a(41,42.4,35.2,49.3,8.2,1712423,0,{rake:.9,stern:.3,roof:1316891}),a(36.4,37.6,30.8,49.4,9.5,x,0,{rake:1,stern:-.3}),I(-44,31.4,9.5,.25),r){for(const e of Z){for(let i=0;i<6;i++)A(e,14.35,16.35,-38+i*17);for(let i=0;i<9;i++)y([e*15.3,16,-52+i*16.5],[e*15.3,18.8,-52+i*16.5],.28,x);C([[e*15.2,16,-58],[e*15.2,16,84]],1.05,3.2),C([[e*14,31.45,-8],[e*14,31.45,62.5]],1.1,3),C([[e*15.2,28,60],[e*15.2,28,71.6]],1.1,2.4);for(let i=0;i<2;i++)_(e*2.2,42.3,41+i*4,.95,2-.5*i,2106922);_(e*7,31.45,-39,1.7,1.2,x),_(e*7,32.65,-39,1.7,1.5,x,.8);for(const i of[2,10,18])a(31.45,33,i,i+4,3,G,0,{x:e*9});for(let i=0;i<14;i++)z(e*15.1,18.35,-52+i*10,.5,.22,.6,se,3);_(e*5,13.1,-82,1,1.1,R),z(e*2.7,2.2,95-.3,4.6,5.6,.5,R,4)}j(15.6,29.4,-55,.5),C([[-15.2,28,71.6],[15.2,28,71.6]],1.1,2.4),C([[-15.2,19.05,84],[15.2,19.05,84]],1.1,2.4),C([[-14,31.45,62.5],[14,31.45,62.5]],1.1,3),a(31.45,32.1,6,22,9,x,0,{roof:4169136}),a(28,28.5,62,69,12,x,0,{roof:oe,flat:7}),I(-84,13,6)}else for(const e of Z)z(e*14.4,16.6,4,2.2,2,88,W);else if(t==="cargo"||t==="tanker"){if(a(9,10,46,62,19,x),a(10,22,47,61,17.5,x,6,{roof:ee}),a(22,24.6,46,58,21,H,1,{rake:-.7}),a(24.6,25.1,44.8,59,24.4,x),a(9,25.5,63.5,71,6.5,U,5,{rake:.5,stern:.5,x:-4}),a(25.5,27,64,70.4,6,1712423,0,{x:-4,roof:1316891}),I(50,25.1,8),K(-.3,1.3,U,5),r){I(-70,11.4,8,.12),j(11.7,23.6,47,.45);for(const e of Z){C(E(e,-.38,.5),1.1,3.4),C([[e*8.7,22,47],[e*8.7,22,61]],1.1,3),_(e*4,10.8,-66,.9,1,R);for(let i=0;i<4;i++)z(e*8.95,12.8+i*3,54,.5,.2,13,G)}a(12,14.6,71,78,2.6,W,0,{x:5,rake:1,stern:1,taper:.5,roof:16751175}),y([5,9,78],[5,12.4,70],.8,G)}if(t==="cargo"){const e=[9323572,5862265,3361376,2254184,11558729,10394757,6122303];a(9,10.4,-62,44,21,R,4,{roof:R});for(let i=0;i<8;i++){const s=-55+12.6*i,d=r?8:2,n=20/d;for(let m=0;m<d;m++){const u=2+(i*3+(r?m>>1:m*2)*5)%3-(i===0?1:0);for(let c=0;c<(r?u:1);c++)z((m-(d-1)/2)*n,10.4+c*2.6,s,n-.08,r?2.55:u*2.6,12.05,e[(i*5+m*3+c*2)%7],4)}}}else{for(let e=0;e<7;e++)a(9,9.55,-57+14*e,-46+14*e,19,ie,0,{roof:8141360});for(const e of[-1.4,0,1.4])z(e,10,-6,.6,.6,104,e?G:12158794);if(a(12.2,12.5,-58,44,1.4,R),r){for(const e of Z)for(let i=0;i<9;i++)_(6*e,9.55,-51+i*11,1.1,.8,G);for(let e=0;e<12;e++)y([0,9,-56+e*9],[0,12.2,-56+e*9],.35,R);z(0,10.6,-4,21,.6,1,G);for(const e of[-6,6])_(e,9.5,0,.6,8,W),y([e,17.2,0],[e*.7,18.5,-13],.4,W)}}}else if(t==="tug"){a(2.4,5,-8.6,4.4,7.2,x,12,{rake:.4,roof:ee}),a(5,5.9,-7.2,-.6,5,x,0),a(5.9,7.7,-7.4,-.8,5,H,1,{rake:-.6,stern:-.5,taper:-.4}),a(7.7,7.98,-8.6,.3,6.6,x,0,{roof:13225414}),I(-2.6,7.98,5.6,.17);for(const e of Z)a(5,8.8,1.3,3.3,1.1,U,5,{x:e*2.35,rake:.3,stern:.1,roof:U}),a(8.8,9.3,1.6,3.2,1,1712423,0,{x:e*2.35,roof:1316891});if(K(-.18,.75,U,5),r){for(const e of Z){for(let i=0;i<7;i++)q(e,5.39,1.5,-4.6+i*2.15,.5);C([[e*3.4,5,.4],[e*3.4,5,4.2]],.95,1.2),C(E(e,0,.42),.8,1.5),_(e*.75,2,11.4,.2,1.1,U),_(e*2.2,3.7,-11.4,.22,.8,U),z(e*2.7,8.1,-7.6,.4,.4,.3,se,3)}C([[-3.4,5,4.2],[3.4,5,4.2]],.95,1.2),z(0,2.1,6.8,3.4,.5,2,R);for(const e of[-1.5,1.5])z(e,2.5,6.8,.3,1.4,1.6,14198332);a(2.75,3.7,6.3,7.3,2.7,5523514,11,{taper:0,rake:.2,stern:.2,roof:5523514}),z(0,2.55,11.4,2.6,.22,.24,U),j(3.15,6.7,-7.4,.24),_(-2.9,5,2.6,.34,.95,W)}}else if(t==="utility"){if(a(5.8,7,-24,15,13,x),a(7,10,-23.4,14,13,x,6,{rake:.8,roof:ee}),a(10,10.6,-22,0,10.5,x),a(10.6,12.9,-22.4,-9,13.4,H,1,{rake:-.9,taper:-.3}),a(12.9,13.4,-24,-8,15.4,x),a(10,16.4,2,9,5,U,5,{rake:1.4,taper:.4,roof:U}),a(16.4,17.2,3.6,8.8,4,1712423,0,{roof:1316891}),I(-13,13.4,9),K(-.3,1.1,U,5),r){for(const e of Z)C(E(e,-.3,.5),1.05,2.4),C([[e*6.2,10,1],[e*6.2,10,13.6]],1.05,2),_(e*3.2,6.2,-31,.4,1.1,U);C([[-6.2,10,13.6],[6.2,10,13.6]],1.05,2),j(7.2,12,-22,.36),_(0,5.8,19,.9,4.4,14198332),y([0,10,19],[0,8.6,32],.5,14198332),a(5.8,6.5,22,31,7,R),a(10.4,11.7,10,13.4,2,W,0,{x:4,rake:.8,taper:.4,roof:16751175})}}else if(t==="launch"){a(1.78,3.35,-6.6,7.6,4.9,x,8,{rake:1.1,taper:.16,roof:14277330}),a(3.35,4.75,-5.4,.6,4.3,H,1,{rake:1.25,stern:.1,taper:.22}),a(4.75,4.93,-4.7,1.3,4.5,x,0,{rake:.3,taper:.1,roof:x});for(const e of Z)y([e*1.75,4.9,.6],[e*1.35,6.3,1.7],.16,x);if(z(0,6.25,1.8,2.9,.16,.42,x),I(1.8,6.4,2.6),r){for(const e of Z){C(E(e,-.49,-.2,.95),.75,1.3),C(E(e,0,.5,.95),.75,1.5);for(let i=0;i<4;i++)_(e*3.43,.55,-2+i*3,.14,.85,i%2?15987694:2703964),y([e*3.43,1.35,-2+i*3],[e*3.32,1.85,-2+i*3],.03,x);_(e*1,2.05,-11,.1,.45,U),z(e*1.6,4.95,-4.2,.24,.2,.16,se,3)}C([[-2.3,1.95,13.7],[2.3,1.95,13.7]],.75,1.2);for(const e of[-.8,.8])a(1.8,2.25,9.4,11.6,1.1,oe,7,{x:e,roof:3231851});_(0,3.35,5,.42,.55,x),_(1.1,6.4,1.8,.3,.42,x,.12),z(-.9,6.42,1.7,1.15,.12,.16,16185074),j(2.2,4.1,-4.5,.17)}}else{a(1.5,2.25,-6.4,3.6,3.1,x,1,{rake:1.6,stern:.1,taper:.3,roof:x});const e=-2.2,i=24;if(a(1.5,i,e-.13,e+.13,.2,14672866,0,{taper:.03,rake:.04,stern:.04}),a(3.35,3.55,e,6.6,.18,14672866),a(3.55,4.2,e+.2,6.3,.46,15328466,0,{taper:.17,rake:.1,stern:1.6,roof:15328466}),y([0,2.1,-12.6],[0,i-1,e],.1,3890038),z(0,i,e,.14,.2,.14,se,3),r){for(const s of Z)y([s*2.8,1.5,e+.5],[s*1.05,12.6,e],.018,G),y([s*1.05,12.6,e],[0,i-.4,e],.018,G),y([0,12.6,e],[s*1.05,12.6,e],.05,14672866),C(E(s,-.49,.5,.95),.6,2),_(s*1.5,1.55,6.2,.12,.25,13620435);y([0,1.6,12.8],[0,i-.2,e],.018,G),a(1.52,1.8,4,10.6,2.9,oe,7,{roof:2831416}),a(1.7,2.6,8.6,8.8,.3,x),_(0,2.2,8.4,.5,.05,12173760),y([0,1.6,12.8],[0,3.4,12.95],.04,x),j(.5,2.3,-12,.14)}}return{length:o,beam:l,airDraft:b,positions:new Float32Array(F),finish:new Uint8Array(w),indices:new Uint16Array(v)}}function Je(){return new ze({side:je,uniforms:{daylight:ke},vertexShader:`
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
    ${qe}
varying vec3 p,local;
flat varying vec3 paint;
flat varying float kind;
float line(float u,float w,float a){return (1.-smoothstep(w,w+a,abs(fract(u+.5)-.5)))*(1.-smoothstep(.2,.9,a));}
void main(){
vec3 n=normalize(cross(dFdx(p),dFdy(p)));
vec3 view=cameraPosition-p;
vec3 ray=normalize(view);
if(dot(n,ray)<0.)n=-n;
float sun=daylight?max(0.,dot(n,sunVector)):0.;
sunHit=sunUsed=sun;

vec3 fill=daylight?vec3(.54,.61,.69)+.15*n.y+vec3(.03,.06,.06)*max(0.,-n.y):vec3(.155,.215,.33)+.07*n.y;
vec3 light=fill+vec3(.62,.54,.42)*sun;
vec3 c=paint;

vec3 wall=abs(cross(dFdx(local),dFdy(local)));
float u=wall.x>wall.z?local.z:local.x;
float a=fwidth(u)+.0001, b=fwidth(local.y)+.0001;
float gloss=.0;
if(kind==3.){
gl_FragColor=vec4(airlight(view,daylight?paint*.92:paint*1.15),1.);
return;
}
if(kind==4.){
c*=1.-.19*step(.6,fract(u*4.))*(1.-smoothstep(.06,.18,a));
c*=.77+.23*smoothstep(.03,.12,fract((local.y-10.4)/2.6));
c*=1.-.45*line(u/12.05,.004,a/12.);
}else if(kind==5.||kind==10.){

c*=1.-.10*max(line(u/7.2,.004,a/7.2),line(local.y/2.4,.012,b/2.4));
float streak=fract(sin(floor(u*1.7)*12.9898)*43758.5453);
c=mix(c,vec3(.36,.21,.13),.20*smoothstep(.86,1.,streak)*smoothstep(0.,2.5,local.y)*(1.-smoothstep(.2,.7,a)));
gloss=.55;
}else if(kind==7.){
c*=1.-.24*line(local.x*3.2,.05,fwidth(local.x)*3.2);
}else if(kind==11.){
c*=.8+.35*n.y;
}
bool wide=kind==9.;
if(kind==1.||kind==2.||kind==6.||kind==8.||kind==9.||kind==12.){

vec2 row=kind==8.?vec2(1.68,1.78):kind==12.?vec2(2.5,2.45):vec2(3.,10.);
float bay=kind==1.?1.5:kind==8.?1.42:kind==12.?1.7:wide?3.1:2.4;
vec2 st=vec2(u/bay,(local.y-row.y)/row.x);
vec2 at=fract(st), cell=abs(at-.5);
vec2 blur=min(vec2(.49),.5*vec2(a/bay,b/row.x)+.001);

vec2 room=vec2(floor(st.x),kind==1.?floor(local.y/9.):floor(st.y));
float rnd=fract(52.982*fract(dot(room,vec2(.06711,.005837))+.37));
float home=fract(rnd*7.31);
vec3 mirror=reflect(-ray,n);
float fresnel=.06+.94*pow(1.-max(0.,dot(ray,n)),5.);
vec3 sky=daylight?mix(horizonColor(mirror),skyZenith,smoothstep(0.,.8,mirror.y))*mix(.35,1.,smoothstep(-.25,.05,mirror.y)):horizonColor(mirror);
vec3 pane=mix((daylight?vec3(.055,.085,.10)*skyLight:vec3(.02,.028,.045))*(.7+.6*rnd),sky,min(.8,fresnel+.16));
float lit=daylight?0.:step(kind==1.?.18:wide?.52:.44,rnd);
vec3 lamplight=mix(vec3(1.,.66,.34),vec3(1.,.86,.64),home)*(.62+.38*home);
pane+=lamplight*lit;
if(wide){

float slab=1.-smoothstep(.075-blur.y,.075+blur.y,at.y);
float party=smoothstep(.455-blur.x,.455+blur.x,cell.x);
float front=1.-smoothstep(.40-blur.y,.40+blur.y,at.y);
float rim=(1.-smoothstep(.012,.012+2.*blur.y,abs(at.y-.41)))*(1.-smoothstep(.05,.3,blur.y));
float shade=mix(.34,.62,smoothstep(.95,.3,at.y));
vec3 inside=mix(c*shade*light,pane,(1.-smoothstep(.30-blur.x,.30+blur.x,abs(at.x-.44)))*(1.-smoothstep(.78-blur.y,.78+blur.y,at.y)));
vec3 balustrade=mix(inside,sky*vec3(.72,.86,.88)+vec3(.02,.05,.05),daylight?.42:.12);
vec3 cabin=mix(inside,balustrade,front);
cabin=mix(cabin,c*light,max(rim*.8,max(slab,party)));
c=cabin;
}else{
float mask=kind==1.?1.-smoothstep(.465-blur.x,.465+blur.x,cell.x):
kind==2.?1.-smoothstep(.15-blur.x,.15+blur.x,length(cell*vec2(bay,row.x)/2.6)):
(1.-smoothstep(.27-blur.x,.27+blur.x,cell.x))*(1.-smoothstep(.24-blur.y,.24+blur.y,cell.y));

if(kind!=2.&&kind!=1.){
float edge=max(cell.x-.27,cell.y-.24), w=max(blur.x,blur.y);
c*=.80+.20*smoothstep(-w,.045+w,edge);
}
c=mix(c*light,pane,mask);
}

if(!daylight)c+=paint*vec3(.10,.064,.030);
}else c*=light;
if(gloss>0.){
vec3 mirror=reflect(-ray,n);
float f=pow(1.-max(0.,dot(ray,n)),5.)*gloss;
c=mix(c,horizonColor(mirror)*(daylight?.8:1.),f);
if(daylight)c+=vec3(1.,.93,.8)*sunLight*pow(max(0.,dot(mirror,sunVector)),60.)*.35;
}

float splash=smoothstep(.05,1.1,p.y+.22*sin(u*1.7+p.y));
c*=mix(vec3(.40,.47,.43),vec3(1.),splash);
gl_FragColor=vec4(airlight(view,c),1.);
}`})}function Qe(t,r){const o=new Map,l=new Map,h=new Map,F=[],w=Je(),v=new Ce,b=new Ae,g=new Se;t.add(g);const p=Be();g.add(p.mesh);function P(A,I){const j=A+(I?1:0);let N=l.get(j);if(N)return N;const M=Ye(A,I),f=new Ue;f.setAttribute("position",new he(M.positions,3)),f.setAttribute("finish",new he(M.finish,4)),f.setIndex(new he(M.indices,1));const S=new Fe(f,w,ne);return S.layers.enable(2),S.frustumCulled=!1,S.count=0,S.instanceMatrix.setUsage(xe),g.add(S),N={mesh:S,instances:[],length:M.length,width:M.beam,airDraft:M.airDraft},l.set(j,N),N}function a(A){let I=o.get(A.mmsi);if(!I){if(o.size>=ne)return;I={visible:!1,meta:h.get(A.mmsi)},o.set(A.mmsi,I)}Re(I,A,r)}function z(A){h.size>=ne*2&&h.delete(h.keys().next().value),h.set(A.mmsi,A);const I=o.get(A.mmsi);I&&(I.meta=A)}function y(A,I,j=Date.now()/1e3){if(!o.size)return;p.mesh.count=0,F.length=0;for(const M of I)M.mode==="ferry"&&F.push(M);for(const{mesh:M}of l.values())M.count=0;const N=A.position;for(const[M,f]of o){if(f.visible=!1,!f.fix||!Pe(f.fix,j)){o.delete(M);continue}const S=f.meta;if(!S||(f.model!==S&&(f.model=S,f.kind=Ve(S,M),f.length=S.length,f.width=S.width,f.changed=!0),!f.kind||!We(f,j)||Ee(f,F)))continue;const V=Math.hypot(N.x-f.x,N.y,N.z-f.z);if(V>Math.min(8e3,Math.max(1500,f.length*80)))continue;f.near=V<Math.max(250,f.length*6)*(f.near?1.18:1);const{mesh:X,instances:$,length:O,width:re,airDraft:E}=P(f.kind,f.near),K=f.length/O,Z=Math.sqrt(K*f.width/re),e=j*1.1+M%149;f.airDraft=E*Z,v.scale.set(f.width/re,Z,K);const i=Math.min(1,26/f.length);v.position.set(f.x,(.03+.09*i)*Math.sin(e),f.z),v.rotation.set((.08+.5*i)*Math.cos(e)/f.length,-f.angle*Math.PI/180,(.054+.24*i)*Math.sin(.71*e)/f.width,"YXZ"),v.updateMatrix(),$[X.count]=f,X.setMatrixAt(X.count,v.matrix);const s=/VIKING/.test(S.name)||M%5===1;b.setRGB(s?.64:.105,s?.15:.225,s?.13:.315),X.setColorAt(X.count++,b),f.visible=!0,p.add(f,V)}p.finish();for(const{mesh:M}of l.values())M.visible=M.count>0,M.visible&&(M.instanceMatrix.needsUpdate=!0,M.instanceColor.needsUpdate=!0)}function C(A,I,j,N){if(!o.size)return;const M=new Ne;M.setFromCamera({x:I,y:j},A),M.near=A.near,M.far=A.far;const f=[];let S,V;for(const{mesh:X,instances:$}of l.values())if(!(!X.visible||!X.count)){X.computeBoundingSphere(),f.length=0,X.raycast(M,f);for(const O of f)O.distance>=M.far||O.point.y<0||(M.far=O.distance,S=$[O.instanceId],V=O.point)}if(S!=null&&S.visible&&!(N!=null&&N(A.position,V)))return S}function _(){o.clear(),h.clear(),p.mesh.count=0,p.finish();for(const{mesh:A}of l.values())A.count=0,A.visible=!1}function q(){_(),g.removeFromParent();for(const{mesh:A}of l.values())A.geometry.dispose(),A.dispose();l.clear(),w.dispose(),p.dispose()}return{tracks:o,onLocation:a,onMetadata:z,update:y,pick:C,clear:_,dispose:q}}function et(t,r,o){var F;let l,h;for(const[w,v]of r){const b=v.fix;if(!(!b||v.interrupted||!(Math.abs(b.time-o.time)<=.75)||!ge(w,(F=v.meta)==null?void 0:F.name))){if(!(Math.hypot(v.gpsX-o.x,v.gpsZ-o.z)<=4)){t.track===v&&(t.track=void 0);continue}if(t.report=o,l){t.track=void 0;return}l=v,h=w}}l&&(t.track!==l||o.time-t.matched>35?(t.track=l,t.id=h,t.confirmed=!1,t.first=o.time):o.time-t.first>=2&&(t.confirmed=!0),t.matched=o.time)}function Me(t,r){const o=new Map;for(const[h,F]of Ge)o.set(h,F.berths.map(({destination:w,lat:v,lon:b})=>({destination:w,position:r(v,b)})));const l=new WeakMap;return function(F,w){var I,j;const v=F.hfp,b=o.get(v==null?void 0:v.line);if(!b||w-v.time>240){l.delete(F);return}let g=l.get(F);if((!g||g.line!==v.line||w<g.checked||w-g.checked>35)&&(g={line:v.line,checked:-1/0,matched:-1/0},l.set(F,g)),g.track&&(g.track.interrupted||t.get(g.id)!==g.track||w-g.matched>240||!ge(g.id,(I=g.track.meta)==null?void 0:I.name))&&(g.track=void 0),w-g.checked<.25)return;g.checked=w,g.report!==v&&w-v.time<16&&et(g,t,v);const p=g.track;if(!p||!g.confirmed)return;const P=p.fix;if(!P||!Number.isFinite(P.time)||!Number.isFinite(P.heading)||!Number.isFinite(P.speed)||P.speed<0||P.speed>3||!Number.isFinite(p.gpsX)||!Number.isFinite(p.gpsZ))return;const a=F.points.at(-1),z=w-P.time;if(w-v.time<8||z<0||z>12||P.time<=a.time||P.time-a.time>25)return;const y=(j=b.find(N=>N.destination.test(v.to)))==null?void 0:j.position;if(!y)return;const[C,_]=y,q=p.gpsX,A=p.gpsZ;if(!(Math.hypot(C-q,_-A)>=50||Math.hypot(C-v.x,_-v.z)>=65)&&!(Math.hypot(a.x-q,a.z-A)>4*(P.time-a.time)+4))return P}}function tt(t,r,o=document,l=_e){const h=Qe(t,r);let F=Me(h.tracks,r),w,v=!1,b,g;function p(){return b?(b=null,g==null||g.dispose(),g=null,!0):!1}const P={ships:h,ferry:(y,C)=>F(y,C),status:"waiting",panel:!1,id:null,priority:null,explicit:!1,dismiss:p,inspect(y,C,_,q,A){const I=h.pick(y,C,_,q);if(!I)return p();if(p(),P.id=I.fix.mmsi,P.selectHull)return P.selectHull(I),!0;const j=b={vessel:I};return Ie(async()=>{const{shipCard:N}=await import("./ship-card-BmF13fKp.js");return{shipCard:N}},__vite__mapDeps([0,1,2,3])).then(({shipCard:N})=>{b===j&&(g=N(I,y,p,M=>{b!==j||!I.visible||(p(),A(M))},h.tracks))}).catch(()=>{b===j&&p()}),!0},update(y,C,_){if(h.update(y,C,_),!b)return;const{vessel:q}=b;!q.visible||h.tracks.get(q.fix.mmsi)!==q?p():g==null||g.update()},dispose(){v||(v=!0,p(),o.removeEventListener("visibilitychange",z),w==null||w(),h.dispose())}};function a(){F=Me(h.tracks,r);for(const y of h.tracks.values())y.interrupted=!0}function z(){w&&a(),w==null||w(),w=null,P.status="waiting",o.hidden||(w=l({takePriority(){const y=P.priority;return P.priority=null,h.tracks.has(y)?y:null},onLocation:h.onLocation,onMetadata:h.onMetadata,onStatus:y=>{P.status==="stream"&&y!=="stream"&&a(),P.status=y}}))}return o.addEventListener("visibilitychange",z),z(),P}const ft=Object.freeze(Object.defineProperty({__proto__:null,harbourLayer:tt},Symbol.toStringTag,{value:"Module"}));export{me as a,ft as b,ct as c,de as e,tt as h,lt as l,rt as r,Q as s};
